/* HTTP/2 vs HTTP/3 Latency Modeler */
'use strict';

const HTTP_MSS_BYTES = 1460;
const LOSS_POINTS = [0, 0.1, 0.5, 1, 2, 3, 5, 10];

/**
 * Estimate page load time.
 * Both protocols send every stream over one connection with one congestion
 * controller, so both get the same bandwidth: the link rate, or the simplified
 * Mathis limit (MSS / RTT) / sqrt(loss) if that is lower. They differ in setup
 * time and in how many streams a lost packet holds up.
 */
function pageLoad(p, setupRtts, stalledStreams) {
    const rttS = p.rttMs / 1000;
    const lossLimitBps = p.lossFrac > 0 ? HTTP_MSS_BYTES * 8 / rttS / Math.sqrt(p.lossFrac) : Infinity;
    const bps = Math.min(lossLimitBps, p.bwBps);
    const setupMs = setupRtts * p.rttMs;
    const transferMs = p.pageBytes * 8 / bps * 1000;
    const holMs = p.lossFrac * Math.max(p.rttMs * 1.5, 200) * stalledStreams; // retransmit timeout, at least 200 ms
    return { totalMs: setupMs + transferMs + holMs, throughputMbps: bps / 1e6, setupMs, transferMs, holMs };
}

const calcH2 = p => pageLoad(p, 2, p.streams); // TCP + TLS 1.3 handshakes; loss stalls every stream
const calcH3 = p => pageLoad(p, 1, 1);         // QUIC handshake; loss stalls one stream

/** 'h2', 'h3', or 'tie' when they are within 5% */
function fasterOf(h2, h3) {
    return h2.totalMs < h3.totalMs * 0.95 ? 'h2' : h3.totalMs < h2.totalMs * 0.95 ? 'h3' : 'tie';
}

const fmtMs = n => n < 1000 ? `${Math.round(n)} ms` : `${(n / 1000).toFixed(2)} s`;

function protoCard(title, r) {
    const rows = [
        ['Total page load', fmtMs(r.totalMs)],
        ['Effective throughput', `${r.throughputMbps.toFixed(2)} Mbps`],
        ['Handshake overhead', fmtMs(r.setupMs)],
        ['Transfer time', fmtMs(r.transferMs)],
        ['HoL blocking penalty', fmtMs(r.holMs)]
    ];
    return `<div class="proto-card"><h4>${title}</h4>` +
        rows.map(([k, v]) => `<div class="metric"><span>${k}</span><span class="metric-val">${v}</span></div>`).join('') + '</div>';
}

function renderModel(p) {
    const h2 = calcH2(p);
    const h3 = calcH3(p);
    const winner = fasterOf(h2, h3);
    const verdict = {
        h2: `HTTP/2 is faster by ${fmtMs(h3.totalMs - h2.totalMs)} in this scenario`,
        h3: `HTTP/3 is faster by ${fmtMs(h2.totalMs - h3.totalMs)} in this scenario`,
        tie: 'Within 5% -- effectively a tie in this scenario'
    }[winner];
    const div = document.getElementById('modelResult');
    div.style.display = 'block';
    div.innerHTML = `<div class="result-section">
        <div class="section-header">Latency Model Results</div>
        <div class="section-content">
            <div class="proto-grid">${protoCard('HTTP/2 (TCP)', h2)}${protoCard('HTTP/3 (QUIC)', h3)}</div>
            <div class="winner-banner winner-${winner}">${verdict}</div>
            <div class="info-box" style="margin-top:15px">
                Each protocol uses one connection, limited by the link rate or the simplified Mathis equation. HoL blocking penalty: HTTP/2 estimates RTO × loss × streams; HTTP/3 only 1 stream stalls. Assumes a first visit, without 0-RTT, and ignores slow start. Actual results vary by congestion algorithm, QUIC implementation, and network conditions.
            </div>
        </div>
    </div>`;
}

function renderCurve(p) {
    const points = LOSS_POINTS.map(loss => {
        const q = Object.assign({}, p, { lossFrac: loss / 100 });
        return { loss, h2: calcH2(q), h3: calcH3(q) };
    });
    const maxMs = Math.max(...points.map(x => Math.max(x.h2.totalMs, x.h3.totalMs)));
    const label = { h2: '< H2', h3: 'H3 >', tie: '~tie' };
    const bar = (cls, r) => `
            <div class="loss-bar"><div class="loss-bar-fill ${cls}" style="width:${Math.round(r.totalMs / maxMs * 100)}%"></div></div>
            <span style="width:55px;font-size:11px;text-align:center">${fmtMs(r.totalMs)}</span>`;
    const div = document.getElementById('lossCurve');
    div.style.display = 'block';
    div.innerHTML = `<div style="display:flex;gap:8px;font-size:12px;margin-bottom:8px;align-items:center;font-weight:bold">
        <span style="width:50px">Loss %</span>
        <span style="flex:1;color:#1976d2">HTTP/2</span>
        <span style="width:55px"></span>
        <span style="flex:1;color:#388e3c">HTTP/3</span>
        <span style="width:55px"></span>
        <span style="width:40px"></span>
    </div>` + points.map(x => `<div class="loss-row">
            <span style="width:50px;font-size:12px">${x.loss}%</span>${bar('h2bar', x.h2)}${bar('h3bar', x.h3)}
            <span style="width:40px;font-size:11px;color:#555">${label[fasterOf(x.h2, x.h3)]}</span>
        </div>`).join('');
}

function model() {
    const p = {
        rttMs: AutoCalc.num('rttMs', 'RTT', 0, 10000, true),
        lossFrac: AutoCalc.num('lossRate', 'Packet loss', 0, 50) / 100,
        bwBps: AutoCalc.num('bwMbps', 'Bandwidth', 0, Infinity, true) * 1e6,
        streams: AutoCalc.int('streams', 1, 1000, 'Number of streams'),
        pageBytes: AutoCalc.num('pageKb', 'Page size', 0, Infinity, true) * 1024
    };
    renderModel(p);
    renderCurve(p);
}

if (typeof document !== 'undefined') {
    AutoCalc.bind({
        fields: ['rttMs', 'lossRate', 'bwMbps', 'streams', 'pageKb'],
        results: ['modelResult', 'lossCurve'],
        run: model
    });
} else {
    module.exports = { calcH2, calcH3, fasterOf };
}
