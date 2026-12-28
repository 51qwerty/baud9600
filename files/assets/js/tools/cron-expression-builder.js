/**
 * Baud 9600 - Cron Expression Builder & Explainer.
 * The five fields and the full expression follow each other; the explanation
 * and next runs update while typing.
 */
(function () {
'use strict';

const MACROS = {
    '@yearly': '0 0 1 1 *', '@annually': '0 0 1 1 *', '@monthly': '0 0 1 * *', '@weekly': '0 0 * * 0',
    '@daily': '0 0 * * *', '@midnight': '0 0 * * *', '@hourly': '0 * * * *'
};
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const FIELDS = [
    { id: 'fMin', name: 'Minute', unit: 'minute', min: 0, max: 59 },
    { id: 'fHour', name: 'Hour', unit: 'hour', min: 0, max: 23 },
    { id: 'fDom', name: 'Day of month', unit: 'day', min: 1, max: 31 },
    { id: 'fMon', name: 'Month', unit: 'month', min: 1, max: 12, words: MONTHS },
    { id: 'fDow', name: 'Day of week', unit: 'day of the week', min: 0, max: 7, words: DAYS }
];
const YEARS_AHEAD = 12; // leap days can be eight years apart

function problem(field, message) {
    const e = new Error(field.name + ': ' + message);
    e.fieldId = field.id;
    return e;
}

function toNumber(text, field) {
    if (field.words) {
        const at = field.words.findIndex(w => w.slice(0, 3).toUpperCase() === text.toUpperCase());
        if (at !== -1) return at + field.min;
    }
    const n = /^\d+$/.test(text) ? Number(text) : NaN;
    if (!(n >= field.min && n <= field.max)) throw problem(field, `use ${field.min} to ${field.max}${field.words ? ' or a three-letter name' : ''}.`);
    return n;
}

/** One field → {values: Set, star, last, parts}. */
function parseField(text, field) {
    const values = new Set();
    if (field.id === 'fDom' && text.toUpperCase() === 'L') return { values, star: false, last: true, parts: [] };
    const parts = text.split(',').map(part => {
        const m = /^(\*|\?|[^-/]+)(?:-([^-/]+))?(?:\/(.+))?$/.exec(part);
        if (!m) throw problem(field, `"${part}" is not a valid value.`);
        const star = m[1] === '*' || m[1] === '?';
        if (star && m[2]) throw problem(field, `"${part}" is not a valid range.`);
        const step = m[3] === undefined ? null : /^\d+$/.test(m[3]) ? Number(m[3]) : 0;
        if (step === 0) throw problem(field, 'the step after / must be 1 or more.');
        const from = star ? field.min : toNumber(m[1], field);
        const to = star ? (field.id === 'fDow' ? 6 : field.max) : m[2] ? toNumber(m[2], field) : step ? field.max : from;
        if (from > to) throw problem(field, `the range ${part} runs backwards.`);
        for (let i = from; i <= to; i += step || 1) values.add(field.id === 'fDow' ? i % 7 : i);
        return { star, from, to, step };
    });
    return { values, star: /^[*?]/.test(text), last: false, parts };
}

/** A line such as "0 9 * * MON-FRI /usr/bin/backup" → five parsed fields, or {reboot: true}. */
function parse(text) {
    const words = text.trim().split(/\s+/);
    const macro = words[0].toLowerCase();
    if (macro === '@reboot') return { reboot: true };
    if (macro[0] === '@' && !MACROS[macro]) throw new Error('Unknown macro. See the list below for the ones cron accepts.');
    const parts = macro[0] === '@' ? MACROS[macro].split(' ') : words;
    if (parts.length < 5) throw new Error('A cron expression has five fields: minute, hour, day of month, month, day of week.');
    const text5 = parts.slice(0, 5);
    return { text: text5, fields: text5.map((t, i) => parseField(t, FIELDS[i])) };
}

/** When both day fields are set, cron runs if either matches; if one starts with *, both must. */
function eitherDay(fields) { return !fields[2].star && !fields[4].star; }

function nextRuns(fields, count, from) {
    const [mins, hours, dom, mon, dow] = fields;
    const sorted = f => [...f.values].sort((a, b) => a - b);
    const runs = [];
    const day = new Date(from.getFullYear(), from.getMonth(), from.getDate());
    const stop = new Date(from.getFullYear() + YEARS_AHEAD, from.getMonth(), from.getDate());
    for (; day < stop && runs.length < count; day.setDate(day.getDate() + 1)) {
        if (!mon.values.has(day.getMonth() + 1)) continue;
        const lastDay = new Date(day.getFullYear(), day.getMonth() + 1, 0).getDate();
        const domOk = dom.last ? day.getDate() === lastDay : dom.values.has(day.getDate());
        const dowOk = dow.values.has(day.getDay());
        if (!(eitherDay(fields) ? domOk || dowOk : domOk && dowOk)) continue;
        for (const h of sorted(hours)) {
            for (const m of sorted(mins)) {
                const at = new Date(day.getFullYear(), day.getMonth(), day.getDate(), h, m);
                // An hour skipped by daylight saving time does not exist that day
                if (at > from && at.getHours() === h && runs.length < count) runs.push(at);
            }
        }
    }
    return runs;
}

function explain(parsed, i) {
    const field = FIELDS[i];
    if (parsed.last) return 'Last day of the month';
    const word = n => field.words ? field.words[(n - field.min) % field.words.length] : String(n);
    return parsed.parts.map(p => {
        const range = p.star ? '' : `${word(p.from)} to ${word(p.to)}`;
        if (p.step > 1) return `Every ${p.step} ${field.unit === 'day of the week' ? 'day' : field.unit}s` + (range ? ` from ${range}` : '');
        if (p.star) return 'Every ' + field.unit;
        return p.from === p.to ? word(p.from) : range;
    }).join(', ');
}

if (typeof document === 'undefined') { module.exports = { parse, nextRuns, explain }; return; }

const byId = id => document.getElementById(id);
const full = byId('fullExpr');
const inputs = FIELDS.map(f => byId(f.id));
const pad = n => String(n).padStart(2, '0');

/** Show the expression in the five boxes, except while someone types in one of them. */
function fillFields(parsed) {
    if (parsed.text && !inputs.includes(document.activeElement)) inputs.forEach((el, i) => { el.value = parsed.text[i]; });
}

function run() {
    let parsed;
    try { parsed = parse(full.value); } catch (e) { throw AutoCalc.error(e.message, e.fieldId || 'fullExpr'); }
    fillFields(parsed);
    byId('cronDisplay').textContent = parsed.reboot ? '@reboot' : parsed.text.join(' ');
    byId('explanationSection').style.display = 'block';
    byId('nextRunSection').style.display = parsed.reboot ? 'none' : 'block';
    if (parsed.reboot) {
        byId('explanationContent').textContent = 'Runs once, when the system starts.';
        return;
    }
    const { fields } = parsed;
    byId('explanationContent').innerHTML = fields.map((f, i) =>
        `<div class="field-explain"><span class="field-label">${FIELDS[i].name}:</span><span>${explain(f, i)}</span></div>`).join('') +
        (eitherDay(fields) ? '<p>Both day fields are set, so cron runs when <strong>either</strong> one matches.</p>' : '') +
        (fields[2].last ? '<p><code>L</code> (last day) works in some schedulers, such as Quartz. Standard Linux cron does not accept it.</p>' : '');
    const runs = nextRuns(fields, 5, new Date());
    byId('nextRunList').innerHTML = runs.map(d => `<li>${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${DAYS[d.getDay()].slice(0, 3)} ${pad(d.getHours())}:${pad(d.getMinutes())}</li>`).join('') +
        (runs.length ? `<li><small>Times use this device's time zone (${Intl.DateTimeFormat().resolvedOptions().timeZone}).</small></li>`
            : '<li>This date never happens, so the job will not run.</li>');
}

if (!full.value) full.value = inputs.map(el => el.value).join(' ');
const tool = AutoCalc.bind({ fields: ['fullExpr'], results: ['explanationSection', 'nextRunSection'], run });

function change(expression) {
    full.value = expression;
    full.dispatchEvent(new Event('input')); // also updates the page address
}
inputs.forEach(el => {
    el.addEventListener('input', () => change(inputs.map(x => x.value.replace(/\s+/g, '') || '*').join(' ')));
    el.addEventListener('blur', () => setTimeout(tool.update, 0));
});
window.setPreset = expression => { change(expression); tool.update(); };
})();
