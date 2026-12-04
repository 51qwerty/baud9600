'use strict';

/**
 * DNM Vendor: Aruba AOS-CX
 * Regex constants and parser methods for Aruba platforms.
 */

// Aruba AOS-CX LLDP (show lldp neighbor-info brief)
const ARUBA_LLDP_REGEX = /^((?:\d+\/\d+\/\d+|mgmt|lag\d+))\s+([a-zA-Z0-9\-_.:]+)\s+([a-zA-Z0-9\-_.\/]+)\s+\d+\s*$/gim;

// Aruba MAC Table
const ARUBA_MAC_REGEX = /^([0-9a-fA-F:]{17})\s+(\d+)\s+([0-9\/]+)\s+(dynamic|static)/gm;

// Aruba AOS-CX: show vrf
const ARUBA_VRF_REGEX = /^(\S+)\s+((?:\d+\/\d+\/[\d,.\s\/]+|vlan[\d,.\s]+)+)$/gim;

window.DNM_VENDORS.push({
    key: 'aruba',

    parseLLDP(cliOutput, hostname) {
        const neighbors = [];
        const matches = [...cliOutput.matchAll(ARUBA_LLDP_REGEX)];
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

    countMAC(cliOutput) {
        return [...cliOutput.matchAll(ARUBA_MAC_REGEX)].length;
    },

    parseMACTable(cliOutput, addEntry) {
        const matches = [...cliOutput.matchAll(ARUBA_MAC_REGEX)];
        matches.forEach(m => addEntry(m[2], m[1], m[3], m[4]));
    },

    parseVRFs(cliOutput, addVRF) {
        const matches = [...cliOutput.matchAll(ARUBA_VRF_REGEX)];
        if (matches.length > 0) {
            matches.forEach(m => addVRF(m[1], null, m[2], 'vrf'));
            return matches.length;
        }
        return 0;
    }
});
