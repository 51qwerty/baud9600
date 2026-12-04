/**
 * Dynamic Network Topology Mapper - Parsers
 * All regex patterns and CLI output parsing functions.
 * Depends on: network-topology-constants.js (SYSTEM_VRFS, VENDOR_COMMAND_META)
 */

'use strict';

/**
 * REGEX PATTERNS FOR MULTI-VENDOR PARSING
 */

// Hostname extraction from CLI prompt (highest priority)
const PROMPT_REGEX = /^([a-zA-Z0-9\-_.]+)(?:\([\w\-]+\))?[#>$]\s/m;

// Cisco IOS/NX-OS/Arista EOS LLDP - FIXED: Capability field requires uppercase letters (not just whitespace)
const CISCO_LLDP_REGEX = /^([A-Za-z0-9\/\-_.]+)\s+([A-Za-z0-9\/\-_.]+)\s+\d+\s+[A-Z](?:[A-Z,]*)\s+([A-Za-z0-9\/\-_.]+)/gm;

// Arista EOS LLDP - Format: Port  NeighborDeviceID  NeighborPortID  TTL
// No Capability column; TTL is the 4th column (numeric)
// FIXED: Added Te (Ten-GE) and Mg interface prefixes
const ARISTA_LLDP_REGEX = /^(Et[0-9\/]+|Ma[0-9\/]+|Mg[0-9\/]+|Te[0-9\/]+|Po[0-9]+)\s+([\w\-_.]+(?:\.[\w\-_.]+)*)\s+([A-Za-z0-9\/\-_.]+)\s+\d+\s*$/gim;

// Cisco OSPF Neighbors - FIXED: \s* allows leading whitespace (some vendors indent)
const CISCO_OSPF_REGEX = /^\s*([0-9.]+)\s+\d+\s+(FULL|2-?WAY|EXSTART|EXCHANGE|LOADING|INIT|DOWN|ATTEMPT|DELETED)[\s\/]\S*\s+\S+\s+([0-9.]+)\s+([A-Za-z0-9\/\-_.]+)/gmi;

/// BGP Summary - handles Cisco/NX-OS (8 fields) and Fortigate (9 fields with TblVer)
// Also handles Arista format: IP V AS MsgRcvd MsgSent InQ OutQ Up/Down State PfxRcd PfxAcc
// FIXED: \s* allows leading whitespace (Arista indents neighbor lines)
// FIXED: Idle(?:\(\w+\))? matches Arista Idle(NoIf) and similar sub-states
// FIXED: [0-9a-fA-F:.] captures both IPv4 (e.g. 10.0.0.1) and IPv6 (e.g. 2001:db8::1) neighbors
const CISCO_BGP_REGEX = /^\s*([0-9a-fA-F:.]+)\s+\d+\s+(\d+)\s+\d+\s+\d+\s+(?:\d+\s+)?\d+\s+\d+\s+(\S+)\s+(\d+|Active|Idle(?:\(\w+\))?|Connect|Estab|OpenSent|OpenConfirm)/gm;

// Juniper BGP Summary (show bgp summary)
// Established peers: IP  AS  MsgRcvd MsgSent InQ OutQ  Uptime  State
// Down peers show word state (Active, Idle, Connect, OpenSent, etc.)
// groups: [1]=peerIP [2]=peerAS [3]=state
const JUNOS_BGP_REGEX = /^([0-9a-fA-F:.]+)\s+(\d+)\s+\d+\s+\d+\s+\d+\s+\d+\s+\S+\s+(Establ|Active|Idle|Connect|OpenSent|OpenConfirm|\w+)/gm;

// Palo Alto BGP Summary
// Format: peer <IP>:  AS <asn>, <State>, IP <IP>
const PALOALTO_BGP_REGEX = /peer\s+([0-9a-fA-F:.]+):\s+AS\s+(\d+),\s+state\s+(\w+)/gim;

// Cisco MAC Address Table - handles both dotted (0000.1111.2222) and colon (aa:bb:cc:dd:ee:ff) formats
const CISCO_MAC_REGEX = /^\s*\d+\s+([0-9a-fA-F.:]{14,17})\s+(DYNAMIC|STATIC)\s+([A-Za-z0-9\/\-_.]+(?:\s+DIP:\s+[0-9.]+)?)/gm;

// Cisco VLAN Brief - case-insensitive to support SONiC 'Active' and Cisco 'active'
const CISCO_VLAN_REGEX = /^(\d+)\s+([A-Za-z0-9\-_]+)\s+(active|Active|suspended|Suspended)/gm;

// Aruba AOS-CX LLDP (show lldp neighbor-info brief)
// FIXED: Tightened port pattern to Aruba format (d/d/d) and require TTL at end to reduce false-matches
// FIXED: Also matches mgmt and lag\d+ port names
const ARUBA_LLDP_REGEX = /^((?:\d+\/\d+\/\d+|mgmt|lag\d+))\s+([a-zA-Z0-9\-_.:]+)\s+([a-zA-Z0-9\-_.\/]+)\s+\d+\s*$/gim;

// Aruba MAC Table
const ARUBA_MAC_REGEX = /^([0-9a-fA-F:]{17})\s+(\d+)\s+([0-9\/]+)\s+(dynamic|static)/gm;

// Juniper JunOS LLDP
// FIXED: Interface pattern supports ae0, fxp0, lo0, irb.100, em0, me0 (not just ge-/xe-/et-)
// FIXED: Remote port group allows uppercase (e.g. GigabitEthernet from Cisco neighbors)
const JUNOS_LLDP_REGEX = /^([a-z]{2,3}(?:-[0-9\/]+(?:\.\d+)?|[0-9]+(?:\.\d+)?))\s+\S+\s+[0-9a-fA-F:]+\s+([A-Za-z0-9\-_.\/]+)\s+([a-zA-Z0-9\-_.]+)/gm;

// Juniper OSPF
// JunOS 'show ospf neighbor' columns: Address / Interface / State / ID / Pri / Dead
// FIXED: Interface pattern supports ae0.0, lo0.0, irb.100 (not just ge-/xe-/et-)
// FIXED: Column order — groups: [1]=address [2]=interface [3]=state [4]=neighborId (was swapped)
// FIXED: [a-z]{2,4}[0-9]* handles ae0/ae1 (2-char prefix + bare digit, no hyphen or dot suffix)
const JUNOS_OSPF_REGEX = /^([0-9.]+)\s+([a-z]{2,4}[0-9]*(?:-[0-9\/]+)?(?:\.\d+)?)\s+(Full|2Way|ExStart|Exchange|Loading|Init|Down)\S*\s+([0-9.]+)\s+\d+\s+\d+/gim;

// Arista EOS OSPF (show ip ospf neighbor vrf all)
// Columns: Neighbor ID | Instance | VRF | Pri | State | Dead Time | Address | Interface
// groups: [1]=neighborId [2]=state [3]=address [4]=interface
const ARISTA_OSPF_REGEX = /^\s*([0-9.]+)\s+\S+\s+\S+\s+\d+\s+(FULL|2-?WAY|EXCHANGE|LOADING|INIT|DOWN)\S*\s+\S+\s+([0-9.]+)\s+([A-Za-z0-9\/\-_.]+)/gim;

// Palo Alto OSPF (show routing protocol ospf neighbor)
// Columns: Neighbor IP | VR | Area | Priority | State | Type | Lifetime
// groups: [1]=neighborIP [2]=state (no interface column available)
const PALOALTO_OSPF_REGEX = /^([0-9.]+)\s+\S+\s+\S+\s+\d+\s+(Full|Init|Exchange|Loading|Down|ExStart|2-?Way)\s+/gim;

// VyOS LLDP (show lldp neighbors)
// Columns: DeviceID  LocalIntf  Proto  Capability  Platform  PortID
// FIXED: [eth0-9]+ was a character class bug (didn't match bond0, br0, wg0 etc.)
// FIXED: Column order — DeviceID is first, not LocalIntf
// FIXED: Capability field requires uppercase letter (not just whitespace)
// FIXED: Platform can be multi-word (e.g. "Cisco IOS Software") — capture everything after
//        Capability as group 3 (Platform+PortID combined), then extract last token as PortID in parse loop
const VYOS_LLDP_REGEX = /^([a-zA-Z0-9\-_.]+)\s+([a-zA-Z][a-zA-Z0-9\-_]*)\s+(?:LLDP|CDP\S*)\s+[A-Z][A-Z,]*\s+(.*?)\s*$/gim;

// Palo Alto LLDP (show lldp neighbors all) - multi-block format
// Parsed block-by-block in parseLLDP(), not via single regex
const PALOALTO_LLDP_LOCAL_INTF_REGEX = /Local interface:\s*(\S+)/;
const PALOALTO_LLDP_SYSTEM_NAME_REGEX = /System name:\s*(\S+)/;
// Match "Port ID:" that comes after "Neighbor information:" (the remote port, not the local one)
const PALOALTO_LLDP_REMOTE_PORT_REGEX = /Neighbor information:[\s\S]*?Port ID:\s*(\S+)/;

// Fortigate LLDP (diagnose lldprx neighbor summary)
// Format: <num> port '<localPort>' <idx>  mac <mac>  chassis <chassisMac> port '<remotePort>' system '<systemName>'
const FORTIGATE_LLDP_SUMMARY_REGEX = /^\s*\d+\s+port\s+'([^']+)'\s+\d+\s+mac\s+\S+\s+chassis\s+\S+\s+port\s+'([^']+)'\s+system\s+'([^']+)'/gm;

// Keep old regexes as fallback for older FortiOS versions
// FIXED: Allow uppercase interface names (WAN1, DMZ, HA1, MGMT)
const FORTIGATE_LLDP_INTERFACE_REGEX = /^Interface:\s*([a-zA-Z0-9\-_]+)/gm;
const FORTIGATE_LLDP_SYSTEM_NAME_REGEX = /System-Name:\s*([a-zA-Z0-9\-_.]+)/;
const FORTIGATE_LLDP_PORT_ID_REGEX = /Port-ID:\s*([a-zA-Z0-9\-_.\/]+)/;

// SONiC LLDP - matches 'show lldp table' format
// Columns: LocalPort  RemoteDevice  RemotePortID  Capability  RemotePortDescr
// FIXED: Added Ethernet[0-9\/]+ (full form) alongside Eth[0-9\/]+ (short form) — SONiC uses full form
const SONIC_LLDP_REGEX = /^(Ethernet[0-9\/]+|PortChannel\d+|Eth[0-9\/]+)\s+([\w\-_.]+(?:\.[\w\-_.]+)*)\s+([0-9a-fA-F:]{17}|[A-Za-z0-9\/\-_.]+)\s+([A-Z,]+)\s+(\S+.*?)$/gim;

// Dell OS10 LLDP — FIXED: Allow uppercase interface names (Ethernet vs ethernet)
const DELL_LLDP_REGEX = /^([a-zA-Z]+[0-9\/]+)\s+([a-zA-Z0-9\-_.]+)\s+([a-zA-Z0-9\/\-_.]+)\s+\d+/gm;

// HPE Comware LLDP (display lldp neighbor-information list)
// Columns: Local Interface | Chassis ID | Port ID | System Name
// FIXED: Previous regex had wrong column mapping (captured ChassisID as hostname)
// Now skips ChassisID (MAC) column and captures PortID + SystemName correctly
const COMWARE_LLDP_REGEX = /^(GE[0-9\/]+|XGE[0-9\/]+|Ten-GE[0-9\/]+|FortyGE[0-9\/]+|HundredGE[0-9\/]+|BAGG\d+|M-GE[0-9\/]+)\s+[0-9a-fA-F][\-0-9a-fA-F]+\s+([A-Za-z0-9\/\-_.]+)\s+([a-zA-Z0-9\-_.]+)/gm;

// Mikrotik RouterOS LLDP (/ip neighbor print)
// Columns: # INTERFACE ADDRESS IDENTITY PLATFORM VERSION BOARD
// FIXED: Handle row-number prefix, skip ADDRESS column, capture INTERFACE and IDENTITY
const MIKROTIK_LLDP_REGEX = /^\s*\d+\s+([a-z][a-z0-9\-]*)\s+[0-9.]+\s+([a-zA-Z0-9\-_.]+)/gm;

/**
 * VRF/ROUTING-INSTANCE/VDOM REGEX PATTERNS
 */

// Cisco IOS/IOS-XE: show ip vrf
// Columns: Name  Default_RD  Protocols  Interfaces
const CISCO_VRF_REGEX = /^(\S+)\s+(<not set>|[\d.:]+)\s+\S*\s+([\w\d\/,.\s]+)$/gm;

// Cisco NX-OS: show vrf
// Columns: VRF-Name  VRF-ID  State  Reason
const NXOS_VRF_REGEX = /^(\S+)\s+(\d+)\s+(Up|Down)\s+/gm;

// Juniper: show route instance
// Columns: Instance  Type  Primary_RIB  Active/holddown/hidden
const JUNOS_INSTANCE_REGEX = /^(\S+)\s+(vrf|virtual-router|vpls|l2vpn)\s+(\S+)\s+(\d+\/\d+\/\d+)/gm;

// Aruba AOS-CX: show vrf — FIXED: require interface-like content to reduce false-matches
const ARUBA_VRF_REGEX = /^(\S+)\s+((?:\d+\/\d+\/[\d,.\s\/]+|vlan[\d,.\s]+)+)$/gim;

// VyOS/FRR: show ip vrf
const VYOS_VRF_REGEX = /^(\S+)\s+(\d+)\s+(Up|Down)/gm;

// Palo Alto: show routing route (header line)
const PALOALTO_VR_REGEX = /^VIRTUAL ROUTER:\s+(\S+)\s+\(id\s+(\d+)\)/gm;

/// Fortigate: diagnose sys vd list
// Format: name=<name>/<name> index=<n> enabled ...
const FORTIGATE_VDOM_REGEX = /^name=([^\/]+)\/\S+\s+index=(\d+)\s+enabled/gm;

// SONiC: show ip vrf (table: VRF  Interfaces) or running-config 'ip vrf <name>'
const SONIC_VRF_TABLE_REGEX = /^(?!VRF\b)([A-Za-z][\w\-]+)\s+((?:Eth(?:ernet)?[0-9\/]+|Loopback\d+|PortChannel\d+|Vlan\d+)[\w\d\/,.\s]*?)$/gm;
const SONIC_VRF_CONFIG_REGEX = /^ip\s+vrf\s+(\S+)/gm;

// Arista EOS: show vrf
// Columns: VRF  Protocols  State  Interfaces
// FIXED: \s* allows leading whitespace (Arista indents VRF rows)
const ARISTA_VRF_REGEX = /^\s*(\S+)\s+(?:IPv[46])\s+(?:routing|no routing)\s+([\w\d\/,.\s]*?)$/gm;

// Dell OS10: show ip vrf — FIXED: require interface-like content to reduce false-matches
const DELL_VRF_REGEX = /^(\S+)\s+((?:[Ee]thernet[0-9\/]+|[Ll]oopback\d+|[Vv]lan\d+|[Pp]ort-channel\d+)[\w\d\/,.\s]*?)$/gm;

// HPE Comware: display ip vpn-instance
const COMWARE_VPN_REGEX = /^VPN-Instance Name:\s+(\S+)/gm;

// Mikrotik: /ip/vrf print — FIXED: require interfaces= or routing-mark= context to avoid false-matches
const MIKROTIK_VRF_REGEX = /name=(\S+)\s+.*?(?:interfaces|routing-mark)=/gm;

// VRF context headers for OSPF/BGP output sections
const OSPF_VRF_HEADER = /(?:VRF\s+(\S+)|Process ID \d+,?\s*VRF\s+(\S+))/i;
const BGP_VRF_HEADER = /(?:^VRF:\s+(\S+)|vrf\s+(\S+)\s*$|^VRF name:\s+(\S+))/im;
const JUNOS_INSTANCE_HEADER = /Instance:\s+(\S+)/;

// VXLAN regex patterns
// Cisco NX-OS: show nve vni / show vxlan
const NXOS_VXLAN_REGEX = /^\s*(\d+)\s+(\d{4,8})\s/gm;

// Cisco NX-OS: show nve peers
const NXOS_NVE_PEER_REGEX = /^(nve\d+)\s+([0-9.]+)\s+(Up|Down)\s+(\S+)\s+(\S+)/gm;

// SONiC: show vxlan vlanvnimap
const SONIC_VXLAN_REGEX = /^\s*(\d+)\s+(\d{4,8})\s/gm;

// SONiC: show vxlan tunnel (VTEP_NAME  SRC_IP  DST_IP  Status)
const SONIC_VXLAN_TUNNEL_REGEX = /^(\S+)\s+([0-9.]+)\s+([0-9.]+)\s+(oper_up|oper_down)/gm;

// Dell OS10: show vxlan vni
const DELL_VXLAN_REGEX = /^\s*(\d+)\s+(\d{4,8})\s+(\S+)/gm;

// Route Target parsing from show vrf detail
const CISCO_VRF_RT_REGEX = /RT[:\s]+(\d+:\d+)/g;
const CISCO_VRF_DETAIL_SECTION = /VRF\s+(\S+)[\s\S]*?(?=VRF\s+\S|$)/g;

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
 * Parse LLDP neighbors (multi-vendor) - FIXED: Corrected group mapping
 */
function parseLLDP(cliOutput, hostname) {
    const neighbors = [];

    // Try Cisco format first - FIXED: m[2] is Local Intf (sourcePort), m[1] is Device ID (target)
    let match;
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
    // Block format with "Local Intf:" / "System Name:" / "Port id:" key-value pairs
    // FIXED: IOS/NX-OS uses "------" separator lines between neighbor blocks, not blank lines
    // FIXED: Port id: matched case-insensitively (IOS uses "Port id:", NX-OS may use "Port ID:")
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

    // Try Arista EOS detailed LLDP format (show lldp neighbors detail)
    // Block format: "Interface EthernetX/Y detected N LLDP neighbors:"
    // followed by "- System Name:", "Port ID     :" key-value pairs (values in quotes)
    if (/^Interface\s+\S+\s+detected\s+\d+\s+LLDP\s+neighbor/m.test(cliOutput)) {
        let currentInterface = null;
        let currentNeighbor = null;

        cliOutput.split('\n').forEach(line => {
            // "Interface Ethernet1/1 detected 1 LLDP neighbors:"
            const intfMatch = line.match(/^Interface\s+(\S+)\s+detected\s+(\d+)\s+LLDP/);
            if (intfMatch) {
                // Save previous neighbor if exists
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

            // New neighbor within same interface: "  Neighbor <mac>/"<port>", age N seconds"
            const neighborMatch = line.match(/^\s+Neighbor\s+\S+/);
            if (neighborMatch) {
                // Save previous neighbor within this interface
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

            // Initialize neighbor on first attribute line if not yet started
            if (!currentNeighbor && /^\s+-\s+/.test(line)) {
                currentNeighbor = {};
            }
            if (!currentNeighbor) return;

            // Extract System Name (strip quotes): "  - System Name: "hostname.domain""
            const sysNameMatch = line.match(/^\s+-\s+System Name:\s+"?([^"]+)"?/);
            if (sysNameMatch) {
                currentNeighbor.sysName = sysNameMatch[1].trim();
                return;
            }

            // Extract Port ID (strip quotes): "    Port ID     : "Ethernet50/1""
            // Must match indented "Port ID     :" NOT "- Port ID type:"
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

    // Try Arista EOS format (show lldp neighbors)
    // Format: Port  NeighborDeviceID  NeighborPortID  TTL (no Capability column)
    const aristaMatches = [...cliOutput.matchAll(ARISTA_LLDP_REGEX)];
    if (aristaMatches.length > 0) {
        aristaMatches.forEach(m => {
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

    // Try Aruba format
    const arubaMatches = [...cliOutput.matchAll(ARUBA_LLDP_REGEX)];
    if (arubaMatches.length > 0) {
        arubaMatches.forEach(m => {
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

    // Try Juniper format
    const junosMatches = [...cliOutput.matchAll(JUNOS_LLDP_REGEX)];
    if (junosMatches.length > 0) {
        junosMatches.forEach(m => {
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

    // Try VyOS format — FIXED: column order is DeviceID LocalIntf Proto Cap Platform PortID
    // m[1]=target (DeviceID), m[2]=sourcePort (LocalIntf)
    // m[3]=Platform+PortID remainder — split on whitespace and take last token as PortID
    // (Platform may be multi-word, e.g. "Cisco IOS Software", so fixed \S+ would grab wrong field)
    const vyosMatches = [...cliOutput.matchAll(VYOS_LLDP_REGEX)];
    if (vyosMatches.length > 0) {
        vyosMatches.forEach(m => {
            const rest = m[3] ? m[3].trim().split(/\s+/) : [];
            const targetPort = rest.length > 0 ? rest[rest.length - 1] : '';
            neighbors.push({
                source: hostname,
                sourcePort: m[2],
                target: m[1],
                targetPort,
                protocol: 'LLDP'
            });
        });
        return neighbors;
    }

    // Try Palo Alto format (show lldp neighbors all - multi-block)
    // FIXED: > 1 (was > 2) — split produces [preamble, block1, ...], so 1 neighbor = length 2
    // FIXED: Case-insensitive split to handle PAN-OS variations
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

    // Try Fortigate format (diagnose lldprx neighbor summary - new format)
    const fortigateSummaryMatches = [...cliOutput.matchAll(FORTIGATE_LLDP_SUMMARY_REGEX)];
    if (fortigateSummaryMatches.length > 0) {
        fortigateSummaryMatches.forEach(m => {
            neighbors.push({
                source: hostname,
                sourcePort: m[1],   // local port name
                target: m[3],       // system name
                targetPort: m[2],   // remote port ID
                protocol: 'LLDP'
            });
        });
        return neighbors;
    }

    // Try Fortigate legacy format (Interface: block-based)
    // FIXED: Use conditional return to avoid blocking SONiC parser (both formats have "Interface:" lines)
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

    // Try SONiC detailed LLDP format (show lldp neighbor)
    // Mirrors Python parse_lldp_output(): section-based with Interface/Chassis/Port blocks
    if (/^Interface:\s+\S+,\s+via:\s+LLDP/m.test(cliOutput)) {
        let currentInterface = null;
        let currentSection = null;
        const lldpData = {};

        cliOutput.split('\n').forEach(rawLine => {
            const line = rawLine.trim();
            if (!line) return;

            if (line.startsWith('Interface:')) {
                // "Interface:    Ethernet0, via: LLDP, RID: 1, Time: ..."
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

        // Convert lldpData to neighbor entries
        Object.entries(lldpData).forEach(([localPort, sections]) => {
            const sysName = sections['Chassis'] && sections['Chassis']['SysName'];
            const portIdRaw = sections['Port'] && sections['Port']['PortID'];
            if (sysName && !/^vlan\d+$/i.test(sysName)) {
                // Strip 'ifname ' or 'local ' prefix from PortID (e.g., "ifname Ethernet0" -> "Ethernet0")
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
    const sonicMatches = [...cliOutput.matchAll(SONIC_LLDP_REGEX)];
    if (sonicMatches.length > 0) {
        sonicMatches.forEach(m => {
            const localPort = m[1];
            const remoteDevice = m[2].replace(/\.{2,}$/, '');
            const remotePortId = m[3];
            const remotePortDescr = m[5] ? m[5].trim() : '';
            // If RemotePortID is a MAC address, use RemotePortDescr as target port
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

    // Try Dell OS10 format
    const dellMatches = [...cliOutput.matchAll(DELL_LLDP_REGEX)];
    if (dellMatches.length > 0) {
        dellMatches.forEach(m => {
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

    // Try HPE Comware format — FIXED: column order is LocalIntf ChassisID PortID SystemName
    // m[1]=sourcePort (LocalIntf), m[2]=targetPort (PortID), m[3]=target (SystemName)
    const comwareMatches = [...cliOutput.matchAll(COMWARE_LLDP_REGEX)];
    if (comwareMatches.length > 0) {
        comwareMatches.forEach(m => {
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

    // Try Mikrotik format — FIXED: /ip neighbor print has # INTERFACE ADDRESS IDENTITY ...
    // m[1]=sourcePort (INTERFACE), m[2]=target (IDENTITY); no remote port available
    const mikrotikMatches = [...cliOutput.matchAll(MIKROTIK_LLDP_REGEX)];
    if (mikrotikMatches.length > 0) {
        mikrotikMatches.forEach(m => {
            neighbors.push({
                source: hostname,
                sourcePort: m[1],
                target: m[2],
                targetPort: '',
                protocol: 'LLDP'
            });
        });
        return neighbors;
    }

    return neighbors;
}

/**
 * Parse OSPF neighbors - FIXED: Build router-ID to hostname mapping
 */
function parseOSPF(cliOutput, hostname) {
    const neighbors = [];

    // Split by VRF context for VRF-aware parsing
    const sections = splitByVRFContext(cliOutput);

    sections.forEach(section => {
        const text = section.text;

        // Try Cisco format
        const ciscoMatches = [...text.matchAll(CISCO_OSPF_REGEX)];
        ciscoMatches.forEach(m => {
            neighbors.push({
                source: hostname,
                neighborId: m[1],
                state: m[2],
                address: m[3],
                interface: m[4],
                protocol: 'OSPF',
                vrfName: section.vrfName
            });
        });

        // Try Juniper format
        const junosMatches = [...text.matchAll(JUNOS_OSPF_REGEX)];
        junosMatches.forEach(m => {
            neighbors.push({
                source: hostname,
                neighborId: m[4],
                state: m[3],
                address: m[1],
                interface: m[2],
                protocol: 'OSPF',
                vrfName: section.vrfName
            });
        });

        // Try Arista EOS format (show ip ospf neighbor vrf all)
        // Only attempt if Cisco and Juniper found nothing (Cisco regex may also match Arista)
        if (ciscoMatches.length === 0 && junosMatches.length === 0) {
            const aristaOspfMatches = [...text.matchAll(ARISTA_OSPF_REGEX)];
            aristaOspfMatches.forEach(m => {
                neighbors.push({
                    source: hostname,
                    neighborId: m[1],
                    state: m[2],
                    address: m[3],
                    interface: m[4],
                    protocol: 'OSPF',
                    vrfName: section.vrfName
                });
            });

            // Try Palo Alto format if Arista also found nothing
            if (aristaOspfMatches.length === 0) {
                const paloOspfMatches = [...text.matchAll(PALOALTO_OSPF_REGEX)];
                paloOspfMatches.forEach(m => {
                    neighbors.push({
                        source: hostname,
                        neighborId: m[1],
                        state: m[2],
                        address: m[1],
                        interface: '',
                        protocol: 'OSPF',
                        vrfName: section.vrfName
                    });
                });
            }
        }
    });

    return neighbors;
}

/**
 * Parse BGP summary
 */
function parseBGP(cliOutput, hostname) {
    const peers = [];

    // Split by VRF context for VRF-aware parsing
    const sections = splitByVRFContext(cliOutput);

    sections.forEach(section => {
        // Try Cisco/standard format first
        const matches = [...section.text.matchAll(CISCO_BGP_REGEX)];
        matches.forEach(m => {
            peers.push({
                source: hostname,
                neighborIP: m[1],
                peerAS: m[2],
                state: m[4],
                protocol: 'BGP',
                vrfName: section.vrfName
            });
        });

        // Try Juniper format if no Cisco matches found in this section
        if (matches.length === 0) {
            const junosMatches = [...section.text.matchAll(JUNOS_BGP_REGEX)];
            junosMatches.forEach(m => {
                const state = m[3] === 'Establ' ? 'Estab' : m[3];
                peers.push({
                    source: hostname,
                    neighborIP: m[1],
                    peerAS: m[2],
                    state: state,
                    protocol: 'BGP',
                    vrfName: section.vrfName
                });
            });
            if (junosMatches.length > 0) return;
        }

        // Try Palo Alto format if no Cisco/Juniper matches found in this section
        if (matches.length === 0) {
            const paMatches = [...section.text.matchAll(PALOALTO_BGP_REGEX)];
            paMatches.forEach(m => {
                const state = m[3] === 'Established' ? 'Estab' : m[3];
                peers.push({
                    source: hostname,
                    neighborIP: m[1],
                    peerAS: m[2],
                    state: state,
                    protocol: 'BGP',
                    vrfName: section.vrfName
                });
            });
        }
    });

    return peers;
}

/**
 * Parse VLANs
 */
function parseVLANs(cliOutput) {
    const vlans = [];
    const matches = [...cliOutput.matchAll(CISCO_VLAN_REGEX)];
    matches.forEach(m => {
        vlans.push({
            id: m[1],
            name: m[2],
            status: m[3]
        });
    });
    return vlans;
}

/**
 * Count MAC addresses (indicates access switch)
 */
function countMACAddresses(cliOutput) {
    const ciscoMatches = [...cliOutput.matchAll(CISCO_MAC_REGEX)];
    const arubaMatches = [...cliOutput.matchAll(ARUBA_MAC_REGEX)];
    return ciscoMatches.length + arubaMatches.length;
}

/**
 * Parse VRF/Routing-Instance/VDOM definitions from CLI output.
 * Returns normalized VRF objects regardless of vendor terminology.
 */
function parseVRFs(cliOutput) {
    const vrfs = [];
    const seen = new Set();

    function addVRF(name, rd, interfaces, vendorType) {
        if (seen.has(name) || SYSTEM_VRFS.has(name) || SYSTEM_VRFS.has(name.toLowerCase())) return;
        seen.add(name);
        const intfList = interfaces
            ? interfaces.split(/[,\s]+/).map(s => s.trim()).filter(s => s && s !== '-')
            : [];
        vrfs.push({
            name: name,
            rd: rd || null,
            interfaces: intfList,
            ospfNeighbors: [],
            bgpPeers: [],
            routeCount: 0,
            importRTs: [],
            exportRTs: [],
            leaksTo: [],
            leaksFrom: [],
            vnis: [],
            vendorType: vendorType
        });
    }

    // Try Cisco IOS: show ip vrf (Name  RD  Protocols  Interfaces)
    let matches = [...cliOutput.matchAll(CISCO_VRF_REGEX)];
    if (matches.length > 0) {
        matches.forEach(m => addVRF(m[1], m[2] === '<not set>' ? null : m[2], m[3], 'vrf'));
        if (vrfs.length > 0) return vrfs;
    }

    // Try Cisco NX-OS: show vrf (VRF-Name  VRF-ID  State  Reason)
    matches = [...cliOutput.matchAll(NXOS_VRF_REGEX)];
    if (matches.length > 0) {
        matches.forEach(m => addVRF(m[1], null, null, 'vrf'));
        if (vrfs.length > 0) return vrfs;
    }

    // Try Arista EOS: show vrf (VRF  Protocols  State  Interfaces)
    matches = [...cliOutput.matchAll(ARISTA_VRF_REGEX)];
    if (matches.length > 0) {
        matches.forEach(m => addVRF(m[1], null, m[2], 'vrf'));
        if (vrfs.length > 0) return vrfs;
    }

    // Try Juniper: show route instance
    matches = [...cliOutput.matchAll(JUNOS_INSTANCE_REGEX)];
    if (matches.length > 0) {
        matches.forEach(m => {
            if (m[2] === 'vrf' || m[2] === 'virtual-router') {
                addVRF(m[1], null, null, 'routing-instance');
            }
        });
        if (vrfs.length > 0) return vrfs;
    }

    // Try Palo Alto: VIRTUAL ROUTER header
    matches = [...cliOutput.matchAll(PALOALTO_VR_REGEX)];
    if (matches.length > 0) {
        matches.forEach(m => addVRF(m[1], null, null, 'virtual-router'));
        if (vrfs.length > 0) return vrfs;
    }

    // Try Fortigate: diagnose sys vd list
    matches = [...cliOutput.matchAll(FORTIGATE_VDOM_REGEX)];
    if (matches.length > 0) {
        matches.forEach(m => addVRF(m[1], null, null, 'vdom'));
        if (vrfs.length > 0) return vrfs;
    }

    // Try HPE Comware: display ip vpn-instance
    matches = [...cliOutput.matchAll(COMWARE_VPN_REGEX)];
    if (matches.length > 0) {
        matches.forEach(m => addVRF(m[1], null, null, 'vpn-instance'));
        if (vrfs.length > 0) return vrfs;
    }

    // Try Mikrotik: /ip/vrf print
    matches = [...cliOutput.matchAll(MIKROTIK_VRF_REGEX)];
    if (matches.length > 0) {
        matches.forEach(m => addVRF(m[1], null, null, 'vrf'));
        if (vrfs.length > 0) return vrfs;
    }

    // Try SONiC: 'ip vrf <name>' from running config (Python parse_running_for_vrf_name)
    matches = [...cliOutput.matchAll(SONIC_VRF_CONFIG_REGEX)];
    if (matches.length > 0) {
        matches.forEach(m => addVRF(m[1], null, null, 'vrf'));
        if (vrfs.length > 0) return vrfs;
    }

    // Try SONiC: show ip vrf (table: VRF-Name  Interfaces)
    matches = [...cliOutput.matchAll(SONIC_VRF_TABLE_REGEX)];
    if (matches.length > 0) {
        matches.forEach(m => addVRF(m[1], null, m[2], 'vrf'));
        if (vrfs.length > 0) return vrfs;
    }

    // Try VyOS/FRR format (shares NX-OS-like structure but tried after NX-OS)
    matches = [...cliOutput.matchAll(VYOS_VRF_REGEX)];
    if (matches.length > 0) {
        matches.forEach(m => addVRF(m[1], null, null, 'vrf'));
        if (vrfs.length > 0) return vrfs;
    }

    return vrfs;
}

/**
 * Parse VXLAN VNI mappings and NVE peers from CLI output.
 */
function parseVXLAN(cliOutput) {
    const vniMappings = [];
    const nvePeers = [];

    // Try NX-OS/SONiC: VLAN-to-VNI mapping (2-column format)
    const nxosVni = [...cliOutput.matchAll(NXOS_VXLAN_REGEX)];
    nxosVni.forEach(m => {
        vniMappings.push({
            vlan: parseInt(m[1]),
            vni: parseInt(m[2]),
            type: 'L2',
            vrfName: null
        });
    });

    // Try Dell OS10: show vxlan vni (3-column format: VLAN  VNI  VRF/Status)
    if (nxosVni.length === 0) {
        const dellVni = [...cliOutput.matchAll(DELL_VXLAN_REGEX)];
        dellVni.forEach(m => {
            vniMappings.push({
                vlan: parseInt(m[1]),
                vni: parseInt(m[2]),
                type: 'L2',
                vrfName: m[3] && m[3] !== '-' ? m[3] : null
            });
        });
    }

    // Try NX-OS NVE peers (show nve peers)
    const nvePeerMatches = [...cliOutput.matchAll(NXOS_NVE_PEER_REGEX)];
    nvePeerMatches.forEach(m => {
        nvePeers.push({
            interface: m[1],
            peerIP: m[2],
            state: m[3],
            learnType: m[4],
            uptime: m[5]
        });
    });

    // Try SONiC VXLAN tunnel peers (show vxlan tunnel)
    if (nvePeers.length === 0) {
        const sonicTunnelMatches = [...cliOutput.matchAll(SONIC_VXLAN_TUNNEL_REGEX)];
        sonicTunnelMatches.forEach(m => {
            nvePeers.push({
                interface: m[1],
                peerIP: m[3],
                state: m[4] === 'oper_up' ? 'Up' : 'Down',
                learnType: 'N/A',
                uptime: 'N/A'
            });
        });
    }

    return { vniMappings, nvePeers };
}

/**
 * Parse VRF detail output for Route Targets (import/export).
 * Updates VRF objects with RT information.
 */
function parseVRFDetail(cliOutput, vrfs) {
    const sections = cliOutput.split(/(?=VRF\s+\S)/);
    sections.forEach(section => {
        const nameMatch = section.match(/^VRF\s+(\S+)/);
        if (!nameMatch) return;

        const vrf = vrfs.find(v => v.name === nameMatch[1]);
        if (!vrf) return;

        // Find Export and Import RT sections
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
}

/**
 * Detect route leaking between VRFs via RT overlap.
 * Populates leaksTo/leaksFrom on VRF objects.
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
                vrfs,
                vxlanMappings,
                nvePeers,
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
            vrfs,
            vxlanMappings,
            nvePeers,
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
