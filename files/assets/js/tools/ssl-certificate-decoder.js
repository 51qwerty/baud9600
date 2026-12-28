/**
 * Baud 9600 - SSL/TLS Certificate Decoder.
 * Decodes as soon as a certificate is pasted. Reads the X.509 structure (RFC 5280)
 * directly, so RSA, elliptic curve and Ed25519 certificates all work. Nothing leaves the browser.
 */
(function () {
'use strict';

const SIGNATURES = {
    '1.2.840.113549.1.1.4': 'MD5 with RSA (weak)', '1.2.840.113549.1.1.5': 'SHA-1 with RSA (weak)',
    '1.2.840.113549.1.1.10': 'RSA-PSS', '1.2.840.113549.1.1.11': 'SHA-256 with RSA', '1.2.840.113549.1.1.12': 'SHA-384 with RSA',
    '1.2.840.113549.1.1.13': 'SHA-512 with RSA', '1.2.840.10045.4.1': 'ECDSA with SHA-1 (weak)', '1.2.840.10045.4.3.2': 'ECDSA with SHA-256',
    '1.2.840.10045.4.3.3': 'ECDSA with SHA-384', '1.2.840.10045.4.3.4': 'ECDSA with SHA-512', '1.3.101.112': 'Ed25519', '1.3.101.113': 'Ed448'
};
const CURVES = { '1.2.840.10045.3.1.7': 'P-256', '1.3.132.0.34': 'P-384', '1.3.132.0.35': 'P-521', '1.3.132.0.10': 'secp256k1' };
const NAME_PARTS = {
    '2.5.4.3': 'CN', '2.5.4.5': 'serialNumber', '2.5.4.6': 'C', '2.5.4.7': 'L', '2.5.4.8': 'ST', '2.5.4.10': 'O', '2.5.4.11': 'OU',
    '1.2.840.113549.1.9.1': 'emailAddress', '0.9.2342.19200300.100.1.25': 'DC'
};

// ── DER ──

/** Read one tag-length-value at `at`; constructed values list their children. */
function readNode(bytes, at, end) {
    const tag = bytes[at];
    let size = bytes[at + 1];
    let body = at + 2;
    if (size & 0x80) {
        const count = size & 0x7f;
        if (!count || count > 4) throw new Error('bad length');
        size = 0;
        for (let i = 0; i < count; i++) size = size * 256 + bytes[body++];
    }
    const stop = body + size;
    if (!(stop <= end)) throw new Error('certificate is cut short');
    const node = { tag, bytes: bytes.subarray(body, stop), kids: [] };
    if (tag & 0x20) for (let p = body; p < stop;) { const kid = readNode(bytes, p, stop); node.kids.push(kid); p = kid.stop; }
    node.stop = stop;
    return node;
}
const read = bytes => readNode(bytes, 0, bytes.length);

function oid(node) {
    const out = [];
    let n = 0;
    node.bytes.forEach(b => {
        n = n * 128 + (b & 0x7f);
        if (b & 0x80) return;
        if (!out.length) { const first = Math.min(2, Math.floor(n / 40)); out.push(first, n - first * 40); } else out.push(n);
        n = 0;
    });
    return out.join('.');
}
const latin = bytes => Array.from(bytes, b => String.fromCharCode(b)).join('');
function string(node) {
    if (node.tag === 0x0c) return new TextDecoder().decode(node.bytes);
    if (node.tag === 0x1e) return latin(node.bytes).replace(/[\s\S]{2}/g, p => String.fromCharCode(p.charCodeAt(0) * 256 + p.charCodeAt(1)));
    return latin(node.bytes);
}
function time(node) {
    const s = latin(node.bytes);
    const full = node.tag === 0x17 ? (Number(s.slice(0, 2)) < 50 ? '20' : '19') + s : s;
    const m = /^(\d{4})(\d\d)(\d\d)(\d\d)(\d\d)(\d\d)?Z$/.exec(full);
    if (!m) throw new Error('bad date');
    return new Date(Date.UTC(m[1], m[2] - 1, m[3], m[4], m[5], m[6] || 0));
}
const hex = (bytes, gap) => Array.from(bytes, b => b.toString(16).padStart(2, '0')).join(gap || '');

function readName(node) {
    const parts = [];
    node.kids.forEach(set => set.kids.forEach(pair => parts.push([NAME_PARTS[oid(pair.kids[0])] || oid(pair.kids[0]), string(pair.kids[1])])));
    const cn = parts.filter(p => p[0] === 'CN').pop();
    return cn ? cn[1] : parts.map(p => p.join('=')).join(', ') || '(empty)';
}

function ipText(bytes) {
    if (bytes.length === 4) return bytes.join('.');
    const groups = [];
    for (let i = 0; i < bytes.length; i += 2) groups.push((bytes[i] * 256 + bytes[i + 1]).toString(16));
    const zeros = (groups.join(':').match(/(?:^|:)0(?::0)+(?=:|$)/g) || []).sort((a, b) => b.length - a.length)[0];
    return zeros ? groups.join(':').replace(zeros, zeros[0] === ':' ? ':' : '::').replace(/([^:]):$/, '$1::').replace(/^::?:/, '::') : groups.join(':');
}

function altName(node) {
    switch (node.tag & 0x1f) {
        case 1: return 'Email: ' + latin(node.bytes);
        case 2: return 'DNS: ' + latin(node.bytes);
        case 4: return 'Name: ' + readName(node.kids[0]);
        case 6: return 'URI: ' + latin(node.bytes);
        case 7: return 'IP: ' + ipText(node.bytes);
        default: return 'Other: ' + hex(node.bytes);
    }
}

function keyText(spki) {
    const kind = oid(spki.kids[0].kids[0]);
    if (kind === '1.2.840.113549.1.1.1' || kind === '1.2.840.113549.1.1.10') {
        const n = read(spki.kids[1].bytes.subarray(1)).kids[0].bytes;
        const first = n.findIndex(b => b !== 0);
        return `RSA ${(n.length - first) * 8 - Math.clz32(n[first]) + 24} bit`;
    }
    if (kind === '1.2.840.10045.2.1') {
        const curve = oid(spki.kids[0].kids[1]);
        return 'EC ' + (CURVES[curve] || curve);
    }
    return SIGNATURES[kind] || kind;
}

/** Decode one certificate from its DER bytes. */
function decodeCertificate(der, now) {
    const cert = read(der);
    const tbs = cert.kids[0].kids.slice();
    if (tbs[0].tag === 0xa0) tbs.shift(); // version
    const [serial, , issuer, validity, subject, spki] = tbs;
    const extensions = {};
    const extBlock = tbs.find(n => n.tag === 0xa3);
    if (extBlock) extBlock.kids[0].kids.forEach(e => { extensions[oid(e.kids[0])] = read(e.kids[e.kids.length - 1].bytes); });

    const [notBefore, notAfter] = validity.kids.map(time);
    const daysLeft = Math.floor((notAfter - now) / 86400000);
    const access = {};
    (extensions['1.3.6.1.5.5.7.1.1'] || { kids: [] }).kids.forEach(k => {
        const kind = oid(k.kids[0]);
        if ((k.kids[1].tag & 0x1f) === 6 && !access[kind]) access[kind] = latin(k.kids[1].bytes);
    });
    const constraints = extensions['2.5.29.19'];
    const algorithm = oid(cert.kids[1].kids[0]);
    const signature = SIGNATURES[algorithm] || algorithm;
    return {
        subject: readName(subject),
        issuer: readName(issuer),
        notBefore: notBefore.toISOString(),
        notAfter: notAfter.toISOString(),
        daysLeft,
        expired: notAfter < now,
        notYetValid: notBefore > now,
        expiringSoon: daysLeft >= 0 && daysLeft < 30,
        sans: extensions['2.5.29.17'] ? extensions['2.5.29.17'].kids.map(altName) : [],
        keyInfo: keyText(spki),
        serialNumber: hex(serial.bytes).replace(/^00(?=.)/, ''),
        signature,
        weakSignature: /weak/.test(signature),
        isCA: Boolean(constraints && constraints.kids[0] && constraints.kids[0].tag === 1 && constraints.kids[0].bytes[0]),
        ocspUrl: access['1.3.6.1.5.5.7.48.1'] || null,
        caIssuerUrl: access['1.3.6.1.5.5.7.48.2'] || null,
        der
    };
}

/** Find every certificate in the text. Returns {certs, unreadable}. */
function decodePem(text, now) {
    let blocks = text.match(/-----BEGIN (?:TRUSTED |X509 )?CERTIFICATE-----[\s\S]+?-----END (?:TRUSTED |X509 )?CERTIFICATE-----/g) || [];
    if (!blocks.length && /^\s*MII[\w+/=\s]+$/.test(text)) blocks = [text]; // base64 without the header lines
    const certs = [];
    let unreadable = 0;
    blocks.forEach(block => {
        try {
            const raw = atob(block.replace(/-----[^-]+-----/g, '').replace(/\s+/g, ''));
            certs.push(decodeCertificate(Uint8Array.from(raw, c => c.charCodeAt(0)), now || new Date()));
        } catch (e) { unreadable++; }
    });
    return { certs, unreadable };
}

function fingerprint(der) {
    return crypto.subtle.digest('SHA-256', der).then(d => hex(new Uint8Array(d), ':').toUpperCase());
}

// ISRG Root X1, the public Let's Encrypt root: https://letsencrypt.org/certs/isrgrootx1.pem
const SAMPLE = `-----BEGIN CERTIFICATE-----
MIIFazCCA1OgAwIBAgIRAIIQz7DSQONZRGPgu2OCiwAwDQYJKoZIhvcNAQELBQAw
TzELMAkGA1UEBhMCVVMxKTAnBgNVBAoTIEludGVybmV0IFNlY3VyaXR5IFJlc2Vh
cmNoIEdyb3VwMRUwEwYDVQQDEwxJU1JHIFJvb3QgWDEwHhcNMTUwNjA0MTEwNDM4
WhcNMzUwNjA0MTEwNDM4WjBPMQswCQYDVQQGEwJVUzEpMCcGA1UEChMgSW50ZXJu
ZXQgU2VjdXJpdHkgUmVzZWFyY2ggR3JvdXAxFTATBgNVBAMTDElTUkcgUm9vdCBY
MTCCAiIwDQYJKoZIhvcNAQEBBQADggIPADCCAgoCggIBAK3oJHP0FDfzm54rVygc
h77ct984kIxuPOZXoHj3dcKi/vVqbvYATyjb3miGbESTtrFj/RQSa78f0uoxmyF+
0TM8ukj13Xnfs7j/EvEhmkvBioZxaUpmZmyPfjxwv60pIgbz5MDmgK7iS4+3mX6U
A5/TR5d8mUgjU+g4rk8Kb4Mu0UlXjIB0ttov0DiNewNwIRt18jA8+o+u3dpjq+sW
T8KOEUt+zwvo/7V3LvSye0rgTBIlDHCNAymg4VMk7BPZ7hm/ELNKjD+Jo2FR3qyH
B5T0Y3HsLuJvW5iB4YlcNHlsdu87kGJ55tukmi8mxdAQ4Q7e2RCOFvu396j3x+UC
B5iPNgiV5+I3lg02dZ77DnKxHZu8A/lJBdiB3QW0KtZB6awBdpUKD9jf1b0SHzUv
KBds0pjBqAlkd25HN7rOrFleaJ1/ctaJxQZBKT5ZPt0m9STJEadao0xAH0ahmbWn
OlFuhjuefXKnEgV4We0+UXgVCwOPjdAvBbI+e0ocS3MFEvzG6uBQE3xDk3SzynTn
jh8BCNAw1FtxNrQHusEwMFxIt4I7mKZ9YIqioymCzLq9gwQbooMDQaHWBfEbwrbw
qHyGO0aoSCqI3Haadr8faqU9GY/rOPNk3sgrDQoo//fb4hVC1CLQJ13hef4Y53CI
rU7m2Ys6xt0nUW7/vGT1M0NPAgMBAAGjQjBAMA4GA1UdDwEB/wQEAwIBBjAPBgNV
HRMBAf8EBTADAQH/MB0GA1UdDgQWBBR5tFnme7bl5AFzgAiIyBpY9umbbjANBgkq
hkiG9w0BAQsFAAOCAgEAVR9YqbyyqFDQDLHYGmkgJykIrGF1XIpu+ILlaS/V9lZL
ubhzEFnTIZd+50xx+7LSYK05qAvqFyFWhfFQDlnrzuBZ6brJFe+GnY+EgPbk6ZGQ
3BebYhtF8GaV0nxvwuo77x/Py9auJ/GpsMiu/X1+mvoiBOv/2X/qkSsisRcOj/KK
NFtY2PwByVS5uCbMiogziUwthDyC3+6WVwW6LLv3xLfHTjuCvjHIInNzktHCgKQ5
ORAzI4JMPJ+GslWYHb4phowim57iaztXOoJwTdwJx4nLCgdNbOhdjsnvzqvHu7Ur
TkXWStAmzOVyyghqpZXjFaH3pO3JLF+l+/+sKAIuvtd7u+Nxe5AW0wdeRlN8NwdC
jNPElpzVmbUq4JUagEiuTDkHzsxHpFKVK7q4+63SM1N95R1NbdWhscdCb+ZAJzVc
oyi3B43njTOQ5yOf+1CceWxG1bQVs5ZufpsMljq4Ui0/1lvh+wjChP4kqKOJ2qxq
4RgqsahDYVvTH9w7jXbyLeiNdd8XM2w9U/t7y0Ff/9yi0GE44Za4rF2LN9d11TPA
mRGunUHBcnWEvgJBQl9nJEiU0Zsnvgc/ubhPgXRR4Xq37Z0j4r7g1SgEEzwxA57d
emyPxgcYxn/eR44/KJ4EBs+lVDR3veyJm+kXQ99b21/+jh5Xos1AnX5iItreGCc=
-----END CERTIFICATE-----`;

if (typeof document === 'undefined') { module.exports = { decodePem, fingerprint, ipText, SAMPLE }; return; }

function esc(text) {
    return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// ── Validity bar helpers ──
function validityBarColor(info) {
    if (info.expired) return 'red';
    if (info.expiringSoon || info.notYetValid) return 'yellow';
    return 'green';
}

function validityBarWidth(info) {
    if (info.expired) return 0;
    // Show progress as fraction of cert lifetime
    const notBefore = new Date(info.notBefore);
    const notAfter = new Date(info.notAfter);
    const total = notAfter - notBefore;
    const now = new Date();
    const remaining = notAfter - now;
    if (total <= 0) return 0;
    return Math.min(100, Math.max(0, Math.round((remaining / total) * 100)));
}

function validityStatusText(info) {
    if (info.notYetValid) return { cls: 'warn', text: 'Not valid yet' };
    if (info.expired) {
        const daysAgo = Math.abs(info.daysLeft);
        return { cls: 'expired', text: `EXPIRED ${daysAgo} day${daysAgo !== 1 ? 's' : ''} ago` };
    }
    if (info.expiringSoon) {
        return { cls: 'warn', text: `Expiring soon — ${info.daysLeft} day${info.daysLeft !== 1 ? 's' : ''} remaining` };
    }
    return { cls: 'ok', text: `${info.daysLeft} days remaining` };
}

// ── SAN chip rendering ──
function renderSANChip(san) {
    let cls = 'san-chip';
    if (san.startsWith('IP:')) cls += ' ip';
    else if (san.startsWith('Email:')) cls += ' email';
    return `<span class="${cls}">${esc(san)}</span>`;
}

// ── Render a single certificate card ──
function renderCertCard(info, idx, total) {
    const barColor = validityBarColor(info);
    const barWidth = validityBarWidth(info);
    const status = validityStatusText(info);

    const chainLabel = total > 1
        ? `<span class="chain-index">(${idx + 1} of ${total} in chain)</span>`
        : '';

    const badge = info.isCA
        ? `<span class="badge-ca">CA Certificate</span>`
        : `<span class="badge-end-entity">End-Entity</span>`;

    const sanHtml = info.sans.length > 0
        ? `<div class="sans-section">
               <div class="sans-title">Subject Alternative Names (${info.sans.length})</div>
               <div class="sans-chips">${info.sans.map(renderSANChip).join('')}</div>
           </div>`
        : `<div class="sans-section"><div class="sans-title">Subject Alternative Names</div><div class="no-sans">None found in certificate</div></div>`;

    const ocspHtml = (info.ocspUrl || info.caIssuerUrl)
        ? `<div class="ocsp-section">
               <div class="ocsp-title">Authority Info Access</div>
               ${info.ocspUrl ? `<div class="ocsp-row"><span class="ocsp-type">OCSP:</span><span class="ocsp-url">${esc(info.ocspUrl)}</span></div>` : ''}
               ${info.caIssuerUrl ? `<div class="ocsp-row"><span class="ocsp-type">CA Issuers:</span><span class="ocsp-url">${esc(info.caIssuerUrl)}</span></div>` : ''}
               <div class="ocsp-note">Live OCSP checking not performed — CORS restriction.<br>Use: openssl ocsp -issuer chain.pem -cert cert.pem -url ${esc(info.ocspUrl || 'OCSP_URL')}</div>
           </div>`
        : '';

    const sigAlgValueClass = info.weakSignature ? 'field-value weak' : 'field-value';

    return `
    <div class="cert-card">
        <div class="cert-card-header">
            <div class="cert-subject">${esc(info.subject)}</div>
            ${badge}
            ${chainLabel}
        </div>

        <div class="validity-section">
            <div class="validity-label">Validity Window</div>
            <div class="validity-bar-bg">
                <div class="validity-bar-fill ${barColor}" style="width:${barWidth}%"></div>
            </div>
            <div class="validity-dates">
                <span>Not Before: ${esc(info.notBefore)}</span>
                <span>Not After: ${esc(info.notAfter)}</span>
            </div>
            <div class="validity-status ${status.cls}">${esc(status.text)}</div>
        </div>

        <div class="fields-grid">
            <div class="field-row">
                <span class="field-label">Issuer</span>
                <span class="field-value">${esc(info.issuer)}</span>
            </div>
            <div class="field-row">
                <span class="field-label">Public Key</span>
                <span class="field-value">${esc(info.keyInfo)}</span>
            </div>
            <div class="field-row">
                <span class="field-label">Signature Algorithm</span>
                <span class="${sigAlgValueClass}">${esc(info.signature)}</span>
            </div>
            <div class="field-row">
                <span class="field-label">Serial Number</span>
                <span class="field-value mono">${esc(info.serialNumber)}</span>
            </div>
            <div class="field-row" style="grid-column: 1 / -1;">
                <span class="field-label">SHA-256 Fingerprint</span>
                <span class="field-value mono" data-fingerprint="${idx}">…</span>
            </div>
        </div>

        ${sanHtml}
        ${ocspHtml}
    </div>`;
}

// ── Page ──

const byId = id => document.getElementById(id);
const input = byId('pem-input');

function run() {
    const text = input.value;
    const area = byId('results-area');
    byId('results-area-wrapper').style.display = 'none';
    if (!text.trim()) return;
    const { certs, unreadable } = decodePem(text);
    if (!certs.length) {
        throw AutoCalc.error(/PRIVATE KEY-----/.test(text) ? 'This is a private key. Keep it secret, and paste the certificate instead.'
            : /CERTIFICATE REQUEST-----/.test(text) ? 'This is a certificate request (CSR). Paste the issued certificate instead.'
            : unreadable ? 'This certificate could not be read. Check that all of it was copied.'
                : 'Paste a complete block, from -----BEGIN CERTIFICATE----- to -----END CERTIFICATE-----.', 'pem-input');
    }
    area.innerHTML = `<div class="results-header">Decoded ${certs.length} certificate${certs.length === 1 ? '' : 's'}` +
        (unreadable ? `, ${unreadable} could not be read` : '') + '</div>' +
        certs.map((c, i) => renderCertCard(c, i, certs.length)).join('');
    const slots = area.querySelectorAll('[data-fingerprint]');
    certs.forEach((c, i) => fingerprint(c.der).then(print => { slots[i].textContent = print; }));
    byId('results-area-wrapper').style.display = '';
}

const tool = AutoCalc.bind({ fields: ['pem-input'], results: ['results-area-wrapper'], run, share: false, copy: false });
window.loadSample = () => { input.value = SAMPLE; tool.update(); };
window.clearAll = () => { input.value = ''; tool.update(); };
})();
