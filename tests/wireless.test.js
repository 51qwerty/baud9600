// Run with: node --test tests/*.test.js
const test = require('node:test');
const assert = require('node:assert/strict');
const RF = require('../files/assets/js/tools/rf-common.js');
const { estimateAccessPoints } = require('../files/assets/js/tools/ap-estimator.js');
const { snrLevel } = require('../files/assets/js/tools/signal-noise-ratio.js');
const near = (a, b, tolerance) => assert.ok(Math.abs(a - b) <= tolerance, `${a} is not close to ${b}`);

test('Free space path loss matches 32.45 + 20 log(km) + 20 log(MHz)', () => {
    near(RF.pathLoss(1000, 1e6), 32.45, 0.01);
    near(RF.pathLoss(5000, 2400e6), 114.03, 0.01);
    near(RF.pathLoss(2000, 5e9) - RF.pathLoss(1000, 5e9), 6.02, 0.01); // twice as far costs 6 dB
});

test('Fresnel radius matches the usual ft/miles and m/km formulas', () => {
    near(RF.fresnelRadius(RF.METERS_PER_MILE, 2.4e9) / RF.METERS_PER_FOOT, 72.05 * Math.sqrt(0.25 / 2.4), 0.05);
    near(RF.fresnelRadius(1000, 2.4e9), 17.32 * Math.sqrt(0.25 / 2.4), 0.01);
});

test('Power converts both ways', () => {
    assert.equal(RF.milliwattsToDbm(1), 0);
    near(RF.milliwattsToDbm(100), 20, 1e-9);
    near(RF.dbmToMilliwatts(30), 1000, 1e-9);
    assert.equal(RF.format(RF.dbmToMilliwatts(-90), 4), '1.000e-9'); // used to show 0.0000
});

test('Access points always round up', () => {
    assert.equal(estimateAccessPoints('n', 'data', 300, 150).count, 9);
    assert.equal(estimateAccessPoints('n', 'data', 104, 104).count, 3); // 2.16, used to give 2
    assert.equal(estimateAccessPoints('n', 'data', 10, 10).perRow, 1); // used to give 0
    assert.equal(estimateAccessPoints('ax', 'data', 100, 100).count, 5);
    assert.equal(estimateAccessPoints('be', 'voice', 120, 100).count, 10);
});

test('SNR ratings follow the table', () => {
    assert.deepEqual([45, 40, 25, 15, 14.9, 5, 0, -1].map(n => snrLevel(n).title),
        ['Excellent', 'Excellent', 'Very Good', 'Good', 'Fair', 'Poor', 'Very Poor', 'Signal Overpowered by Noise']);
});
