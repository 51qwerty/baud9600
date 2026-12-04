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

<h1>Moduláris hálózati tervezés: Mérhető építészeti keret</h1>
<h2>Bevezetés a moduláris hálózati tervezésbe</h2>
<p>A hálózati modularitás az a gyakorlat, hogy a hálózatokat összekapcsolt, célirányos szegmensekként, nem pedig monolitikus struktúrákként kell megtervezni. Minden modul egy meghatározott funkciót szolgál, határokat határozott meg, és jól érthető interfészeken keresztül kapcsolódik a szomszédos modulokhoz. Ez a megközelítés a hálózattervezést művészetből ismételhető mérnöki tudománysá alakítja.</p>
<p>A modularitás ereje abban rejlik, hogy képes létrehozni<strong>kiszámítható minták</strong>amelyet következetesen lehet alkalmazni a szervezet teljes infrastruktúra lábnyomában - akár több tízezer kis telek, több ezer közepes telek, vagy több száz nagy vállalati kemping.</p>
<h2>Miért Modularity Matters</h2>
<h3>Előnyök az összes hálózati skálán</h3>
<p>Az Európai Parlament és a Tanács (EU) 2015 / 849 rendelete (2015. október 25.) a személyes adatok feldolgozása tekintetében az egyének védelméről, valamint az ilyen adatok szabad áramlásáról (HL L 298., 2015.10.26., 1. o.)
- 124; - 124; - 124; - 124
a 124. rovatot<strong>Egyszerűsített hibaelhárítás</strong>A teljes topológiát 124; a csapatok specializálódhatnak a modul 124; a modultulajdonosok közötti egyértelmű eszkalációs utak 124
a 124. rovatot<strong>Megjósolható méretezés</strong>a 124; a modulok szükség szerinti hozzáadása a 124; a klón bizonyított mintái a 124; az átalakítás nélküli kiterjesztés a 124
a 124. rovatot<strong>Következetes biztonság</strong>a 124; a 124; a 124; a 124; az Auditálható határvonalak
a 124. rovatot<strong>Működési hatékonyság</strong>Az Európai Parlament és a Tanács (EU) 2015 / 2446 rendelete (2015. június 26.) a személyes adatok feldolgozása tekintetében az egyének védelméről, valamint az ilyen adatok szabad áramlásáról (HL L 298., 2015.10.26., 1. o.)
a 124. rovatot<strong>Költségellenőrzés</strong>A Bizottság ezért úgy véli, hogy a szóban forgó intézkedések állami támogatásnak minősülnek</p>
<h3>A csúszás kihívása</h3>
<p>A szervezetek ritkán maradnak statikus állapotban. A moduláris kialakításnak a következőket kell tartalmaznia:</p>
<ul>
<li><strong>10 000 + kis telek</strong>: Branch irodák, kiskereskedelmi helyszínek, távoli létesítmények</li>
<li><strong>1000 + közepes</strong>: Regionális irodák, elosztó központok, gyártóüzemek</li>
<li><strong>100 + nagy telephelyek</strong>Központ, adatközpontok, nagy táborok</li>
</ul>
<p>Modularitás nélkül minden oldal egyedi hópehely lesz, amely egyedi dokumentációt, speciális képzést és egyszeri problémamegoldást igényel. A modularitást, egy mérnök, aki megérti a mintát hatékonyan működik bármely helyszínen.</p>
<hr />
<h2>Törzshálózati modulok</h2>
<h3>Modul: Internet Edge Segment</h3>
<p>Az Internet Edge az, ahol a szervezet találkozik a külvilággal. Ez a modul a következőket tartalmazza:</p>
<ul>
<li><strong>WAN / Internet áramkörök</strong>(MPLS, DIA, szélessávú, LTE / 5G)</li>
<li><strong>Nyelvrouterek</strong>(BGP peering, WAN termination)</li>
<li><strong>Tűzfalak</strong>(nagyvonalú ellenőrzés, NAT, VPN terminálás)</li>
<li><strong>VLAN szegmentáció</strong>funkcionális szétválasztáshoz</li>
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
<p><strong>A legfontosabb tervezési elvek:</strong></p>
<ul>
<li>Sokszínű szolgáltatók redundáns áramkörei</li>
<li>Tűzfal magas elérhetőségű párok</li>
<li>A VLAN-határok tisztázása a trösztellenes zónák között</li>
<li>L3 pont-pont kapcsolat router és tűzfal között</li>
</ul>
<hr />
<h3>Modul: Belső él / DMZ Tier</h3>
<p>Közép- és nagyméretű helyszínek esetében a belső él összesítési réteget biztosít az ellenőrzött sugárterhelést igénylő szolgáltatások számára, vagy átmeneti pontként szolgál a biztonsági zónák között.</p>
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
<p><strong>Szolgáltatások általában belső él:</strong></p>
<ul>
<li>Vezeték nélküli LAN vezérlők (WLC)</li>
<li>Webproxyok és tartalomszűrők</li>
<li>VPN-kondenzátorok</li>
<li>DNS / DHCP infrastruktúra</li>
<li>Töltőernyők</li>
<li>Ugrás / bástya kiszolgálók</li>
</ul>
<hr />
<h3>Modul: Törzsréteg</h3>
<p>A mag a nagy sebességű gerinc, amely összeköti az összes többi modult. Optimalizálni kell:</p>
<ul>
<li>Maximális áthaladás</li>
<li>Minimális késleltetés</li>
<li>Magas rendelkezésre állás</li>
<li>Egyszerű, gyors továbbítás</li>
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
<p><strong>Alaptervezési elvek:</strong></p>
<ul>
<li>Nincs közvetlenül csatlakoztatott végfelhasználói eszköz</li>
<li>L3 útvonal magkapcsolók között (nincs kerítőfa)</li>
<li>Egyenértékű költségű többirányú menetvonal (ECMP) a terhelés elosztásához</li>
<li>Gyors konvergenciakódok</li>
</ul>
<hr />
<h3>Modul: Elosztó réteg</h3>
<p>A Distribution réteg aggregátumok Hozzáférés kapcsolók és a politika. Ez az a hely, ahol a hálózati tervezés választásai a legváltozatosabb a telephely igényei alapján.</p>
<hr />
<h2>Elosztási küszöbértékek</h2>
<h3>Változat 1: L3 Administration (Routed Access)</h3>
<p>Ebben a design, a forgalmazási és hozzáférési rétegek<strong>L3 szomszédos</strong>- minden hozzáférési kapcsoló saját IP alhálózattal rendelkezik, és közvetlenül a forgalmazáshoz vezet.</p>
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
<p><strong>Alhálózati hozzárendelési példa:</strong></p>
<p>- 124
- 124; - 124; - 124
a 124d. pont helyébe a következő szöveg lép:
a 124; DistA to Access- 124; 10.x.2.0 / 30 a 124-hez
a 124; az Access-124; 10.x.2.4 / 30 a 124-től az Access- ig
- User VLAN
- 124; Access-2 User VLAN</p>
<p><strong>Előnyök:</strong></p>
<ul>
<li>Minden egyes hozzáférési kapcsolónál a műsorszórási tartomány izolálása</li>
<li>Egyszerűsített problémamegoldás (az alhálózathoz tartozó kérdések)</li>
<li>A forgalmazás és a hozzáférés között nincs faforgács</li>
<li>Az eloszlási rétegen lehetséges összegzés</li>
</ul>
<p><strong>Megfontolás:</strong></p>
<ul>
<li>L3-as csatlakozó kapcsolókat igényel</li>
<li>DHCP relé konfiguráció minden hozzáférési kapcsolón</li>
<li>Bonyolultabb IP-címkezelés</li>
</ul>
<hr />
<h3>Változat: MCLAG LACP Trunks-szal</h3>
<p>Ez a kialakítás<strong>Multi-Chasis Link Aggregation (MCLAG)</strong>megoszlás<strong>LAKCS-kötvények</strong>a trunked VLANs-t szállító kapcsolókhoz.</p>
<blockquote>
<p><strong>Védor Terminológia</strong>: Cisco hívja ezt a vPC (Virtual Port Channel), Arista használ MLAG, Juniper használ MC-LAG, és HPE / Aruba használ VSX. A funkcionális viselkedés hasonló az eladóknál.</p>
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
<p><strong>SVI elhelyezés (VRRP VIP on Distribution Pair):</strong></p>
<ul>
<li>VLAN 100: 10.x.32.1 / 24</li>
<li>VLAN 110: 10.x.64.1 / 24</li>
<li>VLAN 120: 10.x.96.1 / 24</li>
</ul>
<p><strong>VLAN Trunk konfiguráció:</strong></p>
<p>Az Európai Parlament és a Tanács (EU) 2015 / 2446 rendelete (2015. október 25.) a személyes adatok feldolgozása tekintetében az egyének védelméről, valamint az ilyen adatok szabad áramlásáról (HL L 298., 2015.10.26., 1. o.)
- 124; - 124; - 124; - 124
Az e rendeletben előírt intézkedések összhangban vannak a Növények, Állatok, Élelmiszerek és Takarmányok Állandó Bizottságának véleményével
Az e rendeletben előírt intézkedések összhangban vannak a Növények, Állatok, Élelmiszerek és Takarmányok Állandó Bizottságának véleményével
Az e rendeletben előírt intézkedések összhangban vannak a Növények, Állatok, Élelmiszerek és Takarmányok Állandó Bizottságának véleményével
(fel nem használt)</p>
<p><strong>MCLAG juttatások:</strong></p>
<ul>
<li>Aktive- aktív továbbítás (mindkét feltöltés felhasználva)</li>
<li>Másodperces hiba</li>
<li>Egyetlen logikai váltás a hozzáférés szempontjából</li>
<li>Nincs kereszteződés</li>
</ul>
<p><strong>Megfontolás:</strong></p>
<ul>
<li>VLANs span többszörös hozzáférési kapcsolók (nagyobb sugárzási tartományok)</li>
<li>MCLAG peer- link válhat szűk</li>
<li>STP még mindig szükséges, mint a hurok megelőzés biztonsági</li>
</ul>
<hr />
<h3>Változat: Border Leaf for Spine / Leaf Datacenter</h3>
<p>Az adatbevitel környezetében az eloszlási réteg a<strong>Border Leaf</strong>a gerinc / levél szövetet a vállalati hálózat többi részéhez köti.</p>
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
<p><strong>Datacenter Fabric Részletek:</strong></p>
<p>Az Európai Parlament és a Tanács 1095 / 2010 / EU rendelete
- 124; - 124; - 124
a 124. rovatot<strong>Underlay</strong>az 124; eBGP (ASN / kapcsoló) vagy az OSPF a 124
a 124. rovatot<strong>Átfedés</strong>a 124; VXLAN EVPN vezérlésű repülővel
a 124. rovatot<strong>Border Leaf</strong>a VXLAN- to- VLAN átjáró, külső útvonalak, inter- VRF útvonal, 124
a 124. rovatot<strong>Leaf Worklocks</strong>a 124; Számítógép, Tároló, Hang / UC, Infrastruktúra 124</p>
<p><strong>Előnyök:</strong></p>
<ul>
<li>Masszív vízszintes skála (szükség esetén adja hozzá a levélpárokat)</li>
<li>Nem blokkoló szövet architektúra</li>
<li>Multi- tenancy via VRF / VNI</li>
<li>Optimális keleti forgalom</li>
</ul>
<p><strong>Megfontolás:</strong></p>
<ul>
<li>A VXLAN / EVPN működési összetettsége</li>
<li>Szakképzettség szükséges</li>
<li>Magasabb felszerelési költségek</li>
</ul>
<hr />
<h2>Modul: Hozzáférési réteg</h2>
<p>A hozzáférési réteg az, ahol a végberendezések csatlakoznak. A disztribúciós topológiától függetlenül a hozzáférési kapcsolók biztosítják:</p>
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
<p><strong>Hozzáférés a réteg biztonsági jellemzői:</strong></p>
<ul>
<li>802.1X / MAB hitelesítés</li>
<li>Dinamikus VLAN megbízás</li>
<li>Kikötővédelem</li>
<li>DHCP szaglászás</li>
<li>Dinamikus ARP ellenőrzés</li>
<li>IP forrásőr</li>
</ul>
<hr />
<h2>Teljes moduláris topológia</h2>
<p>Így kapcsolódik össze minden modul egy teljes vállalati hálózathoz:</p>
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
<h2>IP stratégia kezelése VRF izolációval</h2>
<h3>A kihívás a Multi- Segment, Multi- VRF Design</h3>
<p>Amikor a hálózatok egyre több biztonsági zónát, üzleti egységeket vagy megfelelési határokat tartalmaznak,<strong>VRF (virtuális routing és továbbítás)</strong>biztosítja az útvonaltábla elkülönítését. A kockázatitőke-alapok több meghatározási szintre történő kiterjesztése azonban összetettebbé teszi:</p>
<ul>
<li>Minden L3 komp egy tranzit alhálót igényel</li>
<li>Sub- interface szorozza a konfiguráció összetettségét</li>
<li>Problémamegoldó spans több útválasztási asztal</li>
<li>Dokumentáció kell nyomon követni VRF tagság minden szinten</li>
</ul>
<h3>Alhálózat stratégia</h3>
<p>A jól megtervezett alhálózati séma felismerhetővé teszi a mintákat, csökkentve a kognitív terhelést és konfigurációs hibákat.</p>
<h4>Példa: Nagy gyártási terület (10.0.0.0 / 13)</h4>
<p><strong>Webhely hozzárendelése:</strong>10.0.0.0 / 13 (Alpha gyártási terület) - 524,286 használható</p>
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
<p><strong>Transit Segment Detail (10.0.0.0 / 23 - 510 használható IP):</strong></p>
<p>a 124; a 124; a 124; a link leírása
- 124; - 124
- 124; 10.0.0.0 / 30
- 124; 10.0.0.4 / 30
Az Európai Unió Hivatalos Lapja
Az Európai Unió Hivatalos Lapja
- 124; 10.0.0.16 / 30
Az Európai Unió Hivatalos Lapja
- 124; 10.0.0.24 / 30
Az Európai Unió Hivatalos Lapja
Az Európai Unió Hivatalos Lapja
Az Európai Unió Hivatalos Lapja
- 124; 10.0.0.40 / 30
- 124; 10. 0. 44 / 30
- 124;... 124; (A minta folytatódik) 124</p>
<blockquote>
<p><strong>Megjegyzés:</strong>/ 31 alháló (RFC 3021) használható a pont-to-point linkekhez is, a címtér megőrzése érdekében.</p>
</blockquote>
<h3>Mintavételi előnyök</h3>
<p>Ha az alhálózat mintái konzisztensek a kockázatitőke-alapok között:</p>
<p>- 124; Mit tudsz? 124; Mit tudsz infer? 124
[...]
d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.d.@@
A 124; Access- SW- 5 felhasználók a 10.0.36.0 / 24 A 124; A biztonsági kamerák ugyanazon a kapcsolón 10.2.36.0 / 24 A 124
Az Alpha-terület 10.0.0.0 / 13</p>
<p>A mérnökök így:</p>
<ul>
<li>Az IP-címek előrejelzése egyeztetés nélkül</li>
<li>Azonnal fel kell ismerni a rosszul konfigurált alhálókat</li>
<li>Automatizálási sablonok létrehozása, amelyek a kockázatitőke-alapok között működnek</li>
<li>Az új személyzet képzése a mintán, nem memorizálás</li>
</ul>
<hr />
<h2>Webhely mérete sablonok</h2>
<h3>Kisméretű honlapok sablonja (fiókiroda)</h3>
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
<p><strong>Kis telephely tervezési megjegyzések:</strong></p>
<ul>
<li><strong>Összecsukott tervezés</strong>: Minden funkció minimális hardverben</li>
<li><strong>Alhálózat</strong>: / 24 vagy / 23 helyenként</li>
<li><strong>Példa</strong>: 10.100.0 / 24 (001-es oldal)</li>
</ul>
<h3>Középsite sablon (Regionális Hivatal)</h3>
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
<p><strong>Közepes oldaltervezési megjegyzések:</strong></p>
<ul>
<li><strong>Részleges modularitás</strong>: Távolsági él és hozzáférési szintek</li>
<li><strong>Alhálózat</strong>: / 21 helyenként (2,046 IP)</li>
<li><strong>Példa</strong>: 10.50.0 / 21 (050-es oldal)</li>
</ul>
<h3>Nagy telek sablon (főhadiszállás / Campus)</h3>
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
<p><strong>Nagy telek tervezési megjegyzések:</strong></p>
<ul>
<li><strong>Teljes modularitás</strong>: Minden szint fizikailag elkülönítve</li>
<li><strong>Alhálózat</strong>: / 13 - / 15 helyenként (VRF-szám alapján)</li>
<li><strong>Példa</strong>: 10.0.0.0 / 13 (HQ) - 524,286 IP</li>
</ul>
<hr />
<h2>VRF és L3 szegmentáció: Előnyök és komplexitás</h2>
<h3>Az L3 szegmentáció előnyei Sub- interfészekkel</h3>
<ol>
<li><strong>Biztonsági izoláció</strong>: A kockázatitőke-alapok közötti forgalomnak át kell haladnia egy tűzfalon vagy egy politikai eszközön</li>
<li><strong>Blast Radius Conisation</strong>: Kompromittált szegmens nem érheti el közvetlenül más kockázatitőke-alapokat</li>
<li><strong>Megfelelési határok</strong>: PCI, HIPAA vagy OT hálózatok külön útvonalakon</li>
<li><strong>Forgalomtervezés</strong>: Eltérő útvonalpolitika VRF-enként</li>
</ol>
<h3>A Complexity Trade</h3>
<p>Ha a szegmenseknek több szinten is ki kell terjedniük, minden L3-as határ a következő konfigurációval bővül:</p>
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
<p><strong>Beállítások:</strong></p>
<ul>
<li>5 részinterfész VRF-enként menetvonalanként</li>
<li>4 VRF × 5 alpont = 20 alinterfész kapcsolónként</li>
<li>Az egyes VRF-ben található protokollcsatlakozások átállítása</li>
<li>Route- szivárgás vagy tűzfal szabályok az inter- VRF forgalomra</li>
</ul>
<h3>Minősítési stratégiák</h3>
<ol>
<li><strong>Határérték VRF-szám</strong>: Csak a tényleges elkülönítési követelmények céljára létrehozott kockázatitőke-alapok</li>
<li><strong>Inter- VRF útvonal központosítása</strong>: Egyetlen tűzfal-politikai pont vs</li>
<li><strong>VXLAN / EVPN használata</strong>: Overlay csökkenti a fizikai részinterfész permetezés</li>
<li><strong>Automatikus ellátás</strong>: A sablonok biztosítják a konzisztens konfigurációt</li>
<li><strong>A minta dokumentálása</strong>: Amint megtanultuk, a minták gyorsabbak, mint a felpillantás</li>
</ol>
<hr />
<h2>Összefoglaló: Mérhető hálózati minta építése</h2>
<p>A moduláris hálózati tervezés célja a<strong>ismételhető minta</strong>amely lehetővé teszi:</p>
<p>- 124; 124; Sites - 124; Pattern - 124
- 124; - 124; - - 124; - - 124
Az UTM + egykapcsolókészüléke, / 24 telephelyenként
- 124; Közepes - 124; 1000 + - 124; Edge + MCLAG disztribúció + hozzáférés, / 21 / helyszín - 124
a 124; nagyméretű 124; 100 + 124; teljes moduláris (Edge, Internal Edge, Core, Distribution variánsok, DC szövet), / 13- / 15 telephelyenként</p>
<h3>Kulcsfogók</h3>
<ol>
<li><strong>A modulok határokat hoznak létre</strong>: Minden modul egy meghatározott cél és interfész</li>
<li><strong>Minták lehetővé teszi a skála</strong>: Ugyanaz a tervezés minden helyszínen csökkenti a képzést és a hibákat</li>
<li><strong>A kockázatitőke-alapok biztosítják az elkülönítést</strong>: De a konfiguráció összetettsége minden szinten</li>
<li><strong>Alhálózati tervrajzok</strong>: A jósolható címzés csökkenti a kognitív terhelést</li>
<li><strong>Az eloszlás a szükségesség függvényében változik</strong>: L3 szomszédos, MCLAG / LACP, vagy gerinc / levél</li>
<li><strong>Az oldal jobb mérete</strong>: Ne mérje túl a kis oldalak</li>
</ol>
<p>E minták meghatározásával és következetes alkalmazásával a szervezetek olyan hálózatokat építhetnek, amelyek egyetlen fiókirodától egy globális vállalkozásig terjednek - mindezt a működési egyszerűség és a biztonság fenntartása mellett.</p>
<hr />
<p><em>Article version 2.0 Wonder124; Published 2026- 02- 02 Wonder124; Updated with PlantUML nwdiag diagramok</em></p>
