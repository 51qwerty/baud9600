/* BTU Heat Load Calculator */
'use strict';

const BTU_PER_WATT = 3.412142;
const BTU_PER_TON = 12000;
// Air at sea level: 0.075 lb per cubic foot × 0.24 BTU per lb per °F
const AIR_BTU_PER_CUBIC_FOOT_F = 0.075 * 0.24;

function heatLoad(width, length, height, btuPerHour) {
    const volume = width * length * height;
    const btuPerDegree = volume * AIR_BTU_PER_CUBIC_FOOT_F;
    const risePerMinute = btuPerHour / btuPerDegree / 60;
    return { volume, btuPerDegree, risePerMinute, watts: btuPerHour / BTU_PER_WATT, tons: btuPerHour / BTU_PER_TON };
}

function showHeatLoad() {
    const size = (id, name) => AutoCalc.num(id, name, 0, 100000, true);
    const r = heatLoad(size('width', 'Room width'), size('length', 'Room length'), size('height', 'Room height'),
        AutoCalc.num('btuload', 'Total BTU load', 0, Infinity));
    const text = (id, value) => { document.getElementById(id).textContent = value; };
    const n = (value, digits) => value.toLocaleString('en-US', { maximumFractionDigits: digits });
    text('cubicFeet', n(r.volume, 2) + ' cubic feet');
    text('tempRise', n(r.btuPerDegree, 2) + ' BTU per °F');
    text('totalPotentialHeatIncrease', n(r.risePerMinute, 2) + ' °F (' + n(r.risePerMinute * 5 / 9, 2) + ' °C) per minute');
    text('coolingNeeded', n(r.tons, 2) + ' tons (' + n(r.watts / 1000, 2) + ' kW)');
    const watts = document.getElementById('watts');
    if (document.activeElement !== watts) watts.value = Number(r.watts.toFixed(1));
    document.getElementById('results').classList.add('show');
}

if (typeof document !== 'undefined') {
    // Watts is another way to enter the BTU load
    document.getElementById('watts').addEventListener('input', function () {
        const load = document.getElementById('btuload');
        const watts = Number(this.value);
        load.value = this.value.trim() === '' || !Number.isFinite(watts) ? '' : Number((watts * BTU_PER_WATT).toFixed(1));
        load.dispatchEvent(new Event('input'));
    });
    AutoCalc.bind({ fields: ['width', 'length', 'height', 'btuload'], results: ['results'], run: showHeatLoad });
} else {
    module.exports = { heatLoad };
}
