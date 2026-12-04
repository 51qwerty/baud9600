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

<h1>Modulares Netzwerkdesign: Ein skalierbarer Architekturrahmen</h1>
<h2>Einführung in modulares Netzwerkdesign</h2>
<p>Netzwerk-Modularität ist die Praxis, Netzwerke als vernetzte, zielgerichtete Segmente zu gestalten, anstatt monolithische Strukturen. Jedes Modul dient einer bestimmten Funktion, hat definierte Grenzen und verbindet sich über gut verstandene Schnittstellen mit benachbarten Modulen. Dieser Ansatz verwandelt Netzwerkdesign aus einer Kunst in eine wiederholbare Ingenieurdisziplin.</p>
<p>Die Kraft der Modularität liegt in ihrer Fähigkeit zu schaffen<strong>vorhersehbare muster</strong>die sich durchweg über den gesamten infrastruktur-fußabdruck einer organisation anwenden lässt – ob es sich um zehntausende kleiner standorte, tausende mittlerer standorte oder hunderte von großen unternehmens-campuses handelt.</p>
<h2>Warum Modularität</h2>
<h3>Vorteile über alle Netzwerkwaagen</h3>
<p>| Vorteile | Small Sites | Medium Sites | Large Sites |
..
|<strong>Vereinfachte Fehlerbehebung</strong>| Einzelingenieur kann ganze Topologie verstehen | Teams können sich auf Modul | Klare Eskalationswege zwischen Modulbesitzern |
|<strong>Vorhersehbare Skalierung</strong>Fügen Sie Module nach Bedarf hinzu | Clone-erprobte Muster | Erweitern ohne Umgestaltung |
|<strong>Kontinuierliche Sicherheit</strong>| Gleiche Politiken überall | Gleiche Compliance-Bewahrung | Zulässige Grenzen |
|<strong>Betriebseffizienz</strong>| Vorlagebasierter Einsatz | Automatisierte Bereitstellung | Standardisiertes Änderungsmanagement |
|<strong>Kostenkontrolle</strong>| Rechte Größe jedes Modul | Bulk Einkauf nach Modultyp | Lifecycle Management by tier |</p>
<h3>Die Scaling Challenge</h3>
<p>Organisationen bleiben selten statisch. Ein modulares Design muss unterbringen:</p>
<ul>
<li><strong>10.000+ kleine standorte</strong>: Zweigniederlassungen, Einzelhandelsgeschäfte, Fernabfertigung</li>
<li><strong>1.000+ mittlere standorte</strong>: Regionalbüros, Vertriebszentren, Fertigungsanlagen</li>
<li><strong>100+ große standorte</strong>: Hauptsitze, Rechenzentren, Hauptlager</li>
</ul>
<p>Ohne Modularität wird jede Seite zu einer einzigartigen Schneeflocke, die benutzerdefinierte Dokumentation, spezialisierte Ausbildung und einmalige Fehlersuche erfordert. Mit Modularität kann ein Ingenieur, der das Muster versteht, an jedem Ort effektiv arbeiten.</p>
<hr />
<h2>Kernnetzwerkmodule</h2>
<h3>Modul 1: Internet Edge Segment</h3>
<p>Das Internet Edge ist, wo Ihre Organisation die Außenwelt trifft. Dieses Modul enthält:</p>
<ul>
<li><strong>WAN/Internetkreise</strong>(MPLS, DIA, Breitband, LTE/5G)</li>
<li><strong>Randrouten</strong>(BGP-Peering, WAN-Abbruch)</li>
<li><strong>Firewalls</strong>(Staatliche Inspektion, NAT, VPN-Kündigung)</li>
<li><strong>VLAN Segmentierung</strong>für funktionstrennung</li>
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
<p><strong>Schlüsselprinzipien:</strong></p>
<ul>
<li>Redundante Schaltungen verschiedener Anbieter</li>
<li>Firewall-Hochverfügbarkeitspaare</li>
<li>Klare VLAN Grenzen zwischen Vertrauenszonen</li>
<li>L3 Punkt-zu-Punkt-Verbindungen zwischen Router und Firewall</li>
</ul>
<hr />
<h3>Modul 2: Innenrand / DMZ Tierarzneimittel</h3>
<p>Für mittlere und große Standorte bietet der Interne Rand eine Aggregationsschicht für Dienste, die eine kontrollierte Exposition erfordern oder als Übergangsstellen zwischen Sicherheitszonen dienen.</p>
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
<p><strong>Dienstleistungen Typischerweise im Innenrand:</strong></p>
<ul>
<li>Wireless LAN Controller (WLC)</li>
<li>Web-Proxis und Inhaltsfilter</li>
<li>VPN-Konzentratoren</li>
<li>DNS/DHCP-Infrastruktur</li>
<li>Lastausgleich</li>
<li>Jump Hosts / Bastion Server</li>
</ul>
<hr />
<h3>Modul 3: Kernebene</h3>
<p>Der Core ist das schnelle Rückgrat, das alle anderen Module miteinander verbindet. Es sollte optimiert werden für:</p>
<ul>
<li>Maximaler Durchsatz</li>
<li>Mindestlatenz</li>
<li>Hohe Verfügbarkeit</li>
<li>Einfache, schnelle Weiterleitung</li>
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
<p><strong>Kernprinzipien:</strong></p>
<ul>
<li>Keine direkt angebrachten Endverbrauchereinrichtungen</li>
<li>L3-Routing zwischen Kernschaltern (kein Spannbaum)</li>
<li>Kostengleicher Mehrweg (ECMP) für die Lastverteilung</li>
<li>Schnelle Konvergenzprotokolle</li>
</ul>
<hr />
<h3>Modul 4: Verteilungsebene</h3>
<p>Die Verteilungsschicht aggregiert Zugriff schaltet und durchsetzt Politik. Hier haben Netzwerkdesign-Auswahlen die meisten Variationen basierend auf Standortanforderungen.</p>
<hr />
<h2>Verteilung der Tiervariationen</h2>
<h3>Variation 1: L3 Adjacent (Routed Access)</h3>
<p>Bei dieser Ausgestaltung sind die Verteilungs- und Zugriffsschichten<strong>L3 benachbart</strong>— jeder Zugriffsschalter hat ein eigenes IP-Subnetz und Routen direkt zur Verteilung.</p>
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
<p><strong>Subnet Allocation Beispiel:</strong></p>
<p>| Link | Subnet |
|-------------------
| Verteilung auf Kern | 10.x.1.0/30, 10.x.1.4/30 |
| Dist-A zu Access-1 | 10.x.2.0/30 |
| Dist-B zu Access-1 | 10.x.2.4/30 |
| Access-1 Benutzer VLAN | 10.x.32.0/24 |
| Access-2 Benutzer VLAN | 10.x.33.0/24 |</p>
<p><strong>Vorteile:</strong></p>
<ul>
<li>Broadcast-Domänenisolation bei jedem Zugriffsschalter</li>
<li>Vereinfachte Fehlerbehebung (im Subnetz enthaltene Ausgaben)</li>
<li>Kein überspannender Baum zwischen Verteilung und Zugriff</li>
<li>Summarisierung möglich bei Verteilungsschicht</li>
</ul>
<p><strong>Erwägungen:</strong></p>
<ul>
<li>Erfordert L3-fähige Zugangsschalter</li>
<li>DHCP-Relaiskonfiguration auf jedem Zugriffsschalter</li>
<li>Mehr komplexe IP-Adressenverwaltung</li>
</ul>
<hr />
<h3>Variation 2: MCLAG mit LACP Trunks</h3>
<p>Dieses Design verwendet<strong>Multi-Chassis Link Aggregation (MCLAG)</strong>bei verteilung mit<strong>LACP-Anleihen</strong>zutrittsschalter mit angeschlossenen VLANs.</p>
<blockquote>
<p><strong>Terminologie des Verkäufers</strong>: Cisco nennt diesen vPC (Virtual Port Channel), Arista verwendet MLAG, Juniper verwendet MC-LAG und HPE/Aruba verwendet VSX. Das funktionale Verhalten ist ähnlich gegenüber Anbietern.</p>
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
<p><strong>SVI Platzierung (VRRP VIP auf Verteilungspaar):</strong></p>
<ul>
<li>VLAN 100: 10.x.32.1/24</li>
<li>VLAN 110: 10.x.64.1/24</li>
<li>VLAN 120: 10.x.96.1/24</li>
</ul>
<p><strong>VLAN Trunk Konfiguration:</strong></p>
<p>| Port-Channel | VLANs | Reiseziel |
------------------------
| Po1 (MCLAG) | 100,110,120 | Access-1 |
| Po2 (MCLAG) | 100,110,120,130 | Zugang-2 |
| Po3 (MCLAG) | 100,110 | Zugang-3 |
| Native VLAN 999 999 (ungenutzt) | — |</p>
<p><strong>MCLAG Vorteile:</strong></p>
<ul>
<li>Aktiv-aktive Weiterleitung (beide Uplinks verwendet)</li>
<li>Subsekunden-Versagen</li>
<li>Einfacher logischer Schalter aus der Zugriffsperspektive</li>
<li>Kein überspannender Baum blockiert</li>
</ul>
<p><strong>Erwägungen:</strong></p>
<ul>
<li>VLANs überspannen mehrere Zugriffsschalter (größere Sendedomänen)</li>
<li>MCLAG Peerlink kann Engpass werden</li>
<li>STP noch benötigt als Schleifensicherung Backup</li>
</ul>
<hr />
<h3>Variation 3: Bordblatt für Spine/Leaf Datacenter</h3>
<p>In Rechenzentren wird die Verteilungsschicht zum<strong>Grenzblatt</strong>verbinden der wirbelsäule/blattgewebe mit dem rest des unternehmensnetzwerks.</p>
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
<p><strong>Datacenter Stoff Details:</strong></p>
<p>| Komponente | Funktion |
|------------------------
|<strong>Untergang</strong>| eBGP (ASN pro Schalter) oder OSPF |
|<strong>Overlay</strong>| VXLAN mit EVPN Steuerebene |
|<strong>Grenzblatt</strong>| VXLAN-zu-VLAN Gateway, Externe Routen, Inter-VRF Routing |
|<strong>Blattlasten</strong>| Compute, Storage, Voice/UC, Infrastructure |</p>
<p><strong>Vorteile:</strong></p>
<ul>
<li>Massive horizontale Skala (add Blattpaare nach Bedarf)</li>
<li>Nichtblockierende Stoffarchitektur</li>
<li>Multi-Tenancy über VRF/VNI</li>
<li>Optimale ostwestliche Verkehrsmuster</li>
</ul>
<p><strong>Erwägungen:</strong></p>
<ul>
<li>Operationelle Komplexität von VXLAN/EVPN</li>
<li>Spezialisierte Fähigkeiten erforderlich</li>
<li>Höhere Gerätekosten</li>
</ul>
<hr />
<h2>Modul 5: Zugriffsebene</h2>
<p>Die Access-Schicht ist, wo Endgeräte verbinden. Unabhängig von der Verteilungstopologie bieten Zugriffsschalter:</p>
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
<p><strong>Access Layer Security Features:</strong></p>
<ul>
<li>802.1X / MAB-Authentifizierung</li>
<li>Dynamische VLAN-Beauftragung</li>
<li>Hafensicherheit</li>
<li>DHCP-Schleifen</li>
<li>Dynamische ARP-Prüfung</li>
<li>IP Source Guard</li>
</ul>
<hr />
<h2>Modulare Topologie</h2>
<p>So verbinden sich alle Module zu einem kompletten Unternehmensnetzwerk:</p>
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
<h2>IP Adressierung Strategie mit VRF Isolation</h2>
<h3>Die Herausforderung von Multi-Segment, Multi-VRF Design</h3>
<p>Wenn Netzwerke wachsen, um mehrere Sicherheitszonen, Geschäftseinheiten oder Compliance-Grenzen einschließen,<strong>VRF (Virtual Routing und Forwarding)</strong>stellt Routentabellenisolation bereit. Die Erweiterung von VRFs durch mehrere Ebenen bringt jedoch Komplexität:</p>
<ul>
<li>Jeder L3-Hop erfordert ein Transit-Subnet</li>
<li>Teilbereiche multiplizieren die Komplexität der Konfiguration</li>
<li>Fehlerbehebung erstreckt sich über mehrere Routing-Tabellen</li>
<li>Die Dokumentation muss die VRF-Mitgliedschaft auf jeder Ebene verfolgen</li>
</ul>
<h3>Subnet Schema Strategie</h3>
<p>Ein gut gestaltetes Subnet-Schema macht Muster erkennbar, wodurch kognitive Last- und Konfigurationsfehler reduziert werden.</p>
<h4>Beispiel: Große Fertigungsstätte (10.0.0.0/13)</h4>
<p><strong>Standortvergabe:</strong>10.0.0.0/13 (Hersteller Site Alpha) - 524.286 nutzbare Gastgeber</p>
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
<p><strong>Transit Segment Detail (10.0.0.0/23 - 510 nutzbare IPs):</strong></p>
<p>| Subnet | Link Beschreibung |
|----------------------------
| 10.0.0.0/30 | FW-Inside → Intern-Edge-A |
| 10.0.0.4/30 | FW-Inside → Intern-Edge-B |
| 10.0.0.8/30 | Intern-Edge-A → Core-A |
| 10.0.0.12/30 | Intern-Edge-A → Core-B |
| 10.0.0.16/30 | Intern-Edge-B → Core-A |
| 10.0.0.20/30 | Intern-Edge-B → Core-B |
| 10.0.0.24/30 | Core-A → Distribution-A |
| 10.0.0.28/30 | Core-A → Distribution-B |
| 10.0.0.32/30 | Core-B → Distribution-A |
| 10.0.0.36/30 | Core-B → Distribution-B |
| 10.0.0.40/30 | Distribution-A → Access-SW-1 |
| 10.0.0.44/30 | Distribution-B → Access-SW-1 |
| ... | (Pattern fährt fort) |</p>
<blockquote>
<p><strong>Anmerkung:</strong>/31 Subnetze (RFC 3021) können auch für Punkt-zu-Punkt-Verbindungen verwendet werden, die den Adressraum konservieren.</p>
</blockquote>
<h3>Vorteile der Mustererkennung</h3>
<p>Wenn Subnet-Muster über VRF konsistent sind:</p>
<p>| Was Sie wissen | Was Sie können Infer |
|----------------------------------------
| Transit-Link in Corporate verwendet 10.0.0.40/30 | Gastäquivalent ist 10.1.0.40/30 |
| Access-SW-5 Benutzer sind auf 10.0.36.0/24 | Sicherheitskameras auf demselben Schalter sind 10.2.36.0/24 |
| Site Alpha ist 10.0.0.0/13 | Site Beta könnte 10.8.0.0/13 |</p>
<p>Dies ermöglicht Ingenieuren:</p>
<ul>
<li>Predict IP-Adressen ohne Beratungsdokumentation</li>
<li>Unkonfigurierte Subnetze sofort erkennen</li>
<li>Erstellen von Automatisierungsvorlagen, die über VRFs arbeiten</li>
<li>Trainieren Sie neue Mitarbeiter auf dem Muster, nicht Erinnerung</li>
</ul>
<hr />
<h2>Seitengröße Vorlagen</h2>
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
<p><strong>Small Site Design Hinweise:</strong></p>
<ul>
<li><strong>Versäumtes Design</strong>: Alle Funktionen in minimaler Hardware</li>
<li><strong>Subnet</strong>: /24 oder /23 pro seite</li>
<li><strong>Beispiel</strong>: 10.100.1.0/24</li>
</ul>
<h3>Medium Site Template (Regionalbüro)</h3>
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
<p><strong>Medium Site Design Hinweise:</strong></p>
<ul>
<li><strong>Teilweise Modularität</strong>: Begrenzte Kanten- und Zugriffsplattformen</li>
<li><strong>Subnet</strong>: /21 pro Seite (2,046 IPs)</li>
<li><strong>Beispiel</strong>: 10.50.0.0/21 (Site 050)</li>
</ul>
<h3>Große Website-Vorlage (Hauptsitz/Campus)</h3>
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
<p><strong>Große Site Design Hinweise:</strong></p>
<ul>
<li><strong>Volle Modularität</strong>: Alle Zeichner physisch getrennt</li>
<li><strong>Subnet</strong>: /13 bis /15 pro Seite (basierend auf VRF-Anzahl)</li>
<li><strong>Beispiel</strong>: 10.0.0.0/13 (HQ) - 524.286 IPs</li>
</ul>
<hr />
<h2>VRF und L3 Segmentierung: Vorteile und Komplexität</h2>
<h3>Vorteile der Segmentierung L3 mit Sub-Interfaces</h3>
<ol>
<li><strong>Sicherheitsisolierung</strong>: Verkehr zwischen VRF muss eine Firewall oder ein Policy-Gerät durchlaufen</li>
<li><strong>Blast Radius Containment</strong>: Ausgeglichenes Segment kann nicht direkt andere VRF erreichen</li>
<li><strong>Compliance Bounding</strong>: PCI-, HIPAA- oder OT-Netzwerke in separaten Routing-Domains</li>
<li><strong>Verkehrstechnik</strong>: Verschiedene Routing-Politiken pro VRF</li>
</ol>
<h3>The Complexity Tradeoff</h3>
<p>Wenn Segmente sich durch mehrere Zeichner erstrecken müssen, fügt jede L3 Begrenzung Konfigurations-Overhead hinzu:</p>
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
<p><strong>Konfiguration Overhead:</strong></p>
<ul>
<li>5 Unterbereiche pro VRF pro Pfad</li>
<li>4 VRFs × 5 Sub-ints = 20 Sub-Interfaces pro Schalter</li>
<li>Routing Protokoll-Adjacencies in jedem VRF</li>
<li>Routen- oder Firewallregeln für Inter-VRF-Verkehr</li>
</ul>
<h3>Mitigationsstrategien</h3>
<ol>
<li><strong>Begrenzung VRF-Anzahl</strong>: Nur VRF für echte Isolationsanforderungen erstellen</li>
<li><strong>Zentralisieren inter-VRF Routing</strong>: Einheitliche Firewall-Politik</li>
<li><strong>VXLAN/EVPN verwenden</strong>: Overlay reduziert physische Unter-Interface-Sprawl</li>
<li><strong>Automate Bereitstellung</strong>: Vorlagen sorgen für konsistente Konfiguration</li>
<li><strong>Dokumentieren Sie das Muster</strong>: Einmal gelernt, Muster sind schneller als Lookup</li>
</ol>
<hr />
<h2>Zusammenfassung: Aufbau eines skalierbaren Netzwerkmusters</h2>
<p>Ziel des modularen Netzwerkdesigns ist es, ein<strong>wiederkehrendes muster</strong>das ermöglicht:</p>
<p>| Skala | Websites | Muster |
|------------------------
| Small | 10.000+ | Verstrichen UTM + Einzelschalter, /24 pro Seite |
| Medium | 1.000+ | Edge + MCLAG Distribution + Zugriff, /21 pro Website |
| Large | 100+ | Vollmodul (Edge, Innenrand, Kern, Verteilungsvarianten, DC-Gewebe), /13-/15 pro Aufstellungsort |</p>
<h3>Schlüsselanhänger</h3>
<ol>
<li><strong>Module schaffen Grenzen</strong>: Jedes Modul hat einen definierten Zweck und eine Schnittstelle</li>
<li><strong>Muster ermöglichen Skala</strong>: Gleiches Design an jeder Stelle reduziert Training und Fehler</li>
<li><strong>VRFs bieten Isolation</strong>: Fügen Sie jedoch die Konfigurationskomplexität in jeder Ebene hinzu</li>
<li><strong>Subnet Schemas Materie</strong>: Vorhersehbare Adressierung reduziert kognitive Belastung</li>
<li><strong>Verteilung variiert je nach Bedarf</strong>: L3 benachbart, MCLAG/LACP oder Spine/Blatt</li>
<li><strong>Rechtsgröße für die Website</strong>: Nicht über-engineer kleine Aufstellungsorte</li>
</ol>
<p>Durch die Einrichtung dieser Muster und ihre konsequente Anwendung können Organisationen Netzwerke aufbauen, die von einer einzigen Zweigstelle zu einem globalen Unternehmen skaliert werden – und zwar unter Beibehaltung der betrieblichen Einfachheit und der Sicherheit.</p>
<hr />
<p><em>Artikelversion 2.0 | Veröffentlicht 2026-02-02 | Aktualisiert mit PlantUML nwdiag Diagramme</em></p>
