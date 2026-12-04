'use strict';

/**
 * DNM Vendor: HPE Comware
 * Regex constants and parser methods for HPE Comware platforms.
 */

// HPE Comware LLDP (display lldp neighbor-information list)
// Columns: Local Interface | Chassis ID | Port ID | System Name
const COMWARE_LLDP_REGEX = /^(GE[0-9\/]+|XGE[0-9\/]+|Ten-GE[0-9\/]+|FortyGE[0-9\/]+|HundredGE[0-9\/]+|BAGG\d+|M-GE[0-9\/]+)\s+[0-9a-fA-F][\-0-9a-fA-F]+\s+([A-Za-z0-9\/\-_.]+)\s+([a-zA-Z0-9\-_.]+)/gm;

// HPE Comware: display ip vpn-instance
const COMWARE_VPN_REGEX = /^VPN-Instance Name:\s+(\S+)/gm;

window.DNM_VENDORS.push({
    key: 'hpe',

    parseLLDP(cliOutput, hostname) {
        const neighbors = [];
        // m[1]=sourcePort (LocalIntf), m[2]=targetPort (PortID), m[3]=target (SystemName)
        const matches = [...cliOutput.matchAll(COMWARE_LLDP_REGEX)];
        if (matches.length > 0) {
            matches.forEach(m => {
                neighbors.push({
                    source: hostname,
                    sourcePort: m[1],
                    target: m[3],
                    targetPort: m[2],
                    protocol: 'LLDP'
                });
            });
            return neighbors;
        }
        return null;
    },

    parseVRFs(cliOutput, addVRF) {
        const matches = [...cliOutput.matchAll(COMWARE_VPN_REGEX)];
        if (matches.length > 0) {
            matches.forEach(m => addVRF(m[1], null, null, 'vpn-instance'));
            return matches.length;
        }
        return 0;
    }
});
