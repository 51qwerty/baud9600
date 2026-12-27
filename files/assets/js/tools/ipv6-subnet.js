/* IPv6 Subnet Calculator */
(function () {
'use strict';

const ALL = (1n << 128n) - 1n;

/** Parse an IPv6 address (including ::ffff:1.2.3.4 form) to a BigInt, or null. */
function parseAddress(text) {
    let s = text.trim().toLowerCase();
    const v4 = /^(.*:)(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(s);
    if (v4) {
        const p = v4.slice(2).map(Number);
        if (p.some(function (n) { return n > 255; })) return null;
        s = v4[1] + (p[0] * 256 + p[1]).toString(16) + ':' + (p[2] * 256 + p[3]).toString(16);
    }
    const halves = s.split('::');
    if (halves.length > 2) return null;
    const left = halves[0] ? halves[0].split(':') : [];
    const right = halves.length === 2 && halves[1] ? halves[1].split(':') : [];
    const missing = 8 - left.length - right.length;
    if (halves.length === 2 ? missing < 1 : missing !== 0) return null;
    const groups = left.concat(Array(missing).fill('0'), right);
    if (!groups.every(function (g) { return /^[0-9a-f]{1,4}$/.test(g); })) return null;
    return groups.reduce(function (n, g) { return (n << 16n) | BigInt('0x' + g); }, 0n);
}

function hextets(n) {
    const out = [];
    for (let i = 7n; i >= 0n; i--) out.push(Number((n >> (i * 16n)) & 0xffffn));
    return out;
}

/** RFC 5952 text form: lowercase, no leading zeros, longest run of 2+ zero groups as "::". */
function format(n) {
    const h = hextets(n);
    let start = -1, length = 1;
    for (let i = 0; i < 8; i++) {
        let j = i;
        while (j < 8 && h[j] === 0) j++;
        if (j - i > length) { start = i; length = j - i; }
        if (j > i) i = j;
    }
    const hex = h.map(function (x) { return x.toString(16); });
    if (start < 0) return hex.join(':');
    return hex.slice(0, start).join(':') + '::' + hex.slice(start + length).join(':');
}

function network(n, prefix) {
    const hostMask = (1n << BigInt(128 - prefix)) - 1n;
    return { first: n & (ALL ^ hostMask), last: n | hostMask };
}

const inside = function (n, base, prefix) {
    return (n >> BigInt(128 - prefix)) === (parseAddress(base) >> BigInt(128 - prefix));
};

const TYPES = [
    ['::', 128, 'Unspecified'],
    ['::1', 128, 'Loopback'],
    ['::ffff:0:0', 96, 'IPv4-mapped'],
    ['64:ff9b::', 96, 'NAT64 (well-known prefix)'],
    ['100::', 64, 'Discard-only'],
    ['2001:db8::', 32, 'Documentation'],
    ['3fff::', 20, 'Documentation'],
    ['2001::', 32, 'Teredo'],
    ['2002::', 16, '6to4'],
    ['fc00::', 7, 'Unique Local Unicast (ULA)'],
    ['fe80::', 10, 'Link-Local Unicast'],
    ['fec0::', 10, 'Site-Local (deprecated)'],
    ['ff00::', 8, 'Multicast'],
    ['2000::', 3, 'Global Unicast']
];

function addressType(n) {
    const hit = TYPES.find(function (t) { return inside(n, t[0], t[1]); });
    return hit ? hit[2] : 'Other / Reserved';
}

const SCOPES = { 1: 'Interface-Local', 2: 'Link-Local', 3: 'Realm-Local', 4: 'Admin-Local', 5: 'Site-Local', 8: 'Organization-Local', 14: 'Global' };

/** RFC 4291 section 2.7: ff | flags (0RPT) | scope. */
function multicast(n) {
    const top = hextets(n)[0];
    if (top >> 8 !== 0xff) return null;
    const flags = (top >> 4) & 15;
    return {
        scope: SCOPES[top & 15] || 'Reserved or unassigned',
        flags: [flags & 1 ? 'Transient' : 'Permanent (well-known)',
                flags & 2 ? 'Prefix-based' : 'Not prefix-based',
                flags & 4 ? 'Rendezvous Point embedded' : 'No Rendezvous Point'].join(', ')
    };
}

function countText(bits) {
    const n = (1n << BigInt(bits)).toLocaleString('en-US');
    return bits < 10 ? n : n + ' (2^' + bits + ')';
}

function parseInput(text) {
    const m = /^([^/\s]+)\s*(?:\/\s*(\d*))?$/.exec(text.trim());
    const address = m && parseAddress(m[1]);
    if (!m || address === null) return { error: 'Enter an IPv6 address and prefix, such as 2001:db8::1/64.' };
    if (!m[2]) return { error: 'Add a prefix length from 0 to 128, such as /64.' };
    const prefix = Number(m[2]);
    if (prefix > 128) return { error: 'The prefix length must be from 0 to 128.' };
    return { address: address, prefix: prefix };
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseAddress: parseAddress, format: format, network: network, addressType: addressType, multicast: multicast, countText: countText, parseInput: parseInput };
    return;
}

const set = function (id, text) { document.getElementById(id).textContent = text; };

AutoCalc.bind({
    fields: ['ipaddress'],
    results: ['ipv6Results'],
    run: function () {
        const input = parseInput(document.getElementById('ipaddress').value);
        if (input.error) throw AutoCalc.error(input.error, 'ipaddress');
        const prefix = input.prefix;
        const net = network(input.address, prefix);
        const hostBits = 128 - prefix;
        const mc = multicast(input.address);

        set('ipAddress', format(input.address) + '/' + prefix);
        set('ipType', addressType(input.address));
        set('network', format(net.first) + '/' + prefix);
        set('prefixLength', '/' + prefix);
        set('prefixAddress', format(net.first));
        set('addressRange', format(net.first) + ' — ' + format(net.last));
        set('totalNumofAddress', countText(hostBits));
        document.getElementById('num64Row').style.display = prefix < 64 ? 'flex' : 'none';
        if (prefix < 64) set('num64Subnets', countText(64 - prefix));

        const host = input.address & (net.first ^ net.last);
        const bits = hostBits ? host.toString(2).padStart(hostBits, '0') : '';
        set('binaryID', bits.replace(/\B(?=(.{16})+$)/g, ' ') || '-');
        set('ipv6Type', mc ? 'Multicast (' + mc.scope + ' scope)' : '-');
        set('multicastFlagsSet', mc ? mc.flags : '-');
        set('ipBreakdown', hextets(input.address).map(function (h, i) {
            return (i + 1) + ': ' + h.toString(16).toUpperCase().padStart(4, '0');
        }).join(' | '));
    }
});
})();
