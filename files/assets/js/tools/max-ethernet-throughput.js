/* Maximum Ethernet TCP Throughput Calculator */
'use strict';

const WIRE_OVERHEAD = 8 + 14 + 4 + 12; // preamble, Ethernet header, FCS, inter-frame gap
const HEADERS = 20 + 20 + 12;          // IPv4, TCP, TCP timestamps (on by default in most systems)

/** The lower of what the window allows per round trip and what fits on the wire */
function ethernetThroughput(linkMbps, windowBytes, rttMs, mtu) {
    const wireBytes = mtu + WIRE_OVERHEAD;
    const dataBytes = mtu - HEADERS;
    const wireLimit = linkMbps * 1e6 * dataBytes / wireBytes;
    const windowLimit = rttMs > 0 ? windowBytes * 8 / (rttMs / 1000) : Infinity;
    return { wireBytes, dataBytes, bps: Math.min(wireLimit, windowLimit), limitedByWindow: windowLimit < wireLimit };
}

function maxEthernetTCPThroughput() {
    const $ = id => document.getElementById(id);
    const win = AutoCalc.int('tcpwindow', 1, 1073725440, 'TCP window size'); // the most window scaling allows
    const latency = AutoCalc.num('latency', 'Latency', 0, 60000);
    const mtu = AutoCalc.int('frame', 68, 65535, 'Frame size (MTU)');
    const r = ethernetThroughput(Number($('linkspeed').value), win, latency, mtu);
    const fixed = (n, d) => n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });

    $('throughputKbps').textContent = fixed(r.bps / 1e3, 2) + ' Kbps (limited by the ' + (r.limitedByWindow ? 'TCP window' : 'link speed') + ')';
    $('throughputMbps').textContent = fixed(r.bps / 1e6, 2) + ' Mbps';
    $('throughputGbps').textContent = fixed(r.bps / 1e9, 4) + ' Gbps';
    $('linkSpeedDisplay').textContent = $('linkspeed').selectedOptions[0].text;
    $('tcpWindowDisplay').textContent = win.toLocaleString('en-US') + ' bytes (' + (win / 1024).toFixed(2) + ' KB)';
    $('latencyDisplay').textContent = latency + ' ms';
    $('frameDisplay').textContent = mtu + ' bytes (MTU)';
    $('usableDataDisplay').textContent = r.dataBytes + ' bytes per frame (' + r.wireBytes + ' bytes total)';
    $('efficiencyDisplay').textContent = (r.dataBytes / r.wireBytes * 100).toFixed(2) + '% (' + r.dataBytes + '/' + r.wireBytes + ' bytes)';
    $('resultSection').classList.add('show');
}

if (typeof document !== 'undefined') {
    AutoCalc.bind({
        fields: ['linkspeed', 'tcpwindow', 'latency', 'frame'],
        results: ['resultSection'],
        run: maxEthernetTCPThroughput
    });
} else {
    module.exports = { ethernetThroughput };
}
