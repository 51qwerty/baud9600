'use strict';

/**
 * DNM Vendor: Dell OS10
 * Regex constants and parser methods for Dell platforms.
 */

// Dell OS10 LLDP
const DELL_LLDP_REGEX = /^([a-zA-Z]+[0-9\/]+)\s+([a-zA-Z0-9\-_.]+)\s+([a-zA-Z0-9\/\-_.]+)\s+\d+/gm;

// Dell OS10: show ip vrf
const DELL_VRF_REGEX = /^(\S+)\s+((?:[Ee]thernet[0-9\/]+|[Ll]oopback\d+|[Vv]lan\d+|[Pp]ort-channel\d+)[\w\d\/,.\s]*?)$/gm;

// Dell OS10: show vxlan vni
const DELL_VXLAN_REGEX = /^\s*(\d+)\s+(\d{4,8})\s+(\S+)/gm;

window.DNM_VENDORS.push({
    key: 'dell',

    parseLLDP(cliOutput, hostname) {
        const neighbors = [];
        const matches = [...cliOutput.matchAll(DELL_LLDP_REGEX)];
        if (matches.length > 0) {
            matches.forEach(m => {
                neighbors.push({
                    source: hostname,
                    sourcePort: m[1],
                    target: m[2],
                    targetPort: m[3],
                    protocol: 'LLDP'
                });
            });
            return neighbors;
        }
        return null;
    },

    parseVRFs(cliOutput, addVRF) {
        const matches = [...cliOutput.matchAll(DELL_VRF_REGEX)];
        if (matches.length > 0) {
            matches.forEach(m => addVRF(m[1], null, m[2], 'vrf'));
            return matches.length;
        }
        return 0;
    },

    parseVXLAN(cliOutput, vniMappings, nvePeers) {
        const matches = [...cliOutput.matchAll(DELL_VXLAN_REGEX)];
        matches.forEach(m => {
            vniMappings.push({
                vlan: parseInt(m[1]),
                vni: parseInt(m[2]),
                type: 'L2',
                vrfName: m[3] && m[3] !== '-' ? m[3] : null
            });
        });
        return matches.length;
    }
});
