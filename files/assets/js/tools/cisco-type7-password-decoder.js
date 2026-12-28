/**
 * Baud 9600 - Cisco Type 7 password encoder and decoder.
 * Works while typing. Passwords stay in the page and are never put in its address.
 */
(function () {
'use strict';

const KEY = 'dsfd;kfoA,.iyewrkldJKDHSUBsgvca69834ncxv9873254k;fg87';
const LAST_IOS_SALT = 15; // Cisco IOS itself only picks 0 to 15

/** Pull the hash out of a pasted line such as "username bob password 7 0822455D0A16". */
function findHash(text) {
    const line = /(?:^|\s)7\s+([0-9A-Fa-f]{4,})(?:\s|$)/.exec(text);
    return line ? line[1] : text.trim();
}

/** Returns {text, salt}, or throws a plain Error that explains the problem. */
function decode(hash) {
    if (!/^[0-9A-Fa-f]+$/.test(hash)) throw new Error('A Type 7 password contains only the characters 0-9 and A-F.');
    if (hash.length < 4 || hash.length % 2) throw new Error('A Type 7 password has an even number of characters, at least 4.');
    const salt = /^\d\d/.test(hash) ? Number(hash.slice(0, 2)) : NaN;
    if (!(salt < KEY.length)) throw new Error('The first two characters must be a number from 00 to ' + (KEY.length - 1) + '.');
    let text = '';
    for (let i = 2; i < hash.length; i += 2) {
        text += String.fromCharCode(parseInt(hash.slice(i, i + 2), 16) ^ KEY.charCodeAt((salt + i / 2 - 1) % KEY.length));
    }
    if (/[\x00-\x1f\x7f]/.test(text)) throw new Error('This does not decode to readable text. Check that the whole password was copied.');
    return { text, salt };
}

function encode(text, salt) {
    if (!/^[\x20-\x7e]+$/.test(text)) throw new Error('Type 7 passwords can only use plain English letters, digits, and symbols.');
    let hash = String(salt).padStart(2, '0');
    for (let i = 0; i < text.length; i++) {
        hash += (text.charCodeAt(i) ^ KEY.charCodeAt((salt + i) % KEY.length)).toString(16).toUpperCase().padStart(2, '0');
    }
    return hash;
}

if (typeof document === 'undefined') { module.exports = { findHash, decode, encode }; return; }

const byId = id => document.getElementById(id);
const set = (id, text) => { byId(id).textContent = text; };
const DECODE_EXAMPLES = ['111918160405041E00', '060506324F41', '08701E1D5D4C53'];
const ENCODE_EXAMPLES = ['cisco', 'P@ssw0rd!', '12345'];

function attempt(fieldId, work) {
    try { return work(); } catch (e) { throw AutoCalc.error(e.message, fieldId); }
}

const decoder = AutoCalc.bind({
    fields: ['encryptedPassword'], results: ['decodeResults'], share: false, copy: false,
    run() {
        const hash = findHash(byId('encryptedPassword').value);
        byId('decodeResults').classList.toggle('show', hash !== '');
        if (!hash) return;
        const result = attempt('encryptedPassword', () => decode(hash));
        set('decodeEncryptedValue', hash);
        set('decodePlaintextValue', result.text);
        set('decodeSaltIndex', `${result.salt} (starts at character '${KEY[result.salt]}')`);
    }
});

// One random salt per visit, so the result does not jump about while typing
const randomSalt = Math.floor(Math.random() * (LAST_IOS_SALT + 1));

const encoder = AutoCalc.bind({
    fields: ['plaintextPassword', 'saltIndex'], results: ['encodeResults'], share: false, copy: false,
    run() {
        const text = byId('plaintextPassword').value;
        byId('encodeResults').classList.toggle('show', text !== '');
        if (!text) return;
        const salt = byId('saltIndex').value.trim() === '' ? randomSalt : AutoCalc.int('saltIndex', 0, KEY.length - 1, 'Salt index');
        const hash = attempt('plaintextPassword', () => encode(text, salt));
        set('encodePlaintextValue', text);
        set('encodeEncryptedValue', hash);
        set('encodeSaltIndex', `${salt} (character '${KEY[salt]}')`);
        set('encodeErrorContainer', text.length > 25 ? 'Cisco Type 7 passwords are typically limited to 25 characters.' : '');
    }
});

function fill(id, value, tool) {
    byId(id).value = value;
    tool.update();
    return byId(id);
}

window.loadDecodeExample = n => fill('encryptedPassword', DECODE_EXAMPLES[n - 1], decoder);
window.loadEncodeExample = n => fill('plaintextPassword', ENCODE_EXAMPLES[n - 1], encoder);
window.transferToEncode = () => fill('plaintextPassword', byId('decodePlaintextValue').textContent, encoder).focus();
window.transferToDecode = () => fill('encryptedPassword', byId('encodeEncryptedValue').textContent, decoder).focus();
window.toggleAdvancedOptions = () => {
    const open = byId('showAdvanced').checked;
    byId('advancedOptions').classList.toggle('show', open);
    if (!open) fill('saltIndex', '', encoder);
};
window.copyToClipboard = (id, button) => {
    const label = button.textContent;
    AutoCalc.copyText(byId(id).textContent).then(() => { button.textContent = 'Copied!'; }, () => { button.textContent = 'Copy failed'; });
    setTimeout(() => { button.textContent = label; }, 1500);
};
})();
