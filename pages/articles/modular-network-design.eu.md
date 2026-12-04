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

<h1>Sare modularraren diseinua: arkitektura-markoa</h1>
<h2>Sareko diseinu modularra</h2>
<p>Sare-modulutasuna sareak interkonektatu eta helburudun segmentu gisa diseinatzea da, egitura monolitikoen ordez. Modulu bakoitzak funtzio jakin bat du, mugak definitu ditu eta ondoko moduluekin konektatzen da ongi ulertutako interfazeen bidez. Ikuspegi horrek sare-diseinua arte batetik ingeniaritza-diziplina errepikagarri bihurtzen du.</p>
<p>Modularitatearen boterea sortzeko duen gaitasunean datza<strong>aurreikus daitezkeen ereduak</strong>erakunde baten azpiegitura-aztarna osoan etengabe aplika daiteke: hamarnaka mila gune txiki, milaka gune ertain edo ehunka enpresa-campus handi.</p>
<h2>Zergatik balio du modularitateak</h2>
<h3>Prestazioak sareko eskala guztietan</h3>
<p>| Mesedea | Gune txikiak | Tartekoak | Gune handiak
|----------------------------------------------------------------------------------------
-Bai<strong>Zailtasunen konponketa erraztua</strong>Ingeniari bakar batek topologia osoa uler dezake | Taldeak modulu bidez espezializatu daitezke | Modulu-jabeen arteko eskalatze-bide garbiak |
-Bai<strong>Iragargarria</strong>| Gehitu moduluak behar bezala | Clone-ren eredu frogatuak | Diseinurik gabe hedatu |
-Bai<strong>Segurtasun iraunkorra</strong>Politika berberak alde guztietan | Betetze-jarrera uniformea | Muga entzungarriak
-Bai<strong>Eraginkortasun operatiboa</strong>| txantiloian oinarritutako hedapena | Eskaintza automatikoa | Aldaketa-kudeaketa normalizatua
-Bai<strong>Kostu-kontrola</strong>| Eskuineko tamaina modulu bakoitza | Eskuko erosketa modulu motaren arabera | Bizi-zikloaren kudeaketa mailaren arabera |</p>
<h3>Desafioa</h3>
<p>Erakundeak oso gutxitan egoten dira estatikoak. Diseinu modularra egokitu behar da:</p>
<ul>
<li><strong>10.000+ gune txikiak</strong>: Bulegoak, txikizkako kokalekuak, urruneko instalazioak</li>
<li><strong>1.000+ erdiko guneak</strong>: Eskualde-bulegoak, banaketa-zentroak, lantegiak</li>
<li><strong>100+ gune handiak</strong>: Egoitza, datu-zentroak, campus nagusiak</li>
</ul>
<p>Modularitaterik gabe, gune bakoitza elur-maluta bakar bihurtzen da, dokumentazio pertsonalizatua, prestakuntza espezializatua eta arazoak konpontzeko. modularitatearekin, eredua ulertzen duen ingeniari batek edozein lekutan funtziona dezake.</p>
<hr />
<h2>Oinarrizko sareko moduluak</h2>
<h3>1. modulua: Interneteko ertzeko segmentua</h3>
<p>Internet Edge da zure erakundea kanpoko munduarekin elkartzen den lekua. Modulu honek hau dauka:</p>
<ul>
<li><strong>WAN/Interneteko zirkuituak</strong>(MPLS, DIA, banda zabala, LTE/5G)</li>
<li><strong>Ertzaren bideratzaileak</strong>(BGP begiraketa, WAN amaiera)</li>
<li><strong>Suebakiak</strong>(egoerazko ikuskapena, NAT, VPNaren amaiera)</li>
<li><strong>VLAN segmentazioa</strong>banaketa funtzionalerako</li>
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
<p><strong>Gako-diseinuaren printzipioak:</strong></p>
<ul>
<li>Hornitzaile ezberdinen zirkuitu erredundanteak</li>
<li>Firewall erabilgarritasun handiko bikoteak</li>
<li>Garbitu VLANen mugak fidagarritasun-eremuen artean</li>
<li>L3 puntutik punturako estekak bideratzailearen eta suebakiaren artean</li>
</ul>
<hr />
<h3>2. modulua: barneko ertza / DMZ Lurra</h3>
<p>Gune ertain eta handietan, Barne-ertzak gehikuntza-geruza bat eskaintzen du, esposizio kontrolatua behar duten edo segurtasun-eremuen arteko trantsizio-puntu gisa balio duten zerbitzuetarako.</p>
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
<p><strong>Zerbitzuak barne-ertzean:</strong></p>
<ul>
<li>Haririk gabeko sare-kontroladoreak (WLC)</li>
<li>Web proxy-ak eta eduki-iragazkiak</li>
<li>VPN kontzentratzaileak</li>
<li>DNS/DHCP azpiegitura</li>
<li>Kargatu balantzeak</li>
<li>Jump hosts / bastion zerbitzariak</li>
</ul>
<hr />
<h3>3. modulua: oinarrizko geruza</h3>
<p>Nukleoa beste modulu guztiak lotzen dituen abiadura handiko bizkarrezurra da. Horretarako optimizatu behar da:</p>
<ul>
<li>Gehienezko irteera</li>
<li>Latentzia minimoa</li>
<li>Erabilgarritasun handia</li>
<li>Erraza, aurrera azkar</li>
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
<p><strong>Oinarrizko diseinuaren printzipioak:</strong></p>
<ul>
<li>Ez dago zuzenean erantsitako erabiltzailearen gailurik</li>
<li>L3 kommutadore zentralen arteko bideraketa (zuhaitzik ez zabalduz)</li>
<li>Karga-banaketarako kostu berdineko bide-izena (ECMP)</li>
<li>Konbergentzia-protokolo azkarrak</li>
</ul>
<hr />
<h3>4. modulua: Banaketa-geruza</h3>
<p>Banaketa-geruzak agregatu egiten du Sarbide-konmutadorea eta politika behartzen du. Hau da, non sareko diseinuen aukerek aldagarritasun handiena duten guneen eskakizunetan oinarrituta.</p>
<hr />
<h2>Banaketa-pieza aldakuntzak</h2>
<h3>1. aldaketa: L3 ondokoa (Atzipen murriztua)</h3>
<p>Diseinu honetan, banaketa eta sarbide geruzak daude<strong>L3 ondokoa</strong>- sarbide-aldaketa bakoitzak bere IP azpisarea du eta zuzenean banaketarako bideak.</p>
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
<p><strong>Azpisarearen esleipena Adibidea:</strong></p>
<p>| Esteka | Azpisarea
-
| Banaketa nukleora | 10.x.1.0/30, 10.x.1.4/30 |
| Dist-A Access-1 | 10.x.2.0/30 |
| Dist-B Access-1 | 10.x.2.4/30 |
| Access-1 User VLAN | 10.x.32.0/24
| Access-2 User VLAN | 10.x.33.0/24 |</p>
<p><strong>Prestazioak:</strong></p>
<ul>
<li>Zabaldu domeinuaren isolamendua sarbide-aldaketa bakoitzean</li>
<li>Zailtasunen konponketa erraztua (azpisarean dauden irudiak)</li>
<li>Banaketaren eta sarbidearen arteko zuhaitzik ez</li>
<li>Baturatzea posible da banaketa-geruzan</li>
</ul>
<p><strong>Kontuak:</strong></p>
<ul>
<li>L3rako sarbide-konmutadorea behar du</li>
<li>DHCP erreleboaren konfigurazioa sarbide-aldaketa bakoitzean</li>
<li>IP helbideen kudeaketa konplexuagoa</li>
</ul>
<hr />
<h3>2. aldaketa: MCLAG LACP Trunks-ekin</h3>
<p>Diseinu honek erabiltzen du<strong>Kate anitzeko esteka-gehikuntza (MCLAG)</strong>banaketarekin<strong>LACP lokarriak</strong>vLAN trunkatuak dituzten kommutadoreetara sartzeko.</p>
<blockquote>
<p><strong>Hornitzailearen terminologia</strong>Ciscok vPC deitzen dio (Virtual Port Channel), Aristak MLAG erabiltzen du, Juniperrek MC-LAG erabiltzen du, eta HPE/Aruba-k VSX erabiltzen du. Portaera funtzionala saltzaileen artean antzekoa da.</p>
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
<p><strong>SVI Placement (VRRP VIP banaketa bikotean):</strong></p>
<ul>
<li>VLAN 100: 10.x.32.1/24</li>
<li>VLAN 110: 10.x.64.1/24</li>
<li>VLAN 120: 10.x.96.1/24</li>
</ul>
<p><strong>VLAN Trunk konfigurazioa:</strong></p>
<p>| Port-kanala | VLANak | Helburua |
-
| Po1 (MCLAG) | 100,110,120 | Sarbidea-1 |
| Po2 (MCLAG) | 100,110,120,130 | Access-2 |
| Po3 (MCLAG) | 100,110 | Access-3 |
| Native VLAN | 999 (erabili gabe) | | | | | | | |</p>
<p><strong>MCLAG abantailak:</strong></p>
<ul>
<li>Aurreratze aktiboa (bi esteka erabiltzen dira)</li>
<li>Bigarren mailako hutsegitea</li>
<li>Aldaketa logiko bakarra sarbide-ikuspegian</li>
<li>Ez dago zuhaitz-blokeatzerik</li>
</ul>
<p><strong>Kontuak:</strong></p>
<ul>
<li>VLANek sarbide anitzeko kommutadoreak dituzte (difusio-domeinu handiagoak)</li>
<li>MCLAG peer-link botila-lepo bihurtu daiteke</li>
<li>STP oraindik beharrezkoa da begizta prebentzioko babeskopia gisa</li>
</ul>
<hr />
<h3>Aldakuntza: hiru ertzeko hostoa Spine/Leaf Datacentererako</h3>
<p>Datu-zentroetan banaketa-geruza bihurtzen da<strong>Ertzaren hostoa</strong>bizkarrezurra/sarea gainerako enpresa-sarearekin lotzea.</p>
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
<p><strong>Datu-zentroaren oihalaren xehetasunak:</strong></p>
<p>Osagaia | Funtzioa
-
-Bai<strong>Underlay</strong>| eBGP (ASN switch bakoitzeko) edo OSPF |
-Bai<strong>Overlay</strong>| VXLAN EVPN kontrol-hegazkinarekin
-Bai<strong>Ertzaren hostoa</strong>| VXLAN-to-VLAN atebidea, Kanpoko bideak, Inter-VRF bideraketa |
-Bai<strong>Leaf Workloads</strong>| Compute, Storage, Voice/UC, Infrastructure |</p>
<p><strong>Prestazioak:</strong></p>
<ul>
<li>Eskala horizontal handia (gehitu hosto bikoteak behar bezala)</li>
<li>Blokeatu gabeko oihalaren arkitektura</li>
<li>Iraunkortasuna VRF/VNI bidez</li>
<li>Ekialde-mendebaldeko trafiko-eredu optimoak</li>
</ul>
<p><strong>Kontuak:</strong></p>
<ul>
<li>VXLAN/EVPNren konplexutasun operatiboa</li>
<li>Beharrezkoak diren trebetasun espezializatuak</li>
<li>Ekipamendu-kostuak</li>
</ul>
<hr />
<h2>5 modulua: sarbide-geruza</h2>
<p>Sarbide-geruza azken gailuak konektatzen diren lekua da. Banaketaren topologia edozein dela ere, sarbide-konmutadoreek ematen dute:</p>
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
<p><strong>Sarbidetu geruza-segurtasunaren eginbideak:</strong></p>
<ul>
<li>802.1X / MAB autentifikazioa</li>
<li>VLAN dinamikoaren esleipena</li>
<li>Portuko segurtasuna</li>
<li>DHCP snooping</li>
<li>ARP dinamikoaren ikuskapena</li>
<li>IP Source Guard</li>
</ul>
<hr />
<h2>Topologia modular osoa</h2>
<p>Hona nola lotzen diren modulu guztiak enpresa-sare osoa osatzeko:</p>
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
<h2>IP helbide-estrategia VRF isolamenduarekin</h2>
<h3>Multi-Segment, Multi-VRF Design-en erronka</h3>
<p>Sareek hainbat segurtasun-eremu, negozio-unitate edo betetze-muga sartzen dituztenean,<strong>VRF (Bidezko Bideraketa eta Aurreratzea)</strong>bide-mahaiaren isolamendua eskaintzen du. Hala ere, VRF hainbat tiratzaileren bidez hedatzeak konplexutasuna gehitzen du:</p>
<ul>
<li>L3 hop bakoitzak igarotze-azpisare bat behar du</li>
<li>Azpi-hitzek konplexutasuna biderkatzen dute</li>
<li>Arazoak konpontzeak hainbat bideraketa-taula ditu</li>
<li>Dokumentazioak VRFren kidetasunaren jarraipena egin behar du maila guztietan</li>
</ul>
<h3>Azpisareko Schema Estrategia</h3>
<p>Ondo diseinatutako azpisare-eskemak ereduak ezagutarazten ditu, karga kognitiboa eta konfigurazio-erroreak murriztuz.</p>
<h4>Adibidea: Fabrikazio handiko gunea (10.0.0.0/13)</h4>
<p><strong>Gunearen esleipena:</strong>10.0.0.0/13 (Alfa fabrikatzailea) - 524,286 ostalari erabilgarri</p>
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
<p><strong>Transit segmentuaren xehetasuna (10.0.0/23 - 510 IP erabilgarri):</strong></p>
<p>| Azpisarea | Estekaren azalpena
--------------------------------------------
| 10.0.0.0/30 | FW-Inside → Barne-Edge-A |
| 10.0.4/30 | FW-Inside → Barne-Edge-B |
| 10.0.8/30 | Barne-Edge-A → Core-A |
| 10.0.12/30 | Barne-Edge-A → Core-B |
| 10.0.16/30 | Barne-Edge-B → Core-A |
| 10.0.20/30 | Barne-Edge-B → Core-B |
| 10.0.0.24/30 | Core-A → Banaketa A |
| 10.0.0.28/30 | Core-A → Banaketa B
| 10.0.32/30 | Core-B → Banaketa A |
| 10.0.36/30 | Core-B → Banaketa B |
| 10.0.0.40/30 | Banaketa A → Access-SW-1 |
| 10.0.44/30 | Banaketa-B → Access-SW-1 |
| ... | (Pattern jarraitzen du)</p>
<blockquote>
<p><strong>Oharra:</strong>/31 azpisare (RFC 3021) puntutik punturako esteketarako ere erabil daitezke, helbide-espazioa mantenduz.</p>
</blockquote>
<h3>Ereduak ezagutzearen abantailak</h3>
<p>Azpisare-ereduak VRFen zehar koherenteak direnean:</p>
<p>Zer dakizu
-
| Korporatiboaren loturak 10.0.40/30 erabiltzen du | Gonbidatuaren baliokidea 10.1.0.40/30 da
| Access-SW-5 erabiltzaileak 10.0.36.0/24 dira | Segurtasun kamerak kommutadore berean 10.2.36.0/24 |
| Site Alpha 10.0.0.0/13 da | Site Beta 10.8.0.0/13 izan daiteke |</p>
<p>Honek ingeniariei aukera ematen die:</p>
<ul>
<li>Ibili IP helbideak dokumentazioa kontsultatu gabe</li>
<li>Ezagutu gaizki konfiguratutako azpisareak berehala</li>
<li>Sortu VRFetan zehar funtzionatzen duten automatizazio-txantiloiak</li>
<li>Trebatu langile berriak ereduan, ez memorizazioa</li>
</ul>
<hr />
<h2>Gunearen tamainaren txantiloiak</h2>
<h3>Gune txikiko txantiloia (Branch Office)</h3>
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
<p><strong>Gune txikiko diseinu oharrak:</strong></p>
<ul>
<li><strong>Tolestutako diseinua</strong>Funtzio guztiak gutxieneko hardwarean</li>
<li><strong>Subnet</strong>: /24 edo /23 guneko</li>
<li><strong>Adibidea</strong>: 10.100.1.0/24 (Site 001)</li>
</ul>
<h3>Tarteko gunearen txantiloia (bulego erregularra)</h3>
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
<p><strong>Gune Ertaineko diseinu oharrak:</strong></p>
<ul>
<li><strong>Modular partziala</strong>: Distinct Edge eta Access tiers</li>
<li><strong>Subnet</strong>: /21 guneko (2.046 IP)</li>
<li><strong>Adibidea</strong>: 10.50.0/21 (Site 050)</li>
</ul>
<h3>Gune handietako txantiloia (Goikopikoak/Kanpoak)</h3>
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
<p><strong>Gune handiaren diseinuaren oharrak:</strong></p>
<ul>
<li><strong>Modularitate osoa</strong>-Fisikoki bereizitako lauza guztiak</li>
<li><strong>Subnet</strong>: /13tik 15era guneko (VRF zenbaketan oinarrituta)</li>
<li><strong>Adibidea</strong>: 10.0.0/13 (HQ) - 524,286 IP</li>
</ul>
<hr />
<h2>VRF eta L3 segmentuak: abantailak eta konplexutasuna</h2>
<h3>L3 Segmentazioaren abantailak Azpi-Interfazeekin</h3>
<ol>
<li><strong>Segurtasun isolamendua</strong>: VRFen arteko trafikoa suebaki edo gailu politiko batetik igaro behar da</li>
<li><strong>Erradioa</strong>-Segmentu memeratua ezin da beste VRF batzuetara zuzenean iritsi</li>
<li><strong>Betetze-mugak</strong>: PCI, HIPAA edo OT sareak sarbide-domeinu bereizietan</li>
<li><strong>Trafiko ingeniaritza</strong>VRF bakoitzeko politika desberdinak</li>
</ol>
<h3>Konplexutasuna</h3>
<p>Segmentuek lerro anitzen bidez hedatu behar dutenean, L3 muga bakoitzak konfigurazioa gehitzen du:</p>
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
<p><strong>Konfigurazio-burua:</strong></p>
<ul>
<li>5 azpi-sarrera VRF bideko</li>
<li>4 VRFs × 5 azpi-ints = 20 azpi-interface kommutadoreko</li>
<li>VRF bakoitzean protokolo-ondasunak bideratzea</li>
<li>Bide-garbiketa edo suebaki-arauak VRF trafikoarentzat</li>
</ul>
<h3>Mitigazio-estrategiak</h3>
<ol>
<li><strong>Mugatu VRF zenbaketa</strong>: Bakarrik sortu VRFak benetako isolamendu-eskakizunetarako</li>
<li><strong>Centralize inter-VRF bideratzea</strong>: Suebaki-politika bakarra vs. banatutakoa</li>
<li><strong>Erabili VXLAN/EVPN</strong>: Gainjartzeak gorputz-azpiko izterra murrizten du</li>
<li><strong>Banaketa automatikoa</strong>: Txantiloiek konfigurazioa bermatzen dute</li>
<li><strong>Erakutsi eredua</strong>Ikasi ondoren, ereduak bilaketa baino bizkorragoak dira</li>
</ol>
<hr />
<h2>Laburpena: Sare Eskalagarriaren eredua eraikitzea</h2>
<p>Sareko diseinu modularraren helburua da bat sortzea<strong>eredu errepikakorra</strong>horrek aukera ematen du:</p>
<p>| Eskala | Guneak | Eredua |
|---------
| Txikia | 10.000+ | TM + etengailua, /24 guneko |
| Tartekoa | 1.000+ | Edge + MCLAG banaketa + sarbidea, /21 guneko |
| Large | 100+ | Full modular (Edge, Internal Edge, Core, Distribution variants, DC fabric), /13-/15 guneko |</p>
<h3>Key Takeaways</h3>
<ol>
<li><strong>Moduluek mugak sortzen dituzte</strong>Modulu bakoitzak helburu eta interfazea du</li>
<li><strong>Ereduek eskala gaitzen dute</strong>Diseinu bera gune bakoitzean, prestakuntza eta erroreak murrizten ditu</li>
<li><strong>VRFk isolamendua eskaintzen du</strong>Baina gehitu konfigurazioaren konplexutasuna maila bakoitzean</li>
<li><strong>Azpisareko eskemak materia</strong>: Aurresateak karga kognitiboa murrizten du</li>
<li><strong>Banaketa beharren arabera aldatzen da</strong>: L3 ondokoa, MCLAG/LACP edo bizkarrezurra/lef</li>
<li><strong>Gunearen eskuineko tamaina</strong>Ez sortu leku txikiak</li>
</ol>
<p>Eredu hauek ezarri eta etengabe aplikatuz, erakundeek bulego bakar batetik enpresa global batera eskalatzen diren sareak eraiki ditzakete, eragiketa sinpletasuna eta segurtasuna mantenduz.</p>
<hr />
<p><em>Artikuluaren 2.0 bertsioa | Argitaratua 2026-02 | Eguneratua PlantUML nwdiag diagramekin</em></p>
