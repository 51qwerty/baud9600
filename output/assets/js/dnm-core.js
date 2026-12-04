'use strict';

/**
 * DNM Core — Vendor Registry and Dispatcher Foundation
 *
 * This file establishes the vendor registry (window.DNM_VENDORS) and all
 * dispatcher functions for the Dynamic Network Mapper tool.
 *
 * Architecture:
 *   - This file declares window.DNM_VENDORS = []
 *   - Each vendor file (loaded after this one) pushes a vendor descriptor
 *     object onto DNM_VENDORS
 *   - Dispatcher functions here iterate DNM_VENDORS to find matching parsers
 */

/**
 * Vendor registry — vendor files push descriptor objects onto this array.
 * Each descriptor may implement any subset of these methods:
 *   parseLLDP(cliOutput, hostname)           → neighbor[] | length > 0 to win
 *   parseOSPF(text, hostname, section, results) → count added  (ospfPriority: 1|2|3)
 *   parseBGP(text, hostname, section, results)  → count added  (bgpPriority: 1|2|3)
 *   parseVLANs(cliOutput, vlans, seen)       → count added
 *   countMAC(cliOutput)                      → number
 *   parseARP(cliOutput, addEntry)            → void
 *   parseMACTable(cliOutput, addEntry)       → void
 *   parseVRFs(cliOutput, addVRF)             → count added
 *   parseVXLAN(cliOutput, vniMappings, nvePeers) → count
 *   parseMCLAG(cliOutput)                   → object | null
 *   parseVRFDetail(cliOutput, vrfs)          → void
 */
window.DNM_VENDORS = [];

/* ============================================================
 * SHARED CROSS-VENDOR REGEX CONSTANTS
 * Used by shared utility/dispatcher functions, NOT vendor-specific
 * ============================================================ */

// Hostname extraction from CLI prompt (highest priority)
// FIXED: Allow optional space before #/>$ for Fortigate prompts (e.g., "a03-36-extfw # diagnose")
const PROMPT_REGEX = /^([a-zA-Z0-9\-_.]+)(?:\([\w\-]+\))?\s?[#>$]\s/m;

// VRF context headers for OSPF/BGP output sections
const OSPF_VRF_HEADER = /(?:VRF\s+(\S+)|Process ID \d+,?\s*VRF\s+(\S+))/i;
const BGP_VRF_HEADER = /(?:^VRF:\s+(\S+)|vrf\s+(\S+)\s*$|^VRF name:\s+(\S+))/im;
const JUNOS_INSTANCE_HEADER = /Instance:\s+(\S+)/;

// Default/system VRFs to filter
const SYSTEM_VRFS = new Set([
    'default', 'management', 'mgmt', '__platform_ivrf',
    '__Platform_iVRF', 'root', 'master', '__master',
    'Mgmt-vrf', 'Mgmt-intf',
    'vsys_hamgmt', 'vsys_ha', 'vsys_fgfm'
]);

/* ============================================================
 * SHARED UTILITY FUNCTIONS
 * Copied exactly from the monolithic HTML source
 * ============================================================ */

/**
 * Extract hostname from CLI output
 */
function extractHostname(cliOutput) {
    // Try CLI prompt first (most reliable)
    const promptMatch = cliOutput.match(PROMPT_REGEX);
    if (promptMatch) {
        return promptMatch[1];
    }

    // Try vendor-specific hostname commands
    const hostnamePatterns = [
        /^hostname\s+([a-zA-Z0-9\-_.]+)/im,
        /^set system host-name\s+([a-zA-Z0-9\-_.]+)/im,
        /^set deviceconfig system hostname\s+([a-zA-Z0-9\-_.]+)/im
    ];

    for (const pattern of hostnamePatterns) {
        const match = cliOutput.match(pattern);
        if (match) {
            return match[1];
        }
    }

    return null;
}

/**
 * Split CLI output into VRF-delimited sections for OSPF/BGP parsing.
 * Returns array of {vrfName, text} objects.
 */
function splitByVRFContext(cliOutput) {
    const sections = [];
    // Split on VRF context headers
    const vrfSplitPattern = /(?:^|\n)(?:VRF:\s+(\S+)|VRF name:\s+(\S+)|VRF\s+(\S+)\s*$|Process ID \d+,?\s*VRF\s+(\S+)|Instance:\s+(\S+)|BGP summary information for VRF\s+(\S+)|BGP router identifier\s+[0-9.]+,\s*local AS number\s+\d+\s+VRF\s+(\S+))/gim;

    let lastIndex = 0;
    let lastVRF = 'global';
    let match;

    const allMatches = [];
    while ((match = vrfSplitPattern.exec(cliOutput)) !== null) {
        allMatches.push({
            vrfName: match[1] || match[2] || match[3] || match[4] || match[5] || match[6] || match[7],
            index: match.index
        });
    }

    if (allMatches.length === 0) {
        return [{ vrfName: 'global', text: cliOutput }];
    }

    // Text before first VRF header is global
    if (allMatches[0].index > 0) {
        sections.push({ vrfName: 'global', text: cliOutput.substring(0, allMatches[0].index) });
    }

    for (let i = 0; i < allMatches.length; i++) {
        const endIndex = i + 1 < allMatches.length ? allMatches[i + 1].index : cliOutput.length;
        sections.push({
            vrfName: allMatches[i].vrfName,
            text: cliOutput.substring(allMatches[i].index, endIndex)
        });
    }

    return sections;
}

/**
 * Heuristically detect vendor from CLI output text.
 * Returns a VENDOR_COMMAND_META key string or '' if unknown.
 */
function detectVendor(cliOutput) {
    // Juniper: distinctive keywords
    if (/show\s+(?:ospf|bgp|lldp|route)\s+(?:neighbor|summary|instance)/i.test(cliOutput) &&
        /(?:ge-|xe-|et-|ae\d|fxp|em\d|irb\.|inet\.0)/i.test(cliOutput)) {
        return 'juniper-junos';
    }
    // Palo Alto: pan-os prompt or keywords
    if (/(?:show\s+routing\s+protocol|set\s+deviceconfig\s+system\s+hostname)/i.test(cliOutput)) {
        return 'paloalto';
    }
    // Fortigate: diagnose lldprx or FortiOS keywords
    if (/diagnose\s+lldprx|get\s+router\s+info\s+bgp|diagnose\s+sys\s+vd/i.test(cliOutput)) {
        return 'fortios';
    }
    // SONiC: distinctive commands
    if (/show\s+(?:lldp\s+table|bgp\s+ipv[46]\s+unicast|vxlan\s+(?:vlanvnimap|tunnel))/i.test(cliOutput)) {
        return 'sonic';
    }
    // VyOS: set protocols bgp or vyos prompt
    if (/set\s+protocols\s+bgp|vyos/i.test(cliOutput)) {
        return 'vyos';
    }
    // Aruba AOS-CX: show lldp neighbor-info
    if (/show\s+lldp\s+neighbor-info|show\s+bgp\s+vrf/i.test(cliOutput)) {
        return 'aruba-aoscx';
    }
    // Arista EOS: distinctive Arista keywords
    if (/show\s+lldp\s+neighbors\s+detail|show\s+(?:ip\s+)?bgp\s+summary\s+vrf\s+all/i.test(cliOutput) &&
        /(?:Et\d|Ethernet\d|Ma\d|Te\d)/i.test(cliOutput)) {
        return 'arista-eos';
    }
    // Cisco NX-OS: show vrf / show nve
    if (/show\s+nve\s+(?:vni|peers|interface)|show\s+vrf\b(?!\s+detail)/i.test(cliOutput)) {
        return 'cisco-nxos';
    }
    // Cisco IOS (broadest match — last resort for Cisco)
    if (/show\s+ip\s+(?:ospf|bgp|vrf)|show\s+lldp\s+neighbors/i.test(cliOutput)) {
        return 'cisco-ios';
    }
    return '';
}

/* ============================================================
 * DISPATCHER FUNCTIONS
 * These replace the monolithic per-vendor branches.
 * Each iterates DNM_VENDORS and delegates to vendor implementations.
 * ============================================================ */

/**
 * Parse LLDP neighbors — first-match-wins across vendors.
 */
function parseLLDP(cliOutput, hostname) {
    for (const v of window.DNM_VENDORS) {
        if (!v.parseLLDP) continue;
        const r = v.parseLLDP(cliOutput, hostname);
        if (r && r.length > 0) return r;
    }
    return [];
}

/**
 * Parse OSPF neighbors — tiered cascade with VRF context splitting.
 *
 * Vendors declare ospfPriority: 1 (try first), 2 (fallback), 3 (last resort).
 * Within each section, tiers are attempted in order; first tier that adds
 * anything wins for that section.
 */
function parseOSPF(cliOutput, hostname) {
    const neighbors = [];
    const sections = splitByVRFContext(cliOutput);
    sections.forEach(function(section) {
        for (const tier of [1, 2, 3]) {
            let tierCount = 0;
            for (const v of window.DNM_VENDORS) {
                if (!v.parseOSPF || (v.ospfPriority || 99) !== tier) continue;
                tierCount += v.parseOSPF(section.text, hostname, section, neighbors);
            }
            if (tierCount > 0) break;
        }
    });
    return neighbors;
}

/**
 * Parse BGP summary — tiered cascade with VRF context splitting.
 *
 * Vendors declare bgpPriority: 1 (try first), 2 (fallback), 3 (last resort).
 */
function parseBGP(cliOutput, hostname) {
    const peers = [];
    const sections = splitByVRFContext(cliOutput);
    sections.forEach(function(section) {
        for (const tier of [1, 2, 3]) {
            let tierCount = 0;
            for (const v of window.DNM_VENDORS) {
                if (!v.parseBGP || (v.bgpPriority || 99) !== tier) continue;
                tierCount += v.parseBGP(section.text, hostname, section, peers);
            }
            if (tierCount > 0) break;
        }
    });
    return peers;
}

/**
 * Parse VLANs — first-vendor-with-results-wins (with dedup accumulation).
 */
function parseVLANs(cliOutput) {
    const vlans = [];
    const seen = new Set();
    for (const v of window.DNM_VENDORS) {
        if (!v.parseVLANs) continue;
        const count = v.parseVLANs(cliOutput, vlans, seen);
        if (count > 0) return vlans;
    }
    return vlans;
}

/**
 * Count MAC addresses — additive across all vendors.
 */
function countMACAddresses(cliOutput) {
    let count = 0;
    for (const v of window.DNM_VENDORS) {
        if (v.countMAC) count += v.countMAC(cliOutput);
    }
    return count;
}

/**
 * Parse ARP table — additive with MAC-based deduplication.
 * Each vendor calls addEntry(ip, mac, intf) for each match.
 */
function parseARP(cliOutput) {
    const entries = [];
    const seen = new Set();

    function normalizeMAC(mac) {
        // Handle Cisco dotted format: 001a.2b3c.4d5e -> 00:1a:2b:3c:4d:5e
        if (/^[0-9a-fA-F]{4}\.[0-9a-fA-F]{4}\.[0-9a-fA-F]{4}$/.test(mac)) {
            return mac.replace(/\./g, '').replace(/(.{2})(?!$)/g, '$1:').toLowerCase();
        }
        return mac.toLowerCase().replace(/[\-]/g, ':');
    }

    function addEntry(ip, mac, intf) {
        const normalizedMac = normalizeMAC(mac);
        const key = normalizedMac;
        if (seen.has(key)) return;
        // Skip broadcast, multicast, and incomplete entries
        if (/^ff:ff:ff:ff:ff:ff$/i.test(normalizedMac)) return;
        if (/incomplete|ffff/i.test(mac)) return;
        if (!/^([0-9a-f]{2}:){5}[0-9a-f]{2}$/.test(normalizedMac)) return;
        seen.add(key);
        entries.push({ ip, mac: normalizedMac, interface: intf });
    }

    for (const v of window.DNM_VENDORS) {
        if (v.parseARP) v.parseARP(cliOutput, addEntry);
    }
    return entries;
}

/**
 * Parse MAC address table — additive with (mac+intf)-keyed deduplication.
 * Each vendor calls addEntry(vlan, mac, intf, type) for each match.
 * Only DYNAMIC entries are kept (addEntry enforces this).
 */
function parseMACTable(cliOutput) {
    const entries = [];
    const seen = new Set();

    function addEntry(vlan, mac, intf, type, remoteDIP) {
        if (type && !/dynamic/i.test(type)) return; // Only dynamic entries
        // Normalize Cisco dotted-MAC format
        let normalizedMac = mac.toLowerCase();
        if (/^[0-9a-f]{4}\.[0-9a-f]{4}\.[0-9a-f]{4}$/.test(normalizedMac)) {
            normalizedMac = normalizedMac.replace(/\./g, '').replace(/(.{2})(?!$)/g, '$1:');
        } else {
            normalizedMac = normalizedMac.replace(/[\-]/g, ':');
        }
        // Skip broadcast and multicast
        if (/^ff:ff:ff:ff:ff:ff$/.test(normalizedMac)) return;
        if (/^01:00:5e/.test(normalizedMac)) return; // IPv4 multicast
        if (/^33:33:/.test(normalizedMac)) return;   // IPv6 multicast
        if (!/^([0-9a-f]{2}:){5}[0-9a-f]{2}$/.test(normalizedMac)) return;
        const key = normalizedMac + '-' + intf;
        if (seen.has(key)) return;
        seen.add(key);
        entries.push({ vlan: parseInt(vlan) || 0, mac: normalizedMac, interface: intf, type: 'dynamic', remoteDIP: remoteDIP || null });
    }

    for (const v of window.DNM_VENDORS) {
        if (v.parseMACTable) v.parseMACTable(cliOutput, addEntry);
    }
    return entries;
}

/**
 * Parse VRF/Routing-Instance/VDOM definitions — first-vendor-with-results-wins.
 * Each vendor calls addVRF(name, rd, interfaces, vendorType) for each match.
 * SYSTEM_VRFS and duplicate names are filtered by addVRF.
 */
function parseVRFs(cliOutput) {
    const vrfs = [];
    const seen = new Set();

    function addVRF(name, rd, interfaces, vendorType) {
        if (!name || SYSTEM_VRFS.has(name.toLowerCase())) return;
        if (seen.has(name)) return;
        seen.add(name);
        const intfList = interfaces
            ? interfaces.split(/[,\s]+/).map(s => s.trim()).filter(s => s && s !== '-')
            : [];
        vrfs.push({
            name: name,
            rd: rd || null,
            interfaces: intfList,
            vendorType: vendorType || 'vrf',
            ospfNeighbors: [],
            bgpPeers: [],
            importRTs: [],
            exportRTs: [],
            leaksTo: [],
            leaksFrom: [],
            vnis: []
        });
    }

    for (const v of window.DNM_VENDORS) {
        if (!v.parseVRFs) continue;
        const count = v.parseVRFs(cliOutput, addVRF);
        if (count > 0) return vrfs;
    }
    return vrfs;
}

/**
 * Parse VXLAN VNI mappings and NVE peers.
 * VNI mappings: first-vendor-with-results-wins.
 * NVE peers: additive across all vendors.
 */
function parseVXLAN(cliOutput) {
    const vniMappings = [];
    const nvePeers = [];
    let foundVNI = false;
    for (const v of window.DNM_VENDORS) {
        if (!v.parseVXLAN) continue;
        const count = v.parseVXLAN(cliOutput, foundVNI ? [] : vniMappings, nvePeers);
        if (!foundVNI && vniMappings.length > 0) foundVNI = true;
    }
    return { vniMappings: vniMappings, nvePeers: nvePeers };
}

/**
 * Parse MCLAG/MLAG brief — first non-null result wins.
 */
function parseMCLAG(cliOutput) {
    for (const v of window.DNM_VENDORS) {
        if (!v.parseMCLAG) continue;
        const result = v.parseMCLAG(cliOutput);
        if (result) return result;
    }
    return null;
}

/**
 * Parse VRF detail output for Route Targets — additive (all vendors run).
 * Each vendor modifies the vrfs array in place.
 */
function parseVRFDetail(cliOutput, vrfs) {
    for (const v of window.DNM_VENDORS) {
        if (v.parseVRFDetail) v.parseVRFDetail(cliOutput, vrfs);
    }
}

/**
 * Detect route leaking between VRFs via RT overlap.
 * Populates leaksTo/leaksFrom on VRF objects.
 * Vendor-agnostic — copied exactly from HTML source.
 */
function detectRouteLeaks(vrfs) {
    for (let i = 0; i < vrfs.length; i++) {
        for (let j = i + 1; j < vrfs.length; j++) {
            const vrfA = vrfs[i];
            const vrfB = vrfs[j];
            if (vrfA.exportRTs.length === 0 && vrfB.exportRTs.length === 0) continue;

            const aToB = vrfA.exportRTs.some(rt => vrfB.importRTs.includes(rt));
            const bToA = vrfB.exportRTs.some(rt => vrfA.importRTs.includes(rt));

            if (aToB) {
                if (!vrfA.leaksTo.includes(vrfB.name)) vrfA.leaksTo.push(vrfB.name);
                if (!vrfB.leaksFrom.includes(vrfA.name)) vrfB.leaksFrom.push(vrfA.name);
            }
            if (bToA) {
                if (!vrfB.leaksTo.includes(vrfA.name)) vrfB.leaksTo.push(vrfA.name);
                if (!vrfA.leaksFrom.includes(vrfB.name)) vrfA.leaksFrom.push(vrfB.name);
            }
        }
    }
}

/* ============================================================
 * MAIN ORCHESTRATOR
 * Copied exactly from HTML source. References devicesData which
 * is a global defined in the inline HTML script — available at
 * call time (not load time), so this is safe.
 * ============================================================ */

/**
 * Process device CLI output
 */
function parseDevice(cliOutput) {
    try {
        const hostname = extractHostname(cliOutput);
        if (!hostname) {
            return {
                success: false,
                error: 'Could not extract hostname from CLI output',
                suggestion: 'Ensure output includes device prompt (e.g., SwitchA#) or hostname command'
            };
        }

        // Check for duplicate hostname
        if (devicesData.some(d => d.hostname === hostname)) {
            return {
                success: false,
                error: `Device "${hostname}" already exists`,
                suggestion: 'Remove the existing device first or use a different CLI output'
            };
        }

        // Detect vendor for data model enrichment and future wizard use
        const vendor = detectVendor(cliOutput);

        const lldpNeighbors = parseLLDP(cliOutput, hostname);
        const ospfNeighbors = parseOSPF(cliOutput, hostname);
        const bgpPeers = parseBGP(cliOutput, hostname);
        const vlans = parseVLANs(cliOutput);
        const macCount = countMACAddresses(cliOutput);
        const arpEntries = parseARP(cliOutput);
        const macEntries = parseMACTable(cliOutput);

        // Parse VRFs
        const vrfs = parseVRFs(cliOutput);

        // Correlate OSPF/BGP neighbors to VRFs
        vrfs.forEach(vrf => {
            vrf.ospfNeighbors = ospfNeighbors.filter(n => n.vrfName === vrf.name);
            vrf.bgpPeers = bgpPeers.filter(p => p.vrfName === vrf.name);
        });

        // Parse VRF detail for Route Targets (if present)
        parseVRFDetail(cliOutput, vrfs);

        // Detect route leaking via RT overlap
        detectRouteLeaks(vrfs);

        // Parse VXLAN mappings
        const vxlanData = parseVXLAN(cliOutput);
        const vxlanMappings = vxlanData.vniMappings;
        const nvePeers = vxlanData.nvePeers;

        // Correlate L3VNI to VRFs (if VRF names appear near VNI data)
        vxlanMappings.forEach(mapping => {
            const matchingVRF = vrfs.find(v => v.vnis.includes(mapping.vni));
            if (matchingVRF) {
                mapping.type = 'L3';
                mapping.vrfName = matchingVRF.name;
            }
        });

        // Parse MCLAG
        const mclagData = parseMCLAG(cliOutput);

        if (lldpNeighbors.length === 0 && ospfNeighbors.length === 0 && bgpPeers.length === 0) {
            return {
                success: true,
                warning: 'No neighbors discovered. Verify CLI output includes neighbor commands.',
                hostname,
                vendor,
                lldpNeighbors: [],
                ospfNeighbors: [],
                bgpPeers: [],
                vlans,
                macCount,
                arpEntries,
                macEntries,
                vrfs,
                vxlanMappings,
                nvePeers,
                mclagData,
                cliOutput
            };
        }

        return {
            success: true,
            hostname,
            vendor,
            lldpNeighbors,
            ospfNeighbors,
            bgpPeers,
            vlans,
            macCount,
            arpEntries,
            macEntries,
            vrfs,
            vxlanMappings,
            nvePeers,
            mclagData,
            cliOutput
        };
    } catch (error) {
        return {
            success: false,
            error: `Parsing failed: ${error.message}`,
            suggestion: 'Verify CLI output format matches vendor expectations'
        };
    }
}
