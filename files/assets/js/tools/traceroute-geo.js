/**
 * Traceroute Visualizer - where each hop is, and which network it belongs to.
 *
 * Reads /data/geoip/<first octet>.json.gz, made by scripts/build_geoip.py (the file
 * format is described there). Data: IP Geolocation by DB-IP, https://db-ip.com, CC BY 4.0.
 */
(function (root) {
'use strict';

const BASE = '/data/geoip/';
const files = new Map();
let countryNames = null;

function countryName(code) {
    try {
        countryNames = countryNames || new Intl.DisplayNames(['en'], { type: 'region' });
        return countryNames.of(code) || code;
    } catch (e) {
        return code;
    }
}

/** Turn the stored distances between ranges back into addresses. */
function unpack(data) {
    [data.geo, data.asn].forEach(function (table) {
        let at = 0;
        table.starts = table.starts.map(function (step) { return at += step; });
    });
    return data;
}

/** The id of the range that contains `offset`, or -1. */
function find(table, offset) {
    let low = 0, high = table.starts.length;
    while (low < high) {
        const middle = (low + high) >> 1;
        if (table.starts[middle] <= offset) low = middle + 1; else high = middle;
    }
    return low ? table.ids[low - 1] : -1;
}

/** Look up one address in its unpacked file. Same field names as the map code uses. */
function lookupIn(data, ip) {
    const p = ip.split('.').map(Number);
    const offset = p[1] * 65536 + p[2] * 256 + p[3];
    const place = data.locations[find(data.geo, offset)];
    const network = data.networks[find(data.asn, offset)];
    if (!place && !network) return null;
    const geo = {};
    if (place) {
        geo.countryCode = place[0];
        geo.country = countryName(place[0]);
        geo.regionName = place[1];
        geo.city = place[2];
        geo.lat = place[3];
        geo.lon = place[4];
    }
    if (network) {
        geo.isp = network[1];
        geo.as = 'AS' + network[0];
    }
    return geo;
}

async function load(octet) {
    const response = await fetch(BASE + octet + '.json.gz');
    if (response.status === 404) return null;   // No public addresses there
    if (!response.ok) throw new Error('HTTP ' + response.status);
    const bytes = new Uint8Array(await response.arrayBuffer());
    // Some servers unpack .gz files on the way out
    const packed = bytes[0] === 0x1f && bytes[1] === 0x8b;
    const body = packed
        ? new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))
        : bytes;
    return unpack(await new Response(body).json());
}

/**
 * Find the location of several IPv4 addresses.
 * Resolves to {found: {ip: geo}, failed: number of addresses whose file did not load}.
 */
async function lookup(ips) {
    const found = {};
    let failed = 0;
    await Promise.all(ips.map(async function (ip) {
        const octet = ip.split('.')[0];
        if (!files.has(octet)) files.set(octet, load(octet));
        try {
            const data = await files.get(octet);
            const geo = data && lookupIn(data, ip);
            if (geo) found[ip] = geo;
        } catch (e) {
            files.delete(octet);    // Try again next time
            failed++;
        }
    }));
    return { found: found, failed: failed };
}

const api = { lookup: lookup, lookupIn: lookupIn, unpack: unpack };
if (typeof module !== 'undefined' && module.exports) module.exports = api;
else root.TracerouteGeo = api;
})(this);
