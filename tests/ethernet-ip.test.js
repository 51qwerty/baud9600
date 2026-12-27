// Run with: node --test tests/*.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const { parseIPv4 } = require('../files/assets/js/auto-calc.js');
const v4 = require('../files/assets/js/tools/ipv4-subnet.js');
const v6 = require('../files/assets/js/tools/ipv6-subnet.js');

const sub4 = text => {
    const i = v4.parseInput(text, parseIPv4);
    assert.equal(i.error, undefined, text);
    return v4.subnet(i.ip, i.prefix);
};
const range6 = text => {
    const i = v6.parseInput(text);
    assert.equal(i.error, undefined, text);
    const n = v6.network(i.address, i.prefix);
    return [v6.format(n.first), v6.format(n.last)];
};

test('IPv4 subnets match known answers', () => {
    assert.deepEqual(sub4('192.168.1.1/24'), {
        cidr: '192.168.1.1/24', wildcardMask: '0.0.0.255', numHostsPerSubnet: 254, subnetAddress: '192.168.1.0',
        minHostAddress: '192.168.1.1', maxHostAddress: '192.168.1.254', broadcastAddress: '192.168.1.255' });
    assert.equal(sub4('172.16.99.5 255.255.240.0').subnetAddress, '172.16.96.0');
    assert.equal(sub4('255.255.255.255/8').subnetAddress, '255.0.0.0');
    assert.equal(sub4('1.2.3.4/0').numHostsPerSubnet, 4294967294);
});

test('IPv4 /31 and /32 follow RFC 3021', () => {
    const p2p = sub4('10.0.0.5/31');
    assert.deepEqual([p2p.numHostsPerSubnet, p2p.minHostAddress, p2p.maxHostAddress, p2p.broadcastAddress], [2, '10.0.0.4', '10.0.0.5', null]);
    const host = sub4('10.0.0.5/32');
    assert.deepEqual([host.numHostsPerSubnet, host.minHostAddress, host.maxHostAddress], [1, '10.0.0.5', '10.0.0.5']);
});

test('IPv4 input errors', () => {
    for (const bad of ['', '10.0.0', '10.0.0.256', '10.0.0.1/33', '10.0.0.1/', '10.0.0.1 255.0.255.0', 'abc']) {
        assert.ok(v4.parseInput(bad, parseIPv4).error, bad);
    }
    assert.equal(v4.parseInput('0.0.0.0', parseIPv4).ip, 0);
});

test('IPv6 ranges at every kind of boundary', () => {
    assert.deepEqual(range6('2001:db8::1/64'), ['2001:db8::', '2001:db8::ffff:ffff:ffff:ffff']);
    assert.deepEqual(range6('2001:db8:ffff::/33'), ['2001:db8:8000::', '2001:db8:ffff:ffff:ffff:ffff:ffff:ffff']);
    assert.deepEqual(range6('2001:db8:abcd:1234::1/53'), ['2001:db8:abcd:1000::', '2001:db8:abcd:17ff:ffff:ffff:ffff:ffff']);
    assert.deepEqual(range6('2001:db8::1/127'), ['2001:db8::', '2001:db8::1']);
    assert.deepEqual(range6('::/0'), ['::', 'ffff:ffff:ffff:ffff:ffff:ffff:ffff:ffff']);
});

test('IPv6 networks agree with Node BlockList for all prefixes', () => {
    const { BlockList } = require('node:net');
    const address = '2001:db8:a5a5:5a5a:c3c3:3c3c:9696:6969';
    for (let p = 1; p <= 128; p++) {
        const [first, last] = range6(address + '/' + p);
        const list = new BlockList();
        list.addSubnet(address, p, 'ipv6');
        assert.ok(list.check(first, 'ipv6') && list.check(last, 'ipv6'), '/' + p);
        const n = v6.network(v6.parseAddress(address), p);
        assert.equal(n.last - n.first + 1n, 1n << BigInt(128 - p));
    }
});

test('IPv6 text form follows RFC 5952', () => {
    const f = s => v6.format(v6.parseAddress(s));
    assert.equal(f('2001:0DB8:0:0:1:0:0:1'), '2001:db8::1:0:0:1');
    assert.equal(f('2001:db8:0:1:1:1:1:1'), '2001:db8:0:1:1:1:1:1');
    assert.equal(f('0:0:0:0:0:0:0:0'), '::');
    assert.equal(f('1:0:0:0:0:0:0:0'), '1::');
    assert.equal(f('::ffff:1.2.3.4'), '::ffff:102:304');
    for (const bad of ['1::2::3', '1:2:3', '12345::', '1:2:3:4:5:6:7:8:9', ':::', '1:2:3:4:5:6:7::8', '::1.2.3.256']) {
        assert.equal(v6.parseAddress(bad), null, bad);
    }
});

test('IPv6 address types', () => {
    const t = s => v6.addressType(v6.parseAddress(s));
    assert.equal(t('2001:db8::1'), 'Documentation');
    assert.equal(t('3fff:abc::1'), 'Documentation');
    assert.equal(t('2606:4700::1111'), 'Global Unicast');
    assert.equal(t('3001::1'), 'Global Unicast');
    assert.equal(t('febf::1'), 'Link-Local Unicast');
    assert.equal(t('fd00::1'), 'Unique Local Unicast (ULA)');
    assert.equal(t('::1'), 'Loopback');
    assert.equal(t('ff02::1'), 'Multicast');
    assert.deepEqual(v6.multicast(v6.parseAddress('ff02::1')).scope, 'Link-Local');
    assert.match(v6.multicast(v6.parseAddress('ff3e::1')).flags, /^Transient, Prefix-based/);
});
