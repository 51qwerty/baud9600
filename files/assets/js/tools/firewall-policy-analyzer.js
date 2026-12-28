/**
 * Baud 9600 - Firewall Policy Analyzer.
 * Analyzes as soon as a policy is pasted. Nothing leaves the browser, and the
 * policy is never put in the page address. Parsing and matching: acl-core.js.
 */
(function () {
'use strict';

const core = typeof AclCore !== 'undefined' ? AclCore : require('./acl-core.js');

const EXAMPLES = {
  asa: `access-list OUTSIDE_IN extended permit tcp any host 10.0.0.10 eq 80
access-list OUTSIDE_IN extended permit tcp any host 10.0.0.10 eq 443
access-list OUTSIDE_IN extended permit tcp any host 10.0.0.10 eq 443
access-list OUTSIDE_IN extended permit tcp any 10.0.0.0 255.255.255.0 range 1024 65535
access-list OUTSIDE_IN extended permit tcp any any eq 80
access-list OUTSIDE_IN extended permit tcp 192.168.1.0 255.255.255.0 host 10.0.0.10 eq 80
access-list OUTSIDE_IN extended deny ip any any log`,

  ios: `ip access-list extended WEB_FILTER
 10 permit tcp 192.168.1.0 0.0.0.255 any eq 80
 20 permit tcp 192.168.1.0 0.0.0.255 any eq 443
 30 permit tcp any any eq 80
 40 permit tcp 192.168.1.0 0.0.0.255 any eq 80
 50 permit ip any any
 60 deny   ip any any log`,

  palo: `security {
    rules {
        "allow-web" {
            from [ trust ];
            to [ untrust ];
            source [ 192.168.1.0/24 ];
            destination [ any ];
            application [ web-browsing ssl ];
            service [ application-default ];
            action allow;
        }
        "allow-any-out" {
            from [ trust ];
            to [ untrust ];
            source [ any ];
            destination [ any ];
            application [ any ];
            service [ any ];
            action allow;
        }
        "block-specific" {
            from [ trust ];
            to [ untrust ];
            source [ 192.168.1.100/32 ];
            destination [ any ];
            application [ any ];
            service [ any ];
            action deny;
        }
        "block-all" {
            from [ any ];
            to [ any ];
            source [ any ];
            destination [ any ];
            application [ any ];
            service [ any ];
            action deny;
        }
    }
}`,

  fortigate: `config firewall policy
    edit 1
        set name "allow-http"
        set srcintf "internal"
        set dstintf "wan1"
        set srcaddr "192.168.1.0/24"
        set dstaddr "all"
        set action accept
        set service "HTTP"
    next
    edit 2
        set name "allow-https"
        set srcintf "internal"
        set dstintf "wan1"
        set srcaddr "192.168.1.0/24"
        set dstaddr "all"
        set action accept
        set service "HTTPS"
    next
    edit 3
        set name "allow-all-out"
        set srcintf "internal"
        set dstintf "wan1"
        set srcaddr "all"
        set dstaddr "all"
        set action accept
        set service "ALL"
    next
    edit 4
        set name "block-shadow"
        set srcintf "internal"
        set dstintf "wan1"
        set srcaddr "192.168.1.50/32"
        set dstaddr "all"
        set action deny
        set service "ALL"
    next
end`
};

const PARSERS = { asa: core.parseCisco, ios: core.parseCisco, palo: core.parsePaloAlto, fortigate: core.parseFortigate };
const FORMAT_OF = { 'cisco-asa': 'asa', 'cisco-ios': 'ios', 'cisco-nxos': 'ios', 'aruba-aos-cx': 'ios', palo: 'palo', fortigate: 'fortigate' };

// ── Shadowed, duplicate and permissive rules ─────────────────────────────

function isPermissive(rule) {
  const app = rule.scope.application;
  return rule.action === 'permit' && rule.src.some(n => n.any) && rule.dst.some(n => n.any) &&
    (!app || app.includes('any')) &&
    rule.svc.some(s => ['ip', 'tcp', 'udp'].includes(s.proto) && !s.sport && !s.dport && !s.conds.length);
}

function detectIssues(rules) {
  return rules.map((rule, j) => {
    const issues = [];
    if (isPermissive(rule)) issues.push({ type: 'perm', msg: 'Permits all sources, all destinations, all ports' });
    const i = rules.slice(0, j).findIndex(early => core.covers(early, rule));
    if (i !== -1) {
      const same = rules[i].action === rule.action && core.covers(rule, rules[i]);
      issues.push(same ? { type: 'dup', msg: 'Duplicate of rule ' + (i + 1) }
        : { type: 'shadow', msg: 'Never reached: rule ' + (i + 1) + ' matches first' });
    }
    return issues;
  });
}

if (typeof document === 'undefined') { module.exports = { EXAMPLES, PARSERS, FORMAT_OF, detectIssues }; return; }

// ── Page ─────────────────────────────────────────────────────────────────

const byId = id => document.getElementById(id);
const input = byId('policyInput');
let format = 'asa';

function esc(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
const unique = list => [...new Set(list)].map(esc).join('<br>');

function showFormat(next) {
  format = next;
  document.querySelectorAll('.format-btn').forEach(b => b.classList.toggle('active', b.id === 'fmt-' + next));
}

const BADGES = { shadow: ['badge-shadow', 'SHADOWED'], dup: ['badge-dup', 'DUPLICATE'], perm: ['badge-perm', 'PERMISSIVE'] };

function renderRules(rules, issues) {
  byId('policyTableBody').innerHTML = rules.map((rule, i) => {
    const row = ['shadow', 'dup', 'perm'].find(type => issues[i].some(x => x.type === type));
    const badges = issues[i].map(x => `<div><span class="badge ${BADGES[x.type][0]}">${BADGES[x.type][1]}</span> <small>${esc(x.msg)}</small></div>`).join('');
    // A service object has no known protocol or port, so its name goes in the port column
    const isGroup = s => s.proto.startsWith('group:');
    const ports = rule.svc.map(s => isGroup(s) ? s.proto.slice(6) : core.portText(s.dport));
    return `<tr class="action-${rule.action}${row ? ' issue-' + row : ''}">
      <td>${i + 1}</td>
      <td style="font-weight:600;color:${rule.action === 'permit' ? '#15803d' : '#dc2626'}">${rule.action.toUpperCase()}</td>
      <td>${unique(rule.svc.map(s => isGroup(s) ? '–' : s.proto))}</td>
      <td>${unique(rule.src.map(n => n.text))}</td>
      <td>${unique(rule.dst.map(n => n.text))}</td>
      <td>${unique(ports)}</td>
      <td style="font-family:sans-serif;font-size:12px;">${esc(rule.name)}</td>
      <td>${badges}</td></tr>`;
  }).join('');
}

function renderSummary(rules, issues) {
  const count = type => issues.filter(list => list.some(x => x.type === type)).length;
  const card = (number, label, bad) => `<div class="summary-card ${bad}"><div class="card-num">${number}</div><div class="card-lbl">${label}</div></div>`;
  const shadow = count('shadow'), dup = count('dup'), perm = count('perm');
  const named = rules.filter(core.usesNames).length;
  byId('summaryDiv').innerHTML = '<div>' +
    card(rules.length, 'Total Rules', 'card-info') +
    card(shadow, 'Shadowed', shadow ? 'card-danger' : 'card-ok') +
    card(dup, 'Duplicate', dup ? 'card-warn' : 'card-ok') +
    card(perm, 'Permissive', perm ? 'card-danger' : 'card-ok') + `</div>
    <p style="margin-top:8px;font-size:13px;color:#6b7280;">
      <strong>Shadowed:</strong> Rule is unreachable — an earlier, broader rule matches all its traffic first. &nbsp;
      <strong>Duplicate:</strong> Identical to an earlier rule. &nbsp;
      <strong>Permissive:</strong> Permits any source, any destination, all ports.
      ${named ? `<br><strong>Names:</strong> ${named} rule(s) use address or service objects, groups, or IPv6. Those are compared by name only, so some shadowed rules may not be reported.` : ''}
    </p>`;
}

function analyze() {
  const text = input.value.trim();
  byId('resultsDiv').style.display = text ? 'block' : 'none';
  if (!text) return;
  const rules = PARSERS[format](text);
  if (!rules.length) {
    byId('resultsDiv').style.display = 'none';
    throw AutoCalc.error('No rules recognized. Check that the format matches the selected vendor button.', 'policyInput');
  }
  const issues = detectIssues(rules);
  renderRules(rules, issues);
  renderSummary(rules, issues);
}

const tool = AutoCalc.bind({ fields: ['policyInput'], results: ['resultsDiv'], run: analyze, share: false, copy: false });

// Pick the vendor from the pasted text
AutoCalc.onPaste('#policyInput', () => {
  const found = FORMAT_OF[core.detectVendor(input.value)];
  if (found) showFormat(found);
  tool.update();
});

window.setFmt = next => {
  const wasExample = Object.values(EXAMPLES).some(ex => ex.trim() === input.value.trim());
  showFormat(next);
  if (wasExample) input.value = EXAMPLES[next];
  tool.update();
};
window.loadExample = () => { input.value = EXAMPLES[format]; tool.update(); };
window.clearAll = () => { input.value = ''; tool.update(); };
})();
