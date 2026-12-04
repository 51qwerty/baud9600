'use strict';

/**
 * DNM Vendor: VyOS / FRR
 * Regex constants and parser methods for VyOS platforms.
 */

// VyOS LLDP (show lldp neighbors)
// Columns: DeviceID  LocalIntf  Proto  Capability  Platform  PortID
const VYOS_LLDP_REGEX = /^([a-zA-Z0-9\-_.]+)\s+([a-zA-Z][a-zA-Z0-9\-_]*)\s+(?:LLDP|CDP\S*)\s+[A-Z][A-Z,]*\s+(.*?)\s*$/gim;

// VyOS: show vrf — columns: Name  State  MAC_address  Flags  Interfaces
const VYOS_VRF_REGEX = /^([A-Za-z][\w\-_.]+)\s+(up|down)\s+[0-9a-fA-F:]{17}\s+\S+\s+(\S+)\s*$/gim;

window.DNM_VENDORS.push({
    key: 'vyos',

    parseLLDP(cliOutput, hostname) {
        const neighbors = [];
        const matches = [...cliOutput.matchAll(VYOS_LLDP_REGEX)];
        if (matches.length > 0) {
            matches.forEach(m => {
                // m[3]=Platform+PortID remainder — split on whitespace and take last token as PortID
                const rest = m[3] ? m[3].trim().split(/\s+/) : [];
                const targetPort = rest.length > 0 ? rest[rest.length - 1] : '';
                neighbors.push({
                    source: hostname,
                    sourcePort: m[2],
                    target: m[1],
                    targetPort,
                    protocol: 'LLDP'
                });
            });
            return neighbors;
        }
        return null;
    },

    parseVRFs(cliOutput, addVRF) {
        const matches = [...cliOutput.matchAll(VYOS_VRF_REGEX)];
        if (matches.length > 0) {
            matches.forEach(m => addVRF(m[1], null, m[3] ? m[3].trim() : null, 'vrf'));
            return matches.length;
        }
        return 0;
    }
});
