/* RF RSS Path Loss Estimator */
'use strict';

const OBSTRUCTIONS = ['first', 'second', 'third', 'fourth', 'fifth', 'sixth'];

function receivedPower() {
    const txPower = AutoCalc.num('txDB', 'Transmit power', -200, 200);
    const gains = AutoCalc.num('gainDB', 'Total gains', -200, 200);
    const distance = AutoCalc.num('distance', 'Distance', 0, Infinity, true);
    const meters = distance * (document.getElementById('distanceUnit').value === 'feet' ? RF.METERS_PER_FOOT : 1);
    const ghz = AutoCalc.num('frequency', 'Frequency', 0, Infinity, true);
    const pathLoss = RF.checkedPathLoss(meters, ghz * 1e9, 'distance');
    const obstructions = OBSTRUCTIONS.reduce((sum, id) => sum + Number(document.getElementById(id).selectedOptions[0].dataset.db), 0);
    const show = (id, value, unit) => { document.getElementById(id).textContent = Number(value.toFixed(2)) + ' ' + unit; };
    show('displayTxPower', txPower, 'dBm');
    show('displayGains', gains, 'dB');
    show('displayPathLoss', pathLoss, 'dB');
    show('displayObstructions', obstructions, 'dB');
    show('displayLosses', pathLoss + obstructions, 'dB');
    show('displayRxPower', txPower + gains - pathLoss - obstructions, 'dBm');
    document.getElementById('resultsSection').style.display = 'block';
}

// Many materials share a dB value, so number the options: a shared link then reopens with the same material
OBSTRUCTIONS.forEach(id => Array.from(document.getElementById(id).options).forEach((option, i) => {
    option.dataset.db = option.value;
    option.value = String(i);
}));

AutoCalc.bind({
    fields: ['txDB', 'gainDB', 'distance', 'distanceUnit', 'frequency'].concat(OBSTRUCTIONS),
    results: ['resultsSection'],
    run: receivedPower
});
