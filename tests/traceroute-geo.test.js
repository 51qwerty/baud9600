// Run with: node --test tests/*.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const path = require('node:path');
const { lookupIn, unpack } = require('../files/assets/js/tools/traceroute-geo.js');

// Builds octet 8 with scripts/build_geoip.py from a few rows in DB-IP's own CSV layout,
// so the script and the page are tested against each other.
const PYTHON = `
import json, sys
sys.path.insert(0, sys.argv[1])
import build_geoip as b
city = [
    ["0.0.0.0", "8.8.7.255", "NA", "US", "Colorado", "Denver (Downtown)", "39.7392", "-104.99"],
    ["8.8.8.0", "8.8.8.255", "NA", "US", "California", "Mountain View", "37.4229", "-122.0842"],
    ["8.8.9.0", "8.8.9.255", "ZZ", "ZZ", "", "", "0", "0"],
    ["8.8.11.0", "9.255.255.255", "EU", "DE", "Hesse", "Frankfurt am Main", "50.1109", "8.6821"],
]
asn = [["8.8.8.0", "8.8.8.255", "15169", "Google LLC"]]
def rows(source, convert):
    return ((b.ip_number(r[0]), b.ip_number(r[1]), convert(r)) for r in source)
g = b.build_tables(rows(city, b.location), 1, "City")[8]
a = b.build_tables(rows(asn, b.network), 1, "ASN")[8]
print(json.dumps({"geo": g.ranges(), "asn": a.ranges(), "locations": list(g.values), "networks": list(a.values)}))
`;
const output = execFileSync('python3', ['-c', PYTHON, path.join(__dirname, '../scripts')], { encoding: 'utf8' });
const data = unpack(JSON.parse(output.trim().split('\n').pop()));

test('finds the location and network of an address', () => {
    assert.deepEqual(lookupIn(data, '8.8.8.8'), {
        countryCode: 'US', country: 'United States', regionName: 'California', city: 'Mountain View',
        lat: 37.42, lon: -122.08, isp: 'Google LLC', as: 'AS15169' });
});

test('range edges, ranges that span octets, and district names', () => {
    assert.equal(lookupIn(data, '8.0.0.0').city, 'Denver');
    assert.equal(lookupIn(data, '8.8.7.255').city, 'Denver');
    assert.equal(lookupIn(data, '8.8.8.0').city, 'Mountain View');
    assert.equal(lookupIn(data, '8.8.8.255').as, 'AS15169');
    assert.equal(lookupIn(data, '8.255.255.255').country, 'Germany');
    assert.equal(lookupIn(data, '8.8.11.0').isp, undefined);
});

test('reserved addresses and gaps have no location', () => {
    assert.equal(lookupIn(data, '8.8.9.1'), null);
    assert.equal(lookupIn(data, '8.8.10.1'), null);
});
