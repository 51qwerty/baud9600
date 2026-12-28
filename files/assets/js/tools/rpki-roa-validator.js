/**
 * Baud 9600 - RPKI route origin validation against a small sample table.
 * Follows RFC 6811: a ROA covers a route when the route is inside its prefix,
 * whatever the length. maxLength then decides whether the ROA can match.
 */
(function () {
'use strict';

const roa = (prefix, asn, note) => ({ prefix, length: 24, maxLength: 24, asn, note });
const ROAS = [
    roa('1.1.1.0', 13335, 'Cloudflare 1.1.1.1'),
    roa('1.0.0.0', 13335, 'Cloudflare 1.0.0.1'),
    roa('8.8.8.0', 15169, 'Google DNS 8.8.8.8'),
    roa('8.8.4.0', 15169, 'Google DNS 8.8.4.4'),
    roa('9.9.9.0', 19281, 'Quad9 9.9.9.9'),
    roa('149.112.112.0', 19281, 'Quad9 149.112.112.112'),
    roa('208.67.222.0', 36692, 'OpenDNS 208.67.222.222'),
    roa('208.67.220.0', 36692, 'OpenDNS 208.67.220.220'),
    roa('74.82.42.0', 6939, 'Hurricane Electric DNS'),
    roa('199.43.132.0', 3130, 'ARIN noc.arin.net')
];

const calc = typeof AutoCalc !== 'undefined' ? AutoCalc : require('../auto-calc.js');
const network = (ip, length) => Math.floor(calc.parseIPv4(ip) / 2 ** (32 - length));

/** "1.1.1.0/24" → {ip, length}, or throws a plain Error. */
function parsePrefix(text) {
    const m = /^([\d.]+)\/(\d{1,2})$/.exec(text.trim());
    if (!m || calc.parseIPv4(m[1]) === null || Number(m[2]) > 32) throw new Error('Enter an IPv4 prefix such as 1.2.3.0/24.');
    const length = Number(m[2]);
    if (calc.parseIPv4(m[1]) % 2 ** (32 - length)) throw new Error('This address is inside a /' + length + ', but is not its first address.');
    return { ip: m[1], length };
}

function validate(route, asn, roas) {
    const covering = (roas || ROAS).filter(r => route.length >= r.length && network(route.ip, r.length) === network(r.prefix, r.length))
        .map(r => ({ roa: r, asnMatches: r.asn === asn && asn !== 0, tooSpecific: route.length > r.maxLength }));
    const valid = covering.some(c => c.asnMatches && !c.tooSpecific);
    return { state: !covering.length ? 'NOTFOUND' : valid ? 'VALID' : 'INVALID', covering };
}

if (typeof document === 'undefined') { module.exports = { parsePrefix, validate }; return; }

const byId = id => document.getElementById(id);

function verdict(c) {
    if (c.asnMatches && !c.tooSpecific) return '✓ Match';
    return '✗ ' + [c.asnMatches ? '' : 'ASN mismatch', c.tooSpecific ? 'longer than maxLength' : ''].filter(Boolean).join(', ');
}

function run() {
    const text = byId('prefixInput').value.trim();
    let route;
    try { route = parsePrefix(text); } catch (e) { throw AutoCalc.error(e.message, 'prefixInput'); }
    const asn = AutoCalc.int('asnInput', 1, 4294967295, 'Origin ASN');
    const result = validate(route, asn);
    const key = result.state.toLowerCase();
    const onlyLength = result.covering.some(c => c.asnMatches);

    byId('resultBox').className = 'result-box result-' + key;
    byId('resultState').className = 'result-state state-' + key;
    byId('resultState').textContent = result.state === 'NOTFOUND' ? 'Not Found' : result.state;
    byId('resultDesc').textContent = {
        VALID: `A ROA authorizes AS${asn} to announce ${text}.`,
        INVALID: onlyLength ? `A ROA lists AS${asn}, but does not allow a prefix as long as /${route.length}.`
            : `ROAs cover ${text}, but none authorize AS${asn} as the origin.`,
        NOTFOUND: `No ROA in this sample table covers ${text}. A ROA may still exist in the live RPKI.`
    }[result.state];

    byId('roaDetails').innerHTML = !result.covering.length ? '' :
        `<h4 style="margin-top:12px;">Covering ROAs (${result.covering.length})</h4><table><thead><tr><th>Prefix</th><th>maxLength</th><th>ASN</th><th>Note</th><th>Match?</th></tr></thead><tbody>` +
        result.covering.map(c => `<tr${c.asnMatches && !c.tooSpecific ? ' style="background:#d1fae5"' : ''}><td>${c.roa.prefix}/${c.roa.length}</td><td>/${c.roa.maxLength}</td><td>AS${c.roa.asn}</td><td>${c.roa.note}</td><td>${verdict(c)}</td></tr>`).join('') +
        '</tbody></table>';

    byId('explanationDiv').innerHTML = {
        VALID: `<div class="callout"><strong>RFC 6811:</strong> The prefix is inside a ROA, is no longer than its maxLength, and has the same origin ASN. → <strong>Valid</strong>.</div>`,
        INVALID: `<div class="callout warn"><strong>RFC 6811:</strong> At least one ROA covers the prefix, but none has both the right origin ASN and a maxLength of at least /${route.length}. → <strong>Invalid</strong>. Common causes are a hijack, a wrong ROA, or a more-specific announcement the ROA does not allow.</div>`,
        NOTFOUND: `<div class="callout warn"><strong>RFC 6811:</strong> The prefix is not inside any ROA in this table. → <strong>Not Found</strong>. Routers treat it as they did before RPKI, with no assertion either way.</div>`
    }[result.state];
    byId('resultSection').style.display = 'block';
}

byId('roaTableBody').innerHTML = ROAS.map(r => `<tr><td>${r.prefix}/${r.length}</td><td>/${r.maxLength}</td><td>AS${r.asn}</td><td>${r.note}</td></tr>`).join('');

const tool = AutoCalc.bind({ fields: ['prefixInput', 'asnInput'], results: ['resultSection'], run });

window.setExample = (prefix, asn) => {
    byId('prefixInput').value = prefix;
    byId('asnInput').value = asn;
    byId('asnInput').dispatchEvent(new Event('input')); // also updates the address
    tool.update();
};
})();
