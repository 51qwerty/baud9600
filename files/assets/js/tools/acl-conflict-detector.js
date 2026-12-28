/**
 * Baud 9600 - ACL Shadow & Conflict Detector.
 * Analyzes as soon as rules are pasted. Nothing leaves the browser, and the
 * rules are never put in the page address. Parsing and matching: acl-core.js.
 */
(function () {
'use strict';

const core = typeof AclCore !== 'undefined' ? AclCore : require('./acl-core.js');

const VENDOR_NAMES = {
  'cisco-ios': 'Cisco IOS / IOS-XE', 'cisco-nxos': 'Cisco NX-OS', 'cisco-asa': 'Cisco ASA', juniper: 'Juniper JunOS',
  'aruba-aos-cx': 'Aruba AOS-CX', sonic: 'Broadcom SONiC'
};

// ── Analysis ──

function parseACL(vendor, raw) {
  let detected = vendor;
  if (vendor === 'auto') {
    detected = core.detectVendor(raw) || 'cisco-ios';
    if (!VENDOR_NAMES[detected]) return { detectedVendor: detected, rules: [], notes: [], lists: 0 };
  }
  const rules = detected === 'juniper' ? core.parseJuniper(raw) : core.parseCisco(raw);
  const notes = [];
  if (detected === 'sonic') notes.push('SONiC ACL format has limited verification. Results may be incomplete. Verify against a live device.');
  const named = rules.filter(core.usesNames).length;
  if (named) {
    notes.push(named + (named === 1 ? ' rule uses' : ' rules use') + ' object groups, IPv6 addresses, or other names. ' +
      'Those are compared by name only, so some shadowed rules may not be reported.');
  }
  return { detectedVendor: detected, rules, notes, lists: new Set(rules.map(r => r.acl)).size };
}

const joined = nets => nets.map(n => n.text).join(', ');
const everything = nets => nets.some(n => n.any);

function explain(a, b) {
  const lines = [];
  const protos = r => [...new Set(r.svc.map(s => s.proto))].join(', ');
  lines.push(a.svc.some(s => s.proto === 'ip')
    ? 'Protocol: Rule ' + a.seq + ' matches ALL protocols (ip), covers rule ' + b.seq + '\'s ' + protos(b)
    : 'Protocol: rule ' + a.seq + ' (' + protos(a) + ') covers rule ' + b.seq + ' (' + protos(b) + ')');
  [['Source', 'src'], ['Destination', 'dst']].forEach(([label, key]) => {
    lines.push(label + ': ' + (everything(a[key]) ? 'Rule ' + a.seq + ' matches any ' + label.toLowerCase()
      : joined(a[key]) + ' contains ' + joined(b[key])));
  });
  [['Source port', 'sport'], ['Destination port', 'dport']].forEach(([label, key]) => {
    const pa = a.svc[0][key];
    if (pa) lines.push(label + ': [' + core.portText(pa) + '] contains [' + core.portText(b.svc[0][key]) + ']');
    else if (key === 'dport') lines.push(label + ': Rule ' + a.seq + ' matches any port');
  });
  return lines;
}

function analyzeACL(rules) {
  const findings = [];
  const shadowed = new Set();
  rules.forEach((late, j) => {
    const early = rules.slice(0, j).find(r => core.covers(r, late)); // the first match is the one that wins
    if (!early) return;
    shadowed.add(late);
    const same = early.action === late.action;
    findings.push({
      type: same ? 'redundant' : 'contradictory',
      severity: same ? 'warning' : 'error',
      shadowingRule: early,
      shadowedRule: late,
      explanation: explain(early, late),
      fix: same
        ? 'Rule ' + late.seq + ' is redundant. Remove it to clean up the ACL.'
        : 'Rule ' + late.seq + ' (' + late.action + ') can never fire because rule ' + early.seq + ' (' + early.action +
          ') matches all its traffic first. Move rule ' + late.seq + ' BEFORE rule ' + early.seq + ', or make rule ' + early.seq + ' more specific.'
    });
  });

  // Partial overlaps with different actions. A specific rule before a general one is normal, so it is not reported.
  rules.forEach((a, i) => rules.slice(i + 1).forEach(b => {
    if (shadowed.has(a) || shadowed.has(b) || a.action === b.action || !core.overlaps(a, b) || core.covers(b, a)) return;
    findings.push({
      type: 'overlap', severity: 'info', rule1: a, rule2: b,
      explanation: [
        'Rules ' + a.seq + ' and ' + b.seq + ' match overlapping traffic with different actions (' + a.action + ' vs ' + b.action + ').',
        'Rule ' + a.seq + ' appears first and wins for the overlapping portion.'
      ],
      fix: 'Review whether rule ' + a.seq + ' or ' + b.seq + ' should take precedence for the overlapping traffic. If intentional, this is fine.'
    });
  }));

  const lists = [...new Set(rules.map(r => r.acl))];
  lists.forEach(name => {
    const last = rules.filter(r => r.acl === name).pop();
    const catchAll = everything(last.src) && everything(last.dst) && last.svc.some(s => s.proto === 'ip' && !s.conds.length);
    if (catchAll) return;
    findings.push({
      type: 'implicit-deny', severity: 'info',
      explanation: ['No explicit "deny ip any any" at the end of ' + (lists.length > 1 ? name || 'the unnamed list' : 'the ACL') + '.'],
      fix: 'An implicit deny-all exists but adding an explicit deny at the end enables logging of denied traffic: "deny ip any any log"'
    });
  });
  return findings;
}

if (typeof document === 'undefined') { module.exports = { parseACL, analyzeACL }; return; }

// ── Rendering ──

function escHtml(s) {
  if (s === null || s === undefined) return '';
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderSummary(acl, findings) {
  const contradictory = findings.filter(f => f.type === 'contradictory').length;
  const redundant     = findings.filter(f => f.type === 'redundant').length;
  const overlaps      = findings.filter(f => f.type === 'overlap').length;

  document.getElementById('summary-content').innerHTML =
    '<div class="data-row" style="border-left-color:#e74c3c;">' +
      '<div class="data-label">\u2717 Contradictory Shadows</div>' +
      '<div class="data-value" style="color:#e74c3c;font-weight:bold;font-size:18px;">' + contradictory + '</div>' +
    '</div>' +
    '<div class="data-row" style="border-left-color:#f39c12;">' +
      '<div class="data-label">\u26a0 Redundant Shadows</div>' +
      '<div class="data-value" style="color:#f39c12;font-weight:bold;font-size:18px;">' + redundant + '</div>' +
    '</div>' +
    '<div class="data-row" style="border-left-color:#3498db;">' +
      '<div class="data-label">\u2139 Overlap Conflicts</div>' +
      '<div class="data-value" style="color:#3498db;font-weight:bold;font-size:18px;">' + overlaps + '</div>' +
    '</div>' +
    '<div class="data-row" style="border-left-color:#2ecc71;">' +
      '<div class="data-label">\u2713 Rules Analyzed</div>' +
      '<div class="data-value" style="color:#2ecc71;font-weight:bold;font-size:18px;">' + acl.rules.length + '</div>' +
    '</div>' +
    (acl.detectedVendor
      ? '<div class="data-row"><div class="data-label">Detected Vendor</div><div class="data-value highlight">' + escHtml(VENDOR_NAMES[acl.detectedVendor] || acl.detectedVendor) + '</div></div>'
      : '') +
acl.notes.map(note => '<div style="background:#fff3cd;border:1px solid #f39c12;border-radius:4px;padding:10px;margin-top:10px;font-size:13px;color:#856404;">\u26a0 ' + escHtml(note) + '</div>').join('');
}

// ── Render: annotated acl ──

function renderAnnotatedACL(acl, findings) {
  const container = document.getElementById('annotated-acl');

  const annotations = new Map(acl.rules.map(rule => [rule, { asShadowed: null, asShadowing: [] }]));
  findings.forEach(f => {
    if (!f.shadowedRule) return;
    annotations.get(f.shadowedRule).asShadowed = f;
    annotations.get(f.shadowingRule).asShadowing.push(f);
  });

  const ACTION_COLORS = { permit: '#2e7d32', deny: '#c62828' };

  let heading = null;
  container.innerHTML = acl.rules.map(function(rule) {
    // Name each access list when several were pasted together
    const title = acl.lists > 1 && rule.acl !== heading
      ? '<div style="font-weight:bold;margin:12px 0 4px;">' + escHtml(rule.acl || 'Unnamed list') + '</div>' : '';
    heading = rule.acl;
    const ann = annotations.get(rule);
    const isShadowedContradictory = ann.asShadowed && ann.asShadowed.type === 'contradictory';
    const isShadowedRedundant     = ann.asShadowed && ann.asShadowed.type === 'redundant';
    const isShadowing             = ann.asShadowing.length > 0;

    let rowBg     = '#fff';
    let rowBorder = 'border-left: 3px solid transparent;';
    let rowTitle  = '';

    if (isShadowedContradictory) {
      rowBg     = '#ffebee';
      rowBorder = 'border-left: 4px solid #e74c3c;';
      rowTitle  = 'title="NEVER FIRES - shadowed by rule ' + ann.asShadowed.shadowingRule.seq + '"';
    } else if (isShadowedRedundant) {
      rowBg     = '#fffde7';
      rowBorder = 'border-left: 4px solid #f39c12;';
      rowTitle  = 'title="REDUNDANT - shadowed by rule ' + ann.asShadowed.shadowingRule.seq + '"';
    } else if (isShadowing) {
      rowBorder = 'border-left: 4px solid #3498db;';
    }

    const actionColor = ACTION_COLORS[rule.action] || '#607d8b';
    const actionBadge =
      '<span style="display:inline-block;min-width:52px;text-align:center;padding:2px 8px;' +
      'border-radius:3px;font-size:11px;font-weight:bold;color:white;background:' + actionColor + ';">' +
      rule.action.toUpperCase() + '</span>';

    let badge = '';
    if (isShadowedContradictory) {
      badge =
        '<span style="float:right;background:#e74c3c;color:white;font-size:11px;padding:2px 8px;' +
        'border-radius:3px;font-weight:bold;">\u2717 NEVER FIRES \u2014 shadowed by #' +
        ann.asShadowed.shadowingRule.seq + '</span>';
    } else if (isShadowedRedundant) {
      badge =
        '<span style="float:right;background:#f39c12;color:white;font-size:11px;padding:2px 8px;' +
        'border-radius:3px;font-weight:bold;">\u26a0 REDUNDANT \u2014 shadowed by #' +
        ann.asShadowed.shadowingRule.seq + '</span>';
    } else if (isShadowing) {
      const targets = ann.asShadowing.map(function(f) { return f.shadowedRule.seq; });
      badge =
        '<span style="float:right;background:#3498db;color:white;font-size:11px;padding:2px 8px;' +
        'border-radius:3px;">\u2193 shadows #' + targets.join(', #') + '</span>';
    }

    const seqLabel = rule.name
      ? '<span style="color:#888;font-size:11px;min-width:70px;display:inline-block;">' + escHtml(rule.name) + '</span>'
      : '<span style="color:#888;font-size:11px;min-width:40px;display:inline-block;text-align:right;">' + rule.seq + '</span>';

    return title + '<div style="padding:8px 12px;margin:2px 0;border-radius:4px;background:' + rowBg + ';' + rowBorder +
           'font-family:\'Courier New\',monospace;font-size:12px;line-height:1.6;" ' + rowTitle + '>' +
           seqLabel + '&nbsp;&nbsp;' + actionBadge + '&nbsp;&nbsp;' +
           '<span style="color:#333;">' + escHtml(rule.raw) + '</span>' +
           badge +
           '</div>';
  }).join('');
}

// ── Render: findings detail ──

function renderFindings(findings) {
  const container = document.getElementById('findings-detail');
  const badge = document.getElementById('findings-badge');

  const errCount  = findings.filter(f => f.severity === 'error').length;
  const warnCount = findings.filter(f => f.severity === 'warning').length;
  const infoCount = findings.filter(f => f.severity === 'info').length;

  if (badge) {
    badge.textContent = [
      errCount  > 0 ? errCount  + ' error'   + (errCount  > 1 ? 's' : '') : '',
      warnCount > 0 ? warnCount + ' warning' + (warnCount > 1 ? 's' : '') : '',
      infoCount > 0 ? infoCount + ' info' : '',
    ].filter(Boolean).join(', ') || 'Clean';
  }

  if (findings.length === 0) {
    container.innerHTML = '<div style="color:#2ecc71;font-weight:bold;padding:15px 0;font-size:15px;">\u2713 No findings \u2014 ACL looks clean!</div>';
    return;
  }

  const SEVERITY_CONFIG = {
    error:   { icon: '\u2717', color: '#e74c3c', bg: '#ffebee', label: 'CONTRADICTORY SHADOW' },
    warning: { icon: '\u26a0', color: '#f39c12', bg: '#fffde7', label: 'REDUNDANT SHADOW' },
    info:    { icon: '\u2139', color: '#3498db', bg: '#e3f2fd', label: 'INFO' },
  };

  const TYPE_LABELS = {
    'contradictory':  'CONTRADICTORY SHADOW \u2014 Rule Never Fires',
    'redundant':      'REDUNDANT SHADOW \u2014 Dead Weight',
    'overlap':        'OVERLAP CONFLICT',
    'implicit-deny':  'NO EXPLICIT DENY',
  };

  container.innerHTML = findings.map(function(f, idx) {
    const cfg = SEVERITY_CONFIG[f.severity] || SEVERITY_CONFIG.info;
    const typeLabel = TYPE_LABELS[f.type] || f.type.toUpperCase();

    let ruleBoxes = '';
    if (f.shadowingRule && f.shadowedRule) {
      ruleBoxes =
        '<div style="margin:8px 0;display:grid;grid-template-columns:1fr 1fr;gap:8px;" class="finding-rule-grid">' +
          '<div style="background:#f5f5f5;border:1px solid #ddd;border-radius:4px;padding:8px;">' +
            '<div style="font-size:10px;font-weight:bold;color:#555;margin-bottom:4px;">SHADOWING RULE #' + f.shadowingRule.seq + '</div>' +
            '<code style="font-size:11px;color:#333;">' + escHtml(f.shadowingRule.raw) + '</code>' +
          '</div>' +
          '<div style="background:' + cfg.bg + ';border:1px solid ' + cfg.color + ';border-radius:4px;padding:8px;">' +
            '<div style="font-size:10px;font-weight:bold;color:' + cfg.color + ';margin-bottom:4px;">SHADOWED RULE #' + f.shadowedRule.seq + '</div>' +
            '<code style="font-size:11px;color:#333;">' + escHtml(f.shadowedRule.raw) + '</code>' +
          '</div>' +
        '</div>';
    } else if (f.rule1 && f.rule2) {
      ruleBoxes =
        '<div style="margin:8px 0;display:grid;grid-template-columns:1fr 1fr;gap:8px;" class="finding-rule-grid">' +
          '<div style="background:#f5f5f5;border:1px solid #ddd;border-radius:4px;padding:8px;">' +
            '<div style="font-size:10px;font-weight:bold;color:#555;margin-bottom:4px;">RULE #' + f.rule1.seq + '</div>' +
            '<code style="font-size:11px;">' + escHtml(f.rule1.raw) + '</code>' +
          '</div>' +
          '<div style="background:#f5f5f5;border:1px solid #ddd;border-radius:4px;padding:8px;">' +
            '<div style="font-size:10px;font-weight:bold;color:#555;margin-bottom:4px;">RULE #' + f.rule2.seq + '</div>' +
            '<code style="font-size:11px;">' + escHtml(f.rule2.raw) + '</code>' +
          '</div>' +
        '</div>';
    }

    const explanationLines = Array.isArray(f.explanation) ? f.explanation : [f.explanation || ''];

    return '<div style="background:white;border:1px solid #e0e0e0;border-radius:8px;margin:10px 0;overflow:hidden;box-shadow:0 1px 3px rgba(0,0,0,0.07);">' +
      '<div style="background:' + cfg.bg + ';border-bottom:2px solid ' + cfg.color + ';padding:10px 15px;display:flex;align-items:center;gap:10px;">' +
        '<span style="color:' + cfg.color + ';font-size:20px;font-weight:bold;flex-shrink:0;">' + cfg.icon + '</span>' +
        '<div>' +
          '<span style="background:' + cfg.color + ';color:white;font-size:11px;font-weight:bold;padding:2px 8px;border-radius:3px;">' + escHtml(typeLabel) + '</span>' +
          '<span style="font-size:12px;color:#555;margin-left:8px;">Finding #' + (idx + 1) + '</span>' +
        '</div>' +
      '</div>' +
      '<div style="padding:12px 15px;">' +
        ruleBoxes +
        '<div style="margin:8px 0;">' +
          explanationLines.map(function(e) {
            return '<div style="font-size:13px;color:#444;padding:2px 0;">\u2022 ' + escHtml(e) + '</div>';
          }).join('') +
        '</div>' +
        (f.fix
          ? '<div style="background:#e8f5e9;border:1px solid #a5d6a7;border-radius:4px;padding:8px 12px;margin-top:8px;font-size:12px;color:#2e7d32;"><strong>Fix:</strong> ' + escHtml(f.fix) + '</div>'
          : '') +
      '</div>' +
    '</div>';
  }).join('');
}

// ── Examples ──

const EXAMPLES = {
  'cisco-ios':
`ip access-list extended WAN_INBOUND
 10 permit tcp 10.0.0.0 0.0.0.255 any eq 80
 20 permit tcp 10.0.0.0 0.0.0.255 any eq 443
 30 deny   ip  10.0.0.1 0.0.0.0 any
 40 permit tcp 10.0.0.0 0.0.0.255 any eq 443
 50 permit ip  192.168.0.0 0.0.255.255 any
 60 deny   ip  192.168.1.100 0.0.0.0 any
 70 deny   ip  any any log`,

  'cisco-nxos':
`ip access-list WAN_INBOUND
  10 permit tcp 10.0.0.0/24 any eq 80
  20 permit tcp 10.0.0.0/24 any eq 443
  30 deny ip 10.0.0.1/32 any
  40 permit tcp 10.0.0.0/24 any eq 443
  50 permit ip 192.168.0.0/16 any
  60 deny ip 192.168.1.100/32 any
  70 deny ip any any log`,

  'juniper':
`set firewall family inet filter WAN_INBOUND term ALLOW_HTTP from source-address 10.0.0.0/24
set firewall family inet filter WAN_INBOUND term ALLOW_HTTP from protocol tcp
set firewall family inet filter WAN_INBOUND term ALLOW_HTTP from destination-port 80
set firewall family inet filter WAN_INBOUND term ALLOW_HTTP then accept
set firewall family inet filter WAN_INBOUND term ALLOW_HTTPS from source-address 10.0.0.0/24
set firewall family inet filter WAN_INBOUND term ALLOW_HTTPS from protocol tcp
set firewall family inet filter WAN_INBOUND term ALLOW_HTTPS from destination-port 443
set firewall family inet filter WAN_INBOUND term ALLOW_HTTPS then accept
set firewall family inet filter WAN_INBOUND term BLOCK_HOST from source-address 10.0.0.1/32
set firewall family inet filter WAN_INBOUND term BLOCK_HOST then reject
set firewall family inet filter WAN_INBOUND term ALLOW_CORP from source-address 192.168.0.0/16
set firewall family inet filter WAN_INBOUND term ALLOW_CORP then accept
set firewall family inet filter WAN_INBOUND term BLOCK_SPECIFIC from source-address 192.168.1.100/32
set firewall family inet filter WAN_INBOUND term BLOCK_SPECIFIC then reject
set firewall family inet filter WAN_INBOUND term DEFAULT then reject`,

  'aruba-aos-cx':
`ip access-list WAN_INBOUND
    10 permit tcp 10.0.0.0/24 any eq 80
    20 permit tcp 10.0.0.0/24 any eq 443
    30 deny ip 10.0.0.1/32 any
    40 permit tcp 10.0.0.0/24 any eq 443
    50 permit ip 192.168.0.0/16 any
    60 deny ip 192.168.1.100/32 any
    70 deny ip any any log`,

  'sonic':
`ip access-list WAN_INBOUND
  10 permit tcp 10.0.0.0/24 any eq 80
  20 permit tcp 10.0.0.0/24 any eq 443
  30 deny ip 10.0.0.1/32 any
  40 permit tcp 10.0.0.0/24 any eq 443
  50 permit ip 192.168.0.0/16 any
  60 deny ip 192.168.1.100/32 any
  70 deny ip any any log`,
};

// ── Page ──

const byId = id => document.getElementById(id);
const input = byId('cli-textarea');

function analyze() {
  const raw = input.value.trim();
  byId('results-area').style.display = raw ? 'block' : 'none';
  if (!raw) return;
  const acl = parseACL(byId('vendor-select').value, raw);
  if (!acl.rules.length) {
    byId('results-area').style.display = 'none';
    throw AutoCalc.error(VENDOR_NAMES[acl.detectedVendor]
      ? 'No rules could be read. Check that the vendor matches your output.'
      : 'This looks like a firewall policy. Use the Firewall Policy Analyzer for Palo Alto and FortiGate.', 'cli-textarea');
  }
  const findings = analyzeACL(acl.rules);
  renderSummary(acl, findings);
  renderAnnotatedACL(acl, findings);
  renderFindings(findings);
}

const exampleFor = vendor => EXAMPLES[vendor] || EXAMPLES['cisco-ios'];
const isExample = () => Object.values(EXAMPLES).some(ex => ex.trim() === input.value.trim());

// Switching vendor while an example is shown switches the example too
byId('vendor-select').addEventListener('change', () => {
  if (isExample()) input.value = exampleFor(byId('vendor-select').value);
});

const tool = AutoCalc.bind({ fields: ['vendor-select', 'cli-textarea'], results: ['results-area'], run: analyze, share: false, copy: false });

window.loadExample = () => { input.value = exampleFor(byId('vendor-select').value); tool.update(); };
window.clearAll = () => { input.value = ''; tool.update(); };
})();
