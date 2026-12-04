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
<h2>Enkonduko al Modular Network Design</h2>
<p>Retomoduleco estas la praktiko de dizajnado de retoj kiel interligitaj, speciale konstruitaj segmentoj prefere ol monolitaj strukturoj. Ĉiu modulo servas specifan funkcion, difinis limojn, kaj ligas al apudaj moduloj tra bon-understood interfacoj. Tiu aliro transformas sendostacian dezajnon de arto en ripeteblan inĝenieristikdisciplinon.</p>
<p>La potenco de modulareco kuŝas en sia kapablo krei<strong>antaŭvideblaj padronoj</strong>tio povas esti uzita konstante trans la tuta infrastruktura piedsigno de organizo - ĉu tio enhavas dekojn de miloj da malgrandaj ejoj, miloj da mezaj ejoj, aŭ centojn da grandaj entreprenkampusoj.</p>
<h2>Kial modemaj aferoj</h2>
<h3>Profitoj Trans Ĉiuj Reto-Staloj</h3>
<p>Utilaj | Malgrandaj Lokoj | Mezaj Lokoj | Grandaj Ejoj
- - - - - - - - - - - - - - - - - - - - -
*<strong>Simpligita Problemoj</strong>Ununura inĝeniero povas kompreni tutan topologion | Teamoj povas specialigi de modulo | Klara eskalado padoj inter moduloj
*<strong>Antaŭdirebla Scaling</strong>Aldonu modulojn kiel bezonite | Clone pruvis padronojn | Extend sen restrukturi
*<strong>Konsista sekureco</strong>Samaj politikoj ĉie | Uniformo observposturo | Auditable limoj |
*<strong>Operational Efficiency</strong>÷ Aŭtomata provizado - Normigita ŝanĝadministrado
*<strong>Kostokontrolo</strong>Dekstra-grandioza ĉiu modulo | Bulk aĉetanta per modulo tipo | Lifecycle administrado de tavolo</p>
<h3>La Scaling Challenge</h3>
<p>Organizoj malofte restas senmovaj. modula dezajno devas alĝustigi:</p>
<ul>
<li><strong>10,000+ malgrandaj ejoj</strong>Branĉoficoj, podetalaj lokoj, malproksimaj instalaĵoj</li>
<li><strong>1,000+ mezaj ejoj</strong>Regionaj oficoj, distribuocentroj, produktadplantoj</li>
<li><strong>100 + grandaj ejoj</strong>Ĉefsidejo, datencentroj, gravaj kampusoj</li>
</ul>
<p>Sen modulareco, ĉiu ejo iĝas unika neĝflago postulanta specialadaptitan dokumentadon, specialecan trejnadon, kaj unufojan maltrankviliĝon. Kun modulado, inĝeniero kiu komprenas la padronon povas labori efike en iu loko.</p>
<hr />
<h2>Core Network Modules</h2>
<h3>Modulo 1: Internet Edge Segment</h3>
<p>La Interreta Rando estas kie via organizo renkontas la eksteran mondon. Tiu modulo enhavas:</p>
<ul>
<li><strong>WAN/Interreto cirkvitoj</strong>(MPLS, DIA, larĝbendo, LTE/5G)</li>
<li><strong>Edge-kuristoj</strong>(BGP-kunulado, WAN-fino)</li>
<li><strong>Fajromuroj</strong>(ŝtata inspektado, NAT, VPN fino)</li>
<li><strong>VLAN segmentigo</strong>por funkcia apartigo</li>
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
<p><strong>Esencaj dezajnoprincipoj:</strong></p>
<ul>
<li>Redundaj cirkvitoj de diversspecaj provizantoj</li>
<li>Fajromuro alt-haveblaj paroj</li>
<li>Klaraj VLAN-limoj inter kuratorzonoj</li>
<li>L3 punkto-al-punktaj ligiloj inter itineristo kaj fajromuro</li>
</ul>
<hr />
<h3>Modulo 2: Internal Edge / DMZ Parto Tier</h3>
<p>Por mezaj kaj grandaj ejoj, la Interna Rando disponigas agregtavolon por servoj kiuj postulas kontrolitan malkovron aŭ funkcias kiel transirpunktoj inter sekurecaj zonoj.</p>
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
<p><strong>Servoj Tipe en Interna Rando:</strong></p>
<ul>
<li>Wireless LAN-Kontrolantoj (WLC)</li>
<li>Web Proxies kaj enhavo filtriloj</li>
<li>VPN koncentriĝis</li>
<li>DNS/DHCP-infrastrukturo</li>
<li>Load balanciĝas</li>
<li>Salto gastigas / bastionservilojn</li>
</ul>
<hr />
<h3>Modulo 3: Core Layer</h3>
<p>La Kerno estas la altrapida spino kiu interligas ĉiujn aliajn modulojn. Ĝi devus esti optimumigita por:</p>
<ul>
<li>Maksimuma trairo</li>
<li>Minimuma latenteco</li>
<li>Alta havebleco</li>
<li>Simpla, rapida antaŭenirado</li>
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
<p><strong>Kernaj dezajnoprincipoj:</strong></p>
<ul>
<li>Neniu rekte fiksita finuzebla aparatoj</li>
<li>L3 routing inter kernŝaltiloj (neniu enhavanta arbon)</li>
<li>Egal-kosta multipado (ECMP) por ŝarĝdistribuo</li>
<li>Rapida konverĝo protokolas</li>
</ul>
<hr />
<h3>Modulo 4: Distribuo Layer</h3>
<p>La distribuotavolo agregas Alirajn ŝaltilojn kaj devigas politikon. Tio estas kie sendostaciaj dezajnoelektoj havas la plej varion bazitan sur retejopostuloj.</p>
<hr />
<h2>Distribuado</h2>
<h3>Variado 1: L3 Adjacent (Routed Access)</h3>
<p>En tiu dezajno, la distribuo kaj alirtavoloj estas<strong>L3 apuda</strong>-ĉiu alirŝaltilo havas sian propran IP-subeton kaj itinerojn rekte al distribuo.</p>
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
<p><strong>Subnet Allocation Ekzemplo:</strong></p>
<p>L[redakti]
-
Distribuo al Core | 10.x.1.0/30, 10.x.1.4/30
Dist-A al Aliro-1-10.x.2.0/30
Dist-B al Aliro-1-10.x.2.4/30
Aliro-1 Uzanto VLAN | 10.x.32.0/24
Aliro-2 Uzanto VLAN | 10.x.33.0/24</p>
<p><strong>Avantaĝoj:</strong></p>
<ul>
<li>Elsendo domajna izoliteco ĉe ĉiu alirŝaltilo</li>
<li>Simpligita mishokado (temoj enhavitaj al subreto)</li>
<li>Ne enhavante arbon inter distribuo kaj aliro</li>
<li>Summarization ebla ĉe distribuotavolo</li>
</ul>
<p><strong>Konsidero:</strong></p>
<ul>
<li>Postuloj L3-kapablaj alirŝaltiloj</li>
<li>DHCP relajas konfiguracio sur ĉiu alirŝaltilo</li>
<li>Pli kompleksa IP adresadministrado</li>
</ul>
<hr />
<h3>Variado 2: MCLAG kun LACP Trunks</h3>
<p>Ĉi tiu dezajno uzas<strong>Multi-Chassis Link Aggregation (MCLAG)</strong>ĉe distribuo kun<strong>LACP obligacioj</strong>por aliri ŝaltilojn portante trunkitajn VLANojn.</p>
<blockquote>
<p><strong>Vendor Terminologio</strong>Cisco nomas tiun vPC (Virtual Port Channel), Arista uzas MLAG, Juniper uzas MC-LAG, kaj HPE/Aruba uzas VSX. La funkcia konduto estas simila trans vendistoj.</p>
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
<p><strong>SVI Placement (VRRP gravulo sur Distribution Pair):</strong></p>
<ul>
<li>VLAN 100: 10.x.32.1/24</li>
<li>VLAN 110: 10.x.64.1/24</li>
<li>VLAN 120: 10.x.96.1/24</li>
</ul>
<p><strong>VLAN Trunk Configuration:</strong></p>
<p>Port-Channel - VLANoj
- - - - - - - - - -
Po1 (MCLAG) | 100,110,120 | Aliro-1
Po2 (MCLAG) | 100,110,120,130 | Aliro-2 |
Po3 (MCLAG) | 100,110 | Aliro-3 |
999 (unuita)</p>
<p><strong>MCLAG-helpoj:</strong></p>
<ul>
<li>Aktiva antaŭenirado (ambaŭ uplinks utiligis)</li>
<li>Sub-dua malsukcesas</li>
<li>Ununura logika ŝanĝo de alirperspektivo</li>
<li>Neniu arboblokado</li>
</ul>
<p><strong>Konsidero:</strong></p>
<ul>
<li>VLANoj enhavas multoblajn alirŝaltilojn (pli grandaj radielsendaj domajnoj)</li>
<li>MCLAG-kunul-ligo povas iĝi proplempunkto</li>
<li>STP daŭre postulis kiel buklo preventa rezervo</li>
</ul>
<hr />
<h3>Variado 3: Border Leaf por Spine/Leaf Datacenter</h3>
<p>En datencentraj medioj, la distribuotavolo iĝas la<strong>Limo Leaf</strong>liganta la spinon/folian ŝtofon al la resto de la entreprenreto.</p>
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
<p><strong>Datacenter Ŝtofo Detaloj:</strong></p>
<p>Komponento - funkcio
- - - - - - -
*<strong>Suba maldekstra</strong>eBGP (ASN per ŝaltilo) aŭ OSPF
*<strong>Trovado</strong>VXLAN kun EVPN-kontrolaviadilo
*<strong>Limo Leaf</strong>VXLAN-al-VLAN-enirejo, Eksteraj itineroj, Inter-VRF-routing
*<strong>Leaf Workloads</strong>Komputado, Storage, Voĉo/UC, Infrastructure</p>
<p><strong>Avantaĝoj:</strong></p>
<ul>
<li>Masiva horizontala skalo (adaptitaj folioparoj kiel bezonite)</li>
<li>Non-bloka ŝtofoarkitekturo</li>
<li>Multi-tenancy per VRF/VNI</li>
<li>Optimal orientokcidentaj trafikpadronoj</li>
</ul>
<p><strong>Konsidero:</strong></p>
<ul>
<li>Funkcia komplekseco de VXLAN/EVPN</li>
<li>Specialigitaj kapabloj postulis</li>
<li>Pli alta ekipaĵo kostas</li>
</ul>
<hr />
<h2>Modulo 5: Aliro Layer</h2>
<p>La Alira tavolo estas kie finaparatoj ligas. Nekonsiderante distribuotopologio, alirŝaltiloj disponigas:</p>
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
<p><strong>Aliro Layer Security Features:</strong></p>
<ul>
<li>802.1X/MAB-konfirmiĝo</li>
<li>Dinamika VLAN-taskoj</li>
<li>Portsekureco</li>
<li>DHCP</li>
<li>Dinamika ARP-inspektado</li>
<li>IP Source Guard</li>
</ul>
<hr />
<h2>Kompleta Modula Topology</h2>
<p>Jen kiel ĉiuj moduloj ligas por formi kompletan entreprenan reton:</p>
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
<h2>IP Addressing Strategio kun VRF Isolation</h2>
<h3>La Defio de Multi-Segment, Multi-VRF Design</h3>
<p>Kiam retoj kreskas por inkludi multoblajn sekurecajn zonojn, komercunuojn, aŭ observlimojn,<strong>VRF (Virtual Routing kaj Antaŭening)</strong>disponigas itineron tablo izoliteco. Tamen, etendante VRFojn tra multoblaj partoj aldonas kompleksecon:</p>
<ul>
<li>Ĉiu L3 lupo postulas transitsubnet</li>
<li>Sub-interfacoj multobligas konfiguraciokompleksecon</li>
<li>Troubleshooting enhavas multoblajn routing tablojn</li>
<li>Dokumentado devas spuri VRF-membrecon ĉe ĉiu parto</li>
</ul>
<h3>Subnet Schema Strategio</h3>
<p>Bon-dizajnita subnetskemo faras padronojn rekoneblaj, reduktante kognan ŝarĝon kaj konfiguracioerarojn.</p>
<h4>Ekzemplo: Granda Produktado-areo (10.0.0.0/13)</h4>
<p><strong>Retejo Allocation:</strong>10.0.0.0/13 (Manufacturing Site Alpha) - 524,286 uzeblaj gastigantoj</p>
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
<p><strong>Transit Segment Detail (10.0.0.0/23 - 510 uzeblaj IPoj):</strong></p>
<p>Subnet | L[redakti | redakti fonton]
- - - - - - - - - - - - - - - - - - - -
10.0.0.0/30 | FW-Inside
10.0.0.4/30 - FW-Inside
10.0.0.8/30 - Interna-Edge-A
10.0.0.12/30
10.0.0.16/30
10.0.0.20/30 | Interna-Edge-B
10.0.0.24/30 | Core-A → Distribuo-A
10.0.0.28/30 | Core-A
10.0.0.32/30 | Core-B
10.0.0.36/30 | Core-B
10.0.0.40/30 | Distribution-A → Aliro-SW-1
10.0.0.44/30 | Distribution-B → Aliro-SW-1
(Paco daŭras)</p>
<blockquote>
<p><strong>Notu:</strong>/31 subretoj (RFC 3021) ankaŭ povas esti uzitaj por punkto-al-punktaj ligiloj, konservante adresspacon.</p>
</blockquote>
<h3>Padrono-Rekono Profitoj</h3>
<p>Kiam subnetpadronoj estas kongruaj trans VRFoj:</p>
<p>Kion vi scias, kion vi povas fari
- - - - - - - - - - - - - - - - - - - - - - - - - - -
Transitligo en Corporate uzas 10.0.0.40/30 | Gasekvivalento estas 10.1.0.40/30|
Aliro-SW-5 uzantoj estas sur 10.0.36.0/24 | Sekurecaj fotiloj sur sama ŝaltilo estas 10.2.36.0/24
La retejo Alfao estas 10.0.0.0/13 | Site Beta povus esti 10.8.0.0/13</p>
<p>Tio permesas al inĝenieroj:</p>
<ul>
<li>Predict IP traktas sen konsultado de dokumentaro</li>
<li>Rekoni miskonfiguritajn subretojn tuj</li>
<li>Krei aŭtomatig ŝablonojn kiuj laboras trans VRFs</li>
<li>Trajno nova stabo sur la padrono, ne parkerigo</li>
</ul>
<hr />
<h2>Situo de Size</h2>
<h3>Malgranda retejo (Branch Office)</h3>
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
<p><strong>Malgranda retejo Design Notes:</strong></p>
<ul>
<li><strong>Streĉita dezajno</strong>Ĉiuj funkcioj en minimuma aparataro</li>
<li><strong>Subnet</strong>/24 aŭ /23 per ejo</li>
<li><strong>Ekzemplo</strong>10.100.1.0/24 (Site 001)</li>
</ul>
<h3>Medium Site (Regiona Oficejo)</h3>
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
<li><strong>Parta Modularity</strong>Distinct Edge kaj Aliraj partoj</li>
<li><strong>Subnet</strong>2,046 IPs)</li>
<li><strong>Ekzemplo</strong>10.50.0.0/21 (Site 050)</li>
</ul>
<h3>Granda Ejo (Headquarters/Campus)</h3>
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
<p><strong>Granda retejo Design Notes:</strong></p>
<ul>
<li><strong>Plena modereco</strong>Ĉiuj partoj fizike apartigas</li>
<li><strong>Subnet</strong>/13 al /15 per ejo (bazita sur VRF-kalkulo)</li>
<li><strong>Ekzemplo</strong>10.0.0.0/13 (ĉefkomandejo) - 524,286 IPs</li>
</ul>
<hr />
<h2>VRF kaj L3 Segmentation: Profitoj kaj Complexity</h2>
<h3>Profitoj de L3 Segmentation kun Sub-Interfaces</h3>
<ol>
<li><strong>Sekureco Isolation</strong>Trafiko inter VRFoj devas kruci fajromuron aŭ strategiaparaton</li>
<li><strong>Blast Radius Enigo</strong>Kompromiso ne povas rekte atingi aliajn VRFojn</li>
<li><strong>Kompetentaj Boundaries</strong>PCI, HIPAA, aŭ OT retoj en apartaj routing domajnoj</li>
<li><strong>Trafika Inĝenieristiko</strong>Malsamaj venkantaj politikoj per VRF</li>
</ol>
<h3>La Complexity Tradeoff</h3>
<p>Kiam segmentoj devas etendi tra multoblaj partoj, ĉiu L3 limo aldonas konfiguracio supre:</p>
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
<p><strong>Transformo supre:</strong></p>
<ul>
<li>5 Sub-interfacoj per VRF per pado</li>
<li>4 VRFoj × 5 sub-ints = 20 sub-interfacoj per ŝaltilo</li>
<li>Routing protokolas malhelpojn en ĉiu VRF</li>
<li>Itinero-fermado aŭ fajromuraj reguloj por inter-VRF-trafiko</li>
</ul>
<h3>Mitigation Strategies</h3>
<ol>
<li><strong>Limo VRF-kalkulo</strong>Nur krei VRFojn por originalaj izolaj postuloj</li>
<li><strong>Centrigi inter-VRF routing</strong>Ununura fajromuro strategiopunkto vs. distribuita</li>
<li><strong>Uzu VXLAN/EVPN</strong>Trolay reduktas fizikan sub-interfacon</li>
<li><strong>Aŭtomatigo</strong>· s certigas konsekvencan konfiguracion</li>
<li><strong>Dokumentas la padronon</strong>Post kiam lernite, padronoj estas pli rapidaj ol aspekto</li>
</ol>
<hr />
<h2>Resumo: Konstruante Scalable Network Padron</h2>
<p>La celo de modula sendostacia dezajno devas krei<strong>ripetebla padrono</strong>tio ebligas:</p>
<p>Tumulto (paĝoj)
- - - - - -
Malgranda | 10,000+ | Kolapsita UTM + ununura ŝaltilo, /24 per ejo
1 + − Edge + MCLAG-distribuo + aliro, /21 per ejo
Granda | 100+ | Plena modula (Edge, Internal Edge, Core, Distribution variaĵoj, Dc ŝtofo), /13-/15 per ejo</p>
<h3>La ŝlosiloj</h3>
<ol>
<li><strong>Moduloj kreas limojn</strong>Ĉiu modulo havas difinitan celon kaj interfacon</li>
<li><strong>Padronoj ebligas skalon</strong>Sama dezajno en ĉiu ejo reduktas trejnadon kaj erarojn</li>
<li><strong>VRFoj disponigas izolitecon</strong>Sed aldoni konfiguracion ĉe ĉiu parto</li>
<li><strong>Subnet-skemoj</strong>Antaŭdirebla traktado reduktas kognan ŝarĝon</li>
<li><strong>Distribuo varias laŭ bezono</strong>L3 apuda, MCLAG/LACP, aŭ spino/leaf</li>
<li><strong>Dekstra grandeco por la retejo</strong>Ne tro-motoraj malgrandaj ejoj</li>
</ol>
<p>Establante tiujn padronojn kaj uzante ilin konstante, organizoj povas konstrui retojn kiuj skalas de ununura branĉoficejo ĝis tutmonda entrepreno - ĉio konservante funkcian simplecon kaj sekurecposturon.</p>
<hr />
<p><em>Artikolo versio 2.0 Publikigita 2026-02-02| Ĝisdatigita kun PlantUML nwdiag diagramoj</em></p>
