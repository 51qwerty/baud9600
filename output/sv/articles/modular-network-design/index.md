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
<p><strong>Små Site Design Notes:</strong></p>
<ul>
<li><strong>Kollapsad design</strong>Alla funktioner i minimal hårdvara</li>
<li><strong>Subnet</strong>/24 eller /23 per webbplats</li>
<li><strong>Exempel</strong>10.100.1.0/24 (Site 001)</li>
</ul>
<h3>Medium Site Template (Regional Office)</h3>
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
<p><strong>Medium Site Design Notes:</strong></p>
<ul>
<li><strong>Partiell modularitet</strong>Distinkt Edge och Access-nivåer</li>
<li><strong>Subnet</strong>/21 per webbplats (2 046 IPs)</li>
<li><strong>Exempel</strong>10.50.0.0/21 (Site 050)</li>
</ul>
<h3>Stor webbplats mall (högkvarter/Campus)</h3>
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
