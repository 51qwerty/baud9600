/* DHCP Option 43 Calculator */
'use strict';

const hexByte = n => n.toString(16).padStart(2, '0');
const asciiHex = text => Array.from(text, c => hexByte(c.charCodeAt(0))).join('');
const NOT_APPLICABLE = 'Not Applicable';

/**
 * Build option 43 for a list of controller addresses.
 *  - Cisco: type 0xf1, length, then each address as 4 bytes
 *  - Cisco 1000 series: comma-separated text, in sub-option 0x66
 *  - Aruba: the address as plain text, sent with option 60 "ArubaAP"
 *  - Juniper Trapeze: "ip:" and comma-separated addresses, as hex
 * `commands` are Cisco IOS DHCP pool lines.
 */
function buildOption43(vendor, addresses) {
    const list = addresses.join(',');
    if (vendor === '0xf1') {
        const length = hexByte(addresses.length * 4);
        const value = addresses.map(a => a.split('.').map(o => hexByte(Number(o))).join('')).join('');
        return { type: '0xf1', length, value, result: 'f1' + length + value, commands: ['option 43 hex f1' + length + value] };
    }
    if (vendor === '0x66') {
        const length = hexByte(list.length);
        const value = asciiHex(list);
        return {
            type: '0x66', length, value, result: '66' + length + value,
            commands: ['option 60 ascii "Airespace.AP1200"', `option 43 ascii "${list}"`],
            note: 'Cisco IOS takes the addresses as text. Use the hex string on servers that need the sub-option.'
        };
    }
    if (vendor === 'aruba') {
        return {
            type: NOT_APPLICABLE, length: NOT_APPLICABLE, value: NOT_APPLICABLE, result: addresses[0],
            commands: ['option 60 ascii "ArubaAP"', `option 43 ascii "${addresses[0]}"`],
            note: 'Aruba access points need option 60 as well.' +
                (addresses.length > 1 ? ' HPE documents a single controller address, so only the first is used.' : '')
        };
    }
    const hex = asciiHex('ip:' + list);
    return { type: NOT_APPLICABLE, length: NOT_APPLICABLE, value: 'ip:' + list, result: hex, commands: ['option 43 hex ' + hex] };
}

const MAX_CONTROLLERS = { '0xf1': 63, '0x66': 15 }; // the length has to fit in one byte

function option43() {
    const $ = id => document.getElementById(id);
    const vendor = $('type').value;
    const addresses = $('ipaddresses').value.split(/[;,\s]+/).filter(Boolean);
    if (!addresses.length) throw AutoCalc.error('Enter at least one controller address.', 'ipaddresses');
    const bad = addresses.find(a => AutoCalc.parseIPv4(a) === null);
    if (bad) throw AutoCalc.error(`"${bad}" is not a valid IPv4 address.`, 'ipaddresses');
    const max = MAX_CONTROLLERS[vendor];
    if (max && addresses.length > max) throw AutoCalc.error(`Use at most ${max} controllers.`, 'ipaddresses');

    const r = buildOption43(vendor, addresses.map(a => a.split('.').map(Number).join('.')));
    $('option43Type').textContent = r.type;
    $('option43Length').textContent = r.length;
    $('option43Value').textContent = r.value;
    $('option43Result').textContent = r.result;
    $('option43Commands').textContent = r.commands.join('\n');
    $('option43Note').textContent = r.note || '';
    $('resultsSection').classList.add('show');
}

if (typeof document !== 'undefined') {
    const row = document.createElement('div');
    row.className = 'data-row';
    row.innerHTML = '<div class="data-label">Cisco IOS DHCP pool:</div>' +
        '<div class="data-value"><span id="option43Commands" style="white-space:pre-wrap"></span>' +
        '<div id="option43Note" style="font-family:sans-serif;font-size:14px;margin-top:6px"></div></div>';
    document.getElementById('option43Result').closest('.data-row').insertAdjacentElement('afterend', row);
    AutoCalc.bind({ fields: ['ipaddresses', 'type'], results: ['resultsSection'], run: option43 });
} else {
    module.exports = { buildOption43 };
}
