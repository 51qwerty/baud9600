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

<h1>Modularno oblikovanje omrežja: Skalable Architecture Framework</h1>
<h2>Uvod v oblikovanje modularnega omrežja</h2>
<p>Optična modularnost je praksa oblikovanja omrežij kot medsebojno povezanih, namensko zgrajenih segmentov in ne monolitnih struktur. Vsak modul služi določeni funkciji, je opredelil meje in se prek dobro razumljenih vmesnikov povezuje s sosednjimi moduli. Ta pristop spreminja oblikovanje omrežja iz umetnosti v ponovljivo inženirsko disciplino.</p>
<p>Moč modularnosti leži v njeni sposobnosti ustvarjanja<strong>predvidljivi vzorci</strong>ki jih je mogoče dosledno uporabljati v celotni infrastrukturni odtis neke organizacije – ne glede na to, ali obsegajo na desettisoče majhnih lokacij, tisoče srednjih mest ali stotine velikih poslovnih kampusov.</p>
<h2>Zakaj je modularnost pomembna</h2>
<h3>Koristi v vseh omrežnih lestvicah</h3>
<p>| Benefit | Small Sites | Medium Sites | Large Sites |
|---------|-------------|--------------|-------------|
|<strong>Poenostavljeno odpravljanje težav</strong>| Single engineer can understand entire topology | Teams can specialize by module | Clear escalation paths between module owners |
|<strong>Napovedano razslojevanje</strong>| Add modules as needed | Clone proven patterns | Extend without redesign |
|<strong>Dosledna varnost</strong>| Same policies everywhere | Uniform compliance posture | Auditable boundaries |
|<strong>Operativna učinkovitost</strong>| Template-based deployment | Automated provisioning | Standardized change management |
|<strong>Nadzor stroškov</strong>| Right-size each module | Bulk purchasing by module type | Lifecycle management by tier |</p>
<h3>Izziv, ki se širi</h3>
<p>Organizacije redko ostanejo statične. Modularna zasnova mora vključevati:</p>
<ul>
<li><strong>10.000+ majhna območja</strong>: Podružnice, maloprodajne lokacije, oddaljeni objekti</li>
<li><strong>1000 + srednja območja</strong>: Regijski uradi, distribucijski centri, proizvodni obrati</li>
<li><strong>100+ velika območja</strong>: Sedež, podatkovni centri, večji kampusi</li>
</ul>
<p>Brez modularnosti postane vsaka stran edinstvena snežinka, ki zahteva po meri dokumentacijo, specializirano usposabljanje in enkratno odpravljanje težav. Z modularnostjo lahko inženir, ki razume vzorec, učinkovito deluje na vsakem mestu.</p>
<hr />
<h2>Moduli jedrnega omrežja</h2>
<h3>Modul 1: segment internetnega roba</h3>
<p>Internet Edge je kraj, kjer se vaša organizacija sreča z zunanjim svetom. Ta modul vsebuje:</p>
<ul>
<li><strong>WAN/internetna vezja</strong>(MPLS, DIA, širokopasovni dostop, LTE/5G)</li>
<li><strong>Usmerjevalniki robov</strong>(BGP vohljanje, WAN zaključek)</li>
<li><strong>Požarni zidovi</strong>(državni pregled, NAT, prenehanje VPN)</li>
<li><strong>Delitev VLAN</strong>za funkcionalno ločitev</li>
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

<p><strong>Ključna načela oblikovanja:</strong></p>
<ul>
<li>Redundant vezja različnih ponudnikov</li>
<li>Para visoke razpoložljivosti požarnega zidu</li>
<li>Počistite meje VLAN med območji zaupanja</li>
<li>Povezava L3 od točke do točke med usmerjevalnikom in požarnim zidom</li>
</ul>
<hr />
<h3>Modul 2: Notranji rob / DMZ Stopnja</h3>
<p>Notranji rob za srednje velika in velika mesta zagotavlja agregacijski sloj za storitve, ki zahtevajo nadzorovano izpostavljenost ali služijo kot prehodne točke med varnostnimi območji.</p>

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

<p><strong>Storitve, ki so običajno na notranjem robu:</strong></p>
<ul>
<li>Brezžični krmilniki LAN (WLC)</li>
<li>Spletni filtri in filtri za vsebino</li>
<li>Koncentratorji VPN</li>
<li>Infrastruktura DNS/DHCP</li>
<li>Stroji za uravnoteženje obremenitve</li>
<li>Jump hosts / bastion strežniki</li>
</ul>
<hr />
<h3>Modul 3: jedrna plast</h3>
<p>Jedro je hrbtenica za visoke hitrosti, ki povezuje vse druge module. Optimiziran mora biti za:</p>
<ul>
<li>Največji pretok</li>
<li>Najmanjša zakasnitev</li>
<li>Visoka razpoložljivost</li>
<li>Enostavno, hitro posredovanje</li>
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

<p><strong>Temeljna načela oblikovanja:</strong></p>
<ul>
<li>Brez neposredno pritrjenih naprav za končne uporabnike</li>
<li>L3 routing med jedrnimi stikali (brez poševnega drevesa)</li>
<li>Večsmerni stroški (ECMP) za porazdelitev obremenitve</li>
<li>Hitri konvergenčni protokoli</li>
</ul>
<hr />
<h3>Modul 4: Distribucijska plast</h3>
<p>Distribucijska plast združuje Access stikala in uveljavlja politiko. To je, če so možnosti oblikovanja omrežja najbolj variacije, ki temeljijo na zahtevah mesta.</p>
<hr />
<h2>Distribucijske spremembe stopnje</h2>
<h3>Spreminjanje 1: priključek L3 (usmerjen dostop)</h3>
<p>Pri tej zasnovi sta distribucijska in dostopna plast<strong>L3 sosednja</strong>– ima vsako stikalo za dostop svojo IP podneto in poti neposredno do distribucije.</p>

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

<p><strong>Primer dodelitve podneta:</strong></p>
<p>| Link | Subnet |
|------|--------|
| Distribution to Core | 10.x.1.0/30, 10.x.1.4/30 |
| Dist-A to Access-1 | 10.x.2.0/30 |
| Dist-B to Access-1 | 10.x.2.4/30 |
| Access-1 User VLAN | 10.x.32.0/24 |
| Access-2 User VLAN | 10.x.33.0/24 |</p>
<p><strong>Koristi:</strong></p>
<ul>
<li>Oddajna domena na vsakem dostopnem stikalu</li>
<li>Poenostavljeno odpravljanje težav (vprašanja, ki jih vsebuje podmreža)</li>
<li>Ni razpotegnjenega drevesa med distribucijo in dostopom</li>
<li>Seštevanje je možno na razdelilni plasti</li>
</ul>
<p><strong>Pripombe:</strong></p>
<ul>
<li>Zahtevana dostopna stikala L3</li>
<li>Nastavitev releja DHCP na vsakem dostopnem stikalu</li>
<li>Bolj zapleteno upravljanje naslovov IP</li>
</ul>
<hr />
<h3>Variacija 2: MCLAG s Trunki LAKP</h3>
<p>Ta oblika uporablja<strong>Združevanje več šasije (MCLAG)</strong>ob porazdelitvi z<strong>Obveznice LAKP</strong>za dostop do stikal, ki nosijo deblo VLAN.</p>
<blockquote>
<p><strong>Terminologija prodajalca</strong>: Cisco imenuje to vPC (Virtual Port Channel), Arista uporablja MLAG, Juniper uporablja MC-LAG, HPE/Aruba pa VSX. Funkcionalno vedenje je podobno med prodajalci.</p>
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

<p><strong>Postavitev SVI (VRRP VIP na razdelilnem paru):</strong></p>
<ul>
<li>VLAN 100: 10.x.32.1/24</li>
<li>VLAN 110: 10.x64.1/24</li>
<li>VLAN 120: 10.x.96.1/24</li>
</ul>
<p><strong>Nastavitve Trunk VLAN:</strong></p>
<p>| Port-Channel | VLANs | Destination |
|--------------|-------|-------------|
| Po1 (MCLAG) | 100,110,120 | Access-1 |
| Po2 (MCLAG) | 100,110,120,130 | Access-2 |
| Po3 (MCLAG) | 100,110 | Access-3 |
| Native VLAN | 999 (unused) | — |</p>
<p><strong>Koristi MCLAG:</strong></p>
<ul>
<li>Aktivno-aktivno posredovanje (uporaba obeh povezav)</li>
<li>Podsekundni spodrsljaj</li>
<li>Eno logično stikalo z vidika dostopa</li>
<li>Brez blokiranja dreves</li>
</ul>
<p><strong>Pripombe:</strong></p>
<ul>
<li>VLAN-i raztezajo več dostopovnih stikal (večje domene oddajanja)</li>
<li>MCLAG sovrstna povezava lahko postane ozko grlo</li>
<li>STP je še vedno potreben za preprečevanje zanke</li>
</ul>
<hr />
<h3>Spreminjanje 3: List meje za podatkovno središče Spine/Leaf</h3>
<p>V okolju podatkovnega središča distribucijska plast postane<strong>List meje</strong>povezovanje hrbtenjače/listja z ostalo mrežo podjetij.</p>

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

<p><strong>Podrobnosti o tkanini podatkovnega središča:</strong></p>
<p>| Component | Function |
|-----------|----------|
|<strong>Podloga</strong>| eBGP (ASN per switch) or OSPF |
|<strong>Prekrivanje</strong>| VXLAN with EVPN control plane |
|<strong>List meje</strong>| VXLAN-to-VLAN gateway, External routes, Inter-VRF routing |
|<strong>Listna delovna bremena</strong>| Compute, Storage, Voice/UC, Infrastructure |</p>
<p><strong>Koristi:</strong></p>
<ul>
<li>Masivna vodoravna lestvica (po potrebi dodajte par listov)</li>
<li>Arhitektura neblokiranja tkanine</li>
<li>Multitenance prek VRF/VNI</li>
<li>Optimalni vzorci prometa v smeri vzhod-zahod</li>
</ul>
<p><strong>Pripombe:</strong></p>
<ul>
<li>Operativna zapletenost VXLAN/EVPN</li>
<li>Potrebno strokovno znanje</li>
<li>Višji stroški opreme</li>
</ul>
<hr />
<h2>Modul 5: Plast dostopa</h2>
<p>Plast dostopa je, kjer se končne naprave povezujejo. Ne glede na topologijo distribucije, dostopna stikala zagotavljajo:</p>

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

<p><strong>Lastnosti zaščite plasti:</strong></p>
<ul>
<li>802.1X / MAB overovitev</li>
<li>Dinamična dodelitev VLAN</li>
<li>Varnost pristanišč</li>
<li>DHCP vohljanje</li>
<li>Dinamični pregled ARP</li>
<li>IP izvorna straža</li>
</ul>
<hr />
<h2>Popolna modularna topologija</h2>
<p>Tako se vsi moduli povezujejo v popolno podjetniško mrežo:</p>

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
<h2>Strategija za reševanje IP z osamitvijo VRF</h2>
<h3>Izziv oblikovanja multi-Segmenta, multi-VRF</h3>
<p>Kadar omrežja rastejo, da vključujejo več varnostnih območij, poslovnih enot ali meje skladnosti,<strong>VRF (virtualno usmerjanje in posredovanje)</strong>zagotavlja izolacijo rutne tabele. Vendar razširitev VRF na več stopenj povečuje kompleksnost:</p>
<ul>
<li>Vsak hmelj L3 zahteva tranzitno podneto</li>
<li>Podvmesniki pomnožijo konfiguracijsko kompleksnost</li>
<li>Odpravljanje težav obsega več miz za usmerjanje</li>
<li>Dokumentacija mora spremljati članstvo VRF na vseh stopnjah</li>
</ul>
<h3>Strategija sheme Subnet</h3>
<p>Dobro zasnovana podmrežna shema naredi vzorce prepoznavne, zmanjšuje kognitivne obremenitve in konfiguracijske napake.</p>
<h4>Primer: veliko proizvodno območje (10.0.0.0/13)</h4>
<p><strong>Dodelitev območja:</strong>10.0.0.0/13 (Proizvodnja Alpha) - 524.286 uporabnih gostiteljev</p>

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

<p><strong>Podrobnosti o tranzitnem segmentu (10.0.0/23 – 510 uporabnih IP):</strong></p>
<p>| Subnet | Link Description |
|--------|------------------|
| 10.0.0.0/30 | FW-Inside → Internal-Edge-A |
| 10.0.0.4/30 | FW-Inside → Internal-Edge-B |
| 10.0.0.8/30 | Internal-Edge-A → Core-A |
| 10.0.0.12/30 | Internal-Edge-A → Core-B |
| 10.0.0.16/30 | Internal-Edge-B → Core-A |
| 10.0.0.20/30 | Internal-Edge-B → Core-B |
| 10.0.0.24/30 | Core-A → Distribution-A |
| 10.0.0.28/30 | Core-A → Distribution-B |
| 10.0.0.32/30 | Core-B → Distribution-A |
| 10.0.0.36/30 | Core-B → Distribution-B |
| 10.0.0.40/30 | Distribution-A → Access-SW-1 |
| 10.0.0.44/30 | Distribution-B → Access-SW-1 |
| ... | (Pattern continues) |</p>
<blockquote>
<p><strong>Opomba:</strong>/31 podmreže (RFC 3021) se lahko uporabljajo tudi za povezave od točke do točke, pri čemer se ohranja naslovni prostor.</p>
</blockquote>
<h3>Koristi za priznavanje vzorcev</h3>
<p>Če so podmrežni vzorci skladni v VRF:</p>
<p>| What You Know | What You Can Infer |
|---------------|-------------------|
| Transit link in Corporate uses 10.0.0.40/30 | Guest equivalent is 10.1.0.40/30 |
| Access-SW-5 users are on 10.0.36.0/24 | Security cameras on same switch are 10.2.36.0/24 |
| Site Alpha is 10.0.0.0/13 | Site Beta could be 10.8.0.0/13 |</p>
<p>To omogoča inženirjem, da:</p>
<ul>
<li>Predvidi IP naslove brez vpogleda v dokumentacijo</li>
<li>Takoj prepoznajte napačno nastavljene podmreže</li>
<li>Ustvarite predloge za avtomatizacijo, ki delujejo po VRF</li>
<li>Trenirajte novo osebje po vzorcu, ne pomnjenje</li>
</ul>
<hr />
<h2>Predloge velikosti mesta</h2>
<h3>Predloga za majhno spletno mesto (Branch Office)</h3>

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

<p><strong>Opombe k oblikovanju majhnega območja:</strong></p>
<ul>
<li><strong>Skrito oblikovanje</strong>: Vse funkcije v minimalni strojni opremi</li>
<li><strong>Podmreža</strong>: /24 ali /23 na območje</li>
<li><strong>Primer</strong>: 10.100.1.0/24 (Site 001)</li>
</ul>
<h3>Predloga srednje strani (regionalni urad)</h3>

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

<p><strong>Opombe o oblikovanju srednje strani:</strong></p>
<ul>
<li><strong>Delna modularnost</strong>: Razločen rob in dostop stopnje</li>
<li><strong>Podmreža</strong>:/21 na območje (2.046 IP)</li>
<li><strong>Primer</strong>: 10.50.0.0/21 (stolpec 050)</li>
</ul>
<h3>Predloga velikega mesta (sedež/kampus)</h3>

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

<p><strong>Opombe glede zasnove velikega območja:</strong></p>
<ul>
<li><strong>Polna modularnost</strong>: Vse stopnje fizično ločene</li>
<li><strong>Podmreža</strong>: /13 do /15 na območje (na podlagi števila VRF)</li>
<li><strong>Primer</strong>: 10.0.0.0/13 (HQ) - 524.286 IP</li>
</ul>
<hr />
<h2>Segmentacija VRF in L3: koristi in kompleksnost</h2>
<h3>Koristi segmentacije L3 s podvmesniki</h3>
<ol>
<li><strong>Varnostna osamitev</strong>: Promet med VRF mora prečkati požarni zid ali politično napravo</li>
<li><strong>Zadrževanje Blast Radius</strong>: Kompromitirani segment ne more neposredno doseči drugih VRF</li>
<li><strong>Meje skladnosti</strong>: PCI, HIPAA ali OT omrežja v ločenih domenah</li>
<li><strong>Prometno inženirstvo</strong>: različne politike usmerjanja po VRF</li>
</ol>
<h3>Trgovanje z zapletenostjo</h3>
<p>Kadar se segmenti raztezajo skozi več stopenj, vsaka meja L3 doda konfiguracijo nad glavo:</p>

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

<p><strong>Nadgradnja nastavitev:</strong></p>
<ul>
<li>5 podvmesnikov na VRF na pot</li>
<li>4 VRF × 5 sub-sklopov = 20 podvmesnikov na stikalo</li>
<li>Usmerjevalni protokoli v vsakem VRF</li>
<li>Pravila za zapuščanje poti ali požarni zid za promet med državami članicami</li>
</ul>
<h3>Strategije blažitve</h3>
<ol>
<li><strong>Mejno število VRF</strong>: Ustvarite samo VRF za pristne izolacijske zahteve</li>
<li><strong>Centralizirajte usmerjanje med RPF</strong>: Točka politike enotnega požarnega zidu v primerjavi s porazdeljeno</li>
<li><strong>Uporabite VXLAN/EVPN</strong>: Overlay zmanjša fizično podvmesno špranjo</li>
<li><strong>Samodejno zagotavljanje</strong>: Predloge zagotavljajo dosledno konfiguracijo</li>
<li><strong>Dokumentiraj vzorec</strong>: Ko se enkrat naučijo, so vzorci hitrejši od videza</li>
</ol>
<hr />
<h2>Povzetek: Gradnja vzorca razgibanega omrežja</h2>
<p>Cilj modularne zasnove omrežja je ustvariti<strong>ponovljiv vzorec</strong>ki omogoča:</p>
<p>| Scale | Sites | Pattern |
|-------|-------|---------|
| Small | 10,000+ | Collapsed UTM + single switch, /24 per site |
| Medium | 1,000+ | Edge + MCLAG distribution + access, /21 per site |
| Large | 100+ | Full modular (Edge, Internal Edge, Core, Distribution variants, DC fabric), /13-/15 per site |</p>
<h3>Ključna hrana</h3>
<ol>
<li><strong>Moduli ustvarjajo meje</strong>: Vsak modul ima določen namen in vmesnik</li>
<li><strong>Vzorci omogočajo lestvico</strong>: Ista zasnova na vsakem mestu zmanjšuje usposabljanje in napake</li>
<li><strong>VRF zagotavljajo izolacijo</strong>: Ampak dodajte konfiguracijsko kompleksnost na vsaki stopnji</li>
<li><strong>Subnetna shema</strong>: Predvidljiva obravnava zmanjšuje kognitivno obremenitev</li>
<li><strong>Porazdelitev se razlikuje glede na potrebo</strong>: L3 sosednja, MCLAG/LACP ali hrbtenica/list</li>
<li><strong>Desna velikost za stran</strong>: Ne preveč inženir majhne strani</li>
</ol>
<p>Z vzpostavitvijo teh vzorcev in njihovo dosledno uporabo lahko organizacije gradijo mreže, ki se raztezajo od ene podružnice do svetovnega podjetja – vse ob ohranjanju operativne enostavnosti in varnostne drže.</p>
<hr />
<p><em>Člen različica 2.0 </em></p>
