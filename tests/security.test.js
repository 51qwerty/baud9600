const test = require('node:test');
const assert = require('node:assert/strict');
const load = name => require('../files/assets/js/tools/' + name + '.js');
const core = load('acl-core');
const type7 = load('cisco-type7-password-decoder');
const rpki = load('rpki-roa-validator');
const fw = load('firewall-policy-analyzer');
const acl = load('acl-conflict-detector');

const findings = (text, vendor = 'auto') => acl.analyzeACL(acl.parseACL(vendor, text).rules)
    .map(f => f.shadowedRule ? `${f.type} ${f.shadowingRule.seq}>${f.shadowedRule.seq}` : f.rule1 ? `overlap ${f.rule1.seq}/${f.rule2.seq}` : f.type);
const issues = (fmt, text = fw.EXAMPLES[fmt]) => fw.detectIssues(fw.PARSERS[fmt](text)).map(list => list.map(x => x.type).join('+'));

test('Type 7 round trip, pasted config lines and bad input', () => {
    assert.equal(type7.decode('060506324F41').text, 'cisco');
    assert.equal(type7.decode('111918160405041E00').text, 'password');
    assert.equal(type7.decode('08701E1D5D4C53').text, type7.decode(type7.encode(type7.decode('08701E1D5D4C53').text, 40)).text);
    assert.equal(type7.findHash('username bob password 7 060506324F41'), '060506324F41');
    assert.throws(() => type7.decode('0A0506324F41'), /first two/);
    assert.throws(() => type7.encode('pässword', 3), /plain English/);
});

test('RPKI validation follows RFC 6811', () => {
    const state = (p, asn, roas) => rpki.validate(rpki.parsePrefix(p), asn, roas).state;
    assert.equal(state('1.1.1.0/24', 13335), 'VALID');
    assert.equal(state('1.1.1.0/25', 13335), 'INVALID'); // was "Not Found"
    assert.equal(state('1.1.1.0/24', 1234), 'INVALID');
    assert.equal(state('1.1.0.0/16', 13335), 'NOTFOUND');
    assert.equal(state('192.0.2.0/24', 64496), 'NOTFOUND');
    assert.equal(state('10.1.0.0/20', 1, [{ prefix: '10.0.0.0', length: 8, maxLength: 24, asn: 1 }]), 'VALID');
    assert.throws(() => rpki.parsePrefix('1.1.1.5/24'), /first address/);
    assert.throws(() => rpki.parsePrefix('1.1.1.300/24'));
});

test('addresses, wildcards and ports', () => {
    const a = core.address;
    assert.ok(core.netCovers(a('10.0.0.0/8'), a('10.1.2.3')));
    assert.ok(!core.netCovers(a('10.0.0.0/24'), a('10.0.0.0/23')));
    assert.ok(a('0.0.0.0/0').any);
    assert.ok(a('200.0.0.0/1').w === 0x7fffffff);
    const odd = core.net(0x0a000001, 0x0000ff00); // 10.0.x.1
    assert.ok(core.netCovers(odd, a('10.0.77.1')) && !core.netCovers(odd, a('10.0.77.2')));
});

test('firewall examples', () => {
    assert.deepEqual(issues('asa'), ['', '', 'dup', '', '', 'shadow', '']);
    assert.deepEqual(issues('ios'), ['', '', '', 'dup', 'perm', 'shadow']);
    assert.deepEqual(issues('palo'), ['', 'perm', 'shadow', '']);
    assert.deepEqual(issues('fortigate'), ['', '', 'perm', 'shadow']);
    for (const [fmt, text] of Object.entries(fw.EXAMPLES)) assert.equal(fw.FORMAT_OF[core.detectVendor(text)], fmt);
});

test('ASA uses subnet masks, IOS uses wildcards', () => {
    const [asa] = core.parseCisco('access-list OUT extended permit tcp any 10.0.0.0 255.255.255.0 range 1024 65535');
    assert.equal(asa.dst[0].text, '10.0.0.0/24');
    assert.equal(core.portText(asa.svc[0].dport), '1024-65535');
    const [ios] = core.parseCisco('access-list 101 permit tcp 10.0.0.0 0.0.0.255 host 1.1.1.1 eq www 443');
    assert.equal(ios.src[0].text, '10.0.0.0/24');
    assert.equal(core.portText(ios.svc[0].dport), '80, 443');
    const [web] = core.parseCisco('access-list OUT extended permit tcp any any eq 80');
    assert.equal(core.portText(web.svc[0].dport), '80'); // was read as "any port"
    const expanded = core.parseCisco('access-list X line 1 extended permit tcp object-group A any eq ssh (hitcnt=3) 0x1a2b\n  access-list X line 1 extended permit tcp host 10.1.1.1 any eq ssh (hitcnt=3) 0x99aa');
    assert.equal(expanded.length, 1);
});

test('no false alarms from zones, applications, objects or services', () => {
    const palo = 'set rulebase security rules A from trust\nset rulebase security rules A to dmz\nset rulebase security rules A source any\nset rulebase security rules A destination any\nset rulebase security rules A application any\nset rulebase security rules A service any\nset rulebase security rules A action allow\n';
    assert.deepEqual(issues('palo', palo + palo.replace(/ A /g, ' "B 2" ').replace('to dmz', 'to [ dmz guest ]').replace('allow', 'deny')), ['perm', '']);
    const edit = (n, src, svc) => `edit ${n}\nset srcaddr ${src}\nset dstaddr "all"\nset action accept\nset service ${svc}\nnext\n`;
    assert.deepEqual(issues('fortigate', edit(1, '"LAN"', '"HTTP"') + edit(2, '"DMZ"', '"HTTP"') + edit(3, '"LAN" "DMZ"', '"HTTP"') + edit(4, '"LAN"', '"HTTP" "HTTPS"') + edit(5, '"LAN"', '"HTTP"')),
        ['', '', '', '', 'dup']);
});

test('ACL detector finds the examples from every vendor', () => {
    const expected = ['contradictory 50>60', 'overlap 10/30', 'overlap 20/30', 'redundant 20>40'];
    assert.deepEqual(findings('ip access-list extended W\n 10 permit tcp 10.0.0.0 0.0.0.255 any eq 80\n 20 permit tcp 10.0.0.0 0.0.0.255 any eq 443\n 30 deny ip 10.0.0.1 0.0.0.0 any\n 40 permit tcp 10.0.0.0 0.0.0.255 any eq 443\n 50 permit ip 192.168.0.0 0.0.255.255 any\n 60 deny ip 192.168.1.100 0.0.0.0 any\n 70 deny ip any any log').sort(), expected);
});

test('ACL detector: conditions, separate lists, show output', () => {
    assert.deepEqual(findings('access-list 101 permit tcp any any established\naccess-list 101 deny tcp any any eq 23\naccess-list 101 deny ip any any'), ['overlap 10/20']);
    assert.deepEqual(findings('access-list 101 permit icmp any any echo\naccess-list 101 deny ip any any'), []);
    assert.deepEqual(findings('ip access-list extended A\n permit ip any any\nip access-list extended B\n deny ip any any'), []);
    assert.deepEqual(findings('Extended IP access list WEB\n    10 permit tcp any any eq www (25 matches)\n    20 deny tcp any host 10.0.0.1 eq www\n    30 deny ip any any log (3 matches)'), ['contradictory 10>20']);
    assert.deepEqual(findings('Standard IP access list 10\n    10 permit 10.0.0.0, wildcard bits 0.0.0.255 (3 matches)\n    20 deny   10.0.0.5\n    30 deny any'), ['contradictory 10>20']);
    assert.deepEqual(findings('access-list 101 permit tcp any any neq 25\naccess-list 101 deny tcp any any eq 80\naccess-list 101 deny ip any any'), ['contradictory 10>20']);
    assert.deepEqual(findings('access-list 101 permit tcp any any eq foo\naccess-list 101 deny tcp any any eq bar\naccess-list 101 deny ip any any'), []);
});

test('Juniper brace and set formats', () => {
    const braces = `firewall { family inet { filter EDGE {
        term WEB { from { source-address { 10.0.0.0/24; 10.0.2.0/24; } protocol tcp; destination-port [ http https ]; } then { count web; accept; } }
        term HOST { from { source-address { 10.0.2.9/32; } protocol tcp; destination-port 443; } then discard; }
        term REST { then { discard; } } } } }`;
    assert.equal(core.detectVendor(braces), 'juniper');
    assert.deepEqual(findings(braces), ['contradictory 10>20']);
    const set = 'set firewall family inet filter F term A from source-address 10.0.0.0/24\nset firewall family inet filter F term A from source-address 10.0.1.0/24\nset firewall family inet filter F term A then accept\nset firewall family inet filter F term B from source-address 10.0.0.7/32\nset firewall family inet filter F term B then reject\nset firewall family inet filter F term C then reject';
    assert.deepEqual(findings(set), ['contradictory 10>20']);
});
