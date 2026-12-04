/**
 * Dynamic Network Topology Mapper - IP Utilities
 * Hostname normalization, link deduplication, IP-to-device resolution.
 * Depends on: network-topology-constants.js (ROLE_COLORS, ROLE_RANKS)
 */

'use strict';

/**
 * Classify device role
 */
function classifyDeviceRole(deviceData) {
    const {
        hostname,
        bgpPeers = [],
        ospfNeighbors = [],
        lldpNeighbors = [],
        macCount = 0
    } = deviceData;

    // Edge detection: Has BGP peers in global table
    // VRF-only BGP (e.g., PE routers doing VPNv4) should not auto-classify as edge
    const globalBGP = bgpPeers.filter(p => !p.vrfName || p.vrfName === 'global');
    if (globalBGP.length > 0) {
        return 'edge';
    }

    // Firewall detection: Hostname keywords
    const firewallKeywords = /firewall|fw|palo|fortigate|asa|checkpoint/i;
    if (firewallKeywords.test(hostname)) {
        return 'firewall';
    }

    // DMZ detection: Hostname keywords
    const dmzKeywords = /dmz|demilitarized|screened[-_]?subnet/i;
    if (dmzKeywords.test(hostname)) {
        return 'dmz';
    }

    // Core detection: Multiple OSPF neighbors
    if (ospfNeighbors.length >= 3) {
        return 'core';
    }

    // Distribution detection: Some OSPF + many LLDP
    if (ospfNeighbors.length > 0 && lldpNeighbors.length >= 3) {
        return 'distribution';
    }

    // Access detection: High MAC count + few LLDP neighbors
    if (macCount > 10 && lldpNeighbors.length <= 2) {
        return 'access';
    }

    return 'unknown';
}

/**
 * Normalize a hostname for deduplication: lowercase, strip FQDN domain, trim.
 * "CoreSwitch01.example.com" → "coreswitch01"
 * @param {string} name
 * @returns {string}
 */
function normalizeHostname(name) {
    if (!name) return '';
    return name.replace(/\.{2,}$/, '').toLowerCase().split('.')[0].trim();
}

/**
 * Generate normalized link key for deduplication
 */
function generateLinkKey(device1, interface1, device2, interface2) {
    const devices = [
        { name: normalizeHostname(device1), port: interface1 || '' },
        { name: normalizeHostname(device2), port: interface2 || '' }
    ].sort((a, b) => a.name.localeCompare(b.name));

    return `${devices[0].name}:${devices[0].port}---${devices[1].name}:${devices[1].port}`;
}

/**
 * Deduplicate bidirectional links
 */
function deduplicateLinks(rawEdges) {
    const linkMap = new Map();

    rawEdges.forEach(edge => {
        const key = generateLinkKey(
            edge.source,
            edge.sourcePort,
            edge.target,
            edge.targetPort
        );

        if (!linkMap.has(key)) {
            linkMap.set(key, {
                source: edge.source,
                target: edge.target,
                sourcePort: edge.sourcePort,
                targetPort: edge.targetPort,
                protocols: new Set([edge.protocol]),
                discovered: [edge.source],
                vlanId: edge.vlanId || null
            });
        } else {
            const existing = linkMap.get(key);
            existing.protocols.add(edge.protocol);
            if (!existing.discovered.includes(edge.source)) {
                existing.discovered.push(edge.source);
            }
            if (edge.vlanId && !existing.vlanId) {
                existing.vlanId = edge.vlanId;
            }
        }
    });

    return Array.from(linkMap.values()).map(link => ({
        ...link,
        protocols: Array.from(link.protocols)
    }));
}

/**
 * Build IP address to device hostname registry.
 * Pass 1: OSPF neighbor.address is the NEIGHBOR's IP — resolve via routerIdMap.
 * Pass 2: BGP symmetry — if B peers to one of A's IPs, then A peers to B's IP.
 * Pass 3: Reverse OSPF lookup for BGP peer IPs not yet resolved.
 * @param {Array} devicesData
 * @param {Map|null} routerIdMap - Router-ID to hostname mapping (from buildRouterIdMap)
 * @returns {Map<string, string>} IP → hostname
 */
function buildIpToDeviceMap(devicesData, routerIdMap) {
    const ipToDevice = new Map();

    // Pass 1: OSPF neighbor.address is the NEIGHBOR's IP on the transit link
    // neighbor.neighborId is the NEIGHBOR's router-ID
    // Use routerIdMap to resolve neighborId → hostname, then register address → hostname
    devicesData.forEach(device => {
        device.ospfNeighbors.forEach(neighbor => {
            if (!neighbor.address) return;
            const targetHostname = routerIdMap ? routerIdMap.get(neighbor.neighborId) : null;
            if (targetHostname && targetHostname !== device.hostname && !ipToDevice.has(neighbor.address)) {
                ipToDevice.set(neighbor.address, targetHostname);
            }
        });
    });

    // Pass 2: BGP cross-reference — if Device A has bgpPeer.neighborIP = X,
    // then X belongs to some OTHER device. We find that device by checking
    // which device's OSPF addresses include X, or by BGP symmetry.
    // For BGP symmetry: if A peers to X and B peers to Y, and Y is one of A's IPs,
    // then B owns X.
    devicesData.forEach(deviceA => {
        deviceA.bgpPeers.forEach(peer => {
            const peerIP = peer.neighborIP;
            if (ipToDevice.has(peerIP)) return; // already resolved

            // Find a device B that has A's hostname as one of its BGP peer targets
            // i.e., B has a bgpPeer.neighborIP that is an IP owned by A
            devicesData.forEach(deviceB => {
                if (deviceB.hostname === deviceA.hostname) return;
                deviceB.bgpPeers.forEach(bPeer => {
                    if (ipToDevice.get(bPeer.neighborIP) === deviceA.hostname) {
                        // B peers to A, so A peers to B => peerIP belongs to B
                        if (!ipToDevice.has(peerIP)) {
                            ipToDevice.set(peerIP, deviceB.hostname);
                        }
                    }
                });
            });
        });
    });

    // Pass 3: Direct OSPF reverse lookup — if a BGP peer IP matches an OSPF neighbor.address,
    // that address belongs to the device identified by the OSPF neighbor.neighborId (NOT the reporter)
    devicesData.forEach(device => {
        device.bgpPeers.forEach(peer => {
            if (!ipToDevice.has(peer.neighborIP)) {
                devicesData.forEach(otherDevice => {
                    otherDevice.ospfNeighbors.forEach(n => {
                        if (n.address === peer.neighborIP) {
                            // n.address is the neighbor's IP, identified by n.neighborId
                            const resolvedHost = routerIdMap ? routerIdMap.get(n.neighborId) : null;
                            if (resolvedHost && !ipToDevice.has(peer.neighborIP)) {
                                ipToDevice.set(peer.neighborIP, resolvedHost);
                            }
                        }
                    });
                });
            }
        });
    });

    return ipToDevice;
}

/**
 * Build router-ID to hostname mapping for OSPF - FIXED: Enhanced mapping
 */
function buildRouterIdMap(devices, ipToDevice) {
    const map = new Map();

    devices.forEach(device => {
        // Map hostname to itself
        map.set(device.hostname, device.hostname);

        // Map all OSPF neighbor IDs seen by this device to potential hostnames
        device.ospfNeighbors.forEach(neighbor => {
            // Try to find which device has this router ID
            const targetDevice = devices.find(d => {
                return d.ospfNeighbors.some(n => n.address === neighbor.address && n.neighborId !== neighbor.neighborId);
            });

            if (targetDevice) {
                map.set(neighbor.neighborId, targetDevice.hostname);
            }

            // Phase 4 fallback: use IP registry if cross-match failed
            if (!map.has(neighbor.neighborId)) {
                const hostnameFromIp = ipToDevice ? ipToDevice.get(neighbor.neighborId) : null;
                if (hostnameFromIp) {
                    map.set(neighbor.neighborId, hostnameFromIp);
                }
            }
        });
    });

    return map;
}
