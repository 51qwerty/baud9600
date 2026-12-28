const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const ip = require('../files/assets/js/tools/ip-data.js');

// Build a small data set with the real script, then read it with the real page code.
const out = fs.mkdtempSync(path.join(os.tmpdir(), 'ip-data-'));
execFileSync('python3', [path.join(__dirname, 'build_bgp_data_fixture.py'), out], { stdio: 'pipe' });
test.after(() => fs.rmSync(out, { recursive: true, force: true }));
global.fetch = async url => {
    const file = path.join(out, 'data', url.replace(/^\/data\//, ''));
    if (!fs.existsSync(file)) return { status: 404, ok: false };
    return { status: 200, ok: true, json: async () => JSON.parse(fs.readFileSync(file, 'utf8')) };
};

test('IPv4 picks the most specific route and joins names, place and registry', async () => {
    const r = await ip.lookup('8.8.8.8');
    assert.equal(r.prefix, '8.8.8.0/24');
    assert.equal(r.asn, 15169);
    assert.equal(r.asn_name, 'GOOGLE');
    assert.equal(r.asn_org, 'Google LLC');
    assert.deepEqual([r.geoip.country, r.geoip.country_name, r.geoip.city, r.geoip.lat, r.geoip.lon],
        ['US', 'United States', 'Mountain View', 37.422, -122.085]);
    assert.deepEqual(r.whois, { rir: 'ARIN', country: 'US', created: '2023-12-28', status: 'allocated', org_name: 'Google LLC' });
    // Outside the /24 the covering /9 applies again
    assert.equal((await ip.lookup('8.8.9.1')).prefix, '8.0.0.0/9');
    assert.equal((await ip.lookup('8.8.7.255')).asn, 3356);
});

test('neighbouring IPv6 prefixes do not bleed into each other', async () => {
    assert.equal((await ip.lookup('2606:4700:10::')).asn, 13335);
    assert.equal((await ip.lookup('2606:4700:f:ffff:ffff:ffff:ffff:ffff')).asn, 64000);
    assert.equal((await ip.lookup('2606:4700:10::')).prefix, '2606:4700:10::/48');
    assert.equal((await ip.lookup('::ffff:8.8.8.8')).asn, 15169);
});

test('noise is left out: rare routes, private ASNs, second origins', async () => {
    assert.equal(await ip.lookup('8.200.0.1'), null);
    assert.equal((await ip.lookup('1.1.1.1')).asn, 13335);
});

test('a prefix shorter than a /8 is found in every file it covers', async () => {
    const r = await ip.lookup('13.1.2.3');
    assert.equal(r.prefix, '12.0.0.0/6');
    assert.equal(r.asn, 7018);
});

test('ASNs, transfers and addresses with no data', async () => {
    const asn = await ip.lookupAsn(15169);
    assert.equal(asn.name, 'GOOGLE');
    assert.equal(asn.whois.created, '2000-03-30');
    assert.equal(await ip.lookupAsn(4200000001), null);
    assert.equal(await ip.lookup('192.168.1.1'), null);
    assert.equal((await ip.transfers('ipv4', '8.8.8.8')).length, 1);      // logged by two registries
    assert.equal((await ip.transfers('asn', 15169)).length, 0);
    await assert.rejects(() => ip.lookup('1.2.3'), /Invalid/);
});
