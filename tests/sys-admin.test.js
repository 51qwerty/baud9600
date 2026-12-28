const test = require('node:test');
const assert = require('node:assert/strict');
const load = name => require('../files/assets/js/tools/' + name + '.js');
const cron = load('cron-expression-builder');
const ssl = load('ssl-certificate-decoder');
const syslog = load('syslog-priority-calculator');
const { buildTopology } = load('linux-namespace-visualizer');

const EC_CERT = `-----BEGIN CERTIFICATE-----
MIICdjCCAhygAwIBAgIUf16N+AUSpdKlvowGbg+bcM8KHzYwCgYIKoZIzj0EAwIw
ODELMAkGA1UEBhMCVVMxEDAOBgNVBAoMB0V4YW1wbGUxFzAVBgNVBAMMDmVjLmV4
YW1wbGUuY29tMCAXDTI2MTIyODExMTUwMFoYDzIxMjYxMjA0MTExNTAwWjA4MQsw
CQYDVQQGEwJVUzEQMA4GA1UECgwHRXhhbXBsZTEXMBUGA1UEAwwOZWMuZXhhbXBs
ZS5jb20wWTATBgcqhkjOPQIBBggqhkjOPQMBBwNCAAR5SaICIB7cYqcl2yZhnFIf
9KyVhITzF4AHMErYRu4eP7yUO4WFNJrzh0X3/PlKZnX3K8PAz8HPp0DnJpsb+PBm
o4IBADCB/TAdBgNVHQ4EFgQUYjDWbrncof5D7Nx5gY8ZXkpeCCQwHwYDVR0jBBgw
FoAUYjDWbrncof5D7Nx5gY8ZXkpeCCQwTwYDVR0RBEgwRoIOZWMuZXhhbXBsZS5j
b22CDSouZXhhbXBsZS5jb22HBMAAAgGHECABDbgAAAAAAAAAAAAAAAGBDWFAZXhh
bXBsZS5jb20wDAYDVR0TAQH/BAIwADBcBggrBgEFBQcBAQRQME4wIwYIKwYBBQUH
MAGGF2h0dHA6Ly9vY3NwLmV4YW1wbGUuY29tMCcGCCsGAQUFBzAChhtodHRwOi8v
Y2EuZXhhbXBsZS5jb20vaS5jcnQwCgYIKoZIzj0EAwIDSAAwRQIhAORWim9voDF+
hx9vCNLMIQWtnV6ta+UGmNHpRnZzARWeAiBIn2C1Z+BXjS2zVBk305S9YU5CYs3a
IfZqOBRLliYQxg==
-----END CERTIFICATE-----`;

const day = d => [d.getFullYear(), d.getMonth() + 1, d.getDate()].join('-');
const runs = (text, n = 3) => cron.nextRuns(cron.parse(text).fields, n, new Date(2027, 0, 10, 10, 0)); // a Sunday

test('cron honours the day fields', () => {
    assert.deepEqual(runs('0 0 1 * *').map(day), ['2027-2-1', '2027-3-1', '2027-4-1']);
    assert.deepEqual(runs('0 0 * * SUN').map(day), ['2027-1-17', '2027-1-24', '2027-1-31']);
    assert.deepEqual(runs('0 0 * * 7'), runs('0 0 * * 0'));
    assert.deepEqual(runs('0 0 13 * FRI').map(day), ['2027-1-13', '2027-1-15', '2027-1-22']); // either matches
    assert.deepEqual(runs('0 0 29 2 *', 2).map(day), ['2028-2-29', '2032-2-29']);
    assert.deepEqual(runs('30 23 L * *').map(day), ['2027-1-31', '2027-2-28', '2027-3-31']);
    assert.deepEqual(runs('0 0 31 2 *'), []);
    assert.deepEqual(runs('*/25 10 * * *').map(d => d.getMinutes()), [25, 50, 0]);
    assert.deepEqual(runs('@monthly'), runs('0 0 1 JAN-DEC *'));
});

test('cron explains and rejects', () => {
    const says = text => cron.parse(text).fields.map(cron.explain);
    assert.deepEqual(says('*/5 9-17 1,15 JAN 1-5 /bin/backup'), ['Every 5 minutes', '9 to 17', '1, 15', 'January', 'Monday to Friday']);
    assert.equal(says('0 0 * * 5-7')[4], 'Friday to Sunday');
    for (const bad of ['60 * * * *', '* * * *', '*/0 * * * *', '5-1 * * * *', '* * * FOO *', '* * 0 * *', '1- * * * *', '<b> * * * *', '@never']) {
        assert.throws(() => cron.parse(bad), undefined, bad);
    }
});

test('certificates: RSA root and elliptic curve leaf', async () => {
    const { certs, unreadable } = ssl.decodePem(ssl.SAMPLE + '\n' + EC_CERT, new Date('2030-01-01'));
    assert.equal(unreadable, 0);
    const [rsa, ec] = certs;
    assert.deepEqual([rsa.subject, rsa.keyInfo, rsa.signature, rsa.isCA, rsa.notAfter], ['ISRG Root X1', 'RSA 4096 bit', 'SHA-256 with RSA', true, '2035-06-04T11:04:38.000Z']);
    assert.deepEqual([ec.subject, ec.keyInfo, ec.signature, ec.isCA], ['ec.example.com', 'EC P-256', 'ECDSA with SHA-256', false]);
    assert.deepEqual(ec.sans, ['DNS: ec.example.com', 'DNS: *.example.com', 'IP: 192.0.2.1', 'IP: 2001:db8::1', 'Email: a@example.com']);
    assert.equal(ec.ocspUrl, 'http://ocsp.example.com');
    // The fingerprint openssl prints for the same file
    assert.equal(await ssl.fingerprint(ec.der), '27:48:E8:60:68:C3:7E:14:51:39:77:80:B7:F5:40:98:7F:5B:C2:26:1F:04:88:25:15:C1:1F:6C:4A:BD:0B:69');
    assert.equal(ssl.decodePem(EC_CERT.replace('MIICdjCC', 'MIICdjCD')).unreadable, 1);
    assert.equal(ssl.decodePem('hello').certs.length, 0);
});

test('syslog priority', () => {
    assert.deepEqual(syslog.decodePri('<165>'), { pri: 165, facility: 20, severity: 5 });
    assert.equal(syslog.decodePri('192'), null);
    assert.equal(syslog.decodePri(''), null);
});

test('namespaces: veth ends are matched across namespaces', () => {
    const link = '1: lo: <UP>\n3: br0: <UP>\n5: veth0@if4: <UP> master br0\n    link/ether 00:00:00:00:00:01 link-netnsid 0\n6: eth0.10@eth0: <UP>\n2: eth0: <UP>';
    const lone = buildTopology('red (id: 0)', link, '');
    const pair = lone.links.find(l => l.type === 'veth-pair');
    assert.deepEqual([pair.from, pair.to], ['root/veth0', 'red/#4']); // the missing end used to break the diagram
    assert.ok(lone.links.some(l => l.from === 'root/veth0' && l.to === 'root/br0'));
    assert.ok(lone.links.some(l => l.type === 'parent'));
    const full = buildTopology('red (id: 0)', link + '\nnetns: red\n4: eth0@if5: <UP>\n    link/ether 00:00:00:00:00:02 link-netnsid 0', '');
    assert.deepEqual(full.links.filter(l => l.type === 'veth-pair').map(l => [l.from, l.to]), [['root/veth0', 'red/eth0']]);
    const ids = new Set(full.interfaces.map(i => i.key).concat(full.namespaces.map(n => 'ns:' + n)));
    assert.ok(full.links.every(l => ids.has(l.from) && ids.has(l.to)));
});
