// Run with: node --test tests/*.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const tool = name => require('../files/assets/js/tools/' + name + '.js');
const near = (actual, expected, tolerance = 0.005) =>
    assert.ok(Math.abs(actual - expected) <= Math.abs(expected) * tolerance, `${actual} is not close to ${expected}`);

test('BDP: 100 Mbps at 50 ms is 625 KB', () => {
    const { bdpBytes, fmtBytes } = tool('buffer-bloat');
    assert.equal(bdpBytes(100, 50), 625000);
    assert.equal(fmtBytes(625000), '625.0 KB');
});

test('Transfer times are rounded and carried', () => {
    const { formatDuration } = tool('file-transfer');
    assert.equal(formatDuration(0.8), '00:00:00.8');
    assert.equal(formatDuration(59.9996), '00:01:00');
    assert.equal(formatDuration(10), '00:00:10');
    assert.equal(formatDuration(3599.7), '01:00:00');
    assert.equal(formatDuration(80000), '22:13:20');
    assert.equal(formatDuration(90061), '1 day 01:01:01');
    assert.equal(formatDuration(0.0000008), 'less than 1 millisecond');
});

test('Gigabit Ethernet carries about 941 Mbps of TCP data', () => {
    const { ethernetThroughput } = tool('max-ethernet-throughput');
    const full = ethernetThroughput(1000, 16777216, 1, 1500);
    assert.deepEqual([full.dataBytes, full.wireBytes, full.limitedByWindow], [1448, 1538, false]);
    near(full.bps, 941.48e6, 0.0001);
    near(ethernetThroughput(1000, 65536, 1, 1500).bps, 524.288e6, 0.0001);
    assert.equal(ethernetThroughput(1000, 65536, 0, 1500).limitedByWindow, false);
});

test('HTTP models keep bits and bytes apart', () => {
    const { calcH2, calcH3, fasterOf } = tool('http2-http3');
    const clean = { rttMs: 80, lossFrac: 0, bwBps: 10e6, streams: 6, pageBytes: 500 * 1024 };
    near(calcH2(clean).transferMs, 409.6);
    near(calcH2(clean).totalMs, 569.6);
    near(calcH3(clean).totalMs, 489.6);
    assert.equal(fasterOf(calcH2(clean), calcH3(clean)), 'h3');
    near(calcH2({ ...clean, lossFrac: 0.01 }).throughputMbps, 1.46);
});

test('Congestion control matches RFC 9438 table 1', () => {
    const { compareAlgorithms } = tool('congestion-control');
    const segments = bps => bps / (1460 * 8) * 0.1; // average window at 0.1 s RTT
    for (const [loss, reno, cubic] of [[1e-2, 12, 12], [1e-3, 38, 38], [1e-4, 120, 187], [1e-6, 1200, 5926]]) {
        const r = compareAlgorithms(100, loss * 100, 1e6);
        near(segments(r.Reno), reno, 0.01);
        near(segments(r.CUBIC), cubic, 0.01);
    }
    near(compareAlgorithms(100, 0.1, 100).Reno, 4.43e6);
    near(compareAlgorithms(100, 0.1, 100).BBR, 99.9e6);
    assert.deepEqual(compareAlgorithms(100, 0, 100), { CUBIC: 1e8, BBR: 1e8, Reno: 1e8 });
});

test('NIC settings stay within the hardware', () => {
    const { nicSettings } = tool('nic-ring-buffer');
    assert.deepEqual(nicSettings(10, 8, 'rpc', 50), { needed: 42, ring: 256, queues: 8, cpuList: '0-7' });
    assert.equal(nicSettings(1, 4, 'rpc', 50).cpuList, '0-3'); // not 1-4: there is no CPU 4
    assert.equal(nicSettings(1, 8, 'rpc', 50).cpuList, '1-4');
    assert.equal(nicSettings(1, 1, 'rpc', 50).cpuList, '0');
    assert.equal(nicSettings(10, 8, 'pps', 50).ring, 1024);
    assert.equal(nicSettings(100, 64, 'pps', 1000).ring, 4096);
});
