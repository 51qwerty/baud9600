/* RF AP Coverage Estimator */
'use strict';

// Square feet per access point. Wi-Fi 6, 6E and 7 use the 1,200 to 2,000 range that
// Cisco Meraki recommends for 5 and 6 GHz coverage (Meraki Enterprise RF design guide).
const AP_COVERAGE = {
    n: { data: 5000, voice: 3000, location: 3000 },
    ac: { data: 2500, voice: 2500, location: 2500 },
    ax: { data: 2000, voice: 1200, location: 1200 },
    axe: { data: 2000, voice: 1200, location: 1200 },
    be: { data: 2000, voice: 1200, location: 1200 }
};

function estimateAccessPoints(standard, application, width, length) {
    const coverage = AP_COVERAGE[standard][application];
    const radius = Math.sqrt(coverage / Math.PI);
    const diameter = radius * 2;
    // Location accuracy needs access points out to the exterior walls
    const extra = application === 'location' ? radius : 0;
    const whole = n => Math.max(1, Math.ceil(n - 1e-9));

    let count;
    if (width <= diameter && length <= diameter) count = 1;
    else if (length <= diameter) count = (width + extra) / diameter;
    else if (width <= diameter) count = (length + extra) / diameter;
    else count = (length + extra) * (width + extra) / coverage;

    return {
        coverage, radius, count: whole(count),
        perRow: whole((width + extra) / diameter),
        rows: whole((length + extra) / diameter)
    };
}

function apCountEstimator() {
    const width = AutoCalc.num('width', 'Building width', 0, 100000, true);
    const length = AutoCalc.num('length', 'Building length', 0, 100000, true);
    const r = estimateAccessPoints(document.getElementById('ieee').value, document.getElementById('application').value, width, length);
    const show = (id, text, rowId) => {
        document.getElementById(id).textContent = text;
        document.getElementById(rowId).style.display = 'flex';
    };
    show('coverageValue', r.coverage.toLocaleString('en-US') + ' sq ft', 'coveragePerAp');
    show('radiusValue', r.radius.toFixed(2) + ' feet', 'radiusOfCell');
    show('sqftValue', (length * width).toLocaleString('en-US') + ' sq ft', 'squarefeet');
    show('apCountValue', r.count, 'numberOfAccessPoints');
    show('rowsValue', r.perRow, 'numOfRows');
    show('columnsValue', r.rows, 'numOfColumns');
    document.getElementById('results').classList.add('show');
}

function toggleSection(sectionId) {
    const content = document.getElementById(sectionId + 'Content');
    const collapsed = content.classList.toggle('collapsed');
    content.previousElementSibling.classList.toggle('collapsed', collapsed);
}

if (typeof document !== 'undefined') {
    AutoCalc.bind({ fields: ['ieee', 'application', 'width', 'length'], results: ['resultsContent'], run: apCountEstimator });
} else {
    module.exports = { estimateAccessPoints };
}
