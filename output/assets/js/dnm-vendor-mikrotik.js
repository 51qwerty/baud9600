'use strict';

/**
 * DNM Vendor: Mikrotik RouterOS
 * Regex constants and parser methods for Mikrotik platforms.
 */

// Mikrotik RouterOS LLDP (/ip neighbor print)
// Columns: # INTERFACE ADDRESS IDENTITY PLATFORM VERSION BOARD
const MIKROTIK_LLDP_REGEX = /^\s*\d+\s+([a-z][a-z0-9\-]*)\s+[0-9.]+\s+([a-zA-Z0-9\-_.]+)/gm;

// Mikrotik: /ip/vrf print
const MIKROTIK_VRF_REGEX = /name=(\S+)\s+.*?(?:interfaces|routing-mark)=/gm;

window.DNM_VENDORS.push({
    key: 'mikrotik',

    parseLLDP(cliOutput, hostname) {
        const neighbors = [];
        const matches = [...cliOutput.matchAll(MIKROTIK_LLDP_REGEX)];
        if (matches.length > 0) {
            matches.forEach(m => {
                neighbors.push({
                    source: hostname,
                    sourcePort: m[1],
                    target: m[2],
                    targetPort: '',
                    protocol: 'LLDP'
                });
            });
            return neighbors;
        }
        return null;
    },

    parseVRFs(cliOutput, addVRF) {
        const matches = [...cliOutput.matchAll(MIKROTIK_VRF_REGEX)];
        if (matches.length > 0) {
            matches.forEach(m => addVRF(m[1], null, null, 'vrf'));
            return matches.length;
        }
        return 0;
    }
});
