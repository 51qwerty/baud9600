/**
 * Baud 9600 - shared auto-calculate helper.
 *
 * AutoCalc.bind({fields, run, results, share, onRestore})
 *   Runs `run` on page load and shortly after any field changes. `run` throws
 *   AutoCalc.error(message, fieldId) for bad input: the message shows beside the
 *   field and the last good result stays on screen, dimmed.
 * AutoCalc.onPaste(selector, run)   Runs `run` right after text is pasted.
 * AutoCalc.notice(message, after)   Inline replacement for alert(), shown after
 *                                   element `after` or beside the text box.
 */
(function (root) {
'use strict';

const DELAY_MS = 250;
const MAX_URL_LENGTH = 2000;

function error(message, fieldId) {
    const e = new Error(message);
    e.field = fieldId;
    e.isInputError = true;
    return e;
}

function parseIPv4(text) {
    const m = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(String(text).trim());
    if (!m) return null;
    const p = m.slice(1).map(Number);
    if (p.some(function (n) { return n > 255; })) return null;
    return ((p[0] << 24) | (p[1] << 16) | (p[2] << 8) | p[3]) >>> 0;
}

/** Read a whole number from a field, enforcing its limits. */
function int(id, min, max, name) {
    const raw = document.getElementById(id).value.trim();
    const n = Number(raw);
    if (raw === '' || !Number.isInteger(n) || n < min || n > max) {
        throw error(name + ' must be a whole number from ' + min + ' to ' + max + '.', id);
    }
    return n;
}

/** Read a number from a field: at least `min` (or above it, if `above`) and at most `max`. */
function num(id, name, min, max, above) {
    const raw = document.getElementById(id).value.trim();
    const n = Number(raw);
    if (raw === '' || !Number.isFinite(n) || n < min || (above && n === min) || n > max) {
        throw error(name + ' must be a number ' + (above ? 'greater than ' : 'from ') + min +
                    (max === Infinity ? '' : (above ? ', up to ' : ' to ') + max.toLocaleString('en-US')) + '.', id);
    }
    return n;
}

function addStyles() {
    if (document.getElementById('auto-calc-styles')) return;
    const s = document.createElement('style');
    s.id = 'auto-calc-styles';
    s.textContent =
        '.ac-error{background:#ffebee;color:#b71c1c;border-left:4px solid #c62828;border-radius:4px;' +
        'padding:8px 12px;margin-top:8px;font-size:14px;line-height:1.4;flex-basis:100%}' +
        '.ac-stale{opacity:.45}' +
        '.ac-tools{display:flex;justify-content:flex-end;margin:12px 0 0}' +
        '.ac-copy{padding:8px 16px;font-size:14px;border:1px solid #ced4da;border-radius:6px;' +
        'background:#fff;color:#333;cursor:pointer}' +
        '.ac-copy:hover{background:#f1f3f5}';
    document.head.appendChild(s);
}

function errorBox(message) {
    const box = document.createElement('div');
    box.className = 'ac-error';
    box.setAttribute('role', 'alert');
    box.textContent = message;
    return box;
}

function valueOf(el) { return el.type === 'checkbox' ? (el.checked ? '1' : '0') : el.value; }

function restore(els) {
    const params = new URLSearchParams(location.search);
    let found = false;
    els.forEach(function (el) {
        if (!params.has(el.id)) return;
        const v = params.get(el.id);
        if (el.type === 'checkbox') el.checked = v === '1';
        else if (el.tagName === 'SELECT') {
            if (!Array.from(el.options).some(function (o) { return o.value === v; })) return;
            el.value = v;
        } else el.value = v;
        found = true;
    });
    return found;
}

function remember(els) {
    const url = new URL(location.href);
    els.forEach(function (el) { url.searchParams.set(el.id, valueOf(el)); });
    if (url.href.length <= MAX_URL_LENGTH) {
        // Called on the prototype because Analytics wraps history.replaceState and would
        // count a page view, with the inputs in its address, each time a field changes.
        try { History.prototype.replaceState.call(history, history.state, '', url); } catch (e) { /* file:// or rate limit */ }
    }
}

function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        const ok = document.execCommand('copy');
        ta.remove();
        if (ok) resolve(); else reject(new Error('copy failed'));
    });
}

function addCopyButton(resultEls) {
    const row = document.createElement('div');
    row.className = 'ac-tools';
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'ac-copy';
    btn.textContent = 'Copy results';
    btn.addEventListener('click', function () {
        const text = resultEls.map(function (el) { return el.innerText.trim(); }).filter(Boolean).join('\n\n');
        copyText(text).then(function () { btn.textContent = 'Copied'; },
                            function () { btn.textContent = 'Copy failed'; });
        setTimeout(function () { btn.textContent = 'Copy results'; }, 1500);
    });
    row.appendChild(btn);
    resultEls[resultEls.length - 1].insertAdjacentElement('afterend', row);
}

function bind(options) {
    addStyles();
    const els = options.fields.map(function (id) { return document.getElementById(id); });
    const resultEls = options.results.map(function (id) { return document.getElementById(id); });
    let box = null;
    let timer = null;

    function clearError() {
        if (box) { box.remove(); box = null; }
        els.forEach(function (el) { el.removeAttribute('aria-invalid'); });
        resultEls.forEach(function (el) { el.classList.remove('ac-stale'); });
    }

    function update() {
        clearTimeout(timer);
        clearError();
        try {
            options.run();
            return true;
        } catch (e) {
            if (!e.isInputError) throw e;
            const field = document.getElementById(e.field) || els[0];
            box = errorBox(e.message);
            field.setAttribute('aria-invalid', 'true');
            field.insertAdjacentElement('afterend', box);
            resultEls.forEach(function (el) { el.classList.add('ac-stale'); });
            return false;
        }
    }

    function updateAndShare() {
        const ok = update();
        if (ok && options.share !== false) remember(els);
        return ok;
    }

    function changed(delay) {
        clearTimeout(timer);
        timer = setTimeout(updateAndShare, delay);
    }

    els.forEach(function (el) {
        const instant = el.tagName === 'SELECT' || el.type === 'checkbox';
        el.addEventListener(instant ? 'change' : 'input', function () { changed(instant ? 0 : DELAY_MS); });
        if (!instant && el.tagName !== 'TEXTAREA') {
            el.addEventListener('keydown', function (ev) {
                if (ev.key === 'Enter') { ev.preventDefault(); changed(0); }
            });
        }
    });

    const restored = options.share !== false && restore(els);
    if (restored && options.onRestore) options.onRestore();
    if (options.copy !== false) addCopyButton(resultEls);
    update();
    return { update: updateAndShare };
}

// ── Paste-and-analyze tools ─────────────────────────────────────────────────

let lastTextarea = null;
let noticeBox = null;

let clearsNotices = false;

function clearNotice() { if (noticeBox) { noticeBox.remove(); noticeBox = null; } }

/** A message about old input should not outlive the next action. */
function clearNoticesOnAction() {
    if (clearsNotices) return;
    clearsNotices = true;
    document.addEventListener('input', clearNotice, true);
    document.addEventListener('click', clearNotice, true);
}

function notice(message, after) {
    addStyles();
    clearNotice();
    clearNoticesOnAction();
    const target = after || (lastTextarea && lastTextarea.isConnected ? lastTextarea : document.querySelector('main textarea, textarea'));
    noticeBox = errorBox(message);
    noticeBox.style.whiteSpace = 'pre-line';
    if (target) target.insertAdjacentElement('afterend', noticeBox);
}

function onPaste(selector, run) {
    document.addEventListener('paste', function (ev) {
        const el = ev.target.closest && ev.target.closest(selector);
        if (!el) return;
        lastTextarea = el;
        setTimeout(function () { if (el.value.trim()) run(); }, 0); // after the text lands
    });
    clearNoticesOnAction();
}

root.AutoCalc = { bind: bind, error: error, int: int, num: num, copyText: copyText, parseIPv4: parseIPv4, onPaste: onPaste, notice: notice };
if (typeof module !== 'undefined' && module.exports) module.exports = root.AutoCalc;
})(typeof window !== 'undefined' ? window : globalThis);
