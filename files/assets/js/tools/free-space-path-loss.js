/* RF Free Space Path Loss Calculator */
'use strict';

function freeSpacePathLoss() {
    const km = AutoCalc.num('distance', 'Distance', 0, Infinity, true);
    const mhz = AutoCalc.num('frequency', 'Frequency', 0, Infinity, true);
    const txGain = AutoCalc.num('txGain', 'Transmitting antenna gain', -100, 100);
    const rxGain = AutoCalc.num('rxGain', 'Receiving antenna gain', -100, 100);
    const loss = RF.checkedPathLoss(km * 1000, mhz * 1e6, 'distance');
    document.getElementById('fsplResultindB').textContent = loss.toFixed(2) + ' dB';
    document.getElementById('fsplResult').textContent = RF.format(Math.pow(10, loss / 10), 4) + ' : 1';
    document.getElementById('fsplNet').textContent = (loss - txGain - rxGain).toFixed(2) + ' dB';
    document.getElementById('results').style.display = 'block';
}

AutoCalc.bind({ fields: ['distance', 'frequency', 'txGain', 'rxGain'], results: ['results'], run: freeSpacePathLoss });
