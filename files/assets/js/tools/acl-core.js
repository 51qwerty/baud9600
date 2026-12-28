/**
 * Baud 9600 - rule parsing and comparison shared by the ACL Conflict Detector
 * and the Firewall Policy Analyzer.
 *
 * Every parser returns rules shaped like
 *   { acl, seq, name, action: 'permit'|'deny', raw, src: [net], dst: [net], svc: [service], scope }
 *   net      { any: true } | { v, w } (IPv4 value and "don't care" bits) | { name } (object, IPv6)
 *   service  { proto, sport, dport, conds }   ports: null for any | [[from, to], ...] | { name }
 *   scope    { from: [...], to: [...], ... }  zones, interfaces, applications
 * A name we cannot look up only ever matches itself, so it never causes a false alarm.
 */
(function (root) {
'use strict';

const ALL = 0xFFFFFFFF;
const ANY = { any: true, text: 'any' };
const DOTTED = /^\d{1,3}(?:\.\d{1,3}){3}$/;

const PORTS = {
    'ftp-data': 20, ftp: 21, ssh: 22, telnet: 23, smtp: 25, time: 37, nameserver: 42, whois: 43, tacacs: 49,
    'tacacs-ds': 49, domain: 53, dns: 53, bootps: 67, dhcp: 67, bootpc: 68, tftp: 69, gopher: 70, finger: 79,
    http: 80, www: 80, 'kerberos-sec': 88, hostname: 101, pop2: 109, pop3: 110, sunrpc: 111, ident: 113, nntp: 119,
    ntp: 123, 'netbios-ns': 137, 'netbios-dgm': 138, 'netbios-ssn': 139, imap: 143, imap4: 143, snmp: 161,
    snmptrap: 162, 'snmp-trap': 162, xdmcp: 177, bgp: 179, irc: 194, 'dnsix': 195, 'mobile-ip': 434, ldap: 389, https: 443,
    smb: 445, isakmp: 500, ike: 500, exec: 512, biff: 512, login: 513, who: 513, syslog: 514, cmd: 514, rsh: 514,
    lpd: 515, talk: 517, rip: 520, uucp: 540, klogin: 543, kshell: 544, rtsp: 554, ldaps: 636, 'secureid-udp': 5510,
    mssql: 1433, sqlnet: 1521, h323: 1720, pptp: 1723, radius: 1812, 'radius-acct': 1813, nfs: 2049, ctiqbe: 2748,
    mysql: 3306, rdp: 3389, 'non500-isakmp': 4500, sip: 5060, aol: 5190, 'pcanywhere-data': 5631, 'pcanywhere-status': 5632
};
const PROTOCOLS = {
    ip: 'ip', ipv4: 'ip', ipv6: 'ip', any: 'ip', 0: 'ip', icmp: 'icmp', 1: 'icmp', igmp: 'igmp', 2: 'igmp', ipinip: 'ipinip', 4: 'ipinip',
    tcp: 'tcp', 6: 'tcp', udp: 'udp', 17: 'udp', gre: 'gre', 47: 'gre', esp: 'esp', 50: 'esp', ah: 'ah', ahp: 'ah', 51: 'ah',
    icmp6: 'icmp6', icmpv6: 'icmp6', 58: 'icmp6', eigrp: 'eigrp', 88: 'eigrp', ospf: 'ospf', 89: 'ospf', nos: 'nos', 94: 'nos',
    pim: 'pim', 103: 'pim', pcp: 'pcp', 108: 'pcp', vrrp: 'vrrp', 112: 'vrrp', sctp: 'sctp', 132: 'sctp'
};
const own = (table, key) => Object.prototype.hasOwnProperty.call(table, key) ? table[key] : undefined;

// ── Addresses ───────────────────────────────────────────────────────────────

function ip4(text) {
    if (!DOTTED.test(text || '')) return null;
    const p = text.split('.').map(Number);
    return p.some(n => n > 255) ? null : ((p[0] << 24) | (p[1] << 16) | (p[2] << 8) | p[3]) >>> 0;
}
const toText = n => [24, 16, 8, 0].map(s => (n >>> s) & 255).join('.');

/** IPv4 value plus the bits that may differ; those need not be next to each other. */
function net(value, wild) {
    value = (value & ~wild) >>> 0;
    wild = wild >>> 0;
    const contiguous = ((wild + 1) & wild) === 0; // 0, 1, 3, 7 ... 0xFFFFFFFF
    if (wild === ALL) return ANY;
    if (wild === 0) return { v: value, w: 0, text: toText(value) };
    return { v: value, w: wild, text: toText(value) + (contiguous ? '/' + Math.clz32(wild) : ' ' + toText(wild)) };
}

function address(text) {
    const s = String(text).replace(/^"|"$/g, '');
    if (/^(any|all)$/i.test(s)) return ANY;
    const [ip, mask] = s.split('/');
    const value = ip4(ip);
    if (value !== null) {
        if (mask === undefined) return net(value, 0);
        if (/^\d+$/.test(mask) && Number(mask) <= 32) return net(value, 2 ** (32 - Number(mask)) - 1);
        if (ip4(mask) !== null) return net(value, ~ip4(mask) >>> 0);
    }
    return { name: s.toLowerCase(), text: s };
}

function netCovers(a, b) {
    if (a.any) return true;
    if (b.any) return false;
    if (a.name !== undefined || b.name !== undefined) return a.name === b.name;
    return (b.w & ~a.w) === 0 && ((a.v ^ b.v) & ~a.w) === 0;
}
function netOverlaps(a, b) {
    if (a.any || b.any) return true;
    if (a.name !== undefined || b.name !== undefined) return a.name === b.name;
    return ((a.v ^ b.v) & ~a.w & ~b.w) === 0;
}

// ── Ports ───────────────────────────────────────────────────────────────────

function portNumber(text) {
    if (/^\d+$/.test(text || '')) return Number(text) <= 65535 ? Number(text) : undefined;
    return own(PORTS, String(text).toLowerCase());
}

/** Sort and join ranges, so 80-90 plus 91-99 covers 85-95. */
function ranges(list) {
    const out = [];
    list.filter(r => r[0] <= r[1]).sort((a, b) => a[0] - b[0]).forEach(r => {
        const last = out[out.length - 1];
        if (last && r[0] <= last[1] + 1) last[1] = Math.max(last[1], r[1]);
        else out.push(r.slice());
    });
    return out;
}

function portList(words) {
    const list = [];
    for (const word of words) {
        const ends = portNumber(word) !== undefined ? [word, word] : word.split(/-(?=\d+$)/);
        const from = portNumber(ends[0]);
        const to = portNumber(ends[ends.length - 1]);
        if (from === undefined || to === undefined) return { name: words.join(' ').toLowerCase() };
        list.push([from, to]);
    }
    return ranges(list);
}

function portsCover(a, b) {
    if (!a) return true;
    if (!b) return Array.isArray(a) && a.length === 1 && a[0][0] === 0 && a[0][1] === 65535;
    if (!Array.isArray(a) || !Array.isArray(b)) return a.name !== undefined && a.name === b.name;
    return b.every(y => a.some(x => x[0] <= y[0] && x[1] >= y[1]));
}
function portsOverlap(a, b) {
    if (!a || !b) return true;
    if (!Array.isArray(a) || !Array.isArray(b)) return a.name !== undefined && a.name === b.name;
    return a.some(x => b.some(y => x[0] <= y[1] && y[0] <= x[1]));
}
function portText(p) {
    if (!p) return 'any';
    return Array.isArray(p) ? p.map(r => r[0] === r[1] ? r[0] : r[0] + '-' + r[1]).join(', ') : p.name;
}

// ── Comparing rules ─────────────────────────────────────────────────────────

const service = (proto, dport, sport, conds) => ({ proto, dport: dport || null, sport: sport || null, conds: conds || [] });

function serviceCovers(a, b) {
    return (a.proto === 'ip' || a.proto === b.proto) && portsCover(a.sport, b.sport) && portsCover(a.dport, b.dport) &&
        a.conds.every(c => b.conds.includes(c));
}
function serviceOverlaps(a, b) {
    return (a.proto === 'ip' || b.proto === 'ip' || a.proto === b.proto) &&
        portsOverlap(a.sport, b.sport) && portsOverlap(a.dport, b.dport);
}
const isAnyScope = list => !list || list.length === 0 || list.includes('any') || list.includes('all');

function each(a, b, test) {
    return b.every(y => a.some(x => test(x, y)));
}
const scopeKeys = (a, b) => [...new Set(Object.keys(a.scope).concat(Object.keys(b.scope)))];

/** True when every packet that matches `late` has already matched `early`. */
function covers(early, late) {
    return early.acl === late.acl && each(early.src, late.src, netCovers) && each(early.dst, late.dst, netCovers) &&
        each(early.svc, late.svc, serviceCovers) &&
        scopeKeys(early, late).every(k => isAnyScope(early.scope[k]) ||
            (!isAnyScope(late.scope[k]) && late.scope[k].every(v => early.scope[k].includes(v))));
}
function overlaps(a, b) {
    const some = (x, y, test) => x.some(i => y.some(j => test(i, j)));
    return a.acl === b.acl && some(a.src, b.src, netOverlaps) && some(a.dst, b.dst, netOverlaps) &&
        some(a.svc, b.svc, serviceOverlaps) &&
        scopeKeys(a, b).every(k => isAnyScope(a.scope[k]) || isAnyScope(b.scope[k]) || a.scope[k].some(v => b.scope[k].includes(v)));
}
/** Does this rule rely on names (objects, groups, IPv6) that are only compared as text? */
function usesNames(rule) {
    return rule.src.concat(rule.dst).some(n => n.name !== undefined) ||
        rule.svc.some(s => /^group:/.test(s.proto) || (s.dport && s.dport.name) || (s.sport && s.sport.name));
}
const rule = fields => Object.assign({ acl: '', name: '', scope: {} }, fields);

// ── Cisco IOS, NX-OS, ASA and Aruba ─────────────────────────────────────────

const PORT_WORDS = ['eq', 'neq', 'lt', 'gt', 'range'];
const GROUP_WORDS = ['object-group', 'object', 'addrgroup', 'portgroup', 'interface', 'net-group', 'port-group'];

function readAddress(t, i, netmask) {
    const word = (t[i] || '').toLowerCase();
    if (!word) return [ANY, i];
    if (word === 'any' || word === 'any4') return [ANY, i + 1];
    if (word === 'host') return [address(t[i + 1] || ''), i + 2];
    if (GROUP_WORDS.includes(word)) return [{ name: 'group ' + (t[i + 1] || '').toLowerCase(), text: word + ' ' + (t[i + 1] || '') }, i + 2];
    const value = ip4(t[i]);
    const second = ip4(t[i + 1]);
    if (value !== null && second !== null) return [net(value, netmask ? ~second >>> 0 : second), i + 2];
    return [address(t[i]), i + 1];
}

function readPorts(t, i) {
    const op = (t[i] || '').toLowerCase();
    if (['object-group', 'object', 'portgroup', 'port-group', 'group'].includes(op)) return [{ name: 'group ' + (t[i + 1] || '').toLowerCase() }, i + 2];
    if (!PORT_WORDS.includes(op)) return [null, i];
    if (op === 'range') {
        const from = portNumber(t[i + 1]);
        const to = portNumber(t[i + 2]);
        return [from === undefined || to === undefined ? { name: 'range ' + t[i + 1] + ' ' + t[i + 2] } : ranges([[from, to]]), i + 3];
    }
    let j = i + 1;
    const words = [t[j++] || '?'];
    if (op === 'eq' || op === 'neq') while (portNumber(t[j]) !== undefined) words.push(t[j++]); // "eq 80 443"
    const list = portList(words);
    if (!Array.isArray(list)) return [{ name: op + ' ' + list.name }, j];
    if (op === 'eq') return [list, j];
    if (op === 'lt') return [ranges([[0, list[0][0] - 1]]), j];
    if (op === 'gt') return [ranges([[list[0][1] + 1, 65535]]), j];
    const rest = [];
    let from = 0;
    list.forEach(r => { rest.push([from, r[0] - 1]); from = r[1] + 1; });
    return [ranges(rest.concat([[from, 65535]])), j];
}

function parseCisco(text) {
    const rules = [];
    const next = {};
    let acl = '';
    let standard = false;
    let lastLine = '';
    for (const rawLine of text.split(/\r?\n/)) {
        const raw = rawLine.trim();
        const line = raw.replace(/\s*\([^)]*\)/g, ' ').replace(/\s*\[[^\]]*\]/g, ' ').replace(/,?\s*wildcard bits\s+/i, ' ')
            .replace(/\s0x[0-9a-f]+\s*$/i, '').replace(/,/g, ' ').trim();
        const header = /^(?:ip(?:v[46])?\s+access-list\s+(?:(extended|standard)\s+)?|(standard|extended)\s+ip(?:v6)?\s+access list\s+|access-list\s+(?:ip|ipv6|mac)\s+|ip(?:v[46])?\s+(?:access list|acl)\s+)(\S+)/i.exec(line);
        if (header) {
            acl = header[3];
            standard = /standard/i.test(header[1] || header[2] || '');
            continue;
        }
        let body = line;
        let name = acl;
        let netmask = false;
        let sourceOnly = standard;
        const prefix = /^access-list\s+(\S+)\s+(?:line\s+(\d+)\s+)?(?:(extended|standard|advanced)\s+)?(?=(?:permit|deny|trust)\b)/i.exec(line);
        if (prefix) {
            const number = /^\d+$/.test(prefix[1]) ? Number(prefix[1]) : null;
            name = prefix[1];
            netmask = Boolean(prefix[2] || prefix[3] || number === null); // ASA masks are subnet masks
            sourceOnly = /standard/i.test(prefix[3] || '') || (!netmask && number !== null && (number <= 99 || (number >= 1300 && number <= 1999)));
            body = line.slice(prefix[0].length);
            // "show access-list" repeats a line once per object-group member
            if (prefix[2] && lastLine === name + ' ' + prefix[2]) continue;
            lastLine = prefix[2] ? name + ' ' + prefix[2] : '';
        }
        const m = /^(?:(\d+)\s+)?(permit|deny|trust)\s+(.+)$/i.exec(body);
        if (!m || /\binactive\b/i.test(m[3])) continue;
        const seq = m[1] ? Number(m[1]) : (next[name] || 10);
        next[name] = seq + 10;
        const t = m[3].replace(/\blog(?:-input)?(?:\s+(?:default|disable|[0-7]|emergencies|alerts|critical|errors|warnings|notifications|informational|debugging))?(?:\s+interval\s+\d+)?(?=\s|$)/i, '')
            .replace(/\scount\b/i, ' ').trim().split(/\s+/);

        let i = 0;
        let proto = 'ip';
        let src, dst = ANY, sport = null, dport = null;
        const first = t[0].toLowerCase();
        if (sourceOnly) {
            [src, i] = readAddress(t, 0, netmask);
            if (netmask) { dst = src; src = ANY; } // ASA standard ACLs match the destination
        } else {
            if (own(PROTOCOLS, first)) { proto = PROTOCOLS[first]; i = 1; }
            else if (/^(object-group|object)$/.test(first)) { proto = 'group:' + (t[1] || '').toLowerCase(); i = 2; }
            else if (/^\d+$/.test(first) || (!/^(any|any4|any6|host)$/.test(first) && ip4(first.split('/')[0]) === null && !first.includes(':'))) { proto = first; i = 1; }
            const hasPorts = ['tcp', 'udp', 'sctp'].includes(proto);
            [src, i] = readAddress(t, i, netmask);
            // An object group after the source is the destination, not a port
            if (hasPorts && (PORT_WORDS.includes((t[i] || '').toLowerCase()) || /^portgroup$/i.test(t[i] || ''))) [sport, i] = readPorts(t, i);
            [dst, i] = readAddress(t, i, netmask);
            if (hasPorts) [dport, i] = readPorts(t, i);
        }
        const conds = t.slice(i).filter(Boolean).map(s => s.toLowerCase());
        rules.push(rule({ acl: name, seq, action: /deny/i.test(m[2]) ? 'deny' : 'permit', raw, src: [src], dst: [dst], svc: [service(proto, dport, sport, conds)] }));
    }
    return rules;
}

// ── Juniper and Palo Alto: braces and "set" lines both become word lists ────

function statements(text) {
    const out = [];
    const clean = text.replace(/\/\*[\s\S]*?\*\//g, ' ').replace(/^\s*#.*$/gm, ' ');
    const add = words => {
        if (!words.length || words.some(w => w === 'inactive:')) return;
        const open = words.indexOf('[');
        if (open === -1) { out.push(words); return; }
        const close = words.indexOf(']');
        words.slice(open + 1, close === -1 ? undefined : close).forEach(v => out.push(words.slice(0, open).concat(v)));
    };
    const split = s => s.match(/"[^"]*"|[\[\]{};]|[^\s\[\]{};"]+/g) || [];
    if (/^\s*set\s+/m.test(clean)) {
        clean.split(/\r?\n/).filter(l => /^\s*set\s/.test(l)).forEach(l => add(split(l).slice(1).filter(w => w !== ';')));
    } else {
        const stack = [];
        let words = [];
        split(clean).forEach(w => {
            if (w === '{') { stack.push(words); words = []; }
            else if (w === ';') { add([].concat(...stack, words)); words = []; }
            else if (w === '}') { if (words.length) add([].concat(...stack, words)); words = []; stack.pop(); }
            else words.push(w);
        });
    }
    return out.map(words => words.map(w => w.replace(/^"|"$/g, '')));
}

function parseJuniper(text) {
    const terms = new Map();
    statements(text).forEach(words => {
        const at = words.indexOf('term');
        if (at === -1 || words.length < at + 3) return;
        const filterAt = words.lastIndexOf('filter', at);
        const acl = filterAt === -1 ? 'FILTER' : words[filterAt + 1];
        const key = JSON.stringify([acl, words[at + 1]]);
        if (!terms.has(key)) terms.set(key, { acl, name: words[at + 1], from: {}, then: [] });
        const term = terms.get(key);
        const rest = words.slice(at + 3);
        if (words[at + 2] === 'from' && rest.length) (term.from[rest[0]] = term.from[rest[0]] || []).push(rest.slice(1).join(' '));
        if (words[at + 2] === 'then' && rest.length) term.then.push(rest.join(' '));
    });
    const count = {};
    return [...terms.values()].map(term => {
        const f = term.from;
        const seq = count[term.acl] = (count[term.acl] || 0) + 10;
        if (term.then.includes('next term')) return null;
        const deny = term.then.some(a => /^(discard|reject)/.test(a));
        const protos = (f.protocol || f['next-header'] || f['payload-protocol'] || ['ip']).map(p => own(PROTOCOLS, p.toLowerCase()) || p.toLowerCase());
        const known = ['source-address', 'destination-address', 'protocol', 'next-header', 'payload-protocol', 'source-port', 'destination-port'];
        const conds = Object.keys(f).filter(k => !known.includes(k)).map(k => k + ' ' + f[k].slice().sort().join('|'));
        const nets = k => {
            if (!f[k]) return [ANY];
            const except = f[k].filter(a => / except$/.test(a));
            if (except.length) conds.push(k + ' ' + except.sort().join('|'));
            const kept = f[k].filter(a => !/ except$/.test(a)).map(address);
            return kept.length ? kept : [ANY];
        };
        const src = nets('source-address');
        const dst = nets('destination-address');
        const sport = f['source-port'] ? portList(f['source-port']) : null;
        const dport = f['destination-port'] ? portList(f['destination-port']) : null;
        const r = rule({ acl: term.acl, seq, name: term.name, action: deny ? 'deny' : 'permit', src, dst,
            svc: protos.map(p => service(p, dport, sport, conds)) });
        r.raw = 'term ' + term.name + ': ' + protos.join(',') + ' ' + src.map(n => n.text).join(',') +
            (sport ? ':' + portText(sport) : '') + ' -> ' + dst.map(n => n.text).join(',') + (dport ? ':' + portText(dport) : '') +
            (conds.length ? ' [' + conds.join('; ') + ']' : '') + ' ' + r.action;
        return r;
    }).filter(Boolean);
}

function parsePaloAlto(text) {
    const found = new Map();
    statements(text).forEach(words => {
        const at = words.indexOf('rules');
        if (at === -1 || words.length < at + 4 || (at > 0 && words[at - 1] !== 'security')) return;
        const name = words[at + 1];
        if (!found.has(name)) found.set(name, {});
        const fields = found.get(name);
        (fields[words[at + 2]] = fields[words[at + 2]] || []).push(words.slice(at + 3).join(' '));
    });
    const named = {
        any: [service('ip')], 'service-http': [service('tcp', [[80, 80], [8080, 8080]])], 'service-https': [service('tcp', [[443, 443]])]
    };
    return [...found.entries()].map(([name, f], i) => {
        if (!f.action || (f.disabled || [])[0] === 'yes') return null;
        const get = k => f[k] || ['any'];
        const conds = [];
        ['negate-source', 'negate-destination'].forEach(k => { if (get(k)[0] === 'yes') conds.push(k); });
        const scope = { from: get('from'), to: get('to'), application: get('application'), user: get('source-user'), category: get('category') };
        const svc = [].concat(...get('service').map(s => own(named, s) || [service('group:' + s.toLowerCase())]))
            .map(s => Object.assign({}, s, { conds }));
        return rule({ seq: i + 1, name, raw: name, action: f.action[0] === 'allow' ? 'permit' : 'deny',
            src: get('source').map(address), dst: get('destination').map(address), svc, scope });
    }).filter(Boolean);
}

// ── FortiGate ───────────────────────────────────────────────────────────────

const FORTI = {
    HTTP: ['tcp', 80], HTTPS: ['tcp', 443], SSH: ['tcp', 22], TELNET: ['tcp', 23], FTP: ['tcp', 21], SMTP: ['tcp', 25], SMTPS: ['tcp', 465],
    DNS: ['tcp udp', 53], SNMP: ['tcp udp', 161, 162], RDP: ['tcp', 3389], BGP: ['tcp', 179], NTP: ['tcp udp', 123], SMB: ['tcp', 445],
    SYSLOG: ['udp', 514], TFTP: ['udp', 69], LDAP: ['tcp', 389], IMAP: ['tcp', 143], IMAPS: ['tcp', 993], POP3: ['tcp', 110], POP3S: ['tcp', 995],
    MYSQL: ['tcp', 3306], ALL_TCP: ['tcp', 1, 65535], ALL_UDP: ['udp', 1, 65535]
};
function fortiService(name) {
    const key = name.toUpperCase();
    if (key === 'ALL' || key === 'ANY') return [service('ip')];
    if (key === 'ALL_ICMP') return [service('icmp')];
    if (key === 'PING') return [service('icmp', null, null, ['echo'])];
    const s = own(FORTI, key);
    if (!s) return [service('group:' + name.toLowerCase())];
    // Port 0 is not used, so 1-65535 is every port
    return s[0].split(' ').map(p => service(p, /^ALL_/.test(key) ? null : [[s[1], s[2] || s[1]]]));
}

function parseFortigate(text) {
    const start = text.search(/config firewall policy\b/);
    const body = start === -1 ? text : text.slice(start).split(/^end\b/m)[0];
    return body.split(/^\s*edit\s+/m).slice(1).map(block => {
        const f = {};
        block.split(/\r?\n/).forEach(l => {
            const m = /^\s*set\s+(\S+)\s+(.+?)\s*$/.exec(l);
            if (m) f[m[1]] = (m[2].match(/"[^"]*"|\S+/g) || []).map(v => v.replace(/^"|"$/g, ''));
        });
        if (!Object.keys(f).length || (f.status || [])[0] === 'disable') return null;
        const get = k => f[k] || ['any'];
        const conds = Object.keys(f).filter(k => /^(srcaddr|dstaddr|service)-negate$|^internet-service|^(users|groups|srcaddr6|dstaddr6)$/.test(k) && f[k][0] !== 'disable')
            .map(k => k + ' ' + f[k].join(','));
        const schedule = get('schedule').map(s => s === 'always' ? 'any' : s);
        const id = /^"?(\d+)/.exec(block);
        const name = get('name')[0] === 'any' ? '' : f.name.join(' ');
        return rule({ seq: id ? Number(id[1]) : 0, name, raw: name, action: get('action')[0] === 'accept' ? 'permit' : 'deny',
            src: get('srcaddr').map(address), dst: get('dstaddr').map(address),
            svc: [].concat(...(f.service || ['ALL']).map(fortiService)).map(s => Object.assign({}, s, { conds: s.conds.concat(conds) })),
            scope: { srcintf: get('srcintf'), dstintf: get('dstintf'), schedule } });
    }).filter(Boolean);
}

/** Best guess at the vendor, or null when nothing looks familiar. */
function detectVendor(text) {
    if (/^\s*config firewall policy\b/m.test(text) || /^\s*set (srcintf|srcaddr)\s/m.test(text)) return 'fortigate';
    if (/\brulebase\b/.test(text) || /\brules\s*\{/.test(text)) return 'palo';
    if (/^\s*set firewall\b/m.test(text) || /\bterm\s+\S+\s*\{/.test(text)) return 'juniper';
    if (/^\s*access-list\s+\S+\s+(?:line\s+\d+\s+)?(?:extended|standard|advanced)\s/mi.test(text)) return 'cisco-asa';
    if (/^\s*access-list\s+(?:ip|ipv6)\s+\S+/mi.test(text)) return 'aruba-aos-cx';
    if (/^\s*ip access-list\s+(?:extended|standard)\s/mi.test(text) || /^\s*access-list\s+\d+\s/mi.test(text) || /^\s*(?:extended|standard) IP access list/mi.test(text)) return 'cisco-ios';
    if (/^\s*(?:\d+\s+)?(?:permit|deny)\s.*\/\d+/mi.test(text)) return 'cisco-nxos';
    if (/^\s*(?:\d+\s+)?(?:permit|deny)\s/mi.test(text)) return 'cisco-ios';
    return null;
}

const AclCore = { ANY, address, net, netCovers, portText, covers, overlaps, usesNames, detectVendor,
    parseCisco, parseJuniper, parsePaloAlto, parseFortigate };
root.AclCore = AclCore;
if (typeof module !== 'undefined' && module.exports) module.exports = AclCore;
})(typeof window !== 'undefined' ? window : globalThis);
