/* Friis Transmission Equation Calculator */
'use strict';

function friis() {
    const hz = AutoCalc.num('frequency', 'Frequency', 0, Infinity, true) * RF.HZ[document.getElementById('freunit').value];
    const distance = AutoCalc.num('distance', 'Distance', 0, Infinity, true);
    const miles = document.getElementById('unit').value === 'feet'; // the "feet" option is labelled Miles
    const meters = distance * (miles ? RF.METERS_PER_MILE : 1000);
    const txPower = AutoCalc.num('txPower', 'Transmit power', -200, 200);
    const txGain = AutoCalc.num('txGain', 'Transmitting antenna gain', -100, 100);
    const rxGain = AutoCalc.num('rxGain', 'Receiving antenna gain', -100, 100);
    const loss = RF.checkedPathLoss(meters, hz, 'distance');
    const received = txPower + txGain + rxGain - loss;

    document.getElementById('rxPower').textContent =
        received.toFixed(2) + ' dBm (' + RF.format(RF.dbmToMilliwatts(received), 4) + ' mW)';
    document.getElementById('pathLoss').textContent = loss.toFixed(2) + ' dB';
    document.getElementById('fnr').textContent = RF.lengthText(RF.fresnelRadius(meters, hz));
    document.getElementById('center').textContent = RF.format(distance / 2, 6) + (miles ? ' miles' : ' km') + ' from the first antenna';
    document.getElementById('resultsSection').style.display = 'block';
}

AutoCalc.bind({
    fields: ['txPower', 'txGain', 'rxGain', 'frequency', 'freunit', 'distance', 'unit'],
    results: ['resultsSection'],
    run: friis
});
