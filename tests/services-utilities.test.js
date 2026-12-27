// Run with: node --test tests/*.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const { toFahrenheit, toCelsius } = require('../files/assets/js/tools/temperature.js');
const { convertBase } = require('../files/assets/js/tools/number-bases.js');
const { buildOption43 } = require('../files/assets/js/tools/dhcp-option43.js');

test('Temperatures convert exactly', () => {
    assert.equal(toFahrenheit(100), 212);
    assert.equal(toCelsius(212), 100);
    assert.equal(toCelsius(-40), -40);
});

test('Number bases', () => {
    assert.deepEqual(convertBase('decnum', '255'), { decnum: '255', hexnum: 'FF', binnum: '11111111' });
    assert.equal(convertBase('hexnum', '0xFFFFFFFFFFFFFFFF').decnum, '18446744073709551615'); // beyond 2^53
    assert.equal(convertBase('binnum', '1111 0000').hexnum, 'F0');
    assert.equal(convertBase('decnum', '-10').hexnum, '-A');
    for (const [id, bad] of [['decnum', '12abc'], ['decnum', '1.5'], ['decnum', '0x10'], ['hexnum', 'FG'], ['hexnum', '0x'], ['binnum', '102'], ['decnum', '-']]) {
        assert.equal(convertBase(id, bad), null, bad);
    }
});

test('Option 43 follows each vendor', () => {
    // Example from Cisco document 97066
    assert.equal(buildOption43('0xf1', ['192.168.10.5', '192.168.10.20']).result, 'f108c0a80a05c0a80a14');
    assert.equal(buildOption43('0xf1', ['10.15.0.1']).result, 'f1040a0f0001'); // 15 used to lose its leading zero
    // Example from the HPE Aruba DHCP guide
    assert.deepEqual(buildOption43('aruba', ['10.0.2.15']).commands, ['option 60 ascii "ArubaAP"', 'option 43 ascii "10.0.2.15"']);
    const old = buildOption43('0x66', ['1.1.1.1', '2.2.2.2']);
    assert.equal(old.result, '660f' + Buffer.from('1.1.1.1,2.2.2.2').toString('hex'));
    assert.equal(Buffer.from(buildOption43('juniper', ['1.1.1.1', '2.2.2.2']).result, 'hex').toString(), 'ip:1.1.1.1,2.2.2.2');
});
