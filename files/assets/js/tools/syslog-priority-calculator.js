/**
 * Baud 9600 - Syslog Priority Calculator.
 * The PRI box and the facility and severity menus follow each other.
 */
(function () {
'use strict';

const FACILITIES = [
    [0,'kern','Kernel messages'],
    [1,'user','User-level messages'],
    [2,'mail','Mail system'],
    [3,'daemon','System daemons'],
    [4,'auth','Security/authorization messages'],
    [5,'syslog','Messages generated internally by syslogd'],
    [6,'lpr','Line printer subsystem'],
    [7,'news','Network news subsystem'],
    [8,'uucp','UUCP subsystem'],
    [9,'cron','Clock daemon'],
    [10,'authpriv','Security/authorization messages (private)'],
    [11,'ftp','FTP daemon'],
    [12,'ntp','NTP subsystem'],
    [13,'security','Log audit'],
    [14,'console','Log alert'],
    [15,'solaris-cron','Scheduling daemon'],
    [16,'local0','Local use 0'],
    [17,'local1','Local use 1'],
    [18,'local2','Local use 2'],
    [19,'local3','Local use 3'],
    [20,'local4','Local use 4'],
    [21,'local5','Local use 5'],
    [22,'local6','Local use 6'],
    [23,'local7','Local use 7'],
];

const SEVERITIES = [
    [0,'emerg','System is unusable'],
    [1,'alert','Action must be taken immediately'],
    [2,'crit','Critical conditions'],
    [3,'err','Error conditions'],
    [4,'warning','Warning conditions'],
    [5,'notice','Normal but significant'],
    [6,'info','Informational'],
    [7,'debug','Debug-level messages'],
];

/** "165" or "<165>" → {pri, facility, severity}, or null when out of range. */
function decodePri(text) {
    const m = /^<?(\d{1,3})>?$/.exec(String(text).trim());
    const pri = m ? Number(m[1]) : NaN;
    return pri <= 191 ? { pri, facility: Math.floor(pri / 8), severity: pri % 8 } : null;
}

if (typeof document === 'undefined') { module.exports = { decodePri, FACILITIES, SEVERITIES }; return; }

const byId = id => document.getElementById(id);
byId('facilitySelect').innerHTML = FACILITIES.map(([code, word, text]) => `<option value="${code}">${code} - ${word} (${text})</option>`).join('');
byId('severitySelect').innerHTML = SEVERITIES.map(([code, word]) => `<option value="${code}">${code} - ${word}</option>`).join('');
byId('facilityTable').insertAdjacentHTML('beforeend',
    FACILITIES.map(([code, word, text]) => `<tr><td>${code}</td><td><code>${word}</code></td><td>${text}</td></tr>`).join(''));

function run() {
    const d = decodePri(byId('priVal').value);
    if (!d) throw AutoCalc.error('PRI must be a whole number from 0 to 191.', 'priVal');
    byId('facilitySelect').value = d.facility;
    byId('severitySelect').value = d.severity;
    const [, fac, facText] = FACILITIES[d.facility];
    const [, sev, sevText] = SEVERITIES[d.severity];
    byId('decodeResultSection').style.display = 'block';
    byId('encodeResultSection').style.display = 'block';
    byId('decodeResult').innerHTML = `
        <span class="result-highlight">PRI ${d.pri}</span> = facility ${d.facility} + severity ${d.severity}<br>
        <strong>Facility:</strong> ${d.facility} — <code>${fac}</code> (${facText})<br>
        <strong>Severity:</strong> ${d.severity} — <code>${sev}</code> (${sevText})<br>
        <hr style="margin:10px 0;border-color:#ccc">
        <strong>Filter expressions:</strong><br>
        syslogd: <code>${fac}.${sev}</code><br>
        rsyslog: <code>if $syslogfacility == ${d.facility} and $syslogseverity &lt;= ${d.severity} then /var/log/custom.log</code><br>
        journald: <code>journalctl SYSLOG_FACILITY=${d.facility} PRIORITY=${d.severity}</code><br>
        <small>The syslogd and rsyslog filters also match more severe messages. The journald filter matches this severity only.</small>`;
    byId('encodeResult').innerHTML = `
        <span class="result-highlight">PRI = ${d.pri}</span><br>
        <strong>Facility ${d.facility}</strong> (${fac}) &times; 8 + <strong>Severity ${d.severity}</strong> (${sev}) = ${d.pri}<br>
        Syslog header: <code>&lt;${d.pri}&gt;</code>`;
}

AutoCalc.bind({ fields: ['priVal'], results: ['decodeResultSection', 'encodeResultSection'], run });

['facilitySelect', 'severitySelect'].forEach(id => byId(id).addEventListener('change', () => {
    byId('priVal').value = Number(byId('facilitySelect').value) * 8 + Number(byId('severitySelect').value);
    byId('priVal').dispatchEvent(new Event('input'));
}));
})();
