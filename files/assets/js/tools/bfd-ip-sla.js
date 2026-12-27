/* BFD & IP SLA Calculator */
function calcBfd() {
    const tx = AutoCalc.int('bfdTx', 50, 60000, 'Min TX interval');
    const rx = AutoCalc.int('bfdRx', 50, 60000, 'Min RX interval');
    const mult = AutoCalc.int('bfdMult', 2, 255, 'Detect multiplier');
    const div = document.getElementById('bfdResult');
    div.style.display = 'block';
    const negotiated = Math.max(tx, rx);
    const detectionMs = negotiated * mult;
    const sla = detectionMs < 500 ? 'sub-500ms — excellent for datacenter failover'
        : detectionMs < 1000 ? 'sub-second — suitable for most WAN failover'
        : detectionMs < 3000 ? 'multi-second — suitable for slow WAN/satellite'
        : 'slow — consider reducing intervals if link supports it';
    div.innerHTML = `
        <div class="result-box">
        <span class="result-highlight">${detectionMs} ms</span> detection time<br>
        <strong>Negotiated interval:</strong> ${negotiated} ms (max of TX ${tx} ms, RX ${rx} ms)<br>
        <strong>Multiplier:</strong> ${mult} missed hellos before failover<br>
        <strong>Assessment:</strong> ${sla}
        </div>`;
}

function calcSla() {
    const freq = AutoCalc.int('slaFreq', 1, 604800, 'Frequency');
    const thresh = AutoCalc.int('slaThresh', 1, 100, 'Threshold');
    const timeout = AutoCalc.int('slaTimeout', 100, 60000, 'Timeout');
    const div = document.getElementById('slaResult');
    div.style.display = 'block';
    const worstCaseMs = (freq * 1000 * thresh) + timeout;
    const bestCaseMs = (freq * 1000 * (thresh - 1)) + timeout;
    div.innerHTML = `
        <div class="result-box">
        <span class="result-highlight">${(worstCaseMs / 1000).toFixed(1)} s</span> worst-case detection<br>
        <strong>Best case:</strong> ${(bestCaseMs / 1000).toFixed(1)} s (failure occurs just after successful probe)<br>
        <strong>Worst case:</strong> ${(worstCaseMs / 1000).toFixed(1)} s (failure occurs just after failed probe starts)<br>
        <strong>Probe formula:</strong> (frequency &times; threshold) + timeout = (${freq}s &times; ${thresh}) + ${timeout}ms
        </div>`;
}

function calcCompare() {
    const tx = parseInt(document.getElementById('bfdTx').value) || 300;
    const rx = parseInt(document.getElementById('bfdRx').value) || 300;
    const mult = parseInt(document.getElementById('bfdMult').value) || 3;
    const freq = parseInt(document.getElementById('slaFreq').value) || 5;
    const thresh = parseInt(document.getElementById('slaThresh').value) || 3;
    const timeout = parseInt(document.getElementById('slaTimeout').value) || 2000;
    const bfdMs = Math.max(tx, rx) * mult;
    const slaMs = (freq * 1000 * thresh) + timeout;
    const div = document.getElementById('compareResult');
    div.style.display = 'block';
    const faster = bfdMs < slaMs ? 'BFD' : 'IP SLA';
    const ratio = (Math.max(bfdMs, slaMs) / Math.min(bfdMs, slaMs)).toFixed(1);
    div.innerHTML = `<div class="compare-grid">
        <div class="compare-card">
            <h4>BFD</h4>
            <div class="result-highlight">${bfdMs} ms</div>
            <div>Negotiated: ${Math.max(tx, rx)} ms &times; ${mult}</div>
        </div>
        <div class="compare-card">
            <h4>IP SLA</h4>
            <div class="result-highlight">${(slaMs / 1000).toFixed(1)} s</div>
            <div>Worst case: ${freq}s &times; ${thresh} + ${timeout}ms</div>
        </div>
    </div>
    <div class="result-box" style="margin-top:12px">
        <strong>${faster} is faster</strong> by ${ratio}&times; in this configuration.<br>
        ${bfdMs < 1000 ? '<em>BFD at this setting provides sub-second failover not achievable with IP SLA at standard frequencies.</em>' : ''}
    </div>`;
}

AutoCalc.bind({
    fields: ['bfdTx', 'bfdRx', 'bfdMult', 'slaFreq', 'slaThresh', 'slaTimeout'],
    results: ['bfdResult', 'slaResult', 'compareResult'],
    run: function () { calcBfd(); calcSla(); calcCompare(); }
});
