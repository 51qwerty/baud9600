/* NIC Ring Buffer & IRQ Affinity Calculator */
'use strict';

const MIN_RING = 256;  // common driver default; smaller rings drop packets in bursts
const MAX_RING = 4096; // common hardware limit
const FRAME_BYTES = { bulk: 9000, rpc: 1500, pps: 64 };

/** Ring size, queue count and CPU list for a link */
function nicSettings(speedGbps, cpus, profile, coalesceUs) {
    // Frames that arrive during one coalescing interval
    const needed = Math.ceil(speedGbps * 1000 * coalesceUs / (8 * FRAME_BYTES[profile]));
    let ring = MIN_RING;
    while (ring < needed && ring < MAX_RING) ring *= 2;

    const queueCap = speedGbps <= 1 ? 4 : speedGbps <= 10 ? 8 : speedGbps <= 25 ? 16 : 32;
    const queues = Math.min(cpus, queueCap);

    // Leave CPU 0 to the rest of the system when there is a spare CPU
    const first = queues <= 4 && cpus > queues ? 1 : 0;
    const last = first + queues - 1;
    return { needed, ring, queues, cpuList: first === last ? String(first) : first + '-' + last };
}

let nicCommands = '';

function calcNic() {
    const speedGbps = Number(document.getElementById('linkSpeed').value);
    const cpus = AutoCalc.int('cpuCount', 1, 1024, 'CPU cores');
    const coalesceUs = AutoCalc.int('coalesceUs', 1, 1000, 'Interrupt coalescing');
    const profile = document.getElementById('trafficProfile').value;
    const iface = document.getElementById('ifName').value.trim() || 'eth0';
    // The name goes into shell commands and the page, so allow only what Linux names normally use.
    if (!/^[A-Za-z0-9][A-Za-z0-9_.:@-]{0,14}$/.test(iface)) {
        throw AutoCalc.error('Interface name must be 1 to 15 letters, digits, or _ . : @ -', 'ifName');
    }
    const s = nicSettings(speedGbps, cpus, profile, coalesceUs);

    nicCommands = `# Set ring buffer (${iface})
ethtool -G ${iface} rx ${s.ring} tx ${s.ring}

# Set RSS queue count
ethtool -L ${iface} combined ${s.queues}

# Set interrupt coalescing
ethtool -C ${iface} rx-usecs ${coalesceUs} tx-usecs ${coalesceUs}`;

    const reason = s.needed > MAX_RING ? `limited to ${MAX_RING}, the most many NICs support`
        : s.needed <= MIN_RING ? `raised to ${MIN_RING}, to absorb bursts`
        : `rounded up to ${s.ring} (power of 2)`;
    const div = document.getElementById('nicResult');
    div.style.display = 'block';
    div.innerHTML = `<div class="result-section">
        <div class="section-header">Recommended Settings</div>
        <div class="section-content">
            <div class="metric-grid">
                <div class="metric-card"><div class="metric-value">${s.ring}</div><div class="metric-label">Ring buffer size (RX &amp; TX)</div></div>
                <div class="metric-card"><div class="metric-value">${s.queues}</div><div class="metric-label">RSS queues</div></div>
                <div class="metric-card"><div class="metric-value">${coalesceUs} μs</div><div class="metric-label">Interrupt coalescing</div></div>
                <div class="metric-card"><div class="metric-value">${speedGbps} Gbps</div><div class="metric-label">Link speed</div></div>
            </div>
            <div class="info-box">
                <strong>Calculation:</strong> ceil(${speedGbps}Gbps &times; ${coalesceUs}μs / (8 &times; ${FRAME_BYTES[profile]}B)) = ${s.needed} &rarr; ${reason}.
                Run <code>ethtool -g ${iface}</code> to see the limit of your NIC.
            </div>
            <div class="cmd-block">${nicCommands}

# Pin the queues to CPUs ${s.cpuList}, one CPU per queue (run after ethtool -L)
# Stop irqbalance first, or it will move the IRQs again: systemctl stop irqbalance
# Find IRQ numbers: grep ${iface} /proc/interrupts | awk '{print $1}' | tr -d ':'
# Then, for each queue: echo &lt;CPU&gt; &gt; /proc/irq/&lt;N&gt;/smp_affinity_list</div>
            <button type="button" class="calc-button" style="margin-top:10px;padding:10px 24px;font-size:14px" onclick="copyBlock()">Copy Commands</button>
        </div>
    </div>`;
}

function copyBlock() {
    AutoCalc.copyText(nicCommands);
}

if (typeof document !== 'undefined') {
    AutoCalc.bind({
        fields: ['linkSpeed', 'cpuCount', 'trafficProfile', 'coalesceUs', 'ifName'],
        results: ['nicResult'],
        copy: false, // the result has its own copy button
        run: calcNic
    });
} else {
    module.exports = { nicSettings };
}
