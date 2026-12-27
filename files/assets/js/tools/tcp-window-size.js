/* TCP Optimal Window Size Calculator */
'use strict';

function tcpwindowFunction() {
    const gbps = AutoCalc.num('linkspeed', 'Link speed', 0, Infinity, true);
    const rtt = AutoCalc.num('rtt', 'Round-trip time', 0, 60, true);
    const bytes = Math.ceil(Number((gbps * 1e9 * rtt / 8).toFixed(3))); // toFixed drops floating-point noise
    document.getElementById('tcpwindowBytes').textContent = bytes.toLocaleString('en-US') + ' Bytes';
    document.getElementById('tcpwindowKBytes').textContent =
        (bytes / 1024).toLocaleString('en-US', { maximumFractionDigits: 2 }) + ' Kilobytes';
    document.getElementById('resultsSection').classList.add('show');
}

function toggleSection(sectionId) {
    const content = document.getElementById(sectionId + 'Content');
    content.classList.toggle('collapsed');
    content.previousElementSibling.classList.toggle('collapsed');
}

AutoCalc.bind({ fields: ['linkspeed', 'rtt'], results: ['resultsSection'], run: tcpwindowFunction });
