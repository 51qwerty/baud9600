/* Optical Link Budget Calculator */
'use strict';

// Average power in dBm (per lane for SR4 and LR4) and reach in meters, from the Cisco transceiver data sheets
const SFP_MODULES = {
    '1000BASE-SX': { speed: '1 Gbps', txMin: -9.5, txMax: -3, rxMin: -17, rxMax: 0, wavelength: 850, reach: { OM3: 550, OM4: 550, OM5: 550 } },
    '1000BASE-LX': { speed: '1 Gbps', txMin: -9.5, txMax: -3, rxMin: -20, rxMax: -3, wavelength: 1310, reach: { OS2: 10000, OM3: 550, OM4: 550 } },
    '1000BASE-ZX': { speed: '1 Gbps', txMin: 0, txMax: 5, rxMin: -23, rxMax: -3, wavelength: 1550, reach: { OS2: 70000 } },
    '10GBASE-SR': { speed: '10 Gbps', txMin: -7.3, txMax: -1.2, rxMin: -9.9, rxMax: -1, wavelength: 850, reach: { OM3: 300, OM4: 400, OM5: 400 } },
    '10GBASE-LR': { speed: '10 Gbps', txMin: -8.2, txMax: 0.5, rxMin: -14.4, rxMax: 0.5, wavelength: 1310, reach: { OS2: 10000 } },
    '10GBASE-ER': { speed: '10 Gbps', txMin: -4.7, txMax: 4, rxMin: -15.8, rxMax: -1, wavelength: 1550, reach: { OS2: 40000 } },
    '10GBASE-ZR': { speed: '10 Gbps', txMin: 0, txMax: 4, rxMin: -24, rxMax: -7, wavelength: 1550, reach: { OS2: 80000 } },
    '25GBASE-SR': { speed: '25 Gbps', txMin: -8.4, txMax: 2.4, rxMin: -10.3, rxMax: 2.4, wavelength: 850, reach: { OM3: 70, OM4: 100, OM5: 100 } },
    '25GBASE-LR': { speed: '25 Gbps', txMin: -7, txMax: 2, rxMin: -13.3, rxMax: 2, wavelength: 1310, reach: { OS2: 10000 } },
    '40GBASE-SR4': { speed: '40 Gbps', txMin: -7.6, txMax: -1, rxMin: -9.5, rxMax: 2.4, wavelength: 850, reach: { OM3: 100, OM4: 150, OM5: 150 } },
    '40GBASE-LR4': { speed: '40 Gbps', txMin: -7, txMax: 2.3, rxMin: -13.7, rxMax: 2.3, wavelength: 1310, reach: { OS2: 10000 } },
    '100GBASE-SR4': { speed: '100 Gbps', txMin: -8.4, txMax: 2.4, rxMin: -10.3, rxMax: 2.4, wavelength: 850, reach: { OM3: 70, OM4: 100, OM5: 100 } },
    '100GBASE-LR4': { speed: '100 Gbps', txMin: -4.3, txMax: 4.5, rxMin: -10.6, rxMax: 4.5, wavelength: 1310, reach: { OS2: 10000 } }
};

// dB per km
const FIBER_ATTENUATION = {
    OS2: { 1310: 0.4, 1550: 0.25 },
    OM3: { 850: 3, 1310: 1 },
    OM4: { 850: 3, 1310: 1 },
    OM5: { 850: 3, 1310: 1 }
};
const KM_PER_UNIT = { km: 1, m: 0.001, ft: 0.0003048 };
const FUSION_SPLICE_LOSS = 0.1;
const MECHANICAL_SPLICE_LOSS = 0.3;

function linkBudget({ module, fiber, km, connectorPairs, connectorLoss, fusionSplices, mechanicalSplices, safetyMargin }) {
    const sfp = SFP_MODULES[module];
    const attenuation = FIBER_ATTENUATION[fiber][sfp.wavelength];
    const losses = {
        fiber: km * attenuation,
        connectors: connectorPairs * connectorLoss,
        fusion: fusionSplices * FUSION_SPLICE_LOSS,
        mechanical: mechanicalSplices * MECHANICAL_SPLICE_LOSS
    };
    const totalLoss = losses.fiber + losses.connectors + losses.fusion + losses.mechanical;
    const budget = sfp.txMin - sfp.rxMin; // worst case: weakest transmitter
    const margin = Number((budget - totalLoss - safetyMargin).toFixed(6)); // drop floating point dust around 0
    const reach = sfp.reach[fiber];
    const strongest = sfp.txMax - totalLoss;
    return {
        sfp, attenuation, losses, totalLoss, budget, margin, reach, strongest,
        tooFar: km * 1000 > reach + 1e-6,
        overload: strongest > sfp.rxMax + 1e-6
    };
}

function rate({ margin, tooFar, overload }) {
    if (margin < -1) return ['fail', 'FAIL', 'Insufficient power budget. Link will likely not work. Consider shorter distance, better fiber, or different SFP module.'];
    if (tooFar) return ['fail', 'TOO FAR', 'The power budget is not the limit here, but the distance is beyond what this module is rated for on this fiber.'];
    if (overload) return ['warning', 'ATTENUATOR', 'The signal can be too strong for the receiver. Add an attenuator.'];
    if (margin < 0) return ['warning', 'WARNING', 'Marginal power budget. May work but risky. Clean all connectors and verify fiber quality.'];
    if (margin < 2) return ['warning', 'MARGINAL', 'Low power margin. Should work but little headroom for degradation. Monitor link quality.'];
    return ['pass', 'PASS', 'Link has sufficient power budget and should work reliably.'];
}

function calculateLinkBudget() {
    const value = id => document.getElementById(id).value;
    document.getElementById('advancedOptions').classList.toggle('show', document.getElementById('showAdvanced').checked);
    const module = value('sfpModule');
    if (!SFP_MODULES[module]) throw AutoCalc.error('Select a module type.', 'sfpModule');

    // Offer only the fibers this module works with
    const fiberSelect = document.getElementById('fiberType');
    Array.from(fiberSelect.options).forEach(option => {
        option.disabled = option.hidden = !(option.value in SFP_MODULES[module].reach);
    });
    if (!(fiberSelect.value in SFP_MODULES[module].reach)) fiberSelect.value = Object.keys(SFP_MODULES[module].reach)[0];

    const input = {
        module,
        fiber: fiberSelect.value,
        km: AutoCalc.num('distance', 'Link distance', 0, Infinity, true) * KM_PER_UNIT[value('distanceUnit')],
        connectorPairs: AutoCalc.int('connectorPairs', 0, 1000, 'Connector pairs'),
        fusionSplices: AutoCalc.int('fusionSplices', 0, 1000, 'Fusion splices'),
        mechanicalSplices: AutoCalc.int('mechanicalSplices', 0, 1000, 'Mechanical splices'),
        connectorLoss: AutoCalc.num('connectorLoss', 'Connector loss', 0, 10),
        safetyMargin: AutoCalc.num('safetyMargin', 'Safety margin', 0, 30)
    };
    showResults(input, linkBudget(input));
}

function showResults(input, r) {
    const text = (id, content) => { document.getElementById(id).textContent = content; };
    const [status, badge, message] = rate(r);
    const signedMargin = (r.margin >= 0 ? '+' : '') + r.margin.toFixed(2) + ' dB';

    [['resultHeader', 'section-header'], ['summaryBox', 'summary-box'], ['linkMarginDisplay', 'link-margin']].forEach(([id, name]) => {
        document.getElementById(id).className = name + (status === 'pass' ? '' : ' ' + status);
    });
    text('resultBadge', badge);
    text('linkMarginDisplay', signedMargin);
    text('resultMessage', message);
    text('txPower', r.sfp.txMin.toFixed(2) + ' dBm (worst-case)');
    text('rxSensitivity', r.sfp.rxMin.toFixed(2) + ' dBm');
    text('linkBudget', r.budget.toFixed(2) + ' dB');

    const row = (name, detail, loss, style) =>
        `<tr${style || ''}><td>${name}</td><td style="text-align: right;">${detail}</td><td style="text-align: right;">${loss}</td></tr>`;
    const db = n => n.toFixed(2) + ' dB';
    const strong = s => `<strong>${s}</strong>`;
    document.getElementById('lossBreakdown').innerHTML =
        row('Fiber Attenuation', `${input.km.toFixed(3)} km × ${r.attenuation} dB/km`, db(r.losses.fiber)) +
        row('Connector Loss', `${input.connectorPairs} pairs × ${input.connectorLoss.toFixed(2)} dB`, db(r.losses.connectors)) +
        (input.fusionSplices ? row('Fusion Splices', `${input.fusionSplices} × ${FUSION_SPLICE_LOSS} dB`, db(r.losses.fusion)) : '') +
        (input.mechanicalSplices ? row('Mechanical Splices', `${input.mechanicalSplices} × ${MECHANICAL_SPLICE_LOSS} dB`, db(r.losses.mechanical)) : '') +
        row(strong('Total Link Loss'), '', strong(db(r.totalLoss)), ' class="total-row"') +
        row('Safety Margin', 'Accounts for aging, temp, contamination', input.safetyMargin.toFixed(1) + ' dB') +
        row(strong('Link Margin'), strong('Budget - Loss - Margin'), strong(signedMargin),
            ` class="total-row" style="background: ${r.margin >= 0 ? '#d4edda' : '#f8d7da'};"`);

    const warnings = [];
    if (r.tooFar) {
        warnings.push(`<strong>⚠️ Distance Warning:</strong> ${(input.km * 1000).toFixed(0)} meters is beyond the ${r.reach} meters rated for ${input.module} on ${input.fiber}. The link may see bit errors or fail because of dispersion, even with enough power.`);
    }
    if (r.overload) {
        warnings.push(`<strong>⚠️ Receiver Overload:</strong> a strong transmitter (${r.sfp.txMax} dBm) would arrive at ${r.strongest.toFixed(1)} dBm, above the receiver maximum of ${r.sfp.rxMax} dBm. Add an attenuator of at least ${(r.strongest - r.sfp.rxMax).toFixed(1)} dB.`);
    }
    document.getElementById('warningContainer').innerHTML = warnings.map(w => `<div class="warning-message">${w}</div>`).join('');
    document.getElementById('results').classList.add('show');
}

if (typeof document !== 'undefined') {
    AutoCalc.bind({
        fields: ['sfpModule', 'fiberType', 'distance', 'distanceUnit', 'connectorPairs', 'showAdvanced',
            'fusionSplices', 'mechanicalSplices', 'connectorLoss', 'safetyMargin'],
        results: ['results'],
        run: calculateLinkBudget
    });
} else {
    module.exports = { linkBudget, rate };
}
