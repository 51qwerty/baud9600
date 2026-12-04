'use strict';

/**
 * DNM Vendor: SONiC
 * Regex constants and parser methods for Broadcom SONiC platforms.
 */

// SONiC VLAN: show Vlan (no name column)
const SONIC_VLAN_REGEX = /^(\d+)\s+(Active|Inactive)\s+[TA]\s+/gm;

// SONiC ARP: "10.248.0.5   f8:8e:a1:28:3d:97   Eth1/50   -   Dynamic   Fwd"
const SONIC_ARP_REGEX = /^([\d.]+)\s+([0-9a-fA-F:]{17})\s+(\S+)\s+\S*\s+(?:Dynamic|Static)(?:\(R\))?\s+(?:Fwd|Drop)/gm;

// SONiC MAC: "  100  dc:a6:32:xx:xx:xx  Dynamic  Ethernet0"
const SONIC_MAC_REGEX = /^\s*(\d+)\s+([0-9a-fA-F:]{17})\s+(Dynamic|Static)\s+(\S+)(?:\s+DIP:\s+([0-9.]+))?/gim;

// SONiC LLDP tabular (show lldp table)
const SONIC_LLDP_REGEX = /^(Ethernet[0-9\/]+|PortChannel\d+|Eth[0-9\/]+)\s+([\w\-_.]+(?:\.[\w\-_.]+)*)\s+([0-9a-fA-F:]{17}|[A-Za-z0-9\/\-_.]+)\s+([A-Z,]+)(?:\s+(\S+.*?))?$/gim;

// SONiC VRF: show ip vrf (table) or running-config
const SONIC_VRF_TABLE_REGEX = /^(?!VRF\b)([A-Za-z][\w\-]+)\s+((?:Eth(?:ernet)?[0-9\/]+|Loopback\d+|PortChannel\d+|Vlan\d+)[\w\d\/,.\s]*?)$/gm;
const SONIC_VRF_CONFIG_REGEX = /^ip\s+vrf\s+(\S+)/gm;

// SONiC VXLAN: show vxlan vlanvnimap
const SONIC_VXLAN_REGEX = /^\s*(?:Vlan)?(\d+)\s+(\d+)\s*$/gm;

// SONiC VXLAN tunnel peers
const SONIC_VXLAN_TUNNEL_REGEX = /^(\S+)\s+([0-9.]+)\s+([0-9.]+)\s+(oper_up|oper_down)/gm;

window.DNM_VENDORS.push({
    key: 'sonic',

    parseLLDP(cliOutput, hostname) {
        const neighbors = [];

        // Try SONiC detailed LLDP format (show lldp neighbor)
        if (/^Interface:\s+\S+,\s+via:\s+LLDP/m.test(cliOutput)) {
            let currentInterface = null;
            let currentSection = null;
            const lldpData = {};

            cliOutput.split('\n').forEach(rawLine => {
                const line = rawLine.trim();
                if (!line) return;

                if (line.startsWith('Interface:')) {
                    const parts = line.split(':');
                    currentInterface = parts[1].split(',')[0].trim();
                    lldpData[currentInterface] = {};
                    currentSection = null;
                } else if (/^(Chassis|Port|LLDP-MED|VLAN|Unknown TLV|PMD autoneg|MAU oper|MDI power)\b/i.test(line)) {
                    currentSection = line.replace(':', '').trim();
                    if (currentInterface) {
                        if (!lldpData[currentInterface][currentSection]) {
                            lldpData[currentInterface][currentSection] = {};
                        }
                        if (currentSection === 'LLDP-MED') {
                            lldpData[currentInterface][currentSection]['Capability'] = [];
                        }
                    }
                } else if (line.includes(':') && currentInterface && currentSection) {
                    const [key, ...valueParts] = line.split(':');
                    const k = key.trim();
                    const v = valueParts.join(':').trim();
                    if (currentSection === 'LLDP-MED' && k === 'Capability') {
                        lldpData[currentInterface][currentSection]['Capability'].push(v);
                    } else {
                        lldpData[currentInterface][currentSection][k] = v;
                    }
                }
            });

            Object.entries(lldpData).forEach(([localPort, sections]) => {
                const sysName = sections['Chassis'] && sections['Chassis']['SysName'];
                const portIdRaw = sections['Port'] && sections['Port']['PortID'];
                if (sysName && !/^vlan\d+$/i.test(sysName)) {
                    const targetPort = portIdRaw ? portIdRaw.replace(/^(ifname|local|ifalias)\s+/, '') : '';
                    neighbors.push({
                        source: hostname,
                        sourcePort: localPort,
                        target: sysName,
                        targetPort: targetPort,
                        protocol: 'LLDP'
                    });
                }
            });

            if (neighbors.length > 0) return neighbors;
        }

        // Try SONiC tabular format (show lldp table)
        const matches = [...cliOutput.matchAll(SONIC_LLDP_REGEX)];
        if (matches.length > 0) {
            matches.forEach(m => {
                const localPort = m[1];
                const remoteDevice = m[2].replace(/\.{2,}$/, '');
                const remotePortId = m[3];
                const remotePortDescr = m[5] ? m[5].trim() : '';
                const isMac = /^[0-9a-fA-F:]{17}$/.test(remotePortId);
                const targetPort = (isMac && remotePortDescr) ? remotePortDescr : remotePortId;
                neighbors.push({
                    source: hostname,
                    sourcePort: localPort,
                    target: remoteDevice,
                    targetPort: targetPort,
                    protocol: 'LLDP'
                });
            });
            return neighbors;
        }

        return null;
    },

    parseVLANs(cliOutput, vlans, seen) {
        const matches = [...cliOutput.matchAll(SONIC_VLAN_REGEX)];
        let count = 0;
        matches.forEach(m => {
            if (!seen.has(m[1])) {
                seen.add(m[1]);
                vlans.push({ id: m[1], name: `Vlan${m[1]}`, status: m[2].toLowerCase() });
                count++;
            }
        });
        return count;
    },

    parseARP(cliOutput, addEntry) {
        const matches = [...cliOutput.matchAll(SONIC_ARP_REGEX)];
        matches.forEach(m => addEntry(m[1], m[2], m[3]));
    },

    parseMACTable(cliOutput, addEntry) {
        const matches = [...cliOutput.matchAll(SONIC_MAC_REGEX)];
        matches.forEach(m => addEntry(m[1], m[2], m[4], m[3], m[5] || null));
    },

    parseVRFs(cliOutput, addVRF) {
        // Try SONiC running-config format
        let matches = [...cliOutput.matchAll(SONIC_VRF_CONFIG_REGEX)];
        if (matches.length > 0) {
            matches.forEach(m => addVRF(m[1], null, null, 'vrf'));
            return matches.length;
        }

        // Try SONiC table format
        matches = [...cliOutput.matchAll(SONIC_VRF_TABLE_REGEX)];
        if (matches.length > 0) {
            matches.forEach(m => addVRF(m[1], null, m[2], 'vrf'));
            return matches.length;
        }

        return 0;
    },

    parseVXLAN(cliOutput, vniMappings, nvePeers) {
        let count = 0;

        // SONiC: show vxlan vlanvnimap
        const sonicVni = [...cliOutput.matchAll(SONIC_VXLAN_REGEX)];
        sonicVni.forEach(m => {
            vniMappings.push({
                vlan: parseInt(m[1]),
                vni: parseInt(m[2]),
                type: 'L2',
                vrfName: null
            });
            count++;
        });

        // SONiC VXLAN tunnel peers
        const tunnelMatches = [...cliOutput.matchAll(SONIC_VXLAN_TUNNEL_REGEX)];
        tunnelMatches.forEach(m => {
            nvePeers.push({
                interface: m[1],
                peerIP: m[3],
                state: m[4] === 'oper_up' ? 'Up' : 'Down',
                learnType: 'N/A',
                uptime: 'N/A'
            });
            count++;
        });

        return count;
    },

    parseMCLAG(cliOutput) {
        const mclag = {
            domainId: null,
            role: null,
            sessionStatus: null,
            peerLink: null,
            sourceAddress: null,
            peerAddress: null,
            systemMac: null,
            mclagSystemMac: null,
            mclagInterfaces: []
        };

        const domainMatch = cliOutput.match(/Domain ID\s*:\s*(\d+)/i);
        if (domainMatch) mclag.domainId = parseInt(domainMatch[1]);

        const roleMatch = cliOutput.match(/^Role\s*:\s*(active|standby)/im);
        if (roleMatch) mclag.role = roleMatch[1].toLowerCase();

        const sessionMatch = cliOutput.match(/Session Status\s*:\s*(up|down)/i);
        if (sessionMatch) mclag.sessionStatus = sessionMatch[1].toLowerCase();

        const peerLinkMatch = cliOutput.match(/Peer Link\s*:\s*(\S+)/i);
        if (peerLinkMatch) mclag.peerLink = peerLinkMatch[1];

        const srcMatch = cliOutput.match(/Source Address\s*:\s*([0-9.]+)/i);
        if (srcMatch) mclag.sourceAddress = srcMatch[1];

        const peerAddrMatch = cliOutput.match(/Peer Address\s*:\s*([0-9.]+)/i);
        if (peerAddrMatch) mclag.peerAddress = peerAddrMatch[1];

        const sysMacMatch = cliOutput.match(/System Mac\s*:\s*([0-9a-fA-F:]{17})/i);
        if (sysMacMatch) mclag.systemMac = sysMacMatch[1];

        const mclagSysMacMatch = cliOutput.match(/Mclag System Mac\s*:\s*([0-9a-fA-F:]{17})/i);
        if (mclagSysMacMatch) mclag.mclagSystemMac = mclagSysMacMatch[1];

        const intfRegex = /^(PortChannel\d+)\s+(up|down)\/(up|down)/gim;
        let m;
        while ((m = intfRegex.exec(cliOutput)) !== null) {
            mclag.mclagInterfaces.push({
                name: m[1],
                localStatus: m[2].toLowerCase(),
                remoteStatus: m[3].toLowerCase()
            });
        }

        if (mclag.domainId !== null || mclag.peerLink !== null) {
            return mclag;
        }
        return null;
    }
});
