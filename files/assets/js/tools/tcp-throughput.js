/* TCP Throughput Calculator */
'use strict';

function throughputFunction() {
    const windowBytes = AutoCalc.num('tcpwindow', 'TCP window size', 0, Infinity, true);
    const latency = AutoCalc.num('latency', 'Latency', 0, 60, true);
    const bps = windowBytes * 8 / latency;
    const format = (n, digits) => n.toLocaleString('en-US', { maximumFractionDigits: digits });
    document.getElementById('maximumthroughput').textContent = format(bps, 0) + ' bps';
    document.getElementById('mbpsthroughput').textContent = format(bps / 1e6, 2) + ' Mbps';
    document.getElementById('gbpsthroughput').textContent = format(bps / 1e9, 4) + ' Gbps';
    document.getElementById('resultsSection').classList.add('show');
}

AutoCalc.bind({ fields: ['tcpwindow', 'latency'], results: ['resultsSection'], run: throughputFunction });
