'use strict';

/**
 * DNM Vendor: Palo Alto PAN-OS
 * Regex constants and parser methods for Palo Alto platforms.
 */

// Palo Alto BGP Summary
const PALOALTO_BGP_REGEX = /peer\s+([0-9a-fA-F:.]+):\s+AS\s+(\d+),\s+state\s+(\w+)/gim;

// Palo Alto OSPF
const PALOALTO_OSPF_REGEX = /^([0-9.]+)\s+\S+\s+\S+\s+\d+\s+(Full|Init|Exchange|Loading|Down|ExStart|2-?Way)\s+/gim;

// Palo Alto ARP: "ethernet1/1  10.1.1.1  aa:bb:cc:dd:ee:ff  ..."
const PALOALTO_ARP_REGEX = /^(\S+)\s+([\d.]+)\s+([0-9a-fA-F:]{17})/gm;

// Palo Alto LLDP (show lldp neighbors all) - multi-block format
const PALOALTO_LLDP_LOCAL_INTF_REGEX = /Local interface:\s*(\S+)/;
const PALOALTO_LLDP_SYSTEM_NAME_REGEX = /System name:\s*(\S+)/;
const PALOALTO_LLDP_REMOTE_PORT_REGEX = /Neighbor information:[\s\S]*?Port ID:\s*(\S+)/;

// Palo Alto: show routing route (header line)
const PALOALTO_VR_REGEX = /^VIRTUAL ROUTER:\s+(\S+)\s+\(id\s+(\d+)\)/gm;

window.DNM_VENDORS.push({
    key: 'paloalto',
    ospfPriority: 3,
    bgpPriority: 3,

    parseLLDP(cliOutput, hostname) {
        const neighbors = [];
        const paloBlocks = cliOutput.split(/local information:/i);
        if (paloBlocks.length > 1) {
            paloBlocks.slice(1).forEach(block => {
                const localIntf = block.match(PALOALTO_LLDP_LOCAL_INTF_REGEX);
                const sysName = block.match(PALOALTO_LLDP_SYSTEM_NAME_REGEX);
                const remotePort = block.match(PALOALTO_LLDP_REMOTE_PORT_REGEX);
                if (localIntf && sysName && remotePort) {
                    neighbors.push({
                        source: hostname,
                        sourcePort: localIntf[1],
                        target: sysName[1],
                        targetPort: remotePort[1],
                        protocol: 'LLDP'
                    });
                }
            });
            if (neighbors.length > 0) return neighbors;
        }
        return null;
    },

    parseOSPF(text, hostname, section, results) {
        const matches = [...text.matchAll(PALOALTO_OSPF_REGEX)];
        matches.forEach(m => {
            results.push({
                source: hostname,
                neighborId: m[1],
                state: m[2],
                address: m[1],
                interface: '',
                protocol: 'OSPF',
                vrfName: section.vrfName
            });
        });
        return matches.length;
    },

    parseBGP(text, hostname, section, results) {
        const matches = [...text.matchAll(PALOALTO_BGP_REGEX)];
        matches.forEach(m => {
            const state = m[3] === 'Established' ? 'Estab' : m[3];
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
        const matches = [...cliOutput.matchAll(PALOALTO_ARP_REGEX)];
        matches.forEach(m => addEntry(m[2], m[3], m[1]));
    },

    parseVRFs(cliOutput, addVRF) {
        const matches = [...cliOutput.matchAll(PALOALTO_VR_REGEX)];
        if (matches.length > 0) {
            matches.forEach(m => addVRF(m[1], null, null, 'virtual-router'));
            return matches.length;
        }
        return 0;
    }
});
