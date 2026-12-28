/* Volt Watt Ampere Conversion Calculator */
'use strict';

/** Work out the value named by `solveFor` from the other two. */
function solvePower(solveFor, { voltage, wattage, amperage }, threePhase, powerFactor) {
    const k = (threePhase ? Math.sqrt(3) : 1) * powerFactor;
    if (solveFor === 'voltage') return wattage / (k * amperage);
    if (solveFor === 'amperage') return wattage / (k * voltage);
    return k * voltage * amperage;
}

if (typeof document !== 'undefined') {
    const NAMES = { voltage: 'Voltage', wattage: 'Wattage', amperage: 'Amperage' };
    const byId = id => document.getElementById(id);
    const singlePhaseFormula = byId('formulaInfo').innerHTML;
    // Least recently typed first: that is the value to work out
    const order = ['wattage', 'voltage', 'amperage'];

    const setOrder = () => {
        const solveFor = byId('solveFor').value;
        if (order.includes(solveFor)) order.unshift(order.splice(order.indexOf(solveFor), 1)[0]);
    };

    order.slice().forEach(id => byId(id).addEventListener('input', () => {
        // An emptied field is the one to work out; a typed one moves to the back
        order.splice(order.indexOf(id), 1);
        if (byId(id).value.trim() === '') order.unshift(id);
        else order.push(id);
        byId('solveFor').value = order[0];
    }));

    const calculate = () => {
        const solveFor = NAMES[byId('solveFor').value] ? byId('solveFor').value : 'wattage';
        const values = {};
        Object.keys(NAMES).filter(id => id !== solveFor).forEach(id => {
            values[id] = AutoCalc.num(id, NAMES[id], 0, Infinity, true);
        });
        const threePhase = byId('threePhase').checked;
        values[solveFor] = solvePower(solveFor, values, threePhase, AutoCalc.num('powerFactor', 'Power factor', 0, 1, true));

        const field = byId(solveFor);
        if (document.activeElement !== field) field.value = Number(values[solveFor].toFixed(3));
        byId('voltResult').textContent = values.voltage.toFixed(2) + ' V';
        byId('wattResult').textContent = values.wattage.toFixed(2) + ' W';
        byId('ampResult').textContent = values.amperage.toFixed(2) + ' A';
        ['volt', 'watt', 'amp'].forEach(p => byId(p + 'Result').classList.toggle('highlight', solveFor.startsWith(p)));
        byId('phaseIndicator').textContent = threePhase ? '3-Phase' : 'Single-Phase';
        byId('formulaInfo').innerHTML = threePhase
            ? `<strong>Formulas used (3-Phase):</strong><br>
               Voltage (V) = Wattage (W) / (√3 × Amperage (A) × power factor)<br>
               Wattage (W) = √3 × Voltage (V) × Amperage (A) × power factor<br>
               Amperage (A) = Wattage (W) / (√3 × Voltage (V) × power factor)<br>
               <em>√3 ≈ 1.732, with line-to-line voltage</em>`
            : singlePhaseFormula;
    };

    const calculator = AutoCalc.bind({
        fields: ['voltage', 'wattage', 'amperage', 'powerFactor', 'threePhase', 'solveFor'],
        results: ['powerResults'],
        run: calculate,
        onRestore: setOrder
    });
    // Fill in an emptied field once the person leaves it
    order.slice().forEach(id => byId(id).addEventListener('blur', () => {
        if (byId(id).value.trim() === '') setTimeout(calculator.update, 0);
    }));
} else {
    module.exports = { solvePower };
}
