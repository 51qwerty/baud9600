'use strict';

/**
 * DNM Vendor: Cisco IOS / NX-OS
 * Regex constants and parser methods for Cisco platforms.
 */

// Cisco IOS/NX-OS/Arista EOS LLDP - FIXED: Capability field requires uppercase letters (not just whitespace)
const CISCO_LLDP_REGEX = /^([A-Za-z0-9\/\-_.]+)\s+([A-Za-z0-9\/\-_.]+)\s+\d+\s+[A-Z](?:[A-Z,]*)\s+([A-Za-z0-9\/\-_.]+)/gm;

// Cisco OSPF Neighbors - FIXED: \s* allows leading whitespace (some vendors indent)
const CISCO_OSPF_REGEX = /^\s*([0-9.]+)\s+\d+\s+(FULL|2-?WAY|EXSTART|EXCHANGE|LOADING|INIT|DOWN|ATTEMPT|DELETED)[\s\/]\S*\s+\S+\s+([0-9.]+)\s+([A-Za-z0-9\/\-_.]+)/gmi;

// BGP Summary - handles Cisco/NX-OS (8 fields) and Fortigate (9 fields with TblVer)
// Also handles Arista format: IP V AS MsgRcvd MsgSent InQ OutQ Up/Down State PfxRcd PfxAcc
// FIXED: \s* allows leading whitespace (Arista indents neighbor lines)
// FIXED: Idle(?:\(\w+\))? matches Arista Idle(NoIf) and similar sub-states
// FIXED: [0-9a-fA-F:.] captures both IPv4 and IPv6 neighbors
const CISCO_BGP_REGEX = /^\s*([0-9a-fA-F:.]+)\s+\d+\s+(\d+)\s+\d+\s+\d+\s+(?:\d+\s+)?\d+\s+\d+\s+(\S+)\s+(\d+|Active|Idle(?:\(\w+\))?|Connect|Estab|OpenSent|OpenConfirm)/gm;

// Cisco MAC Address Table - handles both dotted (0000.1111.2222) and colon (aa:bb:cc:dd:ee:ff) formats
const CISCO_MAC_REGEX = /^\s*\d+\s+([0-9a-fA-F.:]{14,17})\s+(DYNAMIC|STATIC)\s+([A-Za-z0-9\/\-_.]+)(?:\s+DIP:\s+([0-9.]+))?/gm;

// Cisco VLAN Brief - case-insensitive to support SONiC 'Active' and Cisco 'active'
const CISCO_VLAN_REGEX = /^(\d+)\s+([A-Za-z0-9\-_]+)\s+(active|Active|suspended|Suspended)/gm;

// ARP Table: Cisco IOS/NX-OS/Arista: "Internet  10.1.1.1   0   001a.2b3c.4d5e  ARPA   Vlan100"
const CISCO_ARP_REGEX = /^Internet\s+([\d.]+)\s+\S+\s+([0-9a-fA-F.:]{14,17})\s+ARPA\s+(\S+)/gm;

// Cisco IOS: show ip vrf (Name  Default_RD  Protocols  Interfaces)
const CISCO_VRF_REGEX = /^(\S+)\s+(<not set>|[\d.:]+)\s+\S*\s+([\w\d\/,.\s]+)$/gm;

// Cisco NX-OS: show vrf (VRF-Name  VRF-ID  State  Reason)
const NXOS_VRF_REGEX = /^(\S+)\s+(\d+)\s+(Up|Down)\s+/gm;

// VXLAN: Cisco NX-OS: show nve vni / show vxlan
const NXOS_VXLAN_REGEX = /^\s*(\d+)\s+(\d{4,8})\s/gm;

// Cisco NX-OS: show nve peers
const NXOS_NVE_PEER_REGEX = /^(nve\d+)\s+([0-9.]+)\s+(Up|Down)\s+(\S+)\s+(\S+)/gm;

// Route Target parsing from show vrf detail
const CISCO_VRF_RT_REGEX = /RT[:\s]+(\d+:\d+)/g;
const CISCO_VRF_DETAIL_SECTION = /VRF\s+(\S+)[\s\S]*?(?=VRF\s+\S|$)/g;

window.DNM_VENDORS.push({
    key: 'cisco',
    ospfPriority: 1,
    bgpPriority: 1,

    parseLLDP(cliOutput, hostname) {
        const neighbors = [];

        // Try Cisco tabular format first
        const ciscoMatches = [...cliOutput.matchAll(CISCO_LLDP_REGEX)];
        if (ciscoMatches.length > 0) {
            ciscoMatches.forEach(m => {
                neighbors.push({
                    source: hostname,
                    sourcePort: m[2],  // Local Intf = source port
                    target: m[1],      // Device ID = target hostname
                    targetPort: m[3],  // Port ID = target port
                    protocol: 'LLDP'
                });
            });
            return neighbors;
        }

        // Try Cisco IOS/NX-OS detailed LLDP format (show lldp neighbors detail)
        if (/^Local Intf:\s+/m.test(cliOutput)) {
            const blocks = cliOutput.split(/\n[-]{4,}\n/);
            blocks.forEach(block => {
                const localIntf = block.match(/Local Intf:\s*(\S+)/);
                const sysName = block.match(/System Name:\s*(\S+)/);
                const portId = block.match(/Port\s+id:\s*(\S+)/i);
                if (localIntf && sysName) {
                    neighbors.push({
                        source: hostname,
                        sourcePort: localIntf[1],
                        target: sysName[1],
                        targetPort: portId ? portId[1] : '',
                        protocol: 'LLDP'
                    });
                }
            });
            if (neighbors.length > 0) return neighbors;
        }

        return null;
    },

    parseOSPF(text, hostname, section, results) {
        const matches = [...text.matchAll(CISCO_OSPF_REGEX)];
        matches.forEach(m => {
            results.push({
                source: hostname,
                neighborId: m[1],
                state: m[2],
                address: m[3],
                interface: m[4],
                protocol: 'OSPF',
                vrfName: section.vrfName
            });
        });
        return matches.length;
    },

    parseBGP(text, hostname, section, results) {
        const matches = [...text.matchAll(CISCO_BGP_REGEX)];
        matches.forEach(m => {
            results.push({
                source: hostname,
                neighborIP: m[1],
                peerAS: m[2],
                state: m[4],
                protocol: 'BGP',
                vrfName: section.vrfName
            });
        });
        return matches.length;
    },

    parseVLANs(cliOutput, vlans, seen) {
        const matches = [...cliOutput.matchAll(CISCO_VLAN_REGEX)];
        let count = 0;
        matches.forEach(m => {
            if (!seen.has(m[1])) {
                seen.add(m[1]);
                vlans.push({ id: m[1], name: m[2], status: m[3] });
                count++;
            }
        });
        return count;
    },

    countMAC(cliOutput) {
        return [...cliOutput.matchAll(CISCO_MAC_REGEX)].length;
    },

    parseARP(cliOutput, addEntry) {
        const matches = [...cliOutput.matchAll(CISCO_ARP_REGEX)];
        matches.forEach(m => addEntry(m[1], m[2], m[3]));
    },

    parseMACTable(cliOutput, addEntry) {
        const matches = [...cliOutput.matchAll(CISCO_MAC_REGEX)];
        matches.forEach(m => addEntry(0, m[1], m[3], m[2], m[4] || null));
    },

    parseVRFs(cliOutput, addVRF) {
        // Try Cisco IOS: show ip vrf
        let matches = [...cliOutput.matchAll(CISCO_VRF_REGEX)];
        if (matches.length > 0) {
            matches.forEach(m => addVRF(m[1], m[2] === '<not set>' ? null : m[2], m[3], 'vrf'));
            return matches.length;
        }

        // Try Cisco NX-OS: show vrf
        matches = [...cliOutput.matchAll(NXOS_VRF_REGEX)];
        if (matches.length > 0) {
            matches.forEach(m => addVRF(m[1], null, null, 'vrf'));
            return matches.length;
        }

        return 0;
    },

    parseVXLAN(cliOutput, vniMappings, nvePeers) {
        let count = 0;

        // NX-OS: VLAN-to-VNI mapping
        const nxosVni = [...cliOutput.matchAll(NXOS_VXLAN_REGEX)];
        nxosVni.forEach(m => {
            vniMappings.push({
                vlan: parseInt(m[1]),
                vni: parseInt(m[2]),
                type: 'L2',
                vrfName: null
            });
            count++;
        });

        // NX-OS NVE peers
        const nvePeerMatches = [...cliOutput.matchAll(NXOS_NVE_PEER_REGEX)];
        nvePeerMatches.forEach(m => {
            nvePeers.push({
                interface: m[1],
                peerIP: m[2],
                state: m[3],
                learnType: m[4],
                uptime: m[5]
            });
            count++;
        });

        return count;
    },

    parseVRFDetail(cliOutput, vrfs) {
        const sections = cliOutput.split(/(?=VRF\s+\S)/);
        sections.forEach(section => {
            const nameMatch = section.match(/^VRF\s+(\S+)/);
            if (!nameMatch) return;

            const vrf = vrfs.find(v => v.name === nameMatch[1]);
            if (!vrf) return;

            const exportSection = section.match(/Export.*?(?:route[- ]target|RT).*?\n([\s\S]*?)(?=Import|$)/i);
            const importSection = section.match(/Import.*?(?:route[- ]target|RT).*?\n([\s\S]*?)(?=Export|Address|$)/i);

            if (exportSection) {
                const rts = [...exportSection[1].matchAll(CISCO_VRF_RT_REGEX)];
                rts.forEach(m => { if (!vrf.exportRTs.includes(m[1])) vrf.exportRTs.push(m[1]); });
            }
            if (importSection) {
                const rts = [...importSection[1].matchAll(CISCO_VRF_RT_REGEX)];
                rts.forEach(m => { if (!vrf.importRTs.includes(m[1])) vrf.importRTs.push(m[1]); });
            }
        });
    },

    parseMCLAG(cliOutput) {
        return null;
    }
});
