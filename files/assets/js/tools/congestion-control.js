/* TCP Congestion Control Comparison */
'use strict';

const CC_MSS_BITS = 1460 * 8;

/** Reno: average window of 1.2 / sqrt(loss) segments (RFC 3649, and RFC 9438 table 1) */
function renoBps(rttS, loss) {
    return loss > 0 ? 1.2 * CC_MSS_BITS / rttS / Math.sqrt(loss) : Infinity;
}

/**
 * CUBIC: average window from RFC 9438 figure 8, 1.054 * (RTT / loss)^(3/4) segments.
 * On short or lossy paths CUBIC follows Reno instead (section 4.3).
 */
function cubicBps(rttS, loss) {
    return loss > 0 ? Math.max(1.054 * Math.pow(rttS / loss, 0.75) * CC_MSS_BITS / rttS, renoBps(rttS, loss)) : Infinity;
}

/** BBR: holds the link rate, less the share that has to be sent again */
function bbrBps(linkBps, loss) {
    return linkBps * (1 - loss);
}

function compareAlgorithms(rttMs, lossPct, linkMbps) {
    const loss = lossPct / 100;
    const link = linkMbps * 1e6;
    return {
        CUBIC: Math.min(cubicBps(rttMs / 1000, loss), link),
        BBR: bbrBps(link, loss),
        Reno: Math.min(renoBps(rttMs / 1000, loss), link)
    };
}

function compare() {
    const rttMs = AutoCalc.num('rttMs', 'RTT', 0, 10000, true);
    const lossPct = AutoCalc.num('lossPct', 'Packet loss', 0, 20);
    const linkMbps = AutoCalc.num('bwMbps', 'Bandwidth', 0, Infinity, true);
    const result = compareAlgorithms(rttMs, lossPct, linkMbps);
    const best = Math.max(...Object.values(result));
    const names = Object.keys(result);
    const winners = names.filter(n => result[n] >= best * 0.99);
    const fmt = bps => bps >= 1e9 ? `${(bps / 1e9).toFixed(1)} Gbps` : `${(bps / 1e6).toFixed(2)} Mbps`;
    const color = { CUBIC: '#1976d2', BBR: '#2e7d32', Reno: '#c62828' };
    const response = { CUBIC: 'cwnd × 0.7', BBR: 'BW model', Reno: 'cwnd × 0.5' };

    const cards = names.map(n => `<div class="algo-card">
            <h4>${n}</h4>
            <div class="metric"><span>Throughput</span><span class="metric-val">${fmt(result[n])}</span></div>
            <div class="metric"><span>Utilization</span><span class="metric-val">${(result[n] / (linkMbps * 1e6) * 100).toFixed(1)}%</span></div>
            <div class="metric"><span>Loss response</span><span class="metric-val">${response[n]}</span></div>
        </div>`).join('');
    const bars = names.map(n => `<div class="bar-row"><span class="bar-label" style="color:${color[n]}">${n}</span>
            <div class="bar-outer"><div class="bar-fill" style="background:${color[n]};width:${(result[n] / best * 100).toFixed(0)}%;border-radius:4px"></div></div>
            <span class="bar-val">${fmt(result[n])}</span></div>`).join('');

    const div = document.getElementById('compareResult');
    div.style.display = 'block';
    div.innerHTML = `<div class="result-section">
        <div class="section-header">Algorithm Comparison</div>
        <div class="section-content">
            <div class="algo-grid">${cards}</div>
            <div style="margin-top:16px">${bars}</div>
            <div class="info-box">
                <strong>${winners.length === 1 ? 'Winner at this operating point: ' + winners[0] : 'Within 1% at this operating point: ' + winners.join(', ')}</strong><br>
                CUBIC uses the average window from RFC 9438, and matches Reno on short or lossy paths. BBR is modeled as the link rate less retransmitted data; newer versions (BBRv2 and v3) also slow down when loss is high. Reno uses the 1.2/√loss response function. These are analytical approximations — actual behavior depends on queue depth, congestion algorithm version, and competing flows.
            </div>
        </div>
    </div>`;
}

if (typeof document !== 'undefined') {
    AutoCalc.bind({ fields: ['rttMs', 'lossPct', 'bwMbps'], results: ['compareResult'], run: compare });
} else {
    module.exports = { compareAlgorithms };
}
