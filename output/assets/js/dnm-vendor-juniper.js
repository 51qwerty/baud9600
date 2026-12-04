'use strict';

/**
 * DNM Vendor: Juniper JunOS
 * Regex constants and parser methods for Juniper platforms.
 */

// Juniper JunOS LLDP
const JUNOS_LLDP_REGEX = /^([a-z]{2,3}(?:-[0-9\/]+(?:\.\d+)?|[0-9]+(?:\.\d+)?))\s+\S+\s+[0-9a-fA-F:]+\s+([A-Za-z0-9\/\-_.]+)\s+([a-zA-Z0-9\-_.]+)/gm;

// Juniper OSPF
const JUNOS_OSPF_REGEX = /^([0-9.]+)\s+([a-z]{2,4}[0-9]*(?:-[0-9\/]+)?(?:\.\d+)?)\s+(Full|2Way|ExStart|Exchange|Loading|Init|Down)\S*\s+([0-9.]+)\s+\d+\s+\d+/gim;

// Juniper BGP Summary
const JUNOS_BGP_REGEX = /^([0-9a-fA-F:.]+)\s+(\d+)\s+\d+\s+\d+\s+\d+\s+\d+\s+\S+\s+(Establ|Active|Idle|Connect|OpenSent|OpenConfirm|\w+)/gm;

// Juniper ARP: "aa:bb:cc:dd:ee:ff  10.1.1.1  ge-0/0/0.0  none"
const JUNOS_ARP_REGEX = /^([0-9a-fA-F:]{17})\s+([\d.]+)\s+(\S+)/gm;

// Juniper MAC switching: "aa:bb:cc:dd:ee:ff  D  vlan100  ge-0/0/0.0"
const JUNOS_MAC_REGEX = /^\s*([0-9a-fA-F:]{17})\s+[D]\S*\s+(\S+)\s+(\S+)/gm;

// Juniper: show route instance
const JUNOS_INSTANCE_REGEX = /^(\S+)\s+(vrf|virtual-router|vpls|l2vpn)\s+(\S+)\s+(\d+\/\d+\/\d+)/gm;

window.DNM_VENDORS.push({
    key: 'juniper',
    ospfPriority: 1,
    bgpPriority: 1,

    parseLLDP(cliOutput, hostname) {
        const neighbors = [];
        const matches = [...cliOutput.matchAll(JUNOS_LLDP_REGEX)];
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

    parseOSPF(text, hostname, section, results) {
        const matches = [...text.matchAll(JUNOS_OSPF_REGEX)];
        matches.forEach(m => {
            results.push({
                source: hostname,
                neighborId: m[4],
                state: m[3],
                address: m[1],
                interface: m[2],
                protocol: 'OSPF',
                vrfName: section.vrfName
            });
        });
        return matches.length;
    },

    parseBGP(text, hostname, section, results) {
        const matches = [...text.matchAll(JUNOS_BGP_REGEX)];
        matches.forEach(m => {
            const state = m[3] === 'Establ' ? 'Estab' : m[3];
            results.push({
                source: hostname,
                neighborIP: m[1],
                peerAS: m[2],
                state: state,
                protocol: 'BGP',
                vrfName: section.vrfName
            });
        });
        return matches.length;
    },

    parseARP(cliOutput, addEntry) {
        const matches = [...cliOutput.matchAll(JUNOS_ARP_REGEX)];
        matches.forEach(m => addEntry(m[2], m[1], m[3]));
    },

    parseMACTable(cliOutput, addEntry) {
        const matches = [...cliOutput.matchAll(JUNOS_MAC_REGEX)];
        matches.forEach(m => addEntry(0, m[1], m[3], 'dynamic'));
    },

    parseVRFs(cliOutput, addVRF) {
        const matches = [...cliOutput.matchAll(JUNOS_INSTANCE_REGEX)];
        if (matches.length > 0) {
            matches.forEach(m => {
                if (m[2] === 'vrf' || m[2] === 'virtual-router') {
                    addVRF(m[1], null, null, 'routing-instance');
                }
            });
            return matches.length;
        }
        return 0;
    }
});
