/* BGP Decision Process Debugger */
function runDebugger() {
    const readPath = (p, label) => {
        const num = (field, max, name) => AutoCalc.int(p + field, 0, max, `Path ${label} ${name}`);
        const pick = field => document.getElementById(p + field).value;
        const path = {
            weight: num('Weight', 65535, 'weight'),
            lp: num('Lp', 4294967295, 'local preference'),
            local: parseInt(pick('Local'), 10),
            asp: num('Asp', 255, 'AS-path length'),
            origin: parseInt(pick('Origin'), 10),
            med: num('Med', 4294967295, 'MED'),
            type: pick('Type'),
            igp: num('Igp', 4294967295, 'IGP metric'),
            rid: pick('Rid').trim(),
        };
        path.ridNum = AutoCalc.parseIPv4(path.rid);
        if (path.ridNum === null) throw AutoCalc.error('Enter a router ID such as 10.0.0.1.', p + 'Rid');
        return path;
    };
    const a = readPath('a', 'A');
    const b = readPath('b', 'B');

    const resultsSection = document.getElementById('resultsSection');
    resultsSection.style.display = 'block';

    const originName = v => ['IGP (i)','EGP (e)','Incomplete (?)'][v];

    const criteria = [
        {
            name: 'Weight (Cisco)', higher: true, aVal: a.weight, bVal: b.weight,
            aLabel: a.weight, bLabel: b.weight,
            note: 'Higher weight wins. Cisco proprietary, not sent to peers.',
        },
        {
            name: 'Local Preference', higher: true, aVal: a.lp, bVal: b.lp,
            aLabel: a.lp, bLabel: b.lp,
            note: 'Higher local-pref wins. iBGP-propagated, AS-wide policy knob.',
        },
        {
            name: 'Locally Originated', higher: true, aVal: a.local, bVal: b.local,
            aLabel: a.local ? 'Yes' : 'No', bLabel: b.local ? 'Yes' : 'No',
            note: 'Locally originated (network/aggregate) preferred over learned routes.',
        },
        {
            name: 'AS-Path Length', higher: false, aVal: a.asp, bVal: b.asp,
            aLabel: `${a.asp} hops`, bLabel: `${b.asp} hops`,
            note: 'Shorter AS-Path wins.',
        },
        {
            name: 'Origin Code', higher: false, aVal: a.origin, bVal: b.origin,
            aLabel: originName(a.origin), bLabel: originName(b.origin),
            note: 'IGP (i) < EGP (e) < Incomplete (?). Lower numeric value wins.',
        },
        {
            name: 'MED', higher: false, aVal: a.med, bVal: b.med,
            aLabel: a.med, bLabel: b.med,
            note: 'Lower MED wins. Only compared between paths from same neighboring AS (RFC 4271).',
        },
        {
            name: 'eBGP over iBGP',
            aVal: a.type === 'e' ? 0 : 1, bVal: b.type === 'e' ? 0 : 1,
            higher: false,
            aLabel: a.type === 'e' ? 'eBGP' : 'iBGP',
            bLabel: b.type === 'e' ? 'eBGP' : 'iBGP',
            note: 'eBGP paths preferred over iBGP paths.',
        },
        {
            name: 'IGP Metric to Next-Hop', higher: false, aVal: a.igp, bVal: b.igp,
            aLabel: a.igp, bLabel: b.igp,
            note: 'Lower IGP cost to BGP next-hop wins.',
        },
        {
            name: 'BGP Router-ID', higher: false,
            aVal: a.ridNum,
            bVal: b.ridNum,
            aLabel: a.rid, bLabel: b.rid,
            note: 'Lower router-ID wins (final deterministic tie-breaker).',
        },
    ];

    let winner = null;
    const steps = criteria.map((c, i) => {
        let verdict, cls;
        if (winner) {
            // Already decided
            return `<li class="step tie">
                <div class="step-num">${i+1}</div>
                <div class="step-body">
                    <div class="step-name">${c.name}</div>
                    <div class="step-vals">A: ${c.aLabel} | B: ${c.bLabel}</div>
                    <div class="verdict tie">— Skipped (winner already determined) —</div>
                </div>
            </li>`;
        }
        if (c.higher) {
            if (c.aVal > c.bVal) { verdict = 'Path A wins'; cls = 'a'; winner = 'A'; }
            else if (c.bVal > c.aVal) { verdict = 'Path B wins'; cls = 'b'; winner = 'B'; }
            else { verdict = 'Tie — proceed to next criterion'; cls = 'tie'; }
        } else {
            if (c.aVal < c.bVal) { verdict = 'Path A wins'; cls = 'a'; winner = 'A'; }
            else if (c.bVal < c.aVal) { verdict = 'Path B wins'; cls = 'b'; winner = 'B'; }
            else { verdict = 'Tie — proceed to next criterion'; cls = 'tie'; }
        }
        return `<li class="step${winner ? ' decided' : ''}">
            <div class="step-num">${i+1}</div>
            <div class="step-body">
                <div class="step-name">${c.name}</div>
                <div class="step-vals">A: ${c.aLabel} | B: ${c.bLabel}</div>
                <div class="step-vals" style="color:#999;font-size:12px">${c.note}</div>
                <div class="verdict ${cls}">${verdict}</div>
            </div>
        </li>`;
    });

    const winnerBox = winner
        ? `<div class="winner-box${winner === 'B' ? ' b' : ''}">
            <strong>Best Path: Path ${winner}</strong>
           </div>`
        : `<div class="winner-box" style="background:#fff8e0;border-color:#f0a500">
            <strong>Complete tie after all 9 criteria — implementation-specific tiebreaker</strong>
           </div>`;

    document.getElementById('stepList').innerHTML = steps.join('');
    document.getElementById('winnerBox').innerHTML = winnerBox;
}

const PATH_FIELDS = ['Weight', 'Lp', 'Local', 'Asp', 'Origin', 'Med', 'Type', 'Igp', 'Rid'];
AutoCalc.bind({
    fields: PATH_FIELDS.map(f => 'a' + f).concat(PATH_FIELDS.map(f => 'b' + f)),
    results: ['resultsSection'],
    run: runDebugger
});
