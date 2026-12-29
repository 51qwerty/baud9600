/*
 * IP address and ASN lookups in the files written by scripts/build_bgp_data.py.
 * The file format is described at the top of that script.
 *
 *   await IpData.lookup('8.8.8.8')
 *     -> { prefix, asn, asn_name, asn_org, asn_country, geoip, whois } or null
 *   await IpData.lookupAsn(15169)
 *     -> { asn, name, org, country, type, whois } or null
 *   await IpData.transfers('ipv4' | 'ipv6' | 'asn', value) -> transfer records
 */
(function (root, factory) {
    if (typeof module === 'object' && module.exports) module.exports = factory();
    else root.IpData = factory();
})(typeof self !== 'undefined' ? self : this, function () {
    'use strict';

    const BASE = '/data';
    const ASN_BLOCK = 10000;
    const cache = new Map();

    // IPv4 offsets count addresses inside a /8. IPv6 offsets count /64s inside a /16.
    const V4 = { folder: 'ipv4', unitBits: 32, offsetBits: 24 };
    const V6 = { folder: 'ipv6', unitBits: 64, offsetBits: 48 };

    function parseIPv4(text) {
        const parts = text.split('.');
        if (parts.length !== 4 || !parts.every(p => /^\d{1,3}$/.test(p) && Number(p) <= 255)) return null;
        return parts.map(Number);
    }

    function parseIPv6(text) {
        const mapped = text.match(/^(.*:)(\d+\.\d+\.\d+\.\d+)$/);
        if (mapped) {
            const v4 = parseIPv4(mapped[2]);
            if (!v4) return null;
            text = mapped[1] + (v4[0] * 256 + v4[1]).toString(16) + ':' + (v4[2] * 256 + v4[3]).toString(16);
        }
        const halves = text.split('::');
        if (halves.length > 2) return null;
        const head = halves[0] ? halves[0].split(':') : [];
        const tail = halves[1] ? halves[1].split(':') : [];
        const missing = 8 - head.length - tail.length;
        if (halves.length === 2 ? missing < 1 : missing !== 0) return null;
        const groups = head.concat(Array(halves.length === 2 ? missing : 0).fill('0'), tail);
        return groups.every(g => /^[0-9a-f]{1,4}$/i.test(g)) ? groups.map(g => parseInt(g, 16)) : null;
    }

    /** Find the file and the position in it for an address. */
    function locate(ip) {
        ip = String(ip).trim();
        if (!ip.includes(':')) {
            const o = parseIPv4(ip);
            return o && { family: V4, shard: o[0], name: String(o[0]), offset: o[1] * 65536 + o[2] * 256 + o[3] };
        }
        const g = parseIPv6(ip);
        if (!g) return null;
        if (g.slice(0, 5).every(x => x === 0) && g[5] === 0xffff) {
            return locate([g[6] >> 8, g[6] & 255, g[7] >> 8, g[7] & 255].join('.'));
        }
        return {
            family: V6, shard: g[0], name: g[0].toString(16).padStart(4, '0'),
            offset: g[1] * 4294967296 + g[2] * 65536 + g[3]
        };
    }

    /** Write a prefix the usual way, e.g. 8.8.8.0/24 or 2001:4860::/32. */
    function formatPrefix(family, shard, offset, length) {
        if (family === V4) {
            const first = length < 8 ? shard & (0xff << (8 - length)) : shard;
            return [first, Math.floor(offset / 65536), Math.floor(offset / 256) % 256, offset % 256].join('.') + '/' + length;
        }
        const groups = [length < 16 ? shard & (0xffff << (16 - length)) : shard,
            Math.floor(offset / 4294967296), Math.floor(offset / 65536) % 65536, offset % 65536];
        while (groups.length > 1 && groups[groups.length - 1] === 0) groups.pop();
        return groups.map(g => g.toString(16)).join(':') + '::/' + length;
    }

    /** Longest matching prefix in the flat [offset, length, asn, ...] list. */
    function findRoute(bgp, offset, family) {
        // Routes are sorted by offset, so start at the last one at or below the address.
        let low = 0;
        let high = bgp.length / 3;
        while (low < high) {
            const mid = (low + high) >> 1;
            if (bgp[mid * 3] <= offset) low = mid + 1;
            else high = mid;
        }
        // Going back, the first route that contains the address is the most specific one:
        // prefixes nest, and at equal offsets the longer prefix is stored later.
        for (let i = low - 1; i >= 0; i--) {
            const size = Math.pow(2, Math.min(family.unitBits - bgp[i * 3 + 1], family.offsetBits));
            if (offset < bgp[i * 3] + size) {
                return { offset: bgp[i * 3], length: bgp[i * 3 + 1], asn: bgp[i * 3 + 2] };
            }
        }
        return null;
    }

    function findPlace(data, offset) {
        let at = 0;
        let found = -1;
        for (let i = 0; i < data.geoStep.length; i++) {
            at += data.geoStep[i];
            if (at > offset) break;
            found = data.geoPlace[i];
        }
        return found < 0 ? null : data.places[found];
    }

    function findWhois(rows, offset) {
        let best = null;
        for (const row of rows) {
            if (row[0] > offset) break;
            if (offset < row[0] + row[1] && (!best || row[1] < best[1])) best = row;
        }
        return best;
    }

    function countryName(code) {
        try {
            const lang = typeof document !== 'undefined' && document.documentElement.lang.replace('_', '-');
            return new Intl.DisplayNames([lang || 'en', 'en'], { type: 'region' }).of(code);
        } catch (e) {
            return code;
        }
    }

    /** Look an address up in one parsed data file. */
    function match(data, ip) {
        const where = locate(ip);
        if (!where) return null;
        const route = findRoute(data.bgp, where.offset, where.family);
        const place = findPlace(data, where.offset);
        const row = findWhois(data.whois, where.offset);
        if (!route && !place && !row) return null;

        const result = {};
        if (route) {
            const names = data.asns[route.asn] || ['', '', ''];
            result.prefix = formatPrefix(where.family, where.shard, route.offset, route.length);
            result.asn = route.asn;
            result.asn_name = names[0];
            result.asn_org = names[1];
            result.asn_country = names[2];
        }
        if (place) {
            result.geoip = {
                country: place[0], country_name: countryName(place[0]), region_name: place[1],
                city: place[2], lat: place[3], lon: place[4], time_zone: data.zones[place[0]] || ''
            };
        }
        if (row) {
            result.whois = {
                rir: row[2], country: row[3], created: row[4], status: row[5],
                org_name: row[6] < 0 ? '' : data.holders[row[6]]
            };
        }
        return result;
    }

    function load(path) {
        if (!cache.has(path)) {
            const request = fetch(BASE + path).then(response => {
                if (response.status === 404) return null;
                if (!response.ok) throw new Error('HTTP ' + response.status);
                return response.json();
            });
            request.catch(() => cache.delete(path));      // let the next search try again
            cache.set(path, request);
        }
        return cache.get(path);
    }

    function asnFile(asn) {
        const start = Math.floor(asn / ASN_BLOCK) * ASN_BLOCK;
        return start + '-' + (start + ASN_BLOCK - 1);
    }

    async function lookup(ip) {
        const where = locate(ip);
        if (!where) throw new Error('Invalid IP address');
        const data = await load('/' + where.family.folder + '/' + where.name + '.json');
        return data && match(data, ip);
    }

    async function lookupAsn(asn) {
        const data = await load('/asn/' + asnFile(asn) + '.json');
        return (data && data.asns[String(asn)]) || null;
    }

    async function transfers(type, value) {
        let path;
        if (type === 'asn') {
            path = 'asn/' + asnFile(Number(value));
        } else {
            const where = locate(value);
            if (!where) return [];
            path = where.family.folder + '/' + where.name;
        }
        const data = await load('/transfers/' + path + '.json');
        return data ? data.transfers : [];
    }

    /** Date of the data, for pages that show it. */
    async function updated() {
        const info = await load('/ip-data-info.json');
        return info && info.updated;
    }

    return { lookup, lookupAsn, transfers, updated, match, locate, load, formatPrefix, asnFile };
});
