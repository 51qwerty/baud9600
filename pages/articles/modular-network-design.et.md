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

<h1>Modulaarne võrgu disain: skaleeritav arhitektuur</h1>
<h2>Modulaarse võrgu disaini sissejuhatus</h2>
<p>Võrgu modulaarsus on tava kujundada võrke omavahel ühendatud, eesmärgipäraselt ehitatud segmentidena, mitte monoliitsete struktuuridena. Iga moodul täidab konkreetset funktsiooni, on määratletud piirid ja ühendab külgnevate moodulitega hästi arusaadavate liideste kaudu. Selline lähenemine muudab võrgudisaini kunstist korratavaks inseneriteaduseks.</p>
<p>Modulaarsuse jõud seisneb tema võimes luua<strong>ennustatavad mustrid</strong>seda saab rakendada järjepidevalt kogu organisatsiooni infrastruktuuri jalajälje ulatuses - olgu see siis kümnete tuhandete väikeste saitide, tuhandete keskmiste saitide või sadade suurte ettevõtete ülikoolilinnakute ulatuses.</p>
<h2>Miks on modulaarsus oluline</h2>
<h3>Kasu kõigis võrguskaalades</h3>
<p>Kasu | Väikesed saidid | Keskmised saidid | Suured saidid |
------------------------------------------
|<strong>Lihtsustatud tõrkeotsing</strong>| Üksikinsener saab aru kogu topoloogiast | Meeskonnad saavad spetsialiseeruda mooduli järgi | Selged eskalatsiooniteed mooduliomanike vahel |
|<strong>Prognoositav skaala</strong>| Lisa mooduleid vastavalt vajadusele | Klooni tõestatud mustrid | Laiendada ilma ümberkujunduseta |
|<strong>Järjepidev turvalisus</strong>| Samad põhimõtted kõikjal | Ühtne vastavushoiak | Auditeeritavad piirid |
|<strong>Käitamistõhusus</strong>| Mallipõhine kasutuselevõtt | Automaatne varustamine | Standardiseeritud muudatuste juhtimine |
|<strong>Kulude kontroll</strong>| Õige suurusega iga moodul | Mahukas ostmine moodulite kaupa | Olelusringi haldamine astmete kaupa |</p>
<h3>Skaalaväljakutse</h3>
<p>Organisatsioonid püsivad harva staatilistena. Moodulprojekt peab sisaldama:</p>
<ul>
<li><strong>10 000+ väikest saiti</strong>: harukontorid, jaemüügikohad, kaugteenused</li>
<li><strong>1000+ keskmist veebilehte</strong>: Piirkondlikud kontorid, jaotuskeskused, tootmisettevõtted</li>
<li><strong>100+ suurt ala</strong>Peakorter, andmekeskused, suured ülikoolilinnakud</li>
</ul>
<p>Ilma modulaarsuseta muutub iga sait ainulaadseks lumehelbeks, mis nõuab kohandatud dokumentatsiooni, erikoolitust ja ühekordset tõrkeotsingut. Modulaarsusega saab insener, kes mõistab mustrit, tõhusalt töötada mis tahes kohas.</p>
<hr />
<h2>Põhivõrgumoodulid</h2>
<h3>Moodul 1: Interneti serva segment</h3>
<p>Internet Edge on koht, kus teie organisatsioon kohtub välismaailmaga. See moodul sisaldab järgmist:</p>
<ul>
<li><strong>WAN/interneti vooluringid</strong>(MPLS, DIA, lairibaühendus, LTE/5G)</li>
<li><strong>Servaruuterid</strong>(BGP peering, WAN stop)</li>
<li><strong>Tulemüürid</strong>(riigikontroll, NAT, VPN-i lõpetamine)</li>
<li><strong>VLANi segmenteerimine</strong>funktsionaalseks eraldamiseks</li>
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
<p><strong>Peamised projekteerimispõhimõtted:</strong></p>
<ul>
<li>Liigne vooluring erinevatest teenusepakkujatest</li>
<li>Tulemüüri suure kasutatavusega paarid</li>
<li>Puhasta VLANi piirid usaldustsoonide vahel</li>
<li>L3 ruuteri ja tulemüüri vahelised ühenduspunktid</li>
</ul>
<hr />
<h3>Moodul 2: sisemine serv / DMZ Tier</h3>
<p>Keskmiste ja suurte saitide puhul pakub Internal Edge koondkihti teenustele, mis nõuavad kontrollitud kokkupuudet või toimivad üleminekupunktidena turvatsoonide vahel.</p>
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
<p><strong>Teenused, mis on tavaliselt sisemises servas:</strong></p>
<ul>
<li>Juhtmeta kohtvõrgu kontrollerid (WLC)</li>
<li>Veebiproksi ja sisufiltrid</li>
<li>VPN-kontsentraatorid</li>
<li>DNS/DHCP infrastruktuur</li>
<li>Koormustasakaalustajad</li>
<li>Hüppemasin/ bastioniserverid</li>
</ul>
<hr />
<h3>Moodul 3: põhikiht</h3>
<p>Tuum on kiire selgroog, mis ühendab kõiki teisi mooduleid. Seda tuleks optimeerida:</p>
<ul>
<li>Maksimaalne läbilaskevõime</li>
<li>Minimaalne latentsusaeg</li>
<li>Suur kättesaadavus</li>
<li>Lihtne, kiire edastamine</li>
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
<p><strong>Põhilised projekteerimispõhimõtted:</strong></p>
<ul>
<li>Otse ühendatud lõppkasutaja seadmed puuduvad</li>
<li>L3 marsruut südamikulülitite vahel (ilma mutrivõtmeta)</li>
<li>Võrdkuluga multitee (ECMP) koormuse jaotamiseks</li>
<li>Kiire lähenemise protokollid</li>
</ul>
<hr />
<h3>Moodul 4: jaotuskiht</h3>
<p>Jaotuskiht koondab Accessi lülitid ja jõustab poliitika. See on koht, kus võrgu projekteerimise valikud on kõige erinevamad vastavalt saidi nõuetele.</p>
<hr />
<h2>Jaotustasandite variatsioonid</h2>
<h3>Variatsioon 1: külgnev L3 (suunatud juurdepääs)</h3>
<p>Selles disainis on jaotus- ja juurdepääsukihid<strong>L3 külgneb</strong>Igal juurdepääsulülitil on oma IP-alamvõrk ja marsruudid otse levitamisele.</p>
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
<p><strong>Alamvõrgu jaotuse näide:</strong></p>
<p>| Link | Subnet |
-----------
Jaotus põhiosale | 10.x.1.0/30, 10.x.1.4/30 |
| Dist A kuni Access-1 | 10.x.2.0/30 |
| Dist-B kuni Access-1 | 10.x.2.4/30 |
| Access-1 User VLAN | 10.x.32.0/24 |
| Access-2 User VLAN | 10.x.33.0/24 |</p>
<p><strong>Hüvitised:</strong></p>
<ul>
<li>Ringhäälingu domeenide isoleerimine iga juurdepääsulüliti juures</li>
<li>Lihtsustatud tõrkeotsing (alamvõrgus sisalduvad probleemid)</li>
<li>Levitamise ja juurdepääsu vahel ei ole murrupuud</li>
<li>Kokkuvõte võimalik jaotuskihis</li>
</ul>
<p><strong>Märkused:</strong></p>
<ul>
<li>Vajalik on L3-funktsiooniga lüliti</li>
<li>DHCP relee konfiguratsioon iga juurdepääsulüliti puhul</li>
<li>Keerulisem IP-aadresside haldamine</li>
</ul>
<hr />
<h3>Variatsioon 2: MCLAG ja LACP Trunks</h3>
<p>See disain kasutab<strong>Multi-Chassis Link Aggregation (MCLAG)</strong>levitamisel<strong>LACPi võlakirjad</strong>juurdepääsuks lülititele, millel on sisseehitatud VLAN-id.</p>
<blockquote>
<p><strong>Müüja terminoloogia</strong>Cisco kutsub seda VPC-d (Virtual Port Channel), Arista kasutab MLAG-i, Juniper kasutab MC-LAG-i ja HPE/Aruba kasutab VSX-i. Funktsionaalne käitumine on müüjate puhul sarnane.</p>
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
<p><strong>SVI paigutus (VRRP VIP jaotuspaaril):</strong></p>
<ul>
<li>VLAN 100: 10.x.32.1/24</li>
<li>VLAN 110: 10.x.64.1/24</li>
<li>VLAN 120: 10.x.96.1/24</li>
</ul>
<p><strong>VLAN Trunki seadistused:</strong></p>
<p>| Sadam-kanal | VLANs | Sihtkoht |
-----------------------------
| Po1 (MCLAG) | 100,110,120 | Access-1
| Po2 (MCLAG) | 100,110,120,130 | Access-2
| Po3 (MCLAG) | 100 110 | Access-3 |
| Native VLAN | 999 (kasutamata)</p>
<p><strong>MCLAGi hüvitised:</strong></p>
<ul>
<li>Aktiivne edastamine (mõlemad üleslingid)</li>
<li>Alamsekundiline tõrge</li>
<li>Üks loogiline lüliti juurdepääsu seisukohast</li>
<li>Murdepuud ei blokeeri</li>
</ul>
<p><strong>Märkused:</strong></p>
<ul>
<li>VLAN-id hõlmavad mitut juurdepääsulülitit (suuremad ringhäälingu domeenid)</li>
<li>MCLAG peer-link võib muutuda kitsaskohaks</li>
<li>STP-d on vaja ka silmuse ennetamise varukoopiana</li>
</ul>
<hr />
<h3>Variatsioon 3: Spine/Leaf Datacenteri piirlehe</h3>
<p>Andmekesksetes keskkondades muutub jaotuskiht<strong>Piirileht</strong>selgroo/lehekanga ühendamine ülejäänud ettevõtte võrguga.</p>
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
<p><strong>Andmekeskuse kanga andmed:</strong></p>
<p>| komponent | funktsioon |
------------------
|<strong>Underlay</strong>| eBGP (ASN lüliti kohta) või OSPF |
|<strong>Overlay</strong>| VXLAN EVPN-i kontrolltasandiga |
|<strong>Piirileht</strong>| VXLAN-to-VLAN värav, Välised marsruudid, VRF-ühendus |
|<strong>Lehetöökoormused</strong>Arvutamine, salvestamine, hääl / UC, infrastruktuur |</p>
<p><strong>Hüvitised:</strong></p>
<ul>
<li>Massiivne horisontaalskaala (lisage lehepaarid vastavalt vajadusele)</li>
<li>Mitteblokeeruv kangaarhitektuur</li>
<li>Mitme rentimine VRF/VNI kaudu</li>
<li>Optimaalsed ida-läänesuunalised liiklusskeemid</li>
</ul>
<p><strong>Märkused:</strong></p>
<ul>
<li>VXLAN/EVPN operatsiooniline keerukus</li>
<li>Vajalikud erialased oskused</li>
<li>Suuremad seadmete kulud</li>
</ul>
<hr />
<h2>Moodul 5: juurdepääsukiht</h2>
<p>Accessi kiht on koht, kus lõppseadmed ühendavad. Sõltumata jaotustopoloogiast pakuvad juurdepääsulülitid:</p>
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
<p><strong>Juurdepääsukihi turvaelemendid:</strong></p>
<ul>
<li>802.1X / MAB autentimine</li>
<li>Dünaamiline VLAN-i määramine</li>
<li>Sadama turvalisus</li>
<li>DHCP nuhkimine</li>
<li>Dünaamiline ARP-kontroll</li>
<li>IP allikakaitse</li>
</ul>
<hr />
<h2>Täielik moodultopoloogia</h2>
<p>Siin on, kuidas kõik moodulid ühendada, et moodustada täielik ettevõtte võrgustik:</p>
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
<h2>IP-aadresside strateegia VRF-i isoleerimisega</h2>
<h3>Multi-Segment Multi-VRF disaini väljakutse</h3>
<p>Kui võrgud kasvavad, et hõlmata mitut turvatsooni, äriüksusi või vastavuspiire,<strong>VRF (Virtual Routing and Forwarding)</strong>tagab marsruudi tabeli isolatsiooni. VRFide laiendamine mitme tasandi kaudu lisab aga keerukust:</p>
<ul>
<li>Iga L3 hop vajab transiidi alamvõrku</li>
<li>Alaliidesed korrutavad konfiguratsiooni keerukust</li>
<li>Tõrkeotsing hõlmab mitut marsruutimistabelit</li>
<li>Dokumentatsioon peab jälgima VRF-i liikmesust igal tasandil</li>
</ul>
<h3>Alamvõrgu skeemi strateegia</h3>
<p>Hästi kavandatud alamvõrgu skeem muudab mustrid äratuntavaks, vähendades kognitiivset koormust ja konfiguratsiooni vigu.</p>
<h4>Näide: suur tootmiskoht (10.0.0.0/13)</h4>
<p><strong>Saidi jaotus:</strong>10.0.0.0/13 (tootmissait Alpha) - 524 286 kasutatavat hosti</p>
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
<p><strong>Transiidisegmendi andmed (10.0.0/23 - 510 kasutatavat IP- d):</strong></p>
<p>| Subnet | Link Description |
-----------------------
| 10.0.0.0/30 | FW-Inside → Internal-Edge-A |
| 10.0.0.4/30 | FW-Inside → Internal-Edge-B |
| 10.0.0.8/30 | Internal-Edge-A → Core-A |
| 10.0.0.12/30 | Internal-Edge-A → Core-B |
10.0.0.16/30 | Internal-Edge-B → Core-A |
| 10.0.0.20/30 | Internal-Edge-B → Core-B |
| 10.0.0.24/30 | Core-A → Distribution-A |
| 10.0.0.28/30 | Core-A → Distribution-B |
10.0.0.32/30 | Core-B → Distribution-A |
| 10.0.0.36/30 | Core-B → Distribution-B |
| 10.0.0.40/30 | Distribution-A → Access-SW-1 |
| 10.0.0.44/30 | Distribution-B → Access-SW-1 |
| ... | (muster jätkub) |</p>
<blockquote>
<p><strong>Märkus:</strong>/31 alamvõrke (RFC 3021) saab kasutada ka punkt-punkti linkide jaoks, säilitades aadressiruumi.</p>
</blockquote>
<h3>Mustri tuvastamise hüvitised</h3>
<p>Kui alamvõrgu mustrid on VRFide lõikes järjepidevad:</p>
<p>Mida sa tead | Mida saab järeldada |
---------------------------
| Transiidilink ettevõttes kasutab 10.0.0.40/30 | Külaliste ekvivalent on 10.1.0.40/30 |
| Access-SW-5 kasutajad on 10,0,36,0/24 | Turvakaamerad samal lülitil on 10.2.36,0/24 |
| Saidi Alpha on 10.0.0.0/13 | Saidi beeta võib olla 10.8.0.0/13 |</p>
<p>See võimaldab inseneridel:</p>
<ul>
<li>IP-aadresside prognoosimine ilma dokumentidega tutvumata</li>
<li>Valesti seadistatud alamvõrkude äratundmine kohe</li>
<li>Automatiseerimise mallide loomine, mis töötavad üle VRF-ide</li>
<li>Treenige uut personali mustrile, mitte meeldejätmisele</li>
</ul>
<hr />
<h2>Saidi suuruse mallid</h2>
<h3>Väikese saidi mall (filiaal)</h3>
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
<p><strong>Väikese saidi kujundusmärkused:</strong></p>
<ul>
<li><strong>Kokkuvarisenud disain</strong>Kõik funktsioonid minimaalselt riistvaras</li>
<li><strong>Subnet</strong>: /24 või /23 saidi kohta</li>
<li><strong>Näide</strong>: 10.100.1.0/24 (allikas 001)</li>
</ul>
<h3>Keskmise saidi mall (piirkondlik büroo)</h3>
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
<p><strong>Saidi keskmise kujunduse märkused:</strong></p>
<ul>
<li><strong>Osaline modulaarsus</strong>: Erineva serva ja juurdepääsu tasandid</li>
<li><strong>Subnet</strong>: /21 saidi kohta (2,046 IPs)</li>
<li><strong>Näide</strong>: 10.50.0.0/21 (punkt 050)</li>
</ul>
<h3>Suure saidi mall (peakorter/Campus)</h3>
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
<p><strong>Suure saidi kujundusmärkused:</strong></p>
<ul>
<li><strong>Täielik modulaarsus</strong>Kõik tasandid on füüsiliselt eraldatud</li>
<li><strong>Subnet</strong>: /13 kuni /15 saidi kohta (VRF arvu alusel)</li>
<li><strong>Näide</strong>: 10,0,0/13 (HQ) - 524,286 IP-d</li>
</ul>
<hr />
<h2>VRF ja L3 segmenteerimine: eelised ja keerukus</h2>
<h3>L3 segmenteerimise eelised alamliidestega</h3>
<ol>
<li><strong>Julgeoleku isoleerimine</strong>VRF-de vaheline liiklus peab läbima tulemüüri või poliitikaseadme</li>
<li><strong>Plahvatusraadiuse mahutamine</strong>Ohustatud segment ei jõua otse teiste VRF-ideni</li>
<li><strong>Vastavuse piirid</strong>PCI, HIPAA või OT võrgud eraldi marsruutimisdomeenides</li>
<li><strong>Liikluskorraldus</strong>: Erinevad marsruutimisreeglid VRF kohta</li>
</ol>
<h3>Komplekssuse kompromiss</h3>
<p>Kui lõigud peavad ulatuma läbi mitme tasandi, lisab iga L3 piir konfiguratsiooni üldkulud:</p>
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
<p><strong>Konfiguratsiooni üldkulud:</strong></p>
<ul>
<li>5 alamliidest VRFi kohta liini kohta</li>
<li>4 VRF-i × 5 alaminti = 20 alamliidest lüliti kohta</li>
<li>Marsruudiprotokolli adjacencies igas VRF-is</li>
<li>Marsruudile lekkimise või tulemüüri eeskirjad VRF-liikluse jaoks</li>
</ul>
<h3>Leevendamisstrateegiad</h3>
<ol>
<li><strong>VRF- i piirarv</strong>: Looge VRF ainult tõeliste isolatsiooninõuete jaoks</li>
<li><strong>Tsentraliseerida VRF marsruutimine</strong>Üks tulemüüripoliitika punkt vs hajutatud</li>
<li><strong>VXLAN/ EVPN kasutamine</strong>Ülekate vähendab füüsilist alamliidese laialivalgumist</li>
<li><strong>Automaatne varustamine</strong>Mallid tagavad järjepideva konfiguratsiooni</li>
<li><strong>Dokumenteeri muster</strong>Kui olete õppinud, on mustrid kiiremad kui otsing</li>
</ol>
<hr />
<h2>Kokkuvõte: skaleeritava võrgu mustri loomine</h2>
<p>Modulaarse võrgudisaini eesmärk on luua<strong>korratav muster</strong>mis võimaldab:</p>
<p>| Scale | Sites | Muster |
---------------------
| Väike | 10 000+ | kokkuvarisenud UTM + üksiklüliti, /24 saidi kohta |
| Keskmine | 1000+ | Serv + MCLAG jaotus + juurdepääs, /21 saidi kohta |
| Suur | 100+ | Täismoodul (Edge, Internal Edge, Core, Distribution variandid, DC kangas), /13-/15 saidi kohta |</p>
<h3>Key Takeaways</h3>
<ol>
<li><strong>Moodulid loovad piire</strong>Igal moodulil on määratletud eesmärk ja liides</li>
<li><strong>Mustrid võimaldavad skaalat</strong>Sama disain igas kohas vähendab koolitust ja vigu</li>
<li><strong>VRFid pakuvad isolatsiooni</strong>Lisage konfiguratsiooni keerukus igal tasandil</li>
<li><strong>Alamvõrgu skeemide teema</strong>Ennustatav adresseerimine vähendab kognitiivset koormust</li>
<li><strong>Jaotumine varieerub vastavalt vajadusele</strong>: L3 kõrvuti, MCLAG/LACP või lülisamba/lehega</li>
<li><strong>Saidi paremsuurus</strong>Ärge üle ehitage väikeseid saite</li>
</ol>
<p>Nende mustrite kehtestamisel ja järjekindlal rakendamisel saavad organisatsioonid luua võrgustikke, mis ulatuvad ühest harukontorist ülemaailmsesse ettevõttesse, säilitades samal ajal tegevuse lihtsuse ja turvalisuse.</p>
<hr />
<p><em>Artikli versioon 2.0 | Avaldatud 2026-02-02 | Uuendatud PlantUML nwdiag diagrammidega</em></p>
