<!--
.. title: Modular Network Design: A Scalable Architecture Framework
.. slug: modular-network-design
.. date: 2026-02-02 12:00:00 UTC
.. tags: networking, design, architecture, enterprise
.. category: articles
.. link:
.. description: A comprehensive guide to designing modular, scalable network architectures for organizations of all sizes
.. type: text
-->

<h1>Modulär nätverksdesign: en skalbar arkitekturram</h1>
<h2>Introduktion till Modular Network Design</h2>
<p>Nätverksmodularitet är att utforma nätverk som sammankopplade, specialbyggda segment snarare än monolitiska strukturer. Varje modul tjänar en specifik funktion, har definierade gränser, och ansluter till intilliggande moduler genom väl förstådda gränssnitt. Detta tillvägagångssätt förvandlar nätverksdesign från en konst till en repeterbar teknikdisciplin.</p>
<p>Modularitetens kraft ligger i dess förmåga att skapa<strong>förutsägbara mönster</strong>det kan tillämpas konsekvent över hela organisationens infrastrukturavtryck - oavsett om det spänner över tiotusentals små platser, tusentals medelstora platser eller hundratals stora företagscampus.</p>
<h2>Varför modulära frågor</h2>
<h3>Fördelar över alla nätverksskalor</h3>
<p>Fördel | Små webbplatser | Medium webbplatser | Stora webbplatser |
|----------------------------------------------------------------
|<strong>Förenklad felsökning</strong>Enkel ingenjör kan förstå hela topologi | Team kan specialisera sig genom modul | Tydliga eskaleringsvägar mellan modulägare |
|<strong>Förutsägbar skalning</strong>| Lägg till moduler efter behov | Klonbeprövade mönster | Förlänga utan redesign |
|<strong>Konsekvent säkerhet</strong>Sam politik överallt | Uniform compliance posture | Auditable gränser |
|<strong>Operativ effektivitet</strong>| mallbaserad distribution | Automatiserad provisionering | Standardiserad förändringshantering |
|<strong>Kostnadskontroll</strong>| Rätt storlek varje modul | Bulk inköp med modultyp | Livcykelhantering genom nivå |</p>
<h3>Skalutmaningen</h3>
<p>Organisationer stannar sällan statiskt. En modulär design måste rymma:</p>
<ul>
<li><strong>10 000 små webbplatser</strong>Branch kontor, detaljhandelsplatser, avlägsna faciliteter</li>
<li><strong>1000 + medelstora webbplatser</strong>Regionala kontor, distributionscentra, tillverkningsanläggningar</li>
<li><strong>100+ stora webbplatser</strong>Huvudkontor, datacenter, stora campus</li>
</ul>
<p>Utan modularitet blir varje webbplats en unik snöflinga som kräver anpassad dokumentation, specialiserad utbildning och engångs felsökning. Med modularitet kan en ingenjör som förstår mönstret fungera effektivt på någon webbplats.</p>
<hr />
<h2>Core Network Modules</h2>
<h3>Modul 1: Internet Edge segment</h3>
<p>Internet Edge är där din organisation möter omvärlden. Denna modul innehåller:</p>
<ul>
<li><strong>WAN/Internet kretsar</strong>(MPLS, DIA, bredband, LTE/5G)</li>
<li><strong>Edge Routrar</strong>(BGP peering, WAN uppsägning)</li>
<li><strong>Brandväggar</strong>(Statlig inspektion, NAT, VPN-avslutning)</li>
<li><strong>VLAN segmentering</strong>för funktionell separation</li>
</ul>

```plantuml
@startuml Internet Edge Module
!define ICONURL https://raw.githubusercontent.com/Roemer/plantuml-office/master/office2014
skinparam backgroundColor #FEFEFE
skinparam handwritten false

nwdiag {
    internet [shape = cloud, description = "Internet"];

    network ISP_Transit {
        address = "VLAN 10-12"
        color = "#FFE4E1"
        description = "ISP/MPLS Transit"

        internet;
        ISP_A [description = "ISP-A\nCircuit"];
        ISP_B [description = "ISP-B\nCircuit"];
        MPLS [description = "MPLS\nCircuit"];
    }

    network Edge_Router_Segment {
        address = "VLAN 10,11,12"
        color = "#E6E6FA"
        description = "Edge Router Aggregation"

        ISP_A;
        ISP_B;
        MPLS;
        Edge_Router [description = "Edge Router\n(BGP Peering)"];
    }

    network FW_Outside {
        address = "VLAN 100"
        color = "#FFFACD"
        description = "Firewall Outside"

        Edge_Router;
        FW_Primary [description = "Firewall\nPrimary"];
        FW_Secondary [description = "Firewall\nSecondary"];
    }

    network FW_HA_Sync {
        address = "VLAN 101"
        color = "#F0FFF0"
        description = "HA Sync Link"

        FW_Primary;
        FW_Secondary;
    }

    network FW_Inside {
        address = "VLAN 102"
        color = "#E0FFFF"
        description = "To Internal Edge"

        FW_Primary;
        FW_Secondary;
    }
}
@enduml
```

<p><strong>Nyckeldesignprinciper:</strong></p>
<ul>
<li>Redundanta kretsar från olika leverantörer</li>
<li>Firewall hög tillgänglighet par</li>
<li>Tydliga VLAN-gränser mellan förtroendezoner</li>
<li>L3 punkt-till-punkt länkar mellan router och brandvägg</li>
</ul>
<hr />
<h3>Modul 2: Inre kant / DMZ Tier Tier</h3>
<p>För medelstora och stora platser erbjuder Internal Edge ett aggregeringsskikt för tjänster som kräver kontrollerad exponering eller fungerar som övergångspunkter mellan säkerhetszoner.</p>

```plantuml
@startuml Internal Edge Module
skinparam backgroundColor #FEFEFE

nwdiag {
    network From_Internet_Edge {
        address = "VLAN 102"
        color = "#E0FFFF"
        description = "From Firewall Inside"

        IntEdge_A [description = "Internal Edge\nSwitch A"];
        IntEdge_B [description = "Internal Edge\nSwitch B"];
    }

    network MCLAG_Peer {
        address = "Peer-Link"
        color = "#DDA0DD"
        description = "MCLAG/vPC Peer"

        IntEdge_A;
        IntEdge_B;
    }

    network WLC_Mgmt {
        address = "VLAN 200 - 10.x.200.0/24"
        color = "#FFE4B5"
        description = "WLC Management"

        IntEdge_A;
        IntEdge_B;
        WLC [description = "Wireless LAN\nController"];
    }

    network Proxy_Farm {
        address = "VLAN 201 - 10.x.201.0/24"
        color = "#FFDAB9"
        description = "Proxy Services"

        IntEdge_A;
        IntEdge_B;
        Proxy [description = "Web Proxy\nServers"];
    }

    network VPN_Services {
        address = "VLAN 202 - 10.x.202.0/24"
        color = "#E6E6FA"
        description = "VPN Termination"

        IntEdge_A;
        IntEdge_B;
        VPN [description = "VPN\nConcentrator"];
    }

    network Infrastructure {
        address = "VLAN 204 - 10.x.204.0/24"
        color = "#F0FFF0"
        description = "Infrastructure Services"

        IntEdge_A;
        IntEdge_B;
        DNS_DHCP [description = "DNS/DHCP\nServers"];
    }

    network To_Core {
        address = "VLAN 205"
        color = "#B0E0E6"
        description = "Core Transit"

        IntEdge_A;
        IntEdge_B;
    }
}
@enduml
```

<p><strong>Tjänster vanligtvis i Internal Edge:</strong></p>
<ul>
<li>Trådlösa LAN Controllers (WLC)</li>
<li>Webproxyer och innehållsfilter</li>
<li>VPN koncentratorer</li>
<li>DNS/DHCP infrastruktur</li>
<li>Load Balancers</li>
<li>Hoppa värdar / bastionsservrar</li>
</ul>
<hr />
<h3>Modul 3: Core Layer</h3>
<p>Kärnan är höghastighetsryggraden som sammankopplar alla andra moduler. Det bör optimeras för:</p>
<ul>
<li>Maximal genomströmning</li>
<li>Minsta latens</li>
<li>Hög tillgänglighet</li>
<li>Enkel, snabb vidarebefordran</li>
</ul>

```plantuml
@startuml Core Module
skinparam backgroundColor #FEFEFE

nwdiag {
    network From_Internal_Edge {
        address = "L3 Routed"
        color = "#B0E0E6"
        description = "From Internal Edge"

        Core_A [description = "Core Switch A\n100G Backbone"];
        Core_B [description = "Core Switch B\n100G Backbone"];
    }

    network Core_Interconnect {
        address = "100G+ ISL"
        color = "#FFB6C1"
        description = "High-Speed Interconnect\nOSPF/IS-IS/BGP"

        Core_A;
        Core_B;
    }

    network To_Distribution_1 {
        address = "L3 P2P"
        color = "#98FB98"
        description = "Building A"

        Core_A;
        Core_B;
        Dist_1 [description = "Distribution 1\n(L3 Adjacent)"];
    }

    network To_Distribution_2 {
        address = "L3 P2P"
        color = "#DDA0DD"
        description = "Building B"

        Core_A;
        Core_B;
        Dist_2 [description = "Distribution 2\n(MCLAG)"];
    }

    network To_Distribution_3 {
        address = "L3 P2P"
        color = "#FFDAB9"
        description = "Building C"

        Core_A;
        Core_B;
        Dist_3 [description = "Distribution 3\n(MCLAG)"];
    }

    network To_DC_Border {
        address = "L3 Routed"
        color = "#87CEEB"
        description = "Datacenter"

        Core_A;
        Core_B;
        Border_Leaf [description = "Border Leaf\n(DC Fabric)"];
    }
}
@enduml
```

<p><strong>Kärndesignprinciper:</strong></p>
<ul>
<li>Inga direkt fästa slutanvändarenheter</li>
<li>L3 routing mellan kärnbrytare (inget spännande träd)</li>
<li>Lika kostnad multipath (ECMP) för lastdistribution</li>
<li>Snabba konvergensprotokoll</li>
</ul>
<hr />
<h3>Modul 4: Distribution Layer</h3>
<p>Distributionsskiktet sammanställer Access-brytare och tillämpar policy. Det är här nätverksdesignval har den mest variationen baserat på platskrav.</p>
<hr />
<h2>Distribution Tier Variations</h2>
<h3>Variation 1: L3 Adjacent (Routed Access)</h3>
<p>I denna design är distributions- och åtkomstskikten<strong>L3 intill</strong>— varje access switch har eget IP-subnet och rutter direkt till distribution.</p>

```plantuml
@startuml Distribution Variation 1 - L3 Adjacent
skinparam backgroundColor #FEFEFE

nwdiag {
    network From_Core {
        address = "L3 ECMP"
        color = "#B0E0E6"
        description = "From Core Layer"

        Dist_A [description = "Distribution A\n(L3 Router)"];
        Dist_B [description = "Distribution B\n(L3 Router)"];
    }

    network Dist_iBGP {
        address = "iBGP Peering"
        color = "#DDA0DD"
        description = "ECMP/iBGP"

        Dist_A;
        Dist_B;
    }

    network P2P_Access_1 {
        address = "10.x.2.0/30"
        color = "#98FB98"
        description = "L3 Point-to-Point"

        Dist_A;
        Dist_B;
        Access_1 [description = "Access SW-1\n(L3 Gateway)"];
    }

    network P2P_Access_2 {
        address = "10.x.2.8/30"
        color = "#FFE4B5"
        description = "L3 Point-to-Point"

        Dist_A;
        Dist_B;
        Access_2 [description = "Access SW-2\n(L3 Gateway)"];
    }

    network P2P_Access_3 {
        address = "10.x.2.16/30"
        color = "#FFDAB9"
        description = "L3 Point-to-Point"

        Dist_A;
        Dist_B;
        Access_3 [description = "Access SW-3\n(L3 Gateway)"];
    }

    network User_VLAN_1 {
        address = "10.x.32.0/24"
        color = "#F0FFF0"
        description = "Users - SW1"

        Access_1;
        Laptop_1 [description = "Laptops"];
        Phone_1 [description = "Phones"];
    }

    network User_VLAN_2 {
        address = "10.x.33.0/24"
        color = "#FFF0F5"
        description = "Users - SW2"

        Access_2;
        Laptop_2 [description = "Laptops"];
        Camera_2 [description = "Cameras"];
    }

    network User_VLAN_3 {
        address = "10.x.34.0/24"
        color = "#F5FFFA"
        description = "Users - SW3"

        Access_3;
        Laptop_3 [description = "Workstations"];
        Camera_3 [description = "Cameras"];
    }
}
@enduml
```

<p><strong>Subnet Allocation Exempel:</strong></p>
<p>Länk | Subnet |
|---------------
| Fördelning till kärna | 10.x.1.0/30, 10.x.1.4/30 |
Dist-A till Access-1 | 10.x.2.0/30 |
Dist-B till Access-1 | 10.x.2.4/30 |
| Access-1 Användare VLAN | 10.x.32.0/24 |
| Access-2 Användar VLAN | 10.x.33.0/24 |</p>
<p><strong>Fördelar:</strong></p>
<ul>
<li>Broadcast domän isolering vid varje access switch</li>
<li>Förenklad felsökning (frågor som ingår i subnet)</li>
<li>Inget spännande träd mellan distribution och tillgång</li>
<li>Sammanfattning möjlig på distributionsskiktet</li>
</ul>
<p><strong>Betraktelser:</strong></p>
<ul>
<li>Kräver L3-kompatibla access switchar</li>
<li>DHCP relä konfiguration på varje access switch</li>
<li>Mer komplex IP-adresshantering</li>
</ul>
<hr />
<h3>Variation 2: MCLAG med LACP Trunks</h3>
<p>Denna design använder<strong>Multi-Chassis Link Aggregation (MCLAG)</strong>vid distribution med<strong>LACP obligationer</strong>för att komma åt växlar som bär stamade VLAN.</p>
<blockquote>
<p><strong>Leverantör Terminology</strong>Cisco kallar detta vPC (Virtual Port Channel), Arista använder MLAG, Juniper använder MC-LAG, och HPE / Aruba använder VSX. Det funktionella beteendet är liknande över leverantörer.</p>
</blockquote>

```plantuml
@startuml Distribution Variation 2 - MCLAG
skinparam backgroundColor #FEFEFE

nwdiag {
    network From_Core {
        address = "L3 Routed Uplinks"
        color = "#B0E0E6"
        description = "From Core Layer"

        Dist_A [description = "Distribution A\n(MCLAG Member)"];
        Dist_B [description = "Distribution B\n(MCLAG Member)"];
    }

    network MCLAG_Peer_Link {
        address = "Peer-Link"
        color = "#FFB6C1"
        description = "MCLAG/vPC Peer-Link"

        Dist_A;
        Dist_B;
    }

    network LACP_To_Access {
        address = "Po1 - LACP Trunk"
        color = "#DDA0DD"
        description = "VLANs 100,110,120 Trunked"

        Dist_A;
        Dist_B;
        Access_1 [description = "Access SW-1\n(L2 Switch)"];
    }

    network Data_VLAN {
        address = "VLAN 100 - 10.x.32.0/24"
        color = "#98FB98"
        description = "Data VLAN"

        Access_1;
        Laptops [description = "Laptops\nWorkstations"];
    }

    network Voice_VLAN {
        address = "VLAN 110 - 10.x.64.0/24"
        color = "#FFE4B5"
        description = "Voice VLAN"

        Access_1;
        Phones [description = "IP Phones"];
    }

    network Security_VLAN {
        address = "VLAN 120 - 10.x.96.0/24"
        color = "#FFDAB9"
        description = "Security VLAN"

        Access_1;
        Cameras [description = "Cameras\nBadge Readers"];
    }
}
@enduml
```

<p><strong>SVI placering (VRP VIP på distributionspar):</strong></p>
<ul>
<li>VLAN 100: 10.x.32.1/24</li>
<li>VLAN 110: 10.x.64.1/24</li>
<li>VLAN 120: 10.x.96.1/24</li>
</ul>
<p><strong>VLAN Trunk Configuration:</strong></p>
<p>Port-Channel | VLANs | Destination
|----------------------------------------
Po1 (MCLAG) | 100,110,120 | Access-1 |
| Po2 (MCLAG) | 100,110,120,130 | Access-2 |
Po3 (MCLAG) | 100,110 | Access-3 |
Native VLAN | 999 (oanvänd) |</p>
<p><strong>MCLAG fördelar:</strong></p>
<ul>
<li>Aktiv aktiv vidarebefordran (båda upplänkar används)</li>
<li>Sub-second failover</li>
<li>Enkel logisk switch från accessperspektiv</li>
<li>Inget spännande träd blockering</li>
</ul>
<p><strong>Betraktelser:</strong></p>
<ul>
<li>VLANs spänner över flera åtkomstbrytare (större sändningsdomäner)</li>
<li>MCLAG peer-link kan bli flaskhals</li>
<li>STP fortfarande krävs som loop förebyggande backup</li>
</ul>
<hr />
<h3>Variation 3: Border Leaf för Spine/Leaf Datacenter</h3>
<p>I datacentermiljöer blir distributionsskiktet det<strong>Border Leaf</strong>ansluta ryggrad / blad tyg till resten av företagets nätverk.</p>

```plantuml
@startuml Distribution Variation 3 - Border Leaf Datacenter
skinparam backgroundColor #FEFEFE

nwdiag {
    network Enterprise_Core {
        address = "L3 Routed (eBGP/OSPF)"
        color = "#B0E0E6"
        description = "From Enterprise Core"

        Border_A [description = "Border Leaf A\nVXLAN Gateway"];
        Border_B [description = "Border Leaf B\nVXLAN Gateway"];
    }

    network Border_EVPN {
        address = "VXLAN EVPN"
        color = "#DDA0DD"
        description = "EVPN Type-5 Routes"

        Border_A;
        Border_B;
        Spine_1 [description = "Spine 1"];
        Spine_2 [description = "Spine 2"];
    }

    network Spine_Fabric {
        address = "eBGP Underlay"
        color = "#FFB6C1"
        description = "Spine Layer"

        Spine_1;
        Spine_2;
    }

    network Leaf_Tier_1 {
        address = "VTEP"
        color = "#98FB98"
        description = "Compute Rack 1"

        Spine_1;
        Spine_2;
        Leaf_1 [description = "Leaf 1"];
        Leaf_2 [description = "Leaf 2"];
    }

    network Leaf_Tier_2 {
        address = "VTEP"
        color = "#FFE4B5"
        description = "Storage/Services"

        Spine_1;
        Spine_2;
        Leaf_3 [description = "Leaf 3"];
        Leaf_4 [description = "Leaf 4"];
    }

    network Server_Rack_1 {
        address = "VNI 10001"
        color = "#F0FFF0"
        description = "Compute Servers"

        Leaf_1;
        Leaf_2;
        Servers_1 [description = "Rack Servers\nVMs/Containers"];
    }

    network Storage_Network {
        address = "VNI 10002"
        color = "#FFDAB9"
        description = "Storage Arrays"

        Leaf_3;
        Storage [description = "SAN/NAS\nStorage"];
    }

    network Voice_Services {
        address = "VNI 10003"
        color = "#E6E6FA"
        description = "UC Systems"

        Leaf_4;
        PBX [description = "PBX/UC\nSystems"];
    }
}
@enduml
```

<p><strong>Datacenter Fabric detaljer:</strong></p>
<p>Komponent | Funktion |
|------------------------
|<strong>Underlag</strong>eBGP (ASN per switch) eller OSPF
|<strong>Overlay</strong>VXLAN med EVPN-kontrollplan
|<strong>Border Leaf</strong>| VXLAN-to-VLAN-gateway, externa rutter, Inter-VRF-routing |
|<strong>Leaf Workloads</strong>Beräkning, lagring, röst / UC, infrastruktur |</p>
<p><strong>Fördelar:</strong></p>
<ul>
<li>Massiv horisontell skala (lägg till bladpar efter behov)</li>
<li>Icke-blockerande tyg arkitektur</li>
<li>Multi-tenancy via VRF/VNI</li>
<li>Optimala östvästra trafikmönster</li>
</ul>
<p><strong>Betraktelser:</strong></p>
<ul>
<li>Operativ komplexitet av VXLAN/EVPN</li>
<li>Specialiserade färdigheter krävs</li>
<li>Högre utrustningskostnader</li>
</ul>
<hr />
<h2>Modul 5: Access Layer</h2>
<p>Access-skiktet är där slutenheter ansluter. Oavsett distribution topologi, ger access switchar:</p>

```plantuml
@startuml Access Layer Module
skinparam backgroundColor #FEFEFE

nwdiag {
    network Distribution_Uplink {
        address = "L3 or LACP Trunk"
        color = "#B0E0E6"
        description = "Uplinks to Distribution"

        Access_SW [description = "48-Port Access Switch\nPoE+ Capable"];
    }

    network Data_VLAN {
        address = "VLAN 100 - Ports 1-8, 25-32"
        color = "#98FB98"
        description = "Data VLAN"

        Access_SW;
        Laptops [description = "Laptops\nWorkstations"];
    }

    network Voice_VLAN {
        address = "VLAN 110 - Ports 9-16"
        color = "#FFE4B5"
        description = "Voice VLAN"

        Access_SW;
        Phones [description = "IP Phones"];
    }

    network Camera_VLAN {
        address = "VLAN 120 - Ports 17-24"
        color = "#FFDAB9"
        description = "Security VLAN"

        Access_SW;
        Cameras [description = "IP Cameras"];
    }

    network Wireless_VLAN {
        address = "VLAN 130 - Ports 33-40"
        color = "#DDA0DD"
        description = "Wireless AP VLAN"

        Access_SW;
        APs [description = "Wireless APs"];
    }

    network Mgmt_VLAN {
        address = "VLAN 999 - Ports 41-44"
        color = "#F0FFF0"
        description = "Management VLAN"

        Access_SW;
    }
}
@enduml
```

<p><strong>Access Layer säkerhetsfunktioner:</strong></p>
<ul>
<li>802.1X / MAB-autentisering</li>
<li>Dynamisk VLAN-uppdrag</li>
<li>Portsäkerhet</li>
<li>DHCP snooping</li>
<li>Dynamisk ARP-inspektion</li>
<li>IP Source Guard</li>
</ul>
<hr />
<h2>Komplett modulär topologi</h2>
<p>Så här ansluter alla moduler för att bilda ett komplett företagsnätverk:</p>

```plantuml
@startuml Complete Modular Network Topology
skinparam backgroundColor #FEFEFE
title Complete Enterprise Modular Network

nwdiag {
    internet [shape = cloud, description = "Internet/WAN"];

    network Internet_Edge {
        address = "Module 1"
        color = "#FFE4E1"
        description = "INTERNET EDGE MODULE"

        internet;
        ISP_A [description = "ISP-A"];
        ISP_B [description = "ISP-B"];
        MPLS [description = "MPLS"];
        Edge_RTR [description = "Edge Router"];
        FW_A [description = "FW-A"];
        FW_B [description = "FW-B"];
    }

    network Internal_Edge {
        address = "Module 2"
        color = "#E6E6FA"
        description = "INTERNAL EDGE / DMZ MODULE"

        FW_A;
        FW_B;
        IntEdge_A [description = "IntEdge-A"];
        IntEdge_B [description = "IntEdge-B"];
        WLC [description = "WLC"];
        Proxy [description = "Proxy"];
        VPN [description = "VPN"];
        DNS [description = "DNS/DHCP"];
    }

    network Core {
        address = "Module 3"
        color = "#B0E0E6"
        description = "CORE MODULE"

        IntEdge_A;
        IntEdge_B;
        Core_A [description = "Core-A"];
        Core_B [description = "Core-B"];
    }

    network Distribution_L3 {
        address = "Variation 1"
        color = "#98FB98"
        description = "DIST - L3 Adjacent\n(Building A)"

        Core_A;
        Core_B;
        Dist_1A [description = "Dist-1A"];
        Dist_1B [description = "Dist-1B"];
        Access_L3 [description = "Access\n(L3)"];
    }

    network Distribution_MCLAG {
        address = "Variation 2"
        color = "#DDA0DD"
        description = "DIST - MCLAG\n(Building B)"

        Core_A;
        Core_B;
        Dist_2A [description = "Dist-2A"];
        Dist_2B [description = "Dist-2B"];
        Access_L2 [description = "Access\n(L2)"];
    }

    network Datacenter {
        address = "Variation 3"
        color = "#FFE4B5"
        description = "DATACENTER\n(Spine/Leaf)"

        Core_A;
        Core_B;
        Border_Leaf [description = "Border\nLeaf"];
        Spine [description = "Spine"];
        Leaf [description = "Leaf"];
        Servers [description = "Servers\nStorage\nPBX"];
    }

    network Campus_Users {
        address = "End Devices"
        color = "#F0FFF0"
        description = "Campus Users"

        Access_L3;
        Access_L2;
        Users [description = "Laptops\nPhones\nCameras"];
    }
}
@enduml
```

<hr />
<h2>IP-adresseringsstrategi med VRF Isolation</h2>
<h3>Utmaningen av Multi-Segment, Multi-VRF Design</h3>
<p>När nätverk växer för att inkludera flera säkerhetszoner, affärsenheter eller gränser för överensstämmelse,<strong>VRF (Virtual Routing and Forwarding)</strong>ger ruttbord isolering. Men att utöka VRF genom flera nivåer lägger till komplexitet:</p>
<ul>
<li>Varje L3-hop kräver ett transitundernät</li>
<li>Sub-gränssnitt multiplicerar konfigurationskomplexiteten</li>
<li>Felsökning spänner över flera routingbord</li>
<li>Dokumentation måste spåra VRF-medlemskap vid varje nivå</li>
</ul>
<h3>Subnet Schema Strategi</h3>
<p>Ett väldesignat subnet-schema gör mönster igenkännliga, minska kognitiva belastnings- och konfigurationsfel.</p>
<h4>Exempel: Stor tillverkningsplats (10.0.0.0/13)</h4>
<p><strong>Webbplatstilldelning:</strong>10.0.0.0/13 (Manufacturing Site Alpha) - 524.286 användbara värdar</p>

```plantuml
@startuml VRF Subnet Schema
skinparam backgroundColor #FEFEFE
title Large Site VRF Allocation Schema (10.0.0.0/13)

nwdiag {
    network Corporate_VRF {
        address = "VRF: CORPORATE\n10.0.0.0/17"
        color = "#98FB98"
        description = "Production Users"

        Corp_Transit [description = "Transit\n10.0.0.0/23"];
        Corp_Users [description = "Users\n10.0.32.0/19"];
        Corp_Voice [description = "Voice\n10.0.64.0/19"];
        Corp_Wireless [description = "Wireless\n10.0.96.0/19"];
        Corp_Server [description = "Servers\n10.0.112.0/20"];
    }

    network Guest_VRF {
        address = "VRF: GUEST\n10.1.0.0/17"
        color = "#FFE4B5"
        description = "Visitor Network"

        Guest_Transit [description = "Transit\n10.1.0.0/23"];
        Guest_Users [description = "Users\n10.1.32.0/19"];
    }

    network Security_VRF {
        address = "VRF: SECURITY\n10.2.0.0/17"
        color = "#FFDAB9"
        description = "Physical Security"

        Sec_Transit [description = "Transit\n10.2.0.0/23"];
        Sec_Camera [description = "Cameras\n10.2.32.0/19"];
        Sec_Badge [description = "Badge Readers\n10.2.64.0/19"];
        Sec_NVR [description = "NVR/VMS\n10.2.96.0/20"];
    }

    network IOT_VRF {
        address = "VRF: IOT\n10.3.0.0/17"
        color = "#E6E6FA"
        description = "Manufacturing OT"

        IOT_Transit [description = "Transit\n10.3.0.0/23"];
        IOT_PLC [description = "PLCs\n10.3.32.0/19"];
        IOT_HMI [description = "HMIs\n10.3.64.0/19"];
        IOT_SCADA [description = "SCADA\n10.3.96.0/20"];
    }
}
@enduml
```

<p><strong>Transit Segment Detail (10.0.0.0/23 - 510 användbara IPs):</strong></p>
<p>Subnet | Länkbeskrivning |
|---------------------------------
10.0.0.0/30 | FW-Inside → Internal-Edge-A |
10.0.0.4/30 | FW-Inside → Internal-Edge-B |
10.0.0.8/30 | Internal-Edge-A → Core-A |
10.0.0.12/30 | Internal-Edge-A → Core-B |
10.0.0.16/30 | Internal-Edge-B → Core-A |
10.0.0.20/30 | Internal-Edge-B → Core-B |
10.0.0.24/30 | Core-A → Distribution-A |
10.0.0.28/30 | Core-A → Distribution-B |
10.0.0.32/30 | Core-B → Distribution-A |
10.0.0.36/30 | Core-B → Distribution-B |
10.0.0.40/30 | Distribution-A → Access-SW-1 |
10.0.0.44/30 | Distribution-B → Access-SW-1 |
(Pattern fortsätter)</p>
<blockquote>
<p><strong>Obs:</strong>/31 subnät (RFC 3021) kan också användas för punkt-till-punkt länkar, bevarande adress utrymme.</p>
</blockquote>
<h3>Mönster erkännande fördelar</h3>
<p>När subnet-mönster är konsekventa över VRF:er:</p>
<p>Vad du vet | Vad du kan dra slutsatsen |
|-----------------------------------------
Transitlänk i Corporate använder 10.0.0.40/30 | Gästekvivalent är 10.1.0.40/30 |
| Access-SW-5-användare är på 10.0.36.0/24 | Säkerhetskameror på samma switch är 10.2.36.0/24 |
Site Alpha är 10.0.0.0/13 | Site Beta kan vara 10.8.0.0/13</p>
<p>Detta tillåter ingenjörer att:</p>
<ul>
<li>Förutsäga IP-adresser utan konsultdokumentation</li>
<li>Erkänna felkonfigurerade subnetter omedelbart</li>
<li>Skapa automationsmallar som fungerar över VRF</li>
<li>Träna ny personal på mönstret, inte memorering</li>
</ul>
<hr />
<h2>Webbplatsstorleksmallar</h2>
<h3>Small Site Template (Branch Office)</h3>

```plantuml
@startuml Small Site Template
skinparam backgroundColor #FEFEFE
title Small Site Template (< 50 users)

nwdiag {
    internet [shape = cloud];

    network WAN {
        color = "#FFE4E1"
        description = "ISP/MPLS Circuit"

        internet;
        UTM [description = "UTM/SD-WAN\nAppliance\n(Router+FW+VPN+WLC)"];
    }

    network LAN {
        address = "10.100.x.0/24"
        color = "#98FB98"
        description = "Single Subnet"

        UTM;
        Access [description = "Access Switch\n(or UTM ports)"];
    }

    network Endpoints {
        color = "#F0FFF0"
        description = "End Devices"

        Access;
        AP [description = "WiFi AP"];
        Users [description = "Users"];
        Phones [description = "Phones"];
    }
}
@enduml
```

<p><strong>Små Site Design Notes:</strong></p>
<ul>
<li><strong>Kollapsad design</strong>Alla funktioner i minimal hårdvara</li>
<li><strong>Subnet</strong>/24 eller /23 per webbplats</li>
<li><strong>Exempel</strong>10.100.1.0/24 (Site 001)</li>
</ul>
<h3>Medium Site Template (Regional Office)</h3>

```plantuml
@startuml Medium Site Template
skinparam backgroundColor #FEFEFE
title Medium Site Template (50-500 users)

nwdiag {
    internet [shape = cloud];

    network WAN_Edge {
        color = "#FFE4E1"
        description = "Internet Edge"

        internet;
        ISP_A [description = "ISP-A"];
        ISP_B [description = "ISP-B/MPLS"];
        Edge_RTR [description = "Edge Router"];
    }

    network Firewall_Tier {
        color = "#FFDAB9"
        description = "Firewall HA Pair"

        Edge_RTR;
        FW_A [description = "FW-A"];
        FW_B [description = "FW-B"];
    }

    network Distribution {
        address = "10.50.x.0/21"
        color = "#DDA0DD"
        description = "MCLAG Distribution\n(Dist/Core Combined)"

        FW_A;
        FW_B;
        Dist_A [description = "Dist-A"];
        Dist_B [description = "Dist-B"];
    }

    network Access_Tier {
        color = "#98FB98"
        description = "Access Switches (LACP)"

        Dist_A;
        Dist_B;
        Acc1 [description = "Acc1"];
        Acc2 [description = "Acc2"];
        Acc3 [description = "Acc3"];
        Acc4 [description = "Acc4"];
        Acc5 [description = "Acc5"];
    }

    network Users {
        color = "#F0FFF0"
        description = "End Devices"

        Acc1;
        Acc2;
        Acc3;
        Acc4;
        Acc5;
        Endpoints [description = "Laptops/Phones\nCameras/APs"];
    }
}
@enduml
```

<p><strong>Medium Site Design Notes:</strong></p>
<ul>
<li><strong>Partiell modularitet</strong>Distinkt Edge och Access-nivåer</li>
<li><strong>Subnet</strong>/21 per webbplats (2 046 IPs)</li>
<li><strong>Exempel</strong>10.50.0.0/21 (Site 050)</li>
</ul>
<h3>Stor webbplats mall (högkvarter/Campus)</h3>

```plantuml
@startuml Large Site Template
skinparam backgroundColor #FEFEFE
title Large Site Template (500+ users)

nwdiag {
    internet [shape = cloud];

    network Internet_Edge {
        color = "#FFE4E1"
        description = "INTERNET EDGE MODULE"

        internet;
        ISP_A [description = "ISP-A"];
        ISP_B [description = "ISP-B"];
        MPLS [description = "MPLS"];
        Edge_RTR [description = "Edge-RTR"];
        FW_A [description = "FW-A"];
        FW_B [description = "FW-B"];
    }

    network Internal_Edge {
        color = "#E6E6FA"
        description = "INTERNAL EDGE MODULE"

        FW_A;
        FW_B;
        IntEdge_A [description = "IntEdge-A"];
        IntEdge_B [description = "IntEdge-B"];
        WLC [description = "WLC"];
        Proxy [description = "Proxy"];
        VPN [description = "VPN"];
        DNS [description = "DNS"];
    }

    network Core {
        color = "#B0E0E6"
        description = "CORE MODULE"

        IntEdge_A;
        IntEdge_B;
        Core_A [description = "Core-A"];
        Core_B [description = "Core-B"];
    }

    network Dist_Var1 {
        color = "#98FB98"
        description = "L3 Adjacent"

        Core_A;
        Core_B;
        Dist_1 [description = "Dist-1"];
        Access_1 [description = "Access"];
    }

    network Dist_Var2 {
        color = "#DDA0DD"
        description = "MCLAG Trunk"

        Core_A;
        Core_B;
        Dist_2 [description = "Dist-2"];
        Access_2 [description = "Access"];
    }

    network Dist_Var3 {
        color = "#FFE4B5"
        description = "MCLAG Trunk"

        Core_A;
        Core_B;
        Dist_3 [description = "Dist-3"];
        Access_3 [description = "Access"];
    }

    network Datacenter {
        color = "#87CEEB"
        description = "SPINE/LEAF DC"

        Core_A;
        Core_B;
        Border [description = "Border-Leaf"];
        Spine [description = "Spine"];
        Leaf [description = "Leaf"];
        Servers [description = "Servers"];
    }
}
@enduml
```

<p><strong>Stora Site Design Notes:</strong></p>
<ul>
<li><strong>Fullständig modularitet</strong>Alla nivåer fysiskt separata</li>
<li><strong>Subnet</strong>/13 till /15 per webbplats (baserat på VRF räknas)</li>
<li><strong>Exempel</strong>10.0.0.0/13 (HQ) - 524.286 IPs</li>
</ul>
<hr />
<h2>VRF och L3 Segmentering: Fördelar och komplexitet</h2>
<h3>Fördelar med L3 segmentering med undergränssnitt</h3>
<ol>
<li><strong>Säkerhet Isolering</strong>Trafik mellan VRF måste korsa en brandvägg eller politisk enhet</li>
<li><strong>Blast Radius Innehåll</strong>Kompromissat segment kan inte direkt nå andra VRF</li>
<li><strong>Överensstämmelse gränser</strong>PCI, HIPAA eller OT-nätverk i separata routingdomäner</li>
<li><strong>Trafikteknik</strong>Olika routing politik per VRF</li>
</ol>
<h3>Komplexitetshandel</h3>
<p>När segmenten måste sträcka sig genom flera nivåer lägger varje L3-gräns konfigurationsöverhuvud:</p>

```plantuml
@startuml Multi-VRF Path Through Tiers
skinparam backgroundColor #FEFEFE
title Multi-VRF Traffic Path: Camera to NVR

nwdiag {
    network Camera_Segment {
        address = "VLAN 120\n10.2.36.0/24"
        color = "#FFDAB9"
        description = "VRF: SECURITY"

        Camera [description = "Camera"];
        Access_SW [description = "Access-SW\nSub-int: 10.2.0.40/30"];
    }

    network Access_to_Dist {
        address = "10.2.0.40/30"
        color = "#DDA0DD"
        description = "VRF: SECURITY"

        Access_SW;
        Distribution [description = "Distribution\nSub-int: 10.2.0.24/30"];
    }

    network Dist_to_Core {
        address = "10.2.0.24/30"
        color = "#B0E0E6"
        description = "VRF: SECURITY"

        Distribution;
        Core [description = "Core\nSub-int: 10.2.0.8/30"];
    }

    network Core_to_IntEdge {
        address = "10.2.0.8/30"
        color = "#E6E6FA"
        description = "VRF: SECURITY"

        Core;
        Internal_Edge [description = "Internal-Edge\nSub-int: 10.2.0.0/30"];
    }

    network IntEdge_to_FW {
        address = "10.2.0.0/30"
        color = "#FFE4E1"
        description = "VRF: SECURITY"

        Internal_Edge;
        Firewall [description = "Firewall\nInter-VRF Policy"];
    }

    network DC_Path {
        address = "VXLAN/EVPN"
        color = "#87CEEB"
        description = "Datacenter Fabric"

        Firewall;
        Border_Leaf [description = "Border-Leaf"];
        Spine [description = "Spine"];
        Leaf [description = "Leaf"];
        NVR [description = "NVR"];
    }
}
@enduml
```

<p><strong>Konfiguration overhead:</strong></p>
<ul>
<li>5 undergränssnitt per VRF per väg</li>
<li>4 VRFs × 5 sub-ints = 20 undergränssnitt per switch</li>
<li>Routing Protocol Adjacencies i varje VRF</li>
<li>Route-leaking eller brandväggsregler för inter-VRF-trafik</li>
</ul>
<h3>Mitigationsstrategier</h3>
<ol>
<li><strong>Begränsa VRF räknat</strong>Endast skapa VRF för äkta isoleringskrav</li>
<li><strong>Centralisera inter-VRF routing</strong>Single firewall policy point vs. distribuerad</li>
<li><strong>Använd VXLAN/EVPN</strong>Overlay minskar fysisk sub-interface sprawl</li>
<li><strong>Automatisera tillhandahållande</strong>Mallar säkerställer konsekvent konfiguration</li>
<li><strong>Dokumentera mönstret</strong>När du väl har lärt dig är mönster snabbare än uppslag</li>
</ol>
<hr />
<h2>Sammanfattning: Bygga ett skalbart nätverksmönster</h2>
<p>Målet med modulär nätverksdesign är att skapa en<strong>repeterbart mönster</strong>detta möjliggör:</p>
<p>Scale | Platser | Mönster |
|--------------------------
Små | 10 000 + | kollapsade UTM + singel switch, /24 per webbplats |
| Medium | 1000 + | Edge + MCLAG distribution + åtkomst, /21 per webbplats |
Stor | 100 + | Full modulär (Edge, Internal Edge, Core, Distribution varianter, DC-tyg), /13-/15 per webbplats |</p>
<h3>Key Takeaways</h3>
<ol>
<li><strong>Moduler skapar gränser</strong>Varje modul har ett definierat syfte och gränssnitt</li>
<li><strong>Mönster möjliggör skala</strong>Samma design på varje webbplats minskar utbildning och fel</li>
<li><strong>VRF tillhandahåller isolering</strong>Men lägg till konfigurationskomplexitet vid varje nivå</li>
<li><strong>Subnet scheman materia</strong>Förutsägbar adressering minskar kognitiv belastning</li>
<li><strong>Distribution varierar efter behov</strong>L3 intill, MCLAG/LACP, eller ryggrad/blad</li>
<li><strong>Rätt storlek för webbplatsen</strong>Don't over-engineer små webbplatser</li>
</ol>
<p>Genom att etablera dessa mönster och tillämpa dem konsekvent kan organisationer bygga nätverk som skala från ett enda kontor till ett globalt företag - allt samtidigt som man bibehåller operativ enkelhet och säkerhetsställning.</p>
<hr />
<p><em>Artikel version 2.0 | Publicerad 2026-02-02 | Uppdaterad med PlantUML nwdiag diagram</em></p>
