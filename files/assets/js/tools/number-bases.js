/* Decimal-Hex-Binary Converter: whole numbers of any size */
'use strict';

const BASES = {
    decnum: { name: 'decimal', prefix: '', digits: /^\d+$/, section: 'resultFromDecimal', suffix: 'dec' },
    hexnum: { name: 'hexadecimal', prefix: '0x', digits: /^[0-9a-f]+$/i, section: 'resultFromHex', suffix: 'hex' },
    binnum: { name: 'binary', prefix: '0b', digits: /^[01]+$/, section: 'resultFromBinary', suffix: 'bin' }
};

/** Convert text typed in one field; null if it is not a whole number in that base */
function convertBase(fieldId, text) {
    const base = BASES[fieldId];
    let digits = text.replace(/[\s_]/g, '');
    const negative = digits.startsWith('-');
    if (negative) digits = digits.slice(1);
    if (base.prefix && digits.toLowerCase().startsWith(base.prefix)) digits = digits.slice(2);
    if (!base.digits.test(digits)) return null;
    const value = BigInt(base.prefix + digits);
    const sign = negative && value > 0n ? '-' : '';
    return {
        decnum: sign + value.toString(10),
        hexnum: sign + value.toString(16).toUpperCase(),
        binnum: sign + value.toString(2)
    };
}

if (typeof document !== 'undefined') {
    const ids = Object.keys(BASES);
    const field = id => document.getElementById(id);
    let source = 'decnum'; // the field typed in last; the other two follow it

    // Registered before AutoCalc's own listeners, so `source` is current when it runs.
    ids.forEach(id => field(id).addEventListener('input', () => { source = id; }));

    const convert = () => {
        const text = field(source).value.trim();
        const others = ids.filter(id => id !== source);
        const result = text === '' ? null : convertBase(source, text);
        others.forEach(id => { field(id).value = result ? result[id] : ''; });
        if (text !== '' && !result) {
            throw AutoCalc.error(`Enter a whole ${BASES[source].name} number.`, source);
        }
        ids.forEach(id => field(BASES[id].section).classList.toggle('show', result !== null && id === source));
        if (result) ids.forEach(id => { field(id + 'Result' + BASES[source].suffix).textContent = result[id]; });
    };

    window.clearInputs = () => {
        source = 'decnum';
        field(source).value = '';
        field(source).dispatchEvent(new Event('input'));
        field(source).focus();
    };

    AutoCalc.bind({
        fields: ids,
        results: ids.map(id => BASES[id].section),
        onRestore: () => { source = ids.find(id => field(id).value.trim() !== '') || 'decnum'; },
        run: convert
    });
} else {
    module.exports = { convertBase };
}
