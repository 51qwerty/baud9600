/* NAT/PAT Table Visualizer */
const PAT_PORTS = 64512; // 65535 - 1024 + 1 (ports 1024-65535)
let natEntries = [];
let nextPatPort = 1024;

function calcPat() {
    const hosts = AutoCalc.int('insideHosts', 1, 100000, 'Inside hosts');
    const ips = AutoCalc.int('outsideIps', 1, 255, 'Outside IPs');
    const sessPerHost = AutoCalc.int('sessPerHost', 1, 1000, 'Sessions per host');
    const proto = document.getElementById('natProto').value;
    const section = document.getElementById('patResult');
    const content = document.getElementById('patResultContent');
    section.style.display = 'block';

    const poolSize = proto === 'both' ? PAT_PORTS * 2 * ips : PAT_PORTS * ips;
    const totalSessions = hosts * sessPerHost;
    const utilPct = Math.min((totalSessions / poolSize) * 100, 100);
    const isExhausted = totalSessions > poolSize;
    const overflow = isExhausted ? totalSessions - poolSize : 0;

    const barColor = utilPct > 90 ? '#dc3545' : utilPct > 70 ? '#f7971e' : '#4CAF50';

    content.innerHTML = `
        <div class="metric-grid">
            <div class="metric-card"><div class="metric-value">${poolSize.toLocaleString()}</div><div class="metric-label">Total PAT slots (pool)</div></div>
            <div class="metric-card"><div class="metric-value">${totalSessions.toLocaleString()}</div><div class="metric-label">Sessions required</div></div>
            <div class="metric-card"><div class="metric-value">${utilPct.toFixed(1)}%</div><div class="metric-label">Pool utilization</div></div>
            ${isExhausted ? `<div class="metric-card" style="border-left-color:#dc3545"><div class="metric-value" style="color:#dc3545">${overflow.toLocaleString()}</div><div class="metric-label" style="color:#dc3545">Sessions DROPPED (overflow)</div></div>` : ''}
        </div>
        <div class="port-bar" style="height:24px;margin:15px 0;">
            <div class="port-bar-fill" style="width:${Math.min(utilPct, 100)}%;background:${barColor};display:flex;align-items:center;justify-content:center;color:white;font-size:12px;font-weight:bold;">
                ${utilPct.toFixed(1)}%
            </div>
        </div>
        <div class="info-box" style="${isExhausted ? 'background:#fff5f5;color:#dc3545;border-color:#dc3545' : 'background:#f5fff7;color:#155724;border-color:#28a745'}">
            ${isExhausted
                ? `<strong>Port exhaustion!</strong> Need ${Math.ceil(totalSessions / (poolSize / ips))} outside IPs to support current session load.`
                : `<strong>Sufficient capacity.</strong> ${(poolSize - totalSessions).toLocaleString()} PAT slots remaining.`}
            <br><em>Formula: ${ips} IP(s) × ${proto === 'both' ? '2 × ' : ''}64,512 ports = ${poolSize.toLocaleString()} slots</em>
        </div>`;
}

function addNatEntry() {
    const insideIp = document.getElementById('simInsideIp').value.trim();
    const insidePort = parseInt(document.getElementById('simInsidePort').value);
    const outsideIp = document.getElementById('simOutsideIp').value.trim();
    const dstIpPort = document.getElementById('simDstIpPort').value.trim();

    if (!insideIp || !outsideIp || !dstIpPort || isNaN(insidePort)) {
        alert('Fill in all simulator fields.');
        return;
    }

    const patPort = nextPatPort++;
    if (patPort > 65535) { alert('PAT pool exhausted (port 65535 reached).'); return; }

    natEntries.push({ insideIp, insidePort, outsideIp, patPort, dstIpPort, proto: 'TCP' });
    renderNatTable();

    // Auto-increment inside port for easy demo
    document.getElementById('simInsidePort').value = insidePort + 1;
}

function clearNatTable() {
    natEntries = [];
    nextPatPort = 1024;
    renderNatTable();
}

function renderNatTable() {
    const div = document.getElementById('natTable');
    const section = document.getElementById('natTableSection');
    if (!natEntries.length) {
        section.style.display = 'none';
        div.innerHTML = '';
        return;
    }
    section.style.display = 'block';
    let rows = natEntries.map((e, i) => `<tr>
        <td>${i + 1}</td>
        <td>${e.insideIp}:${e.insidePort}</td>
        <td>${e.outsideIp}:${e.patPort}</td>
        <td>${e.dstIpPort}</td>
        <td>${e.proto}</td>
    </tr>`).join('');
    div.innerHTML = `<table>
        <tr><th>#</th><th>Inside Local</th><th>Inside Global (PAT)</th><th>Destination</th><th>Proto</th></tr>
        ${rows}
    </table>
    <div style="margin-top:8px;color:#666;font-size:13px">${natEntries.length} entries | Next PAT port: ${nextPatPort}</div>`;
}

AutoCalc.bind({
    fields: ['insideHosts', 'outsideIps', 'sessPerHost', 'natProto'],
    results: ['patResult'],
    run: calcPat
});
