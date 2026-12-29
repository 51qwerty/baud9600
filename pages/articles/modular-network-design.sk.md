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

<h1>Modular Network Design: Scalable Architecture Framework</h1>
<h2>Úvod do návrhu modulárnej siete</h2>
<p>Modulárnosť siete je prax navrhovania sietí ako prepojených, účelovo postavených segmentov, a nie monolitických štruktúr. Každý modul slúži špecifickej funkcii, má vymedzené hranice a pripája sa k priľahlým modulom prostredníctvom dobre zrozumiteľných rozhraní. Tento prístup transformuje návrh siete z umenia do opakovateľnej inžinierskej disciplíny.</p>
<p>Moc modularity spočíva v jej schopnosti tvoriť<strong>predvídateľné modely</strong>ktoré možno dôsledne uplatňovať v celej infraštruktúre organizácie bez ohľadu na to, či ide o desaťtisíce malých lokalít, tisíce stredných lokalít alebo stovky veľkých podnikových táborov.</p>
<h2>Prečo je modularita dôležitá</h2>
<h3>Výhody vo všetkých sieťových mierkach</h3>
<p>| Benefit | Small Sites | Medium Sites | Large Sites |
- - - - -
|<strong>Zjednodušené riešenie problémov</strong>| Single engineer can understand entire topology | Teams can specialize by module | Clear escalation paths between module owners |
|<strong>Predvídateľný rozsah</strong>| Add modules as needed | Clone proven patterns | Extend without redesign |
|<strong>Konzistentná bezpečnosť</strong>| Same policies everywhere | Uniform compliance posture | Auditable boundaries |
|<strong>Prevádzková efektívnosť</strong>| Template-based deployment | Automated provisioning | Standardized change management |
|<strong>Kontrola nákladov</strong>| Right-size each module | Bulk purchasing by module type | Lifecycle management by tier |</p>
<h3>Náročnosť</h3>
<p>Organizácie zriedka zostávajú statické. Modulárna konštrukcia musí obsahovať:</p>
<ul>
<li><strong>10 000 + malé lokality</strong>: pobočky, maloobchodné miesta, vzdialené zariadenia</li>
<li><strong>1000 + stredné lokality</strong>: Regionálne kancelárie, distribučné centrá, výrobné zariadenia</li>
<li><strong>100 + veľké lokality</strong>: Sídlo, dátové centrá, hlavné areály</li>
</ul>
<p>Bez modulárnosti sa každé miesto stáva jedinečnou snehovou vločkou, ktorá si vyžaduje vlastnú dokumentáciu, odborný výcvik a jednorazové riešenie problémov. S modulárnosťou, inžinier, ktorý chápe vzor môže účinne pracovať na každom mieste.</p>
<hr />
<h2>Moduly základnej siete</h2>
<h3>Modul 1: Segment internetového okraja</h3>
<p>Internet Edge je miesto, kde sa vaša organizácia stretáva s vonkajším svetom. Tento modul obsahuje:</p>
<ul>
<li><strong>WAN/Internetové obvody</strong>(MPLS, DIA, širokopásmové pripojenie, LTE/5G)</li>
<li><strong>Routery okrajov</strong>(BGP peering, ukončenie WAN)</li>
<li><strong>Firewally</strong>(štátna inšpekcia, NAT, ukončenie VPN)</li>
<li><strong>VLAN segmentácia</strong>pre funkčné oddelenie</li>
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

<p><strong>Hlavné princípy návrhu:</strong></p>
<ul>
<li>Redundantné obvody od rôznych poskytovateľov</li>
<li>Firewall vysoko dostupné páry</li>
<li>Jasné hranice VLAN medzi dôveryhodnými zónami</li>
<li>L3 prepojenia medzi bodom a bodom medzi routerom a firewallom</li>
</ul>
<hr />
<h3>Modul 2: Vnútorný okraj / DMZ Úroveň</h3>
<p>Interný okraj pre stredné a veľké lokality poskytuje súhrnnú vrstvu pre služby, ktoré vyžadujú kontrolované vystavenie alebo slúžia ako prechodové body medzi bezpečnostnými zónami.</p>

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

<p><strong>Služby Typicky na vnútornej hrane:</strong></p>
<ul>
<li>Bezdrôtové LAN ovládače (WLC)</li>
<li>Webové proxy a obsahové filtre</li>
<li>Koncentrátory VPN</li>
<li>Infraštruktúra DNS/DHCP</li>
<li>Navíjače</li>
<li>Skokové servery</li>
</ul>
<hr />
<h3>Modul 3: Hlavná vrstva</h3>
<p>Jadro je vysokorýchlostná chrbtica, ktorá prepája všetky ostatné moduly. Malo by sa optimalizovať pre:</p>
<ul>
<li>Maximálna priepustnosť</li>
<li>Minimálna latencia</li>
<li>Vysoká dostupnosť</li>
<li>Jednoduché, rýchle presmerovanie</li>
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

<p><strong>Základné princípy návrhu:</strong></p>
<ul>
<li>Žiadne priamo pripojené koncové zariadenia</li>
<li>L3 trasovanie medzi spínačmi jadra (žiadna zostava)</li>
<li>Rovnomerný multipat (ECMP) pre rozloženie zaťaženia</li>
<li>Protokoly rýchlej konvergencie</li>
</ul>
<hr />
<h3>Modul 4: Rozdeľovacia vrstva</h3>
<p>Zlúčenia distribučných vrstiev Access prepína a presadzuje politiku. To je miesto, kde výber návrhu siete majú najviac variácie na základe požiadaviek lokality.</p>
<hr />
<h2>Distribučné zmeny úrovne</h2>
<h3>Variácia 1: L3 adjacent (Routed Access)</h3>
<p>V tomto dizajne sú rozvody a prístupové vrstvy<strong>L3 susediace</strong>Každý prístupový spínač má svoj vlastný IP podsieť a trasy priamo k distribúcii.</p>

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

<p><strong>Príklad rozdelenia subnetu:</strong></p>
<p>| Link | Subnet |
.
| Distribution to Core | 10.x.1.0/30, 10.x.1.4/30 |
| Dist-A to Access-1 | 10.x.2.0/30 |
| Dist-B to Access-1 | 10.x.2.4/30 |
| Access-1 User VLAN | 10.x.32.0/24 |
| Access-2 User VLAN | 10.x.33.0/24 |</p>
<p><strong>Prínosy:</strong></p>
<ul>
<li>Izolácia vysielanej domény pri každom prepínači prístupu</li>
<li>Zjednodušené riešenie problémov (problémy obsiahnuté v podsiete)</li>
<li>Žiadne pretínanie stromov medzi rozdelením a prístupom</li>
<li>Súhrn možný v distribučnej vrstve</li>
</ul>
<p><strong>Úvahy:</strong></p>
<ul>
<li>Vyžaduje prepínače prístupu s možnosťou pripojenia L3</li>
<li>Konfigurácia DHCP relé na každom prepínači prístupu</li>
<li>Zložité riadenie IP adresy</li>
</ul>
<hr />
<h3>Zmena 2: MCLAG s LAKT Trunks</h3>
<p>Tento dizajn používa<strong>Multi-Chassis Link Agregácia (MCLAG)</strong>pri distribúcii<strong>Dlhopisy LACP</strong>na prístup k vypínačom, ktoré nesú káblové VLAN.</p>
<blockquote>
<p><strong>Názvoslovie</strong>: Cisco nazýva tento vPC (Virtual Port Channel), Arista používa MLAG, Juniper používa MC-LAG, a HPE / Aruba používa VSX. Funkčné správanie je podobné medzi dodávateľmi.</p>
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

<p><strong>Umiestnenie SVI (VRRP VIP na distribučnom páre):</strong></p>
<ul>
<li>VLAN 100: 10.x.32.1/24</li>
<li>VLAN 110: 10.x.64.1/24</li>
<li>VLAN 120: 10.x.96.1/24</li>
</ul>
<p><strong>Nastavenie VLAN Trunk:</strong></p>
<p>| Port-Channel | VLANs | Destination |
|--------------|-------|-------------|
100 110 120
| Po2 (MCLAG) | 100,110,120,130 | Access-2 |
| Po3 (MCLAG) | 100,110 | Access-3 |
| Native VLAN | 999 (unused) | — |</p>
<p><strong>Dávky MCLAG:</strong></p>
<ul>
<li>Aktívne presmerovanie (použité obe uplinky)</li>
<li>Sekundárne zlyhanie</li>
<li>Jednotný logický prepínač z hľadiska prístupu</li>
<li>Bez blokovania stromov</li>
</ul>
<p><strong>Úvahy:</strong></p>
<ul>
<li>VLAN stierajú viac spínačov (väčšie vysielacie domény)</li>
<li>MCLAG peer-link sa môže stať prekážkou</li>
<li>STP je stále potrebné ako slučka prevencia zálohy</li>
</ul>
<hr />
<h3>Variácia 3: Border Leaf for Spine/Leaf Datacenter</h3>
<p>V prostredí dátových centier sa distribučná vrstva stáva<strong>Hraničný list</strong>prepojenie chrbtice a listovej tkaniny so zvyškom siete podnikov.</p>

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

<p><strong>Datacenter Fabric Details:</strong></p>
<p>| Component | Function |
. . . . . . . . . . . . . 
|<strong>Podklad</strong>| eBGP (ASN per switch) or OSPF |
|<strong>Prekrytie</strong>VXLAN s EVPN riadiacou rovinou
|<strong>Hraničný list</strong>| VXLAN-to-VLAN gateway, External routes, Inter-VRF routing |
|<strong>Listové práce</strong>| Compute, Storage, Voice/UC, Infrastructure |</p>
<p><strong>Prínosy:</strong></p>
<ul>
<li>Masívna horizontálna stupnica (v prípade potreby pridať páry listov)</li>
<li>Architektúra neblokujúcich látok</li>
<li>Multi-tenance prostredníctvom VRF/VNI</li>
<li>Optimálne východo-západné dopravné vzory</li>
</ul>
<p><strong>Úvahy:</strong></p>
<ul>
<li>Operačná zložitosť VXLAN/EVPN</li>
<li>Potrebné odborné zručnosti</li>
<li>Vyššie náklady na vybavenie</li>
</ul>
<hr />
<h2>Modul 5: Prístupová vrstva</h2>
<p>Prístupová vrstva je tam, kde sa koncové zariadenia pripájajú. Bez ohľadu na topológiu distribúcie, prístupové prepínače poskytujú:</p>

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

<p><strong>Prístup vrstvová bezpečnosť funkcie:</strong></p>
<ul>
<li>802.1X / MAB autentifikácia</li>
<li>Dynamické pridelenie VLAN</li>
<li>Bezpečnosť prístavov</li>
<li>DHCP snorenie</li>
<li>Dynamická kontrola ARP</li>
<li>IP zdrojová stráž</li>
</ul>
<hr />
<h2>Úplná modulárna topológia</h2>
<p>Tu je spôsob, akým sa všetky moduly pripájajú k vytvoreniu kompletnej podnikovej siete:</p>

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
<h2>Stratégia riešenia IP s izoláciou VRF</h2>
<h3>Výzva multisegmentového, multi-VRF dizajnu</h3>
<p>Ak siete rastú tak, že zahŕňajú viaceré bezpečnostné zóny, obchodné jednotky alebo hranice súladu,<strong>VRF (Virtual Routing and Forwarding)</strong>zabezpečuje izoláciu traťových stolov. Rozšírenie VRF prostredníctvom viacerých úrovní však zvyšuje zložitosť:</p>
<ul>
<li>Každý L3 hop vyžaduje tranzitnú podsieť</li>
<li>Sub-interface znásobujú zložitosť konfigurácie</li>
<li>Odstraňovanie problémov zahŕňa viac tabuliek smerovania</li>
<li>Dokumentácia musí sledovať členstvo VRF na každej úrovni</li>
</ul>
<h3>Subnet Schema Stratégia</h3>
<p>Dobre navrhnutá schéma podsiete robí obrazce rozpoznateľné, znižuje kognitívne zaťaženie a konfiguráciu chýb.</p>
<h4>Príklad: Veľké výrobné miesto (10.0.0.0/13)</h4>
<p><strong>Pridelenie lokality:</strong>10.0.0/13 (Výrobná lokalita Alpha) - 524,286 použiteľných hostiteľov</p>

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

<p><strong>Tranzitný segment Detail (10.0.0./23 - 510 použiteľných IP):</strong></p>
<p>Description
|--------|------------------|
10, 0. 0. 0/ 30 
10, 0. 04/ 30 
| 10.0.0.8/30 | Internal-Edge-A → Core-A |
| 10.0.0.12/30 | Internal-Edge-A → Core-B |
| 10.0.0.16/30 | Internal-Edge-B → Core-A |
| 10.0.0.20/30 | Internal-Edge-B → Core-B |
| 10.0.0.24/30 | Core-A → Distribution-A |
| 10.0.0.28/30 | Core-A → Distribution-B |
10,0.32/30
10,0.36/30
10,0.0.40/30
10,0.04/30 
| ... | (Pattern continues) |</p>
<blockquote>
<p><strong>Poznámka:</strong>31 subnety (RFC 3021) možno použiť aj na odkazy od bodu k bodu, ktoré chránia adresný priestor.</p>
</blockquote>
<h3>Vzor uznania</h3>
<p>Ak sú modely podsiete konzistentné v rámci VRF:</p>
<p>| What You Know | What You Can Infer |
|---------------|-------------------|
| Transit link in Corporate uses 10.0.0.40/30 | Guest equivalent is 10.1.0.40/30 |
| Access-SW-5 users are on 10.0.36.0/24 | Security cameras on same switch are 10.2.36.0/24 |
| Site Alpha is 10.0.0.0/13 | Site Beta could be 10.8.0.0/13 |</p>
<p>To umožňuje inžinierom:</p>
<ul>
<li>Predpovedať IP adresy bez konzultácie dokumentácie</li>
<li>Okamžite rozpoznajte nesprávne konfigurované subnety</li>
<li>Vytvoriť automatické šablóny, ktoré fungujú cez VRF</li>
<li>Vlak nový personál na vzor, nie memorovanie</li>
</ul>
<hr />
<h2>Šablóny veľkosti lokality</h2>
<h3>Šablóna malej lokality (Branch Office)</h3>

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

<p><strong>Poznámky k dizajnu malej lokality:</strong></p>
<ul>
<li><strong>Zrútený dizajn</strong>: Všetky funkcie v minimálnom hardvéri</li>
<li><strong>Podnet</strong>: /24 alebo /23 na miesto</li>
<li><strong>Príklad</strong>: 10.100.1.0/24 (Site 001)</li>
</ul>
<h3>Stredná šablóna lokality (Regionálny úrad)</h3>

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

<p><strong>Poznámky k strednému dizajnu lokality:</strong></p>
<ul>
<li><strong>Čiastočná modularita</strong>: Rozdielna hrana a prístupové úrovne</li>
<li><strong>Podnet</strong>: /21 na miesto (2,046 IP)</li>
<li><strong>Príklad</strong>: 10.50.0.0/21 (Ste 050)</li>
</ul>
<h3>Šablóna veľkej lokality (ústredie/Campus)</h3>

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

<p><strong>Poznámky k dizajnu veľkých stránok:</strong></p>
<ul>
<li><strong>Úplná modularita</strong>: Všetky úrovne fyzicky oddelené</li>
<li><strong>Podnet</strong>: /13 až /15 na miesto (na základe počtu VRF)</li>
<li><strong>Príklad</strong>: 10,0.0/13 (HQ) - 524,286 IP</li>
</ul>
<hr />
<h2>Segmentácia VRF a L3: výhody a zložitosť</h2>
<h3>Výhody segmentácie L3 so subrozhraniami</h3>
<ol>
<li><strong>Bezpečnostná izolácia</strong>: Premávka medzi VRF musí prejsť firewallom alebo politickým zariadením</li>
<li><strong>Zachovanie rádia</strong>: Kompromisný segment sa nemôže priamo dostať k iným VRF</li>
<li><strong>Hranice zhody</strong>: PCI, HIPAA alebo OT siete v samostatných smerovacích oblastiach</li>
<li><strong>Dopravné inžinierstvo</strong>: Rôzne politiky smerovania na VRF</li>
</ol>
<h3>Zložitosť kompromis</h3>
<p>Ak sa segmenty musia rozšíriť cez viaceré úrovne, každá hranica L3 pridáva konfiguráciu nad hlavou:</p>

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

<p><strong>Nadstavec konfigurácie:</strong></p>
<ul>
<li>5 podrozhrania na VRF na trasu</li>
<li>4 VRF × 5 podints = 20 podrozhrania na prepínač</li>
<li>Pobočky v každom VRF</li>
<li>Pravidlá pre prejazd medzi VRF</li>
</ul>
<h3>Stratégie zmierňovania</h3>
<ol>
<li><strong>Limitný počet VRF</strong>: Len vytvoriť VRF pre skutočné požiadavky izolácie</li>
<li><strong>Centralizovať inter-VRF smerovanie</strong>: Jednotný firewall policy point vs. distribuovaný</li>
<li><strong>Použiť VXLAN/EVPN</strong>: Prekrytie znižuje fyzické rozširovanie podrozhrania</li>
<li><strong>Automatické zabezpečenie</strong>: Šablóny zabezpečujú konzistentnú konfiguráciu</li>
<li><strong>Zdokumentujte vzor</strong>: Akonáhle sa naučil, vzory sú rýchlejšie ako vyhľadávanie</li>
</ol>
<hr />
<h2>Zhrnutie: Vybudovanie modelu Scalable Network</h2>
<p>Cieľom modulárneho návrhu siete je vytvoriť<strong>opakovaný vzor</strong>ktoré umožňuje:</p>
<p>| Scale | Sites | Pattern |
. . . . . . . . . . . 
| Small | 10,000+ | Collapsed UTM + single switch, /24 per site |
| Medium | 1,000+ | Edge + MCLAG distribution + access, /21 per site |
| Large | 100+ | Full modular (Edge, Internal Edge, Core, Distribution variants, DC fabric), /13-/15 per site |</p>
<h3>Kľúče</h3>
<ol>
<li><strong>Moduly vytvárajú hranice</strong>: Každý modul má definovaný účel a rozhranie</li>
<li><strong>Vzory umožňujú stupnicu</strong>: Rovnaký dizajn na každom mieste znižuje školenia a chyby</li>
<li><strong>VRF zabezpečujú izoláciu</strong>: Ale pridať konfiguráciu zložitosť na každej úrovni</li>
<li><strong>Podnetové schémy hmoty</strong>: Predvídateľné riešenie znižuje kognitívne zaťaženie</li>
<li><strong>Distribúcia sa líši podľa potreby</strong>: priľahlé L3, MCLAG/LACP alebo chrbtica/list</li>
<li><strong>Pravá veľkosť stránky</strong>: Don't over-inžinier malé stránky</li>
</ol>
<p>Zavedením týchto vzorcov a ich dôsledným uplatňovaním môžu organizácie budovať siete, ktoré siahajú od jedinej pobočky až po globálny podnik a zároveň zachovávajú jednoduchosť prevádzky a bezpečnostné postavenie.</p>
<hr />
<p><em>Článok verzia 2.0 </em></p>
