// Run with: node --test tests/*.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const vm = require('node:vm');
const { spawn } = require('node:child_process');
const Walk = require('../files/assets/js/tools/wifi-walk-survey.js');
const recorders = path.join(__dirname, '../files/assets/recorders/');
const HEADING = 'time_ms,signal_dbm,noise_dbm,channel,band\n';
const walk = points => ({ points: points.map(([x, y, t, type]) => ({ x, y, t, type })) });
const reading = (t, signal, channel = 36) => ({ t, signal, noise: null, channel, band: '5' });

test('Readings are spread along each line by time', () => {
    const route = walk([[0, 0, 0, 'start'], [100, 0, 4000, 'turn'], [100, 50, 6000, 'stop']]);
    const { placed, gaps } = Walk.placeReadings(route, [reading(-1, -40), reading(1000, -50), reading(2000, -51), reading(4000, -52), reading(5000, -53), reading(6001, -54)]);
    assert.deepEqual(placed.map(p => [p.x, p.y, p.signal]), [[25, 0, -50], [50, 0, -51], [100, 0, -52], [100, 25, -53]]);
    assert.deepEqual(gaps, []);
});

test('Time spent paused is left out', () => {
    const route = walk([[0, 0, 0, 'start'], [10, 0, 1000, 'pause'], [10, 0, 60000, 'resume'], [20, 0, 61000, 'stop']]);
    const { placed, gaps } = Walk.placeReadings(route, [reading(500, -50), reading(30000, -80), reading(60500, -60)]);
    assert.deepEqual(placed.map(p => p.x), [5, 15]);
    assert.deepEqual(gaps, []);
});

test('Gaps, lost connections and channel changes are reported', () => {
    const route = walk([[0, 0, 0, 'start'], [10, 0, 10000, 'stop']]);
    const result = Walk.placeReadings(route, [reading(500, -50), reading(1000, null, null), reading(9000, -60, 149)]);
    assert.deepEqual(result.gaps, [{ line: 1, seconds: 9 }]);
    assert.equal(result.disconnected, 1);
    assert.deepEqual(result.channels, ['36 (5 GHz)', '149 (5 GHz)']);
});

test('Quick repeats become one reading, and slow repeats do not', () => {
    const merged = Walk.mergeRepeats([0, 500, 1000, 1500, 2000, 2500].map(t => reading(t, -50)).concat(reading(3000, -51)));
    assert.deepEqual(merged.map(r => r.t), [750, 2250, 3000]);
});

test('Recordings are checked as they are read', () => {
    const readings = Walk.parseRecording(HEADING.replace('\n', '\r\n') + '2000,-60,-95,36,5\r\n1000,,,,\r\n3000,5,,,\r\n40');
    assert.deepEqual(readings.map(r => [r.t, r.signal, r.noise, r.channel]), [[1000, null, null, null], [2000, -60, -95, 36]]);
    assert.throws(() => Walk.parseRecording('{"surveyPoints":[]}'), /not a recording/);
    assert.throws(() => Walk.parseRecording(HEADING), /no readings/);
});

// Runs the macOS script with stand-ins for the parts of macOS that it uses
function runMacRecorder(wifi) {
    let saved = '';
    let sleeps = 0;
    const $ = text => ({
        dataUsingEncoding: () => text,
        writeToFileAtomicallyEncodingError: () => { saved = text; return true; }
    });
    $.NSHomeDirectory = () => '/Users/me';
    $.NSFileHandle = {
        fileHandleWithStandardOutput: { writeData() {} },
        fileHandleForWritingAtPath: () => ({ writeData: text => { saved += text; } })
    };
    $.NSThread = { sleepForTimeInterval() { if (++sleeps === 2) throw new Error('stop'); } };
    $.CWWiFiClient = { sharedWiFiClient: { interface: wifi } };
    assert.throws(() => vm.runInNewContext(fs.readFileSync(recorders + 'wifi-recorder-macos.js', 'utf8'),
        { $, ObjC: { import() {}, unwrap: value => value } }), /stop/);
    return saved;
}

test('The macOS script writes a recording this page can read', () => {
    const channel = { isNil: () => false, channelNumber: 149, channelBand: 2 };
    const on = Walk.parseRecording(runMacRecorder({ isNil: () => false, rssiValue: -57, noiseMeasurement: -92, wlanChannel: channel }));
    assert.equal(on.length, 2);
    assert.deepEqual({ ...on[0], t: 0 }, { t: 0, signal: -57, noise: -92, channel: 149, band: '5' });
    const off = Walk.parseRecording(runMacRecorder({ isNil: () => false, rssiValue: 0, noiseMeasurement: 0, wlanChannel: { isNil: () => true } }));
    assert.equal(off[0].signal, null);
});

test('The Linux script writes a recording this page can read', { skip: process.platform !== 'linux' }, async () => {
    const home = fs.mkdtempSync(path.join(os.tmpdir(), 'recorder-'));
    fs.writeFileSync(path.join(home, 'iw'), '#!/bin/sh\nprintf "Connected to aa:bb:cc:dd:ee:ff\\n\\tSSID: signal: 5\\n\\tfreq: 6135.0\\n\\tsignal: -56 dBm\\n"\n', { mode: 0o755 });
    const script = spawn('sh', [recorders + 'wifi-recorder-linux.sh', 'wlan0'], { env: { HOME: home, PATH: home + ':' + process.env.PATH } });
    let output = '';
    await new Promise(resolve => script.stdout.on('data', data => {
        output += data;
        if (output.includes('2 readings')) resolve();
    }));
    script.kill('SIGINT');
    await new Promise(resolve => script.on('exit', resolve));
    const file = fs.readdirSync(home).find(name => name.startsWith('wifi-recording-'));
    const readings = Walk.parseRecording(fs.readFileSync(path.join(home, file), 'utf8'));
    assert.ok(Math.abs(readings[0].t - Date.now()) < 10000);
    assert.deepEqual({ ...readings[0], t: 0 }, { t: 0, signal: -56, noise: null, channel: 37, band: '6' });
    fs.rmSync(home, { recursive: true });
});
