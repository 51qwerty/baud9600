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
<pre><code class="language-plantuml">@startuml Internet Edge Module
!define ICONURL https://raw.githubusercontent.com/Roemer/plantuml-office/master/office2014
skinparam backgroundColor #FEFEFE
skinparam handwritten false

nwdiag {
    internet [shape = cloud, description = &quot;Internet&quot;];

    network ISP_Transit {
        address = &quot;VLAN 10-12&quot;
        color = &quot;#FFE4E1&quot;
        description = &quot;ISP/MPLS Transit&quot;

        internet;
        ISP_A [description = &quot;ISP-A\nCircuit&quot;];
        ISP_B [description = &quot;ISP-B\nCircuit&quot;];
        MPLS [description = &quot;MPLS\nCircuit&quot;];
    }

    network Edge_Router_Segment {
        address = &quot;VLAN 10,11,12&quot;
        color = &quot;#E6E6FA&quot;
        description = &quot;Edge Router Aggregation&quot;

        ISP_A;
        ISP_B;
        MPLS;
        Edge_Router [description = &quot;Edge Router\n(BGP Peering)&quot;];
    }

    network FW_Outside {
        address = &quot;VLAN 100&quot;
        color = &quot;#FFFACD&quot;
        description = &quot;Firewall Outside&quot;

        Edge_Router;
        FW_Primary [description = &quot;Firewall\nPrimary&quot;];
        FW_Secondary [description = &quot;Firewall\nSecondary&quot;];
    }

    network FW_HA_Sync {
        address = &quot;VLAN 101&quot;
        color = &quot;#F0FFF0&quot;
        description = &quot;HA Sync Link&quot;

        FW_Primary;
        FW_Secondary;
    }

    network FW_Inside {
        address = &quot;VLAN 102&quot;
        color = &quot;#E0FFFF&quot;
        description = &quot;To Internal Edge&quot;

        FW_Primary;
        FW_Secondary;
    }
}
@enduml
</code></pre>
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
<pre><code class="language-plantuml">@startuml Internal Edge Module
skinparam backgroundColor #FEFEFE

nwdiag {
    network From_Internet_Edge {
        address = &quot;VLAN 102&quot;
        color = &quot;#E0FFFF&quot;
        description = &quot;From Firewall Inside&quot;

        IntEdge_A [description = &quot;Internal Edge\nSwitch A&quot;];
        IntEdge_B [description = &quot;Internal Edge\nSwitch B&quot;];
    }

    network MCLAG_Peer {
        address = &quot;Peer-Link&quot;
        color = &quot;#DDA0DD&quot;
        description = &quot;MCLAG/vPC Peer&quot;

        IntEdge_A;
        IntEdge_B;
    }

    network WLC_Mgmt {
        address = &quot;VLAN 200 - 10.x.200.0/24&quot;
        color = &quot;#FFE4B5&quot;
        description = &quot;WLC Management&quot;

        IntEdge_A;
        IntEdge_B;
        WLC [description = &quot;Wireless LAN\nController&quot;];
    }

    network Proxy_Farm {
        address = &quot;VLAN 201 - 10.x.201.0/24&quot;
        color = &quot;#FFDAB9&quot;
        description = &quot;Proxy Services&quot;

        IntEdge_A;
        IntEdge_B;
        Proxy [description = &quot;Web Proxy\nServers&quot;];
    }

    network VPN_Services {
        address = &quot;VLAN 202 - 10.x.202.0/24&quot;
        color = &quot;#E6E6FA&quot;
        description = &quot;VPN Termination&quot;

        IntEdge_A;
        IntEdge_B;
        VPN [description = &quot;VPN\nConcentrator&quot;];
    }

    network Infrastructure {
        address = &quot;VLAN 204 - 10.x.204.0/24&quot;
        color = &quot;#F0FFF0&quot;
        description = &quot;Infrastructure Services&quot;

        IntEdge_A;
        IntEdge_B;
        DNS_DHCP [description = &quot;DNS/DHCP\nServers&quot;];
    }

    network To_Core {
        address = &quot;VLAN 205&quot;
        color = &quot;#B0E0E6&quot;
        description = &quot;Core Transit&quot;

        IntEdge_A;
        IntEdge_B;
    }
}
@enduml
</code></pre>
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
<pre><code class="language-plantuml">@startuml Core Module
skinparam backgroundColor #FEFEFE

nwdiag {
    network From_Internal_Edge {
        address = &quot;L3 Routed&quot;
        color = &quot;#B0E0E6&quot;
        description = &quot;From Internal Edge&quot;

        Core_A [description = &quot;Core Switch A\n100G Backbone&quot;];
        Core_B [description = &quot;Core Switch B\n100G Backbone&quot;];
    }

    network Core_Interconnect {
        address = &quot;100G+ ISL&quot;
        color = &quot;#FFB6C1&quot;
        description = &quot;High-Speed Interconnect\nOSPF/IS-IS/BGP&quot;

        Core_A;
        Core_B;
    }

    network To_Distribution_1 {
        address = &quot;L3 P2P&quot;
        color = &quot;#98FB98&quot;
        description = &quot;Building A&quot;

        Core_A;
        Core_B;
        Dist_1 [description = &quot;Distribution 1\n(L3 Adjacent)&quot;];
    }

    network To_Distribution_2 {
        address = &quot;L3 P2P&quot;
        color = &quot;#DDA0DD&quot;
        description = &quot;Building B&quot;

        Core_A;
        Core_B;
        Dist_2 [description = &quot;Distribution 2\n(MCLAG)&quot;];
    }

    network To_Distribution_3 {
        address = &quot;L3 P2P&quot;
        color = &quot;#FFDAB9&quot;
        description = &quot;Building C&quot;

        Core_A;
        Core_B;
        Dist_3 [description = &quot;Distribution 3\n(MCLAG)&quot;];
    }

    network To_DC_Border {
        address = &quot;L3 Routed&quot;
        color = &quot;#87CEEB&quot;
        description = &quot;Datacenter&quot;

        Core_A;
        Core_B;
        Border_Leaf [description = &quot;Border Leaf\n(DC Fabric)&quot;];
    }
}
@enduml
</code></pre>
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
<pre><code class="language-plantuml">@startuml Distribution Variation 1 - L3 Adjacent
skinparam backgroundColor #FEFEFE

nwdiag {
    network From_Core {
        address = &quot;L3 ECMP&quot;
        color = &quot;#B0E0E6&quot;
        description = &quot;From Core Layer&quot;

        Dist_A [description = &quot;Distribution A\n(L3 Router)&quot;];
        Dist_B [description = &quot;Distribution B\n(L3 Router)&quot;];
    }

    network Dist_iBGP {
        address = &quot;iBGP Peering&quot;
        color = &quot;#DDA0DD&quot;
        description = &quot;ECMP/iBGP&quot;

        Dist_A;
        Dist_B;
    }

    network P2P_Access_1 {
        address = &quot;10.x.2.0/30&quot;
        color = &quot;#98FB98&quot;
        description = &quot;L3 Point-to-Point&quot;

        Dist_A;
        Dist_B;
        Access_1 [description = &quot;Access SW-1\n(L3 Gateway)&quot;];
    }

    network P2P_Access_2 {
        address = &quot;10.x.2.8/30&quot;
        color = &quot;#FFE4B5&quot;
        description = &quot;L3 Point-to-Point&quot;

        Dist_A;
        Dist_B;
        Access_2 [description = &quot;Access SW-2\n(L3 Gateway)&quot;];
    }

    network P2P_Access_3 {
        address = &quot;10.x.2.16/30&quot;
        color = &quot;#FFDAB9&quot;
        description = &quot;L3 Point-to-Point&quot;

        Dist_A;
        Dist_B;
        Access_3 [description = &quot;Access SW-3\n(L3 Gateway)&quot;];
    }

    network User_VLAN_1 {
        address = &quot;10.x.32.0/24&quot;
        color = &quot;#F0FFF0&quot;
        description = &quot;Users - SW1&quot;

        Access_1;
        Laptop_1 [description = &quot;Laptops&quot;];
        Phone_1 [description = &quot;Phones&quot;];
    }

    network User_VLAN_2 {
        address = &quot;10.x.33.0/24&quot;
        color = &quot;#FFF0F5&quot;
        description = &quot;Users - SW2&quot;

        Access_2;
        Laptop_2 [description = &quot;Laptops&quot;];
        Camera_2 [description = &quot;Cameras&quot;];
    }

    network User_VLAN_3 {
        address = &quot;10.x.34.0/24&quot;
        color = &quot;#F5FFFA&quot;
        description = &quot;Users - SW3&quot;

        Access_3;
        Laptop_3 [description = &quot;Workstations&quot;];
        Camera_3 [description = &quot;Cameras&quot;];
    }
}
@enduml
</code></pre>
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
<pre><code class="language-plantuml">@startuml Distribution Variation 2 - MCLAG
skinparam backgroundColor #FEFEFE

nwdiag {
    network From_Core {
        address = &quot;L3 Routed Uplinks&quot;
        color = &quot;#B0E0E6&quot;
        description = &quot;From Core Layer&quot;

        Dist_A [description = &quot;Distribution A\n(MCLAG Member)&quot;];
        Dist_B [description = &quot;Distribution B\n(MCLAG Member)&quot;];
    }

    network MCLAG_Peer_Link {
        address = &quot;Peer-Link&quot;
        color = &quot;#FFB6C1&quot;
        description = &quot;MCLAG/vPC Peer-Link&quot;

        Dist_A;
        Dist_B;
    }

    network LACP_To_Access {
        address = &quot;Po1 - LACP Trunk&quot;
        color = &quot;#DDA0DD&quot;
        description = &quot;VLANs 100,110,120 Trunked&quot;

        Dist_A;
        Dist_B;
        Access_1 [description = &quot;Access SW-1\n(L2 Switch)&quot;];
    }

    network Data_VLAN {
        address = &quot;VLAN 100 - 10.x.32.0/24&quot;
        color = &quot;#98FB98&quot;
        description = &quot;Data VLAN&quot;

        Access_1;
        Laptops [description = &quot;Laptops\nWorkstations&quot;];
    }

    network Voice_VLAN {
        address = &quot;VLAN 110 - 10.x.64.0/24&quot;
        color = &quot;#FFE4B5&quot;
        description = &quot;Voice VLAN&quot;

        Access_1;
        Phones [description = &quot;IP Phones&quot;];
    }

    network Security_VLAN {
        address = &quot;VLAN 120 - 10.x.96.0/24&quot;
        color = &quot;#FFDAB9&quot;
        description = &quot;Security VLAN&quot;

        Access_1;
        Cameras [description = &quot;Cameras\nBadge Readers&quot;];
    }
}
@enduml
</code></pre>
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
<pre><code class="language-plantuml">@startuml Distribution Variation 3 - Border Leaf Datacenter
skinparam backgroundColor #FEFEFE

nwdiag {
    network Enterprise_Core {
        address = &quot;L3 Routed (eBGP/OSPF)&quot;
        color = &quot;#B0E0E6&quot;
        description = &quot;From Enterprise Core&quot;

        Border_A [description = &quot;Border Leaf A\nVXLAN Gateway&quot;];
        Border_B [description = &quot;Border Leaf B\nVXLAN Gateway&quot;];
    }

    network Border_EVPN {
        address = &quot;VXLAN EVPN&quot;
        color = &quot;#DDA0DD&quot;
        description = &quot;EVPN Type-5 Routes&quot;

        Border_A;
        Border_B;
        Spine_1 [description = &quot;Spine 1&quot;];
        Spine_2 [description = &quot;Spine 2&quot;];
    }

    network Spine_Fabric {
        address = &quot;eBGP Underlay&quot;
        color = &quot;#FFB6C1&quot;
        description = &quot;Spine Layer&quot;

        Spine_1;
        Spine_2;
    }

    network Leaf_Tier_1 {
        address = &quot;VTEP&quot;
        color = &quot;#98FB98&quot;
        description = &quot;Compute Rack 1&quot;

        Spine_1;
        Spine_2;
        Leaf_1 [description = &quot;Leaf 1&quot;];
        Leaf_2 [description = &quot;Leaf 2&quot;];
    }

    network Leaf_Tier_2 {
        address = &quot;VTEP&quot;
        color = &quot;#FFE4B5&quot;
        description = &quot;Storage/Services&quot;

        Spine_1;
        Spine_2;
        Leaf_3 [description = &quot;Leaf 3&quot;];
        Leaf_4 [description = &quot;Leaf 4&quot;];
    }

    network Server_Rack_1 {
        address = &quot;VNI 10001&quot;
        color = &quot;#F0FFF0&quot;
        description = &quot;Compute Servers&quot;

        Leaf_1;
        Leaf_2;
        Servers_1 [description = &quot;Rack Servers\nVMs/Containers&quot;];
    }

    network Storage_Network {
        address = &quot;VNI 10002&quot;
        color = &quot;#FFDAB9&quot;
        description = &quot;Storage Arrays&quot;

        Leaf_3;
        Storage [description = &quot;SAN/NAS\nStorage&quot;];
    }

    network Voice_Services {
        address = &quot;VNI 10003&quot;
        color = &quot;#E6E6FA&quot;
        description = &quot;UC Systems&quot;

        Leaf_4;
        PBX [description = &quot;PBX/UC\nSystems&quot;];
    }
}
@enduml
</code></pre>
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
<pre><code class="language-plantuml">@startuml Access Layer Module
skinparam backgroundColor #FEFEFE

nwdiag {
    network Distribution_Uplink {
        address = &quot;L3 or LACP Trunk&quot;
        color = &quot;#B0E0E6&quot;
        description = &quot;Uplinks to Distribution&quot;

        Access_SW [description = &quot;48-Port Access Switch\nPoE+ Capable&quot;];
    }

    network Data_VLAN {
        address = &quot;VLAN 100 - Ports 1-8, 25-32&quot;
        color = &quot;#98FB98&quot;
        description = &quot;Data VLAN&quot;

        Access_SW;
        Laptops [description = &quot;Laptops\nWorkstations&quot;];
    }

    network Voice_VLAN {
        address = &quot;VLAN 110 - Ports 9-16&quot;
        color = &quot;#FFE4B5&quot;
        description = &quot;Voice VLAN&quot;

        Access_SW;
        Phones [description = &quot;IP Phones&quot;];
    }

    network Camera_VLAN {
        address = &quot;VLAN 120 - Ports 17-24&quot;
        color = &quot;#FFDAB9&quot;
        description = &quot;Security VLAN&quot;

        Access_SW;
        Cameras [description = &quot;IP Cameras&quot;];
    }

    network Wireless_VLAN {
        address = &quot;VLAN 130 - Ports 33-40&quot;
        color = &quot;#DDA0DD&quot;
        description = &quot;Wireless AP VLAN&quot;

        Access_SW;
        APs [description = &quot;Wireless APs&quot;];
    }

    network Mgmt_VLAN {
        address = &quot;VLAN 999 - Ports 41-44&quot;
        color = &quot;#F0FFF0&quot;
        description = &quot;Management VLAN&quot;

        Access_SW;
    }
}
@enduml
</code></pre>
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
<pre><code class="language-plantuml">@startuml Complete Modular Network Topology
skinparam backgroundColor #FEFEFE
title Complete Enterprise Modular Network

nwdiag {
    internet [shape = cloud, description = &quot;Internet/WAN&quot;];

    network Internet_Edge {
        address = &quot;Module 1&quot;
        color = &quot;#FFE4E1&quot;
        description = &quot;INTERNET EDGE MODULE&quot;

        internet;
        ISP_A [description = &quot;ISP-A&quot;];
        ISP_B [description = &quot;ISP-B&quot;];
        MPLS [description = &quot;MPLS&quot;];
        Edge_RTR [description = &quot;Edge Router&quot;];
        FW_A [description = &quot;FW-A&quot;];
        FW_B [description = &quot;FW-B&quot;];
    }

    network Internal_Edge {
        address = &quot;Module 2&quot;
        color = &quot;#E6E6FA&quot;
        description = &quot;INTERNAL EDGE / DMZ MODULE&quot;

        FW_A;
        FW_B;
        IntEdge_A [description = &quot;IntEdge-A&quot;];
        IntEdge_B [description = &quot;IntEdge-B&quot;];
        WLC [description = &quot;WLC&quot;];
        Proxy [description = &quot;Proxy&quot;];
        VPN [description = &quot;VPN&quot;];
        DNS [description = &quot;DNS/DHCP&quot;];
    }

    network Core {
        address = &quot;Module 3&quot;
        color = &quot;#B0E0E6&quot;
        description = &quot;CORE MODULE&quot;

        IntEdge_A;
        IntEdge_B;
        Core_A [description = &quot;Core-A&quot;];
        Core_B [description = &quot;Core-B&quot;];
    }

    network Distribution_L3 {
        address = &quot;Variation 1&quot;
        color = &quot;#98FB98&quot;
        description = &quot;DIST - L3 Adjacent\n(Building A)&quot;

        Core_A;
        Core_B;
        Dist_1A [description = &quot;Dist-1A&quot;];
        Dist_1B [description = &quot;Dist-1B&quot;];
        Access_L3 [description = &quot;Access\n(L3)&quot;];
    }

    network Distribution_MCLAG {
        address = &quot;Variation 2&quot;
        color = &quot;#DDA0DD&quot;
        description = &quot;DIST - MCLAG\n(Building B)&quot;

        Core_A;
        Core_B;
        Dist_2A [description = &quot;Dist-2A&quot;];
        Dist_2B [description = &quot;Dist-2B&quot;];
        Access_L2 [description = &quot;Access\n(L2)&quot;];
    }

    network Datacenter {
        address = &quot;Variation 3&quot;
        color = &quot;#FFE4B5&quot;
        description = &quot;DATACENTER\n(Spine/Leaf)&quot;

        Core_A;
        Core_B;
        Border_Leaf [description = &quot;Border\nLeaf&quot;];
        Spine [description = &quot;Spine&quot;];
        Leaf [description = &quot;Leaf&quot;];
        Servers [description = &quot;Servers\nStorage\nPBX&quot;];
    }

    network Campus_Users {
        address = &quot;End Devices&quot;
        color = &quot;#F0FFF0&quot;
        description = &quot;Campus Users&quot;

        Access_L3;
        Access_L2;
        Users [description = &quot;Laptops\nPhones\nCameras&quot;];
    }
}
@enduml
</code></pre>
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
<pre><code class="language-plantuml">@startuml VRF Subnet Schema
skinparam backgroundColor #FEFEFE
title Large Site VRF Allocation Schema (10.0.0.0/13)

nwdiag {
    network Corporate_VRF {
        address = &quot;VRF: CORPORATE\n10.0.0.0/17&quot;
        color = &quot;#98FB98&quot;
        description = &quot;Production Users&quot;

        Corp_Transit [description = &quot;Transit\n10.0.0.0/23&quot;];
        Corp_Users [description = &quot;Users\n10.0.32.0/19&quot;];
        Corp_Voice [description = &quot;Voice\n10.0.64.0/19&quot;];
        Corp_Wireless [description = &quot;Wireless\n10.0.96.0/19&quot;];
        Corp_Server [description = &quot;Servers\n10.0.112.0/20&quot;];
    }

    network Guest_VRF {
        address = &quot;VRF: GUEST\n10.1.0.0/17&quot;
        color = &quot;#FFE4B5&quot;
        description = &quot;Visitor Network&quot;

        Guest_Transit [description = &quot;Transit\n10.1.0.0/23&quot;];
        Guest_Users [description = &quot;Users\n10.1.32.0/19&quot;];
    }

    network Security_VRF {
        address = &quot;VRF: SECURITY\n10.2.0.0/17&quot;
        color = &quot;#FFDAB9&quot;
        description = &quot;Physical Security&quot;

        Sec_Transit [description = &quot;Transit\n10.2.0.0/23&quot;];
        Sec_Camera [description = &quot;Cameras\n10.2.32.0/19&quot;];
        Sec_Badge [description = &quot;Badge Readers\n10.2.64.0/19&quot;];
        Sec_NVR [description = &quot;NVR/VMS\n10.2.96.0/20&quot;];
    }

    network IOT_VRF {
        address = &quot;VRF: IOT\n10.3.0.0/17&quot;
        color = &quot;#E6E6FA&quot;
        description = &quot;Manufacturing OT&quot;

        IOT_Transit [description = &quot;Transit\n10.3.0.0/23&quot;];
        IOT_PLC [description = &quot;PLCs\n10.3.32.0/19&quot;];
        IOT_HMI [description = &quot;HMIs\n10.3.64.0/19&quot;];
        IOT_SCADA [description = &quot;SCADA\n10.3.96.0/20&quot;];
    }
}
@enduml
</code></pre>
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
<pre><code class="language-plantuml">@startuml Small Site Template
skinparam backgroundColor #FEFEFE
title Small Site Template (&lt; 50 users)

nwdiag {
    internet [shape = cloud];

    network WAN {
        color = &quot;#FFE4E1&quot;
        description = &quot;ISP/MPLS Circuit&quot;

        internet;
        UTM [description = &quot;UTM/SD-WAN\nAppliance\n(Router+FW+VPN+WLC)&quot;];
    }

    network LAN {
        address = &quot;10.100.x.0/24&quot;
        color = &quot;#98FB98&quot;
        description = &quot;Single Subnet&quot;

        UTM;
        Access [description = &quot;Access Switch\n(or UTM ports)&quot;];
    }

    network Endpoints {
        color = &quot;#F0FFF0&quot;
        description = &quot;End Devices&quot;

        Access;
        AP [description = &quot;WiFi AP&quot;];
        Users [description = &quot;Users&quot;];
        Phones [description = &quot;Phones&quot;];
    }
}
@enduml
</code></pre>
<p><strong>Poznámky k dizajnu malej lokality:</strong></p>
<ul>
<li><strong>Zrútený dizajn</strong>: Všetky funkcie v minimálnom hardvéri</li>
<li><strong>Podnet</strong>: /24 alebo /23 na miesto</li>
<li><strong>Príklad</strong>: 10.100.1.0/24 (Site 001)</li>
</ul>
<h3>Stredná šablóna lokality (Regionálny úrad)</h3>
<pre><code class="language-plantuml">@startuml Medium Site Template
skinparam backgroundColor #FEFEFE
title Medium Site Template (50-500 users)

nwdiag {
    internet [shape = cloud];

    network WAN_Edge {
        color = &quot;#FFE4E1&quot;
        description = &quot;Internet Edge&quot;

        internet;
        ISP_A [description = &quot;ISP-A&quot;];
        ISP_B [description = &quot;ISP-B/MPLS&quot;];
        Edge_RTR [description = &quot;Edge Router&quot;];
    }

    network Firewall_Tier {
        color = &quot;#FFDAB9&quot;
        description = &quot;Firewall HA Pair&quot;

        Edge_RTR;
        FW_A [description = &quot;FW-A&quot;];
        FW_B [description = &quot;FW-B&quot;];
    }

    network Distribution {
        address = &quot;10.50.x.0/21&quot;
        color = &quot;#DDA0DD&quot;
        description = &quot;MCLAG Distribution\n(Dist/Core Combined)&quot;

        FW_A;
        FW_B;
        Dist_A [description = &quot;Dist-A&quot;];
        Dist_B [description = &quot;Dist-B&quot;];
    }

    network Access_Tier {
        color = &quot;#98FB98&quot;
        description = &quot;Access Switches (LACP)&quot;

        Dist_A;
        Dist_B;
        Acc1 [description = &quot;Acc1&quot;];
        Acc2 [description = &quot;Acc2&quot;];
        Acc3 [description = &quot;Acc3&quot;];
        Acc4 [description = &quot;Acc4&quot;];
        Acc5 [description = &quot;Acc5&quot;];
    }

    network Users {
        color = &quot;#F0FFF0&quot;
        description = &quot;End Devices&quot;

        Acc1;
        Acc2;
        Acc3;
        Acc4;
        Acc5;
        Endpoints [description = &quot;Laptops/Phones\nCameras/APs&quot;];
    }
}
@enduml
</code></pre>
<p><strong>Poznámky k strednému dizajnu lokality:</strong></p>
<ul>
<li><strong>Čiastočná modularita</strong>: Rozdielna hrana a prístupové úrovne</li>
<li><strong>Podnet</strong>: /21 na miesto (2,046 IP)</li>
<li><strong>Príklad</strong>: 10.50.0.0/21 (Ste 050)</li>
</ul>
<h3>Šablóna veľkej lokality (ústredie/Campus)</h3>
<pre><code class="language-plantuml">@startuml Large Site Template
skinparam backgroundColor #FEFEFE
title Large Site Template (500+ users)

nwdiag {
    internet [shape = cloud];

    network Internet_Edge {
        color = &quot;#FFE4E1&quot;
        description = &quot;INTERNET EDGE MODULE&quot;

        internet;
        ISP_A [description = &quot;ISP-A&quot;];
        ISP_B [description = &quot;ISP-B&quot;];
        MPLS [description = &quot;MPLS&quot;];
        Edge_RTR [description = &quot;Edge-RTR&quot;];
        FW_A [description = &quot;FW-A&quot;];
        FW_B [description = &quot;FW-B&quot;];
    }

    network Internal_Edge {
        color = &quot;#E6E6FA&quot;
        description = &quot;INTERNAL EDGE MODULE&quot;

        FW_A;
        FW_B;
        IntEdge_A [description = &quot;IntEdge-A&quot;];
        IntEdge_B [description = &quot;IntEdge-B&quot;];
        WLC [description = &quot;WLC&quot;];
        Proxy [description = &quot;Proxy&quot;];
        VPN [description = &quot;VPN&quot;];
        DNS [description = &quot;DNS&quot;];
    }

    network Core {
        color = &quot;#B0E0E6&quot;
        description = &quot;CORE MODULE&quot;

        IntEdge_A;
        IntEdge_B;
        Core_A [description = &quot;Core-A&quot;];
        Core_B [description = &quot;Core-B&quot;];
    }

    network Dist_Var1 {
        color = &quot;#98FB98&quot;
        description = &quot;L3 Adjacent&quot;

        Core_A;
        Core_B;
        Dist_1 [description = &quot;Dist-1&quot;];
        Access_1 [description = &quot;Access&quot;];
    }

    network Dist_Var2 {
        color = &quot;#DDA0DD&quot;
        description = &quot;MCLAG Trunk&quot;

        Core_A;
        Core_B;
        Dist_2 [description = &quot;Dist-2&quot;];
        Access_2 [description = &quot;Access&quot;];
    }

    network Dist_Var3 {
        color = &quot;#FFE4B5&quot;
        description = &quot;MCLAG Trunk&quot;

        Core_A;
        Core_B;
        Dist_3 [description = &quot;Dist-3&quot;];
        Access_3 [description = &quot;Access&quot;];
    }

    network Datacenter {
        color = &quot;#87CEEB&quot;
        description = &quot;SPINE/LEAF DC&quot;

        Core_A;
        Core_B;
        Border [description = &quot;Border-Leaf&quot;];
        Spine [description = &quot;Spine&quot;];
        Leaf [description = &quot;Leaf&quot;];
        Servers [description = &quot;Servers&quot;];
    }
}
@enduml
</code></pre>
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
<pre><code class="language-plantuml">@startuml Multi-VRF Path Through Tiers
skinparam backgroundColor #FEFEFE
title Multi-VRF Traffic Path: Camera to NVR

nwdiag {
    network Camera_Segment {
        address = &quot;VLAN 120\n10.2.36.0/24&quot;
        color = &quot;#FFDAB9&quot;
        description = &quot;VRF: SECURITY&quot;

        Camera [description = &quot;Camera&quot;];
        Access_SW [description = &quot;Access-SW\nSub-int: 10.2.0.40/30&quot;];
    }

    network Access_to_Dist {
        address = &quot;10.2.0.40/30&quot;
        color = &quot;#DDA0DD&quot;
        description = &quot;VRF: SECURITY&quot;

        Access_SW;
        Distribution [description = &quot;Distribution\nSub-int: 10.2.0.24/30&quot;];
    }

    network Dist_to_Core {
        address = &quot;10.2.0.24/30&quot;
        color = &quot;#B0E0E6&quot;
        description = &quot;VRF: SECURITY&quot;

        Distribution;
        Core [description = &quot;Core\nSub-int: 10.2.0.8/30&quot;];
    }

    network Core_to_IntEdge {
        address = &quot;10.2.0.8/30&quot;
        color = &quot;#E6E6FA&quot;
        description = &quot;VRF: SECURITY&quot;

        Core;
        Internal_Edge [description = &quot;Internal-Edge\nSub-int: 10.2.0.0/30&quot;];
    }

    network IntEdge_to_FW {
        address = &quot;10.2.0.0/30&quot;
        color = &quot;#FFE4E1&quot;
        description = &quot;VRF: SECURITY&quot;

        Internal_Edge;
        Firewall [description = &quot;Firewall\nInter-VRF Policy&quot;];
    }

    network DC_Path {
        address = &quot;VXLAN/EVPN&quot;
        color = &quot;#87CEEB&quot;
        description = &quot;Datacenter Fabric&quot;

        Firewall;
        Border_Leaf [description = &quot;Border-Leaf&quot;];
        Spine [description = &quot;Spine&quot;];
        Leaf [description = &quot;Leaf&quot;];
        NVR [description = &quot;NVR&quot;];
    }
}
@enduml
</code></pre>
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
