'use strict';

/**
 * DNM Vendor: Arista EOS
 * Regex constants and parser methods for Arista platforms.
 */

// Arista EOS LLDP tabular - Format: Port  NeighborDeviceID  NeighborPortID  TTL
const ARISTA_LLDP_REGEX = /^(Et[0-9\/]+|Ma[0-9\/]+|Mg[0-9\/]+|Te[0-9\/]+|Po[0-9]+)\s+([\w\-_.]+(?:\.[\w\-_.]+)*)\s+([A-Za-z0-9\/\-_.]+)\s+\d+\s*$/gim;

// Arista EOS OSPF (show ip ospf neighbor vrf all)
const ARISTA_OSPF_REGEX = /^\s*([0-9.]+)\s+\S+\s+\S+\s+\d+\s+(FULL|2-?WAY|EXCHANGE|LOADING|INIT|DOWN)\S*\s+\S+\s+([0-9.]+)\s+([A-Za-z0-9\/\-_.]+)/gim;

// Arista EOS: show vrf
const ARISTA_VRF_REGEX = /^\s*(\S+)\s+(?:IPv[46])\s+(?:routing|no routing)\s+([\w\d\/,.\s]*?)$/gm;

window.DNM_VENDORS.push({
    key: 'arista',
    ospfPriority: 2,
    bgpPriority: 2,

    parseLLDP(cliOutput, hostname) {
        const neighbors = [];

        // Try Arista EOS detailed LLDP format (show lldp neighbors detail)
        if (/^Interface\s+\S+\s+detected\s+\d+\s+LLDP\s+neighbor/m.test(cliOutput)) {
            let currentInterface = null;
            let currentNeighbor = null;

            cliOutput.split('\n').forEach(line => {
                const intfMatch = line.match(/^Interface\s+(\S+)\s+detected\s+(\d+)\s+LLDP/);
                if (intfMatch) {
                    if (currentInterface && currentNeighbor && currentNeighbor.sysName) {
                        neighbors.push({
                            source: hostname,
                            sourcePort: currentInterface,
                            target: currentNeighbor.sysName,
                            targetPort: currentNeighbor.portId || '',
                            protocol: 'LLDP'
                        });
                    }
                    currentInterface = intfMatch[2] !== '0' ? intfMatch[1] : null;
                    currentNeighbor = null;
                    return;
                }

                if (!currentInterface) return;

                const neighborMatch = line.match(/^\s+Neighbor\s+\S+/);
                if (neighborMatch) {
                    if (currentNeighbor && currentNeighbor.sysName) {
                        neighbors.push({
                            source: hostname,
                            sourcePort: currentInterface,
                            target: currentNeighbor.sysName,
                            targetPort: currentNeighbor.portId || '',
                            protocol: 'LLDP'
                        });
                    }
                    currentNeighbor = {};
                    return;
                }

                if (!currentNeighbor && /^\s+-\s+/.test(line)) {
                    currentNeighbor = {};
                }
                if (!currentNeighbor) return;

                const sysNameMatch = line.match(/^\s+-\s+System Name:\s+"?([^"]+)"?/);
                if (sysNameMatch) {
                    currentNeighbor.sysName = sysNameMatch[1].trim();
                    return;
                }

                const portIdMatch = line.match(/^\s+Port ID\s+:\s+"?([^"]+)"?/);
                if (portIdMatch) {
                    currentNeighbor.portId = portIdMatch[1].trim();
                    return;
                }
            });

            // Don't forget the last neighbor
            if (currentInterface && currentNeighbor && currentNeighbor.sysName) {
                neighbors.push({
                    source: hostname,
                    sourcePort: currentInterface,
                    target: currentNeighbor.sysName,
                    targetPort: currentNeighbor.portId || '',
                    protocol: 'LLDP'
                });
            }

            if (neighbors.length > 0) return neighbors;
        }

        // Try Arista EOS tabular format (show lldp neighbors)
        const matches = [...cliOutput.matchAll(ARISTA_LLDP_REGEX)];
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

    parseOSPF(text, hostname, section, results) {
        const matches = [...text.matchAll(ARISTA_OSPF_REGEX)];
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

    // Arista BGP uses same format as Cisco — handled by Cisco's CISCO_BGP_REGEX at tier 1
    // No parseBGP needed here since Cisco tier 1 catches it

    parseVRFs(cliOutput, addVRF) {
        const matches = [...cliOutput.matchAll(ARISTA_VRF_REGEX)];
        if (matches.length > 0) {
            matches.forEach(m => addVRF(m[1], null, m[2], 'vrf'));
            return matches.length;
        }
        return 0;
    }
});
