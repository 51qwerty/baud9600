/* ECMP Flow Hash Calculator */

function toBytes(srcIp32, dstIp32, srcPort, dstPort, proto) {
    return [
        (srcIp32 >>> 24) & 0xff, (srcIp32 >>> 16) & 0xff,
        (srcIp32 >>> 8) & 0xff, srcIp32 & 0xff,
        (dstIp32 >>> 24) & 0xff, (dstIp32 >>> 16) & 0xff,
        (dstIp32 >>> 8) & 0xff, dstIp32 & 0xff,
        (srcPort >>> 8) & 0xff, srcPort & 0xff,
        (dstPort >>> 8) & 0xff, dstPort & 0xff,
        proto & 0xff
    ];
}

function hashXor(srcIp32, dstIp32, srcPort, dstPort) {
    return (srcIp32 ^ dstIp32 ^ (srcPort ^ dstPort)) >>> 0;
}

function hashCrc32(bytes) {
    let crc = 0xFFFFFFFF;
    const table = buildCrc32Table();
    for (const b of bytes) {
        crc = (table[(crc ^ b) & 0xff] ^ (crc >>> 8)) >>> 0;
    }
    return (crc ^ 0xFFFFFFFF) >>> 0;
}

let _crc32Table = null;
function buildCrc32Table() {
    if (_crc32Table) return _crc32Table;
    _crc32Table = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
        let c = i;
        for (let j = 0; j < 8; j++) {
            c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
        }
        _crc32Table[i] = c;
    }
    return _crc32Table;
}

function hashFnv1a(bytes) {
    // FNV-1a 32-bit: offset_basis=2166136261, prime=16777619
    let h = 2166136261;
    for (const b of bytes) {
        h = Math.imul(h ^ b, 16777619) >>> 0;
    }
    return h >>> 0;
}

function calcHash() {
    const srcIp = document.getElementById('srcIp').value.trim();
    const dstIp = document.getElementById('dstIp').value.trim();
    const srcIp32 = AutoCalc.parseIPv4(srcIp);
    const dstIp32 = AutoCalc.parseIPv4(dstIp);
    if (srcIp32 === null) throw AutoCalc.error('Enter an IPv4 address such as 10.0.0.1.', 'srcIp');
    if (dstIp32 === null) throw AutoCalc.error('Enter an IPv4 address such as 10.0.1.1.', 'dstIp');
    const srcPort = AutoCalc.int('srcPort', 0, 65535, 'Source port');
    const dstPort = AutoCalc.int('dstPort', 0, 65535, 'Destination port');
    const proto = parseInt(document.getElementById('proto').value, 10);
    const numUplinks = AutoCalc.int('numUplinks', 2, 64, 'Number of uplinks');
    const div = document.getElementById('hashResult');
    div.style.display = 'block';

    const bytes = toBytes(srcIp32, dstIp32, srcPort, dstPort, proto);
    const xorHash = hashXor(srcIp32, dstIp32, srcPort, dstPort);
    const crcHash = hashCrc32(bytes);
    const fnvHash = hashFnv1a(bytes);

    const xorUplink = (xorHash % numUplinks) + 1;
    const crcUplink = (crcHash % numUplinks) + 1;
    const fnvUplink = (fnvHash % numUplinks) + 1;

    div.innerHTML = `<div class="result-section">
        <div class="section-header">Hash Result</div>
        <div class="section-content">
            <div style="margin-bottom: 20px; padding: 12px; background: white; border-radius: 6px; border-left: 4px solid #4CAF50;">
                <strong>5-tuple:</strong> ${srcIp}:${srcPort} \u2192 ${dstIp}:${dstPort} proto=${proto} | ${numUplinks} uplinks
            </div>
            <div class="hash-grid">
                <div class="data-row">
                    <div class="data-label">XOR (Cisco legacy)</div>
                    <div class="data-value">0x${xorHash.toString(16).toUpperCase().padStart(8,'0')}</div>
                    <span class="uplink-badge">Uplink ${xorUplink}</span>
                </div>
                <div class="data-row">
                    <div class="data-label">CRC32 (Arista / NX-OS)</div>
                    <div class="data-value">0x${crcHash.toString(16).toUpperCase().padStart(8,'0')}</div>
                    <span class="uplink-badge">Uplink ${crcUplink}</span>
                </div>
                <div class="data-row">
                    <div class="data-label">FNV-1a (Juniper)</div>
                    <div class="data-value">0x${fnvHash.toString(16).toUpperCase().padStart(8,'0')}</div>
                    <span class="uplink-badge">Uplink ${fnvUplink}</span>
                </div>
            </div>
        </div>
    </div>`;
}

AutoCalc.bind({
    fields: ['srcIp', 'dstIp', 'srcPort', 'dstPort', 'proto', 'numUplinks'],
    results: ['hashResult'],
    run: calcHash
});
