/* File Transfer Speed Calculator (decimal units: 1 KB = 1000 bytes) */
'use strict';

const FILE_UNIT_BYTES = { b: 1, kb: 1e3, mb: 1e6, gb: 1e9, tb: 1e12, pb: 1e15 };
const LINK_UNIT_BPS = { bps: 1, kbps: 1e3, mbps: 1e6, gbps: 1e9 };

/** Seconds as HH:MM:SS, with milliseconds under a minute and days from one day up */
function formatDuration(seconds) {
    if (seconds > 0 && seconds < 0.001) return 'less than 1 millisecond';
    const places = seconds < 60 ? 3 : 0;
    const total = Number(seconds.toFixed(places)); // round first, so 59.9996 becomes 00:01:00
    const days = Math.floor(total / 86400);
    const pad = n => String(n).padStart(2, '0');
    const whole = Math.floor(total);
    const fraction = total < 60 ? (total - whole).toFixed(3).slice(1).replace(/\.?0+$/, '') : '';
    const time = pad(Math.floor(whole % 86400 / 3600)) + ':' + pad(Math.floor(whole % 3600 / 60)) + ':' + pad(whole % 60) + fraction;
    return (days ? days.toLocaleString('en-US') + (days === 1 ? ' day ' : ' days ') : '') + time;
}

function fileTransfer() {
    const bits = AutoCalc.num('fs', 'File size', 0, Infinity, true) * 8 * FILE_UNIT_BYTES[document.getElementById('size').value];
    const bps = AutoCalc.num('linkspeed', 'Link speed', 0, Infinity, true) * LINK_UNIT_BPS[document.getElementById('link').value];
    document.getElementById('transferTime').textContent = formatDuration(bits / bps);
    document.getElementById('fileSizeBits').textContent = bits.toLocaleString('en-US') + ' bits';
    document.getElementById('linkSpeedBps').textContent = bps.toLocaleString('en-US') + ' bps';
    document.getElementById('resultSection').classList.add('show');
}

if (typeof document !== 'undefined') {
    AutoCalc.bind({ fields: ['fs', 'size', 'linkspeed', 'link'], results: ['resultSection'], run: fileTransfer });
} else {
    module.exports = { formatDuration };
}
