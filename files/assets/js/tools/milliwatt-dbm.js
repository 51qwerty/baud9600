/* Milliwatt to dBm Converter */
'use strict';

function convertPower() {
    const mw = AutoCalc.num('mW', 'Milliwatts', 0, Infinity, true);
    const dbm = AutoCalc.num('dBm', 'dBm', -300, 300);
    document.getElementById('mWtodBm').textContent = RF.format(mw, 12) + ' mW = ' + RF.milliwattsToDbm(mw).toFixed(2) + ' dBm';
    document.getElementById('dBmtomW').textContent = dbm + ' dBm = ' + RF.format(RF.dbmToMilliwatts(dbm), 5) + ' mW';
    document.getElementById('results').style.display = 'block';
}

AutoCalc.bind({ fields: ['mW', 'dBm'], results: ['results'], run: convertPower });
