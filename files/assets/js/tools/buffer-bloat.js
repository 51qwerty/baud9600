/* Buffer Bloat & BDP Sizing Tool */
'use strict';

/** Bandwidth-delay product in bytes */
function bdpBytes(bwMbps, rttMs) {
    return (bwMbps * 1e6 / 8) * (rttMs / 1000);
}

function fmtBytes(b) {
    if (b >= 1e9) return (b / 1e9).toFixed(2) + ' GB';
    if (b >= 1e6) return (b / 1e6).toFixed(2) + ' MB';
    if (b >= 1e3) return (b / 1e3).toFixed(1) + ' KB';
    return Math.round(b) + ' B';
}

function buildRefTable() {
    const table = document.getElementById('bdpRefTable');
    [1, 10, 100, 1000, 10000].forEach(bw => {
        const cells = [10, 50, 100, 300].map(rtt => `<td>${fmtBytes(bdpBytes(bw, rtt))}</td>`).join('');
        const tr = document.createElement('tr');
        tr.innerHTML = `<td><strong>${bw >= 1000 ? `${bw / 1000} Gbps` : `${bw} Mbps`}</strong></td>${cells}`;
        table.appendChild(tr);
    });
}

function calcBdp() {
    const bw = AutoCalc.num('bwMbps', 'Bandwidth', 0, Infinity, true);
    const rtt = AutoCalc.num('rttMs', 'Round-trip time', 0, Infinity, true);
    const bufferField = document.getElementById('bufMs');
    const bufMs = bufferField.value.trim() === '' && !bufferField.validity.badInput
        ? 0 : AutoCalc.num('bufMs', 'Buffer size', 0, Infinity); // the buffer is optional

    const bdp = bdpBytes(bw, rtt);
    const bufRatio = bufMs / rtt;

    let aqmRec = 'fq_codel';
    let aqmReason = 'general-purpose, excellent for most scenarios';
    if (bw < 20) { aqmRec = 'CAKE'; aqmReason = 'low-bandwidth link — CAKE\'s shaping prevents queue buildup'; }
    else if (bufRatio > 10) { aqmRec = 'CAKE'; aqmReason = 'severe buffer bloat — CAKE + shaping will reclaim latency'; }

    let bloatHtml = '';
    if (bufMs > 0) {
        const bloat = bufRatio > 4;
        // A full buffer delays every packet by its whole length, on top of the RTT.
        bloatHtml = `<div class="result-box ${bloat ? 'warn' : 'good'}" style="margin-top:12px">
            <strong>Buffer analysis:</strong> ${fmtBytes(bdpBytes(bw, bufMs))} buffer (${bufMs} ms at ${bw} Mbps)<br>
            <strong>Buffer / BDP ratio:</strong> ${bufRatio.toFixed(1)}&times;<br>
            ${bloat
                ? `<strong style="color:#b06000">Buffer bloat likely.</strong> Buffer is ${bufRatio.toFixed(1)}&times; the BDP. Latency under load may rise by up to ${bufMs} ms.`
                : `<strong style="color:#155724">Buffer sizing looks reasonable.</strong> Buffer is ${bufRatio.toFixed(1)}&times; the BDP.`}
        </div>`;
    }

    document.getElementById('bdpResultSection').style.display = 'block';
    document.getElementById('bdpResult').innerHTML = `<div class="result-box">
        <div class="metric-grid">
            <div class="metric-card"><div class="val">${fmtBytes(bdp)}</div><div class="lbl">BDP (bandwidth × RTT / 8)</div></div>
            <div class="metric-card"><div class="val">${Math.ceil(bdp / 1500).toLocaleString('en-US')}</div><div class="lbl">BDP in 1500-byte packets</div></div>
            <div class="metric-card"><div class="val">${bw} Mbps</div><div class="lbl">Link bandwidth</div></div>
            <div class="metric-card"><div class="val">${rtt} ms</div><div class="lbl">RTT</div></div>
        </div>
        <hr style="margin:12px 0;border-color:#c8dfff">
        <strong>AQM Recommendation:</strong> <code>${aqmRec}</code> — ${aqmReason}
    </div>${bloatHtml}`;
}

if (typeof document !== 'undefined') {
    buildRefTable();
    AutoCalc.bind({ fields: ['bwMbps', 'rttMs', 'bufMs'], results: ['bdpResultSection'], run: calcBdp });
} else {
    module.exports = { bdpBytes, fmtBytes };
}
