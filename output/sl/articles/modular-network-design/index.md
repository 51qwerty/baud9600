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
<p><strong>Opombe k oblikovanju majhnega območja:</strong></p>
<ul>
<li><strong>Skrito oblikovanje</strong>: Vse funkcije v minimalni strojni opremi</li>
<li><strong>Podmreža</strong>: /24 ali /23 na območje</li>
<li><strong>Primer</strong>: 10.100.1.0/24 (Site 001)</li>
</ul>
<h3>Predloga srednje strani (regionalni urad)</h3>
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
<p><strong>Opombe o oblikovanju srednje strani:</strong></p>
<ul>
<li><strong>Delna modularnost</strong>: Razločen rob in dostop stopnje</li>
<li><strong>Podmreža</strong>:/21 na območje (2.046 IP)</li>
<li><strong>Primer</strong>: 10.50.0.0/21 (stolpec 050)</li>
</ul>
<h3>Predloga velikega mesta (sedež/kampus)</h3>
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
