/* Temperature Converter */
'use strict';

const ABSOLUTE_ZERO_C = -273.15;
const toFahrenheit = c => c * 9 / 5 + 32;
const toCelsius = f => (f - 32) * 5 / 9;

function convertTemperatures() {
    const cel = AutoCalc.num('cel', 'Degrees Celsius', ABSOLUTE_ZERO_C, Infinity);
    const fah = AutoCalc.num('fah', 'Degrees Fahrenheit', -459.67, Infinity);
    document.getElementById('celInput').textContent = cel;
    document.getElementById('ctf').textContent = toFahrenheit(cel).toFixed(2) + ' °F';
    document.getElementById('fahInput').textContent = fah;
    document.getElementById('ftc').textContent = toCelsius(fah).toFixed(2) + ' °C';
}

if (typeof document !== 'undefined') {
    document.querySelectorAll('.result-section').forEach((el, i) => { el.id = el.id || 'temperatureResult' + i; });
    AutoCalc.bind({
        fields: ['cel', 'fah'],
        results: ['temperatureResult0', 'temperatureResult1'],
        run: convertTemperatures
    });
} else {
    module.exports = { toFahrenheit, toCelsius };
}
