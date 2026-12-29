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

<p><strong>Väikese saidi kujundusmärkused:</strong></p>
<ul>
<li><strong>Kokkuvarisenud disain</strong>Kõik funktsioonid minimaalselt riistvaras</li>
<li><strong>Subnet</strong>: /24 või /23 saidi kohta</li>
<li><strong>Näide</strong>: 10.100.1.0/24 (allikas 001)</li>
</ul>
<h3>Keskmise saidi mall (piirkondlik büroo)</h3>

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

<p><strong>Saidi keskmise kujunduse märkused:</strong></p>
<ul>
<li><strong>Osaline modulaarsus</strong>: Erineva serva ja juurdepääsu tasandid</li>
<li><strong>Subnet</strong>: /21 saidi kohta (2,046 IPs)</li>
<li><strong>Näide</strong>: 10.50.0.0/21 (punkt 050)</li>
</ul>
<h3>Suure saidi mall (peakorter/Campus)</h3>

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
