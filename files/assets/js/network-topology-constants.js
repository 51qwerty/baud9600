/**
 * Dynamic Network Topology Mapper - Constants & Configuration
 * All global state, vendor command metadata, and configuration constants.
 */

'use strict';

// Global state
let devicesData = [];
let cy = null;
let currentView = 'physical';
let pathSelectionMode = false;
let pathSourceNode = null;
let pathTargetNode = null;
let currentFilters = {
    search: '',
    role: 'all',
    vlan: 'all',
    vrf: 'all'
};

// VRF color palette - deterministic assignment
const VRF_COLORS = [
    '#1abc9c', '#3498db', '#9b59b6', '#e67e22', '#e74c3c',
    '#2ecc71', '#f39c12', '#1e90ff', '#ff6b6b', '#a29bfe',
    '#fd79a8', '#00cec9', '#6c5ce7', '#fdcb6e', '#e17055'
];
const vrfColorMap = new Map();
let vrfColorIndex = 0;

function getVRFColor(vrfName) {
    if (vrfName === 'global') return '#607D8B';
    if (!vrfColorMap.has(vrfName)) {
        vrfColorMap.set(vrfName, VRF_COLORS[vrfColorIndex % VRF_COLORS.length]);
        vrfColorIndex++;
    }
    return vrfColorMap.get(vrfName);
}

// Device role classification
const ROLE_COLORS = {
    edge: '#f44336',
    core: '#4CAF50',
    distribution: '#2196F3',
    firewall: '#FF9800',
    dmz: '#E91E63',
    access: '#9C27B0',
    unknown: '#607D8B'
};

const ROLE_RANKS = {
    edge: 0,
    core: 1,
    distribution: 2,
    firewall: 3,
    dmz: 4,
    access: 5,
    unknown: 6
};

// Sample topology manifest
const SAMPLE_TOPOLOGIES = [
    { id: 'small-office', name: 'Small Office', difficulty: 'beginner', deviceCount: 3, description: 'Basic ISP edge, firewall, and access switch topology' },
    { id: 'branch-office', name: 'Branch Office', difficulty: 'beginner', deviceCount: 3, description: 'Branch site with WAN router, firewall, and LAN switch' },
    { id: 'campus-3tier', name: 'Campus Core-Distribution-Access', difficulty: 'intermediate', deviceCount: 8, description: 'Classic Cisco 3-tier hierarchical campus design with OSPF' },
    { id: 'dmz-architecture', name: 'DMZ Architecture', difficulty: 'intermediate', deviceCount: 5, description: 'Dual-firewall DMZ pattern with security zones' },
    { id: 'vrf-multitenant', name: 'VRF Multi-Tenant', difficulty: 'intermediate', deviceCount: 4, description: 'L3VPN multi-tenancy with isolated customer VRFs on PE routers' },
    { id: 'enterprise-campus', name: 'Enterprise Campus', difficulty: 'advanced', deviceCount: 13, description: 'Full enterprise hierarchy with all role types from edge to access' },
    { id: 'dc-spine-leaf', name: 'Data Center Spine-Leaf', difficulty: 'advanced', deviceCount: 8, description: 'Modern CLOS fabric with eBGP underlay and ToR switches' },
    { id: 'vxlan-evpn-fabric', name: 'VXLAN EVPN Fabric', difficulty: 'advanced', deviceCount: 6, description: 'VXLAN BGP EVPN fabric with L2VNI, L3VNI, and tenant VRFs' },
    { id: 'vrf-route-leaking', name: 'VRF Route Leaking', difficulty: 'advanced', deviceCount: 3, description: 'Inter-VRF route leaking with shared services and RT export/import' }
];

// Vendor command templates
const VENDOR_COMMANDS = {
    'cisco-ios': {
        title: 'Cisco IOS/IOS-XE Commands',
        commands: `show lldp neighbors
show lldp neighbors detail
show mac address-table
show ip ospf neighbor
show ip bgp summary
show cdp neighbors detail
show interfaces status
show vlan brief
show ip vrf
show ip vrf detail
show ip route vrf <name>
show ip ospf vrf <name> neighbor
show ip bgp vpnv4 vrf <name> summary
show vxlan vni
show nve peers`
    },
    'cisco-nxos': {
        title: 'Cisco NX-OS Commands',
        commands: `show lldp neighbors
show lldp neighbors detail
show mac address-table
show ip ospf neighbors
show ip bgp summary
show interface status
show vlan brief
show vrf
show vrf detail
show ip route vrf <name>
show ip ospf vrf <name> neighbors
show ip bgp vrf <name> summary
show vxlan
show nve interface
show nve peers`
    },
    'aruba': {
        title: 'Aruba AOS-CX Commands',
        commands: `show lldp neighbor-info
show mac-address-table
show ip ospf neighbors
show vlan
show interface brief
show vrf
show ip route vrf <name>
show ospf vrf <name> neighbor
show bgp vrf <name> summary`
    },
    'juniper': {
        title: 'Juniper JunOS Commands',
        commands: `show lldp neighbors
show ethernet-switching table
show ospf neighbor
show bgp summary
show interfaces terse
show vlans
show route instance
show ospf neighbor instance <name>
show bgp neighbor instance <name>
show evpn instance`
    },
    'vyos': {
        title: 'VyOS Commands',
        commands: `show lldp neighbors
show bridge fdb
show ip ospf neighbor
show ip bgp summary
show interfaces
show ip vrf
show ip ospf vrf <name> neighbor
show ip bgp vrf <name> summary`
    },
    'paloalto': {
        title: 'Palo Alto PAN-OS Commands',
        commands: `show lldp neighbors all
show arp all
show routing protocol ospf neighbor
show routing protocol bgp summary
show interface all
show routing route`
    },
    'fortigate': {
        title: 'Fortigate FortiOS Commands',
        commands: `diagnose lldprx neighbor summary
diagnose lldprx neighbor details
get system arp
get router info ospf neighbor
get router info bgp summary
get system interface physical
diagnose sys vd list`
    },
    'sonic': {
        title: 'Broadcom SONiC Commands',
        commands: `show lldp table
show mac address-table
show ip ospf neighbor
show ip ospf vrf all neighbor
show bgp ipv4 unicast vrf all summary
show bgp ipv6 unicast vrf all summary
show bgp l2vpn evpn summary
show interfaces status
show Vlan
show ip vrf
show vxlan vlanvnimap
show vxlan tunnel`
    },
    'arista': {
        title: 'Arista EOS Commands',
        commands: `show lldp neighbors
show lldp neighbors detail
show mac address-table
show ip ospf neighbor vrf all
show ip bgp summary vrf all
show interfaces status
show vlan brief
show vrf
show ip route vrf all
show vxlan vni
show vxlan vtep`
    }
};

/**
 * Vendor command metadata — maps vendor key to ordered list of commands with parse-type hints.
 * parseType values correspond to the parser cascade in parseLLDP / parseBGP / parseOSPF / parseVRFs / parseVXLAN.
 * Used by the input wizard (Phase 3) to prompt for the right commands per vendor.
 */
const VENDOR_COMMAND_META = {
    'cisco-ios': [
        { key: 'lldp_brief',  cmd: 'show lldp neighbors',        label: 'LLDP Neighbors (brief)',    parseType: 'lldp_tabular' },
        { key: 'lldp_detail', cmd: 'show lldp neighbors detail',  label: 'LLDP Neighbors (detail)',   parseType: 'lldp_block'   },
        { key: 'ospf',        cmd: 'show ip ospf neighbor',       label: 'OSPF Neighbors',             parseType: 'ospf'         },
        { key: 'bgp',         cmd: 'show ip bgp summary',         label: 'BGP Summary',                parseType: 'bgp'          },
        { key: 'vrf',         cmd: 'show ip vrf',                 label: 'VRF List',                   parseType: 'vrf'          },
        { key: 'vrf_detail',  cmd: 'show ip vrf detail',          label: 'VRF Detail (route targets)', parseType: 'vrf_detail'  },
        { key: 'vlan',        cmd: 'show vlan brief',             label: 'VLAN Table',                 parseType: 'vlan'         },
        { key: 'arp',         cmd: 'show ip arp',                 label: 'ARP Table',                  parseType: 'arp_cisco'    },
        { key: 'mac',         cmd: 'show mac address-table',      label: 'MAC Address Table',           parseType: 'mac_cisco'    }
    ],
    'cisco-nxos': [
        { key: 'lldp_brief',  cmd: 'show lldp neighbors',         label: 'LLDP Neighbors (brief)',  parseType: 'lldp_tabular' },
        { key: 'lldp_detail', cmd: 'show lldp neighbors detail',  label: 'LLDP Neighbors (detail)', parseType: 'lldp_block'   },
        { key: 'ospf',        cmd: 'show ip ospf neighbors',      label: 'OSPF Neighbors',           parseType: 'ospf'         },
        { key: 'bgp',         cmd: 'show ip bgp summary',         label: 'BGP Summary',              parseType: 'bgp_nxos'     },
        { key: 'vrf',         cmd: 'show vrf',                    label: 'VRF List',                 parseType: 'vrf_nxos'     },
        { key: 'vxlan',       cmd: 'show nve vni',                label: 'VXLAN VNI Table',          parseType: 'vxlan_nxos'   },
        { key: 'nve_peers',   cmd: 'show nve peers',              label: 'NVE Peers',                parseType: 'nve_peers'    }
    ],
    'aruba-aoscx': [
        { key: 'lldp_brief',  cmd: 'show lldp neighbor-info',         label: 'LLDP Neighbors (brief)',  parseType: 'lldp_aruba' },
        { key: 'lldp_detail', cmd: 'show lldp neighbor-info detail',  label: 'LLDP Neighbors (detail)', parseType: 'lldp_block' },
        { key: 'ospf',        cmd: 'show ip ospf neighbors',          label: 'OSPF Neighbors',           parseType: 'ospf'       },
        { key: 'bgp',         cmd: 'show bgp vrf default summary',    label: 'BGP Summary',              parseType: 'bgp'        },
        { key: 'vrf',         cmd: 'show vrf',                        label: 'VRF List',                 parseType: 'vrf_aruba'  }
    ],
    'juniper-junos': [
        { key: 'lldp_brief',  cmd: 'show lldp neighbors',   label: 'LLDP Neighbors',     parseType: 'lldp_junos'  },
        { key: 'ospf',        cmd: 'show ospf neighbor',     label: 'OSPF Neighbors',     parseType: 'ospf_junos'  },
        { key: 'bgp',         cmd: 'show bgp summary',       label: 'BGP Summary',        parseType: 'bgp_junos'   },
        { key: 'vrf',         cmd: 'show route instance',    label: 'Routing Instances',  parseType: 'vrf_junos'   }
    ],
    'vyos': [
        { key: 'lldp_brief',  cmd: 'show lldp neighbors',   label: 'LLDP Neighbors',  parseType: 'lldp_vyos' },
        { key: 'ospf',        cmd: 'show ip ospf neighbor', label: 'OSPF Neighbors',  parseType: 'ospf'       },
        { key: 'bgp',         cmd: 'show ip bgp summary',   label: 'BGP Summary',     parseType: 'bgp'        },
        { key: 'vrf',         cmd: 'show ip vrf',            label: 'VRF List',        parseType: 'vrf_nxos'  }
    ],
    'paloalto': [
        { key: 'lldp',  cmd: 'show lldp neighbors all',              label: 'LLDP Neighbors',   parseType: 'lldp_paloalto'  },
        { key: 'bgp',   cmd: 'show routing protocol bgp summary',    label: 'BGP Summary',      parseType: 'bgp_paloalto'   },
        { key: 'ospf',  cmd: 'show routing protocol ospf neighbor',  label: 'OSPF Neighbors',   parseType: 'ospf_paloalto'  },
        { key: 'vr',    cmd: 'show routing route',                   label: 'Virtual Routers',  parseType: 'vrf_paloalto'   }
    ],
    'fortios': [
        { key: 'lldp_summary', cmd: 'diagnose lldprx neighbor summary',  label: 'LLDP Neighbors (summary)', parseType: 'lldp_forti_summary' },
        { key: 'lldp_detail',  cmd: 'diagnose lldprx neighbor details',  label: 'LLDP Neighbors (detail)',  parseType: 'lldp_forti_detail'  },
        { key: 'bgp',          cmd: 'get router info bgp summary',        label: 'BGP Summary',              parseType: 'bgp_nxos'           },
        { key: 'vdom',         cmd: 'diagnose sys vd list',               label: 'VDOM List',                parseType: 'vrf_fortios'        }
    ],
    'sonic': [
        { key: 'lldp_brief',   cmd: 'show lldp table',                   label: 'LLDP Table (brief)',     parseType: 'lldp_sonic'         },
        { key: 'lldp_detail',  cmd: 'show lldp neighbor',                label: 'LLDP Neighbors (detail)', parseType: 'lldp_sonic_detail'  },
        { key: 'ospf',         cmd: 'show ip ospf neighbor',             label: 'OSPF Neighbors',          parseType: 'ospf'               },
        { key: 'bgp',          cmd: 'show bgp ipv4 unicast vrf all summary', label: 'BGP Summary',             parseType: 'bgp'                },
        { key: 'vrf',          cmd: 'show ip vrf',                       label: 'VRF List',                parseType: 'vrf_sonic'          },
        { key: 'vxlan',        cmd: 'show vxlan vlanvnimap',             label: 'VXLAN VNI Map',           parseType: 'vxlan_sonic'        },
        { key: 'vxlan_tunnel', cmd: 'show vxlan tunnel',                 label: 'VXLAN Tunnels',           parseType: 'vxlan_sonic_tunnel' }
    ],
    'arista-eos': [
        { key: 'lldp_brief',  cmd: 'show lldp neighbors',               label: 'LLDP Neighbors (brief)',  parseType: 'lldp_arista'        },
        { key: 'lldp_detail', cmd: 'show lldp neighbors detail',        label: 'LLDP Neighbors (detail)', parseType: 'lldp_arista_detail' },
        { key: 'ospf',        cmd: 'show ip ospf neighbor vrf all',     label: 'OSPF Neighbors',           parseType: 'ospf_arista'        },
        { key: 'bgp',         cmd: 'show ip bgp summary vrf all',       label: 'BGP Summary',              parseType: 'bgp_arista'         },
        { key: 'vrf',         cmd: 'show vrf',                          label: 'VRF List',                 parseType: 'vrf_arista'         },
        { key: 'vxlan',       cmd: 'show vxlan vni',                    label: 'VXLAN VNI Table',          parseType: 'vxlan_arista'       },
        { key: 'vtep',        cmd: 'show vxlan vtep',                   label: 'VXLAN VTEP Peers',         parseType: 'vtep_arista'        }
    ]
};

// Default/system VRFs to filter
const SYSTEM_VRFS = new Set([
    'default', 'management', 'mgmt', '__platform_ivrf',
    '__Platform_iVRF', 'root', 'master', '__master',
    'Mgmt-vrf', 'Mgmt-intf',
    'vsys_hamgmt', 'vsys_ha', 'vsys_fgfm'
]);
