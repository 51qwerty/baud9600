/* IPv4 Subnet Calculator */
(function () {
'use strict';

const maskOf = function (bits) { return bits === 0 ? 0 : (0xffffffff << (32 - bits)) >>> 0; };
const toIp = function (n) { return [n >>> 24, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.'); };

function prefixOfMask(mask) {
    for (let bits = 0; bits <= 32; bits++) if (maskOf(bits) === mask) return bits;
    return null;
}

/** Split "10.0.0.5", "10.0.0.5/24" or "10.0.0.5 255.255.255.0". prefix is null when absent. */
function parseInput(text, parseIPv4) {
    const m = /^([\d.]+)(?:\s*\/\s*|\s+)?([\d.]*)$/.exec(text.trim());
    const ip = m && parseIPv4(m[1]);
    if (!m || ip === null) return { error: 'Enter an IPv4 address such as 192.168.0.1 or 192.168.0.1/24.' };
    if (!m[2]) return /\/\s*$/.test(text) ? { error: 'Add a prefix length from 0 to 32 after the slash.' } : { ip: ip, prefix: null };
    if (m[2].includes('.')) {
        const mask = parseIPv4(m[2]);
        const bits = mask === null ? null : prefixOfMask(mask);
        return bits === null ? { error: 'The subnet mask is not valid.' } : { ip: ip, prefix: bits };
    }
    const bits = Number(m[2]);
    return bits > 32 ? { error: 'The prefix length must be from 0 to 32.' } : { ip: ip, prefix: bits };
}

function subnet(ip, prefix) {
    const mask = maskOf(prefix);
    const wildcard = ~mask >>> 0;
    const network = (ip & mask) >>> 0;
    const last = (network | wildcard) >>> 0;
    const small = prefix >= 31; // RFC 3021: both /31 addresses are usable; a /32 is a single host
    return {
        cidr: toIp(ip) + '/' + prefix,
        wildcardMask: toIp(wildcard),
        numHostsPerSubnet: small ? wildcard + 1 : wildcard - 1,
        subnetAddress: toIp(network),
        minHostAddress: toIp(small ? network : network + 1),
        maxHostAddress: toIp(small ? last : last - 1),
        broadcastAddress: small ? null : toIp(last)
    };
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { parseInput: parseInput, subnet: subnet, prefixOfMask: prefixOfMask };
    return;
}

const $ = function (id) { return document.getElementById(id); };
const ipField = $('ipaddress');
const maskField = $('subnetmask');

// The page lists /8 to /32; offer every prefix so a typed /0 to /7 can be shown too.
maskField.textContent = '';
for (let bits = 0; bits <= 32; bits++) {
    maskField.add(new Option(toIp(maskOf(bits)) + ' (/' + bits + ')', toIp(maskOf(bits)), bits === 24, bits === 24));
}

// Choosing a mask overrides a prefix typed with the address.
maskField.addEventListener('change', function () {
    ipField.value = ipField.value.trim().split(/[\s/]/)[0];
});

AutoCalc.bind({
    fields: ['ipaddress', 'subnetmask'],
    results: ['subnetResults'],
    run: function () {
        const input = parseInput(ipField.value, AutoCalc.parseIPv4);
        if (input.error) throw AutoCalc.error(input.error, 'ipaddress');
        if (input.prefix !== null) maskField.value = toIp(maskOf(input.prefix));
        const r = subnet(input.ip, prefixOfMask(AutoCalc.parseIPv4(maskField.value)));
        $('cidrResult').textContent = r.cidr;
        $('wildcardmaskResult').textContent = r.wildcardMask;
        $('hostspersubnetResult').textContent = r.numHostsPerSubnet.toLocaleString('en-US');
        $('subnetaddressResult').textContent = r.subnetAddress;
        $('hostrangeminResult').textContent = r.minHostAddress;
        $('hostrangemaxResult').textContent = r.maxHostAddress;
        $('broadcastaddressResult').textContent = r.broadcastAddress || '-';
    }
});
})();
