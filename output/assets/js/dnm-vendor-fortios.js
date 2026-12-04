'use strict';

/**
 * DNM Vendor: Fortigate FortiOS
 * Regex constants and parser methods for Fortigate platforms.
 */

// Fortigate LLDP summary (diagnose lldprx neighbor summary)
const FORTIGATE_LLDP_SUMMARY_REGEX = /^\s*\d+\s+port\s+'([^']+)'\s+\d+\s+mac\s+\S+\s+chassis\s+\S+\s+port\s+'([^']+)'\s+system\s+'([^']+)'/gm;

// Fortigate LLDP detail (diagnose lldprx neighbor details)
const FORTIGATE_LLDP_DETAIL_PORT_REGEX = /lldprx\.neighbor\.(\d+)\.port\.txt:\s*(.+)/g;
const FORTIGATE_LLDP_DETAIL_SYSNAME_REGEX = /lldprx\.neighbor\.(\d+)\.system\.name\.data:\s*(.+)/g;
const FORTIGATE_LLDP_DETAIL_PORTID_REGEX = /lldprx\.neighbor\.(\d+)\.port\.id\.data:\s*(.+)/g;

// Fortigate legacy LLDP format
const FORTIGATE_LLDP_INTERFACE_REGEX = /^Interface:\s*([a-zA-Z0-9\-_]+)/gm;
const FORTIGATE_LLDP_SYSTEM_NAME_REGEX = /System-Name:\s*([a-zA-Z0-9\-_.]+)/;
const FORTIGATE_LLDP_PORT_ID_REGEX = /Port-ID:\s*([a-zA-Z0-9\-_.\/]+)/;

// Fortigate ARP: "10.1.1.1  0  aa:bb:cc:dd:ee:ff  port1"
const FORTIOS_ARP_REGEX = /^([\d.]+)\s+\d+\s+([0-9a-fA-F:]{17})\s+(\S+)/gm;

// Fortigate: diagnose sys vd list
const FORTIGATE_VDOM_REGEX = /^name=([^\/]+)\/\S+\s+index=(\d+)\s+enabled/gm;

window.DNM_VENDORS.push({
    key: 'fortios',

    parseLLDP(cliOutput, hostname) {
        const neighbors = [];

        // Try Fortigate summary format
        const summaryMatches = [...cliOutput.matchAll(FORTIGATE_LLDP_SUMMARY_REGEX)];
        if (summaryMatches.length > 0) {
            summaryMatches.forEach(m => {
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

        // Try Fortigate detail format (diagnose lldprx neighbor details)
        if (/lldprx\.neighbor\.\d+\.port\.txt:/m.test(cliOutput)) {
            const ports = {};
            const sysNames = {};
            const portIds = {};
            for (const m of cliOutput.matchAll(FORTIGATE_LLDP_DETAIL_PORT_REGEX)) {
                ports[m[1]] = m[2].trim();
            }
            for (const m of cliOutput.matchAll(FORTIGATE_LLDP_DETAIL_SYSNAME_REGEX)) {
                sysNames[m[1]] = m[2].trim();
            }
            for (const m of cliOutput.matchAll(FORTIGATE_LLDP_DETAIL_PORTID_REGEX)) {
                portIds[m[1]] = m[2].trim();
            }
            for (const idx of Object.keys(ports)) {
                if (sysNames[idx] && portIds[idx]) {
                    neighbors.push({
                        source: hostname,
                        sourcePort: ports[idx],
                        target: sysNames[idx],
                        targetPort: portIds[idx],
                        protocol: 'LLDP'
                    });
                }
            }
            if (neighbors.length > 0) return neighbors;
        }

        // Try Fortigate legacy format (Interface: block-based)
        // FIXED: Use conditional return to avoid blocking SONiC parser
        const fortigateInterfaces = [...cliOutput.matchAll(FORTIGATE_LLDP_INTERFACE_REGEX)];
        if (fortigateInterfaces.length > 0) {
            const blocks = cliOutput.split(/^Interface:/gm).slice(1);
            blocks.forEach(block => {
                const interfaceMatch = block.match(/^\s*([a-zA-Z0-9\-_]+)/);
                const systemNameMatch = block.match(FORTIGATE_LLDP_SYSTEM_NAME_REGEX);
                const portIdMatch = block.match(FORTIGATE_LLDP_PORT_ID_REGEX);
                if (interfaceMatch && systemNameMatch && portIdMatch) {
                    neighbors.push({
                        source: hostname,
                        sourcePort: interfaceMatch[1],
                        target: systemNameMatch[1],
                        targetPort: portIdMatch[1],
                        protocol: 'LLDP'
                    });
                }
            });
            if (neighbors.length > 0) return neighbors;
        }

        return null;
    },

    parseARP(cliOutput, addEntry) {
        const matches = [...cliOutput.matchAll(FORTIOS_ARP_REGEX)];
        matches.forEach(m => addEntry(m[1], m[2], m[3]));
    },

    parseVRFs(cliOutput, addVRF) {
        const matches = [...cliOutput.matchAll(FORTIGATE_VDOM_REGEX)];
        if (matches.length > 0) {
            matches.forEach(m => addVRF(m[1], null, null, 'vdom'));
            return matches.length;
        }
        return 0;
    }
});
