/* VLAN & 802.1Q Trunking Analyzer */
function expandVlanRange(str) {
    const vlans = new Set();
    str.split(',').map(part => part.trim()).filter(Boolean).forEach(part => {
        const m = /^(\d+)(?:\s*-\s*(\d+))?$/.exec(part);
        const start = m ? Number(m[1]) : NaN;
        const end = m && m[2] !== undefined ? Number(m[2]) : start;
        if (!(start >= 1 && end <= 4094 && start <= end)) {
            throw AutoCalc.error('"' + part + '" is not a VLAN or range between 1 and 4094.', 'vlanList');
        }
        for (let v = start; v <= end; v++) vlans.add(v);
    });
    return Array.from(vlans).sort((a, b) => a - b);
}

function compressVlanList(vlans) {
    if (!vlans.length) return '';
    const ranges = [];
    let start = vlans[0], end = vlans[0];
    for (let i = 1; i < vlans.length; i++) {
        if (vlans[i] === end + 1) { end = vlans[i]; }
        else {
            ranges.push(start === end ? `${start}` : `${start}-${end}`);
            start = end = vlans[i];
        }
    }
    ranges.push(start === end ? `${start}` : `${start}-${end}`);
    return ranges.join(',');
}

function parseVlanList() {
    const input = document.getElementById('vlanList').value;
    const vlans = expandVlanRange(input);
    if (!vlans.length) throw AutoCalc.error('Enter at least one VLAN, such as 1-10,20.', 'vlanList');
    const div = document.getElementById('vlanResult');
    div.style.display = 'block';
    const tagsHtml = vlans.slice(0, 100).map(v => `<span class="vlan-tag">${v}</span>`).join('') +
        (vlans.length > 100 ? `<span class="vlan-tag">+${vlans.length - 100} more</span>` : '');
    div.innerHTML = `
        <strong>Count:</strong> ${vlans.length} VLANs<br>
        <strong>Normalized:</strong> <code>${compressVlanList(vlans)}</code><br>
        <strong>Range:</strong> VLAN ${vlans[0]} \u2013 ${vlans[vlans.length - 1]}<br>
        <div class="vlan-tags">${tagsHtml}</div>`;
}

function calcOverhead() {
    const baseMtu = AutoCalc.int('baseMtu', 64, 9216, 'Base MTU');
    const div = document.getElementById('overheadResult');
    div.style.display = 'block';
    const mode = document.getElementById('tagMode').value;
    const speedGbps = parseFloat(document.getElementById('linkSpeed').value);
    const tagBytes = mode === 'untagged' ? 0 : mode === 'dot1q' ? 4 : 8;
    const effectiveMtu = baseMtu - tagBytes;
    const overheadPct = tagBytes > 0 ? (tagBytes / (baseMtu + tagBytes + 18) * 100).toFixed(3) : 0;
    const throughputLoss = tagBytes > 0
        ? ((tagBytes / (baseMtu + 18 + tagBytes)) * speedGbps).toFixed(4)
        : 0;
    div.innerHTML = `
        <strong>Tag overhead:</strong> ${tagBytes} bytes per frame<br>
        <strong>Effective payload MTU:</strong> ${effectiveMtu} bytes (set this on routed sub-interfaces)<br>
        <strong>Frame overhead:</strong> ${overheadPct}% of wire bandwidth consumed by tag bytes<br>
        <strong>Throughput lost at ${speedGbps} Gbps:</strong> ~${throughputLoss} Gbps<br>
        ${tagBytes > 0 ? `<br><em>Recommendation: If running IP over this trunk, set interface MTU to ${effectiveMtu} to avoid fragmentation, or increase the physical MTU to ${baseMtu + tagBytes} if the switch supports jumbo frames.</em>` : ''}`;
}

AutoCalc.bind({ fields: ['vlanList'], results: ['vlanResult'], run: parseVlanList });
AutoCalc.bind({ fields: ['baseMtu', 'tagMode', 'linkSpeed'], results: ['overheadResult'], run: calcOverhead });
