/* RF Fresnel Zone Calculator */
'use strict';

function fresnelZone() {
    const hz = AutoCalc.num('frequency', 'Frequency', 0, Infinity, true) * RF.HZ[document.getElementById('freunit').value];
    const distance = AutoCalc.num('distance', 'Distance', 0, Infinity, true);
    const miles = document.getElementById('unit').value === 'feet'; // the "feet" option is labelled Miles
    const radius = RF.fresnelRadius(distance * (miles ? RF.METERS_PER_MILE : 1000), hz);
    document.getElementById('fnr').textContent = RF.lengthText(radius);
    document.getElementById('clearance').textContent = RF.lengthText(radius * 0.6);
    document.getElementById('center').textContent = RF.format(distance / 2, 6) + (miles ? ' miles' : ' km') + ' from the first antenna';
    document.getElementById('results').classList.add('show');
}

AutoCalc.bind({ fields: ['frequency', 'freunit', 'distance', 'unit'], results: ['results'], run: fresnelZone });
