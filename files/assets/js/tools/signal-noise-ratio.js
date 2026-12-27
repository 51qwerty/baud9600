/* RF Signal to Noise Ratio Calculator */
'use strict';

// Same ranges as the table on the page
const SNR_LEVELS = [
    { min: 40, style: 'success', icon: '✓', title: 'Excellent', details: 'Maximum throughput with no packet loss expected.' },
    { min: 25, style: 'success', icon: '✓', title: 'Very Good', details: 'High throughput with minimal issues.' },
    { min: 15, style: 'success', icon: '✓', title: 'Good', details: 'Reliable connectivity with moderate throughput.' },
    { min: 10, style: 'warning', icon: '⚠️', title: 'Fair', details: 'Basic connectivity with possible packet loss. Increase signal strength or reduce interference.' },
    { min: 5, style: 'warning', icon: '⚠️', title: 'Poor', details: 'Unstable connection with frequent disconnects. Increase signal strength or reduce interference.' },
    { min: 0, style: 'error', icon: '🚫', title: 'Very Poor', details: 'Connections will fail. Increase signal strength or reduce interference.' },
    { min: -Infinity, style: 'error', icon: '🚫', title: 'Signal Overpowered by Noise', details: 'The noise is stronger than the signal, so wireless devices will not work here.' }
];
const snrLevel = snr => SNR_LEVELS.find(level => snr >= level.min);

function showSnr() {
    const signal = AutoCalc.num('signal', 'Signal strength', -200, 50);
    const noise = AutoCalc.num('noise', 'Noise level', -200, 50);
    const snr = Number((signal - noise).toFixed(2));
    const level = snrLevel(snr);
    const row = (label, value, highlight) =>
        `<div class="data-row"><div class="data-label">${label}</div><div class="data-value${highlight ? ' highlight' : ''}">${value}</div></div>`;
    document.getElementById('snrResult').innerHTML =
        `<div class="result-alert ${level.style}">
            <div class="result-icon">${level.icon}</div>
            <div class="result-content">
                <div class="result-title">${level.title}</div>
                <div class="result-details">${level.details}</div>
            </div>
        </div>` +
        row('Calculated SNR:', snr + ' dB', true) + row('Signal Strength:', signal + ' dBm') + row('Noise Level:', noise + ' dBm');
    document.getElementById('resultSection').classList.add('show');
}

if (typeof document !== 'undefined') {
    AutoCalc.bind({ fields: ['signal', 'noise'], results: ['resultSection'], run: showSnr });
} else {
    module.exports = { snrLevel };
}
