const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const bgp = require('../files/assets/js/tools/bgp-routes.js');

// Build a small data set with the real script, then read it with the real page code.
const out = fs.mkdtempSync(path.join(os.tmpdir(), 'bgp-routes-'));
execFileSync('python3', [path.join(__dirname, 'build_bgp_routes_fixture.py'), out], { stdio: 'pipe' });
test.after(() => fs.rmSync(out, { recursive: true, force: true }));
global.fetch = async url => {
    const file = path.join(out, 'data', url.replace(/^\/data\//, ''));
    if (!fs.existsSync(file)) return { status: 404, ok: false };
    return { status: 200, ok: true, json: async () => JSON.parse(fs.readFileSync(file, 'utf8')) };
};
const prefixes = result => [...new Set(result.routes.map(r => r.prefix))];

test('an address gives the most specific prefix, as each peer sees it', async () => {
    const { updated, routes } = await bgp.lookup('ipv4', '8.8.8.8');
    assert.equal(updated, '2026-12-28 12:00 UTC');
    assert.equal(routes.length, 5);
    assert.deepEqual(routes[0], {
        prefix: '8.8.8.0/24', origin_as: 15169, as_path: [7018, 3356, 3356, 15169],
        next_hop: '192.0.2.1', peer: 'AS7018', communities: ['7018:5000', '7018:37232']
    });
    assert.deepEqual(routes[1].as_path, [2914, 15169]);
});

test('a route that one peer sees is left out, so the covering prefix answers', async () => {
    assert.deepEqual(prefixes(await bgp.lookup('ipv4', '8.8.9.9')), ['8.0.0.0/9']);
});

test('a CIDR search finds that block or the one around it', async () => {
    assert.deepEqual(prefixes(await bgp.lookup('ipv4', '8.8.8.0', 24)), ['8.8.8.0/24']);
    assert.deepEqual(prefixes(await bgp.lookup('ipv4', '8.8.8.0', 23)), ['8.0.0.0/9']);
    assert.deepEqual(prefixes(await bgp.lookup('ipv4', '8.0.0.0', 8)), []);
});

test('IPv6 returns only the matching prefix', async () => {
    const { routes } = await bgp.lookup('ipv6', '2606:4700:4700::1111');
    assert.deepEqual([routes[0].prefix, routes[0].origin_as, routes.length], ['2606:4700:4700::/48', 13335, 5]);
});

test('an ASN lists its IPv4 and IPv6 prefixes', async () => {
    const result = await bgp.lookup('asn', 15169);
    assert.deepEqual(prefixes(result), ['8.8.8.0/24', '2001:4860::/32']);
    assert.equal(result.routes.length, 10);
    assert.equal((await bgp.lookup('asn', 65000)).routes.length, 0);
    assert.equal((await bgp.lookup('ipv4', '10.0.0.1')).routes.length, 0);
});
