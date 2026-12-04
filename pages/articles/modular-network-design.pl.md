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

<h1>Modułowa konstrukcja sieci: skalowalne ramy architektury</h1>
<h2>Wprowadzenie do projektowania sieci modułowej</h2>
<p>Modularność sieci jest praktyką projektowania sieci jako wzajemnie połączonych, specjalnie zbudowanych segmentów, a nie struktur monolitycznych. Każdy moduł służy określonej funkcji, ma określone granice i łączy się z sąsiadującymi modułami poprzez dobrze rozumiane interfejsy. Takie podejście przekształca projektowanie sieci ze sztuki w powtarzalną dyscyplinę inżynieryjną.</p>
<p>Moc modularności polega na zdolności do tworzenia<strong>przewidywalne wzory</strong>które mogą być stosowane konsekwentnie na całym obszarze infrastruktury organizacji - czy to obejmuje dziesiątki tysięcy małych miejsc, tysiące średnich miejsc, czy setki dużych kempingów przedsiębiorstw.</p>
<h2>Dlaczego ma znaczenie modularność</h2>
<h3>Korzyści we wszystkich skalach sieciowych</h3>
<p>124; Korzyści 124; Małe strony 124; Średnie strony 124; Duże strony 124
- - - - - - - - - - - -
VIId<strong>Uproszczone rozwiązywanie problemów</strong>124; Jeden inżynier może zrozumieć całą topologię 124; Zespoły mogą specjalizować się w module 124; Czyste ścieżki eskalacji między właścicielami modułów 124
VIId<strong>Przewidywalne skalowanie</strong>124; Dodawanie modułów w razie potrzeby 124; Sprawdzone wzorce klonów 124; Rozszerzanie bez przeprojektowania 124
VIId<strong>Spójne bezpieczeństwo</strong>124; wszędzie takie same polityki 124; jednolita postawa zgodności 124; weryfikowalne granice 124
VIId<strong>Wydajność operacyjna</strong>PROJEKT 124; Programowanie oparte na templatedzie 124; Automatyczne tworzenie rezerw 124; Standaryzowane zarządzanie zmianami 124
VIId<strong>Kontrola kosztów</strong>124; Rozmiar prawy każdego modułu 124; Zakup luzem według typu modułu 124; Zarządzanie cyklem życia według poziomu dokładności 124</p>
<h3>Wyzwanie skalowania</h3>
<p>Organizacja rzadko pozostaje statyczna. Modułowa konstrukcja musi uwzględniać:</p>
<ul>
<li><strong>10 000 + małe miejsca</strong>: Branch offices, detaliczny lokalizacje, zdalne obiekty</li>
<li><strong>1000 + średnie miejsca</strong>: Biura regionalne, centra dystrybucji, zakłady produkcyjne</li>
<li><strong>100 + duże obiekty</strong>: Siedziba główna, centra danych, główne kampusy</li>
</ul>
<p>Bez modularności, każda strona staje się unikalny płatek śniegu wymagający niestandardowa dokumentacja, specjalistyczne szkolenia i jednorazowe rozwiązywania problemów. Z modularnością, inżynier, który rozumie wzór może skutecznie działać w każdym miejscu.</p>
<hr />
<h2>Moduły sieci bazowej</h2>
<h3>Moduł 1: Internet Edge Segment</h3>
<p>Internet Edge to miejsce, gdzie twoja organizacja spotyka świat zewnętrzny. Moduł ten zawiera:</p>
<ul>
<li><strong>Obwody WAN / Internet</strong>(MPLS, DIA, szerokopasmowe, LTE / 5G)</li>
<li><strong>Rutery krawędziowe</strong>(BGP podglądający, zakończenie WAN)</li>
<li><strong>Zapory</strong>(kontrola stanu, NAT, zakończenie VPN)</li>
<li><strong>Segmentacja VLAN</strong>do rozdziału funkcjonalnego</li>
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
<p><strong>Kluczowe zasady projektowania:</strong></p>
<ul>
<li>Niepowtarzalne obwody od różnych dostawców</li>
<li>Firewall wysokiej dostępności pary</li>
<li>Wyczyść granice VLAN pomiędzy strefami zaufania</li>
<li>Powiązania pomiędzy routerem a firewallem</li>
</ul>
<hr />
<h3>Moduł 2: Wewnętrzna krawędź / DMZ Poziom</h3>
<p>W przypadku średnich i dużych obiektów wewnętrzny brzeg zapewnia warstwę agregacji dla usług, które wymagają kontrolowanego narażenia lub służą jako punkty przejściowe między strefami bezpieczeństwa.</p>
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
<p><strong>Usługi zwykle w wewnętrznych krawędziach:</strong></p>
<ul>
<li>Bezprzewodowe sterowniki LAN (WLC)</li>
<li>Proxy internetowe i filtry treści</li>
<li>Kondensatory VPN</li>
<li>Infrastruktura DNS / DHCP</li>
<li>Środki balansujące obciążenia</li>
<li>Skocz hosty / serwery bastionowe</li>
</ul>
<hr />
<h3>Moduł 3: Warstwa rdzeniowa</h3>
<p>Rdzeń jest kręgosłupem o dużej prędkości, który łączy wszystkie inne moduły. Powinno być zoptymalizowane dla:</p>
<ul>
<li>Maksymalna przepustowość</li>
<li>Minimalne opóźnienie</li>
<li>Wysoka dostępność</li>
<li>Proste, szybkie przesyłanie</li>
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
<p><strong>Podstawowe zasady projektowania:</strong></p>
<ul>
<li>Brak bezpośrednio dołączonych urządzeń końcowych</li>
<li>L3 routing między przełącznikami rdzennymi (bez rozpiętych drzew)</li>
<li>Equal- cost multipath (ECMP) for load distribution</li>
<li>Protokoły szybkiej konwergencji</li>
</ul>
<hr />
<h3>Moduł 4: Warstwa dystrybucji</h3>
<p>Agregaty warstwy dystrybucji Access wyłączają i wzmacniają politykę. W tym przypadku wybór projektu sieci jest najbardziej zróżnicowany w zależności od wymagań terenu.</p>
<hr />
<h2>Różnice w kapitale dystrybucyjnym</h2>
<h3>Wariant 1: L3 Przyległe (dostęp przekierowany)</h3>
<p>W tym projekcie, warstwy dystrybucji i dostępu są<strong>Przyległe L3</strong>- każdy przełącznik dostępu posiada własną podsieć IP i trasy bezpośrednio do dystrybucji.</p>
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
<p><strong>Przykład przydziału podsieci:</strong></p>
<p>Xi124; Link Xi124; Subnet Xi124
{C: $aaccff} Tłumaczenie:
124; Dystrybucja do rdzenia 124; 10.x.1.0 / 30, 10.x.1.4 / 30 y124
124; Dist- to Access- 124; 10.x.2.0 / 30
Dist- B do Akcesoria- 124; 10.x.2.4 / 30
124; Akcesoria -1 Użytkownik VLAN 124; 10.x.32.0 / 24
DODATEK 124; Akcesoria -2 Użytkownik VLAN 124; 10.x.33.0 / 24 DODATEK 124</p>
<p><strong>Korzyści:</strong></p>
<ul>
<li>Izolacja domen na każdym przełączniku dostępu</li>
<li>Uproszczone rozwiązywanie problemów (kwestie zawarte w podsieci)</li>
<li>Brak drzew między dystrybucją a dostępem</li>
<li>Podsumowanie możliwe w warstwie dystrybucji</li>
</ul>
<p><strong>Uwagi:</strong></p>
<ul>
<li>Wymaga przełączników dostępu L3</li>
<li>Konfiguracja przekaźnika DHCP na każdym przełączniku dostępu</li>
<li>Bardziej skomplikowane zarządzanie adresami IP</li>
</ul>
<hr />
<h3>Wariant 2: MCLAG z LACP Trunks</h3>
<p>Ten projekt wykorzystuje<strong>Multi- Chassis Link Aggregation (MCLAG)</strong>w dystrybucji<strong>Obligacje AKP</strong>dostępu do przełączników przewożących VLAN.</p>
<blockquote>
<p><strong>Terminologia Vendor</strong>: Cisco nazywa to vPC (Virtual Port Channel), Arista używa MLAG, Juniper używa MC- LAG, a HPE / Aruba używa VSX. Funkcjonalne zachowanie jest podobne we wszystkich sprzedawcach.</p>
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
<p><strong>SVI Placement (VRRP VIP na Para Dystrybucji):</strong></p>
<ul>
<li>VLAN 100: 10.x.32.1 / 24</li>
<li>VLAN 110: 10.x.64.1 / 24</li>
<li>VLAN 120: 10.x.96.1 / 24</li>
</ul>
<p><strong>Konfiguracja VLAN Trunk:</strong></p>
<p>VLAN 124; Miejsce przeznaczenia 124
{C: $999966} {f:
Po1 (MCLAG) 124; 100,110,120
Po2 (MCLAG)
Po3 (MCLAG)
124; Native VLAN 124; 999 (nieużywane) 124; - Native 124</p>
<p><strong>Korzyści MCLAG:</strong></p>
<ul>
<li>Przekazywanie aktywne (obydwa uplinki wykorzystywane)</li>
<li>Poddrugie niepowodzenie</li>
<li>Pojedyncze przejście logiczne z perspektywy dostępu</li>
<li>Brak blokady drzew</li>
</ul>
<p><strong>Uwagi:</strong></p>
<ul>
<li>VLAN rozpiętość wielu przełączników dostępu (większe domeny nadawcze)</li>
<li>MCLAG peer-link może stać się wąskim gardłem</li>
<li>STP nadal wymagane jako kopia zapasowa zapobiegania pętli</li>
</ul>
<hr />
<h3>Wariant 3: Liść graniczny dla Spin / Leaf Datacenter</h3>
<p>W środowiskach datacenter warstwa dystrybucji staje się<strong>Liść graniczny</strong>podłączenie tkaniny kręgosłupa / liścia do reszty sieci przedsiębiorstw.</p>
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
<p><strong>Szczegóły materiału Datacenter:</strong></p>
<p>124; komponent 124; funkcja 124
{C: $aaccff} 124-- 124--
VIId<strong>Założenie</strong>124; eBGP (ASN na przełącznik) lub OSPF 124
VIId<strong>Nakładanie</strong>QUI124; VXLAN z płaszczyzną sterującą EVPN XI124
VIId<strong>Liść graniczny</strong>124; brama VXLAN- to- VLAN, trasy zewnętrzne, routing Inter- VRF 124
VIId<strong>Roboty związane z liściem</strong>124; Obliczanie, Przechowywanie, Głos / UC, Infrastruktura 124</p>
<p><strong>Korzyści:</strong></p>
<ul>
<li>Masywna skala pozioma (w razie potrzeby dodać pary liści)</li>
<li>Architektura tkaniny nieblokującej</li>
<li>Wieloetatowy przez VRF / VNI</li>
<li>Optymalne wzory ruchu na wschód-zachód</li>
</ul>
<p><strong>Uwagi:</strong></p>
<ul>
<li>Złożoność operacyjna VXLAN / EVPN</li>
<li>Wymagane specjalistyczne umiejętności</li>
<li>Wyższe koszty wyposażenia</li>
</ul>
<hr />
<h2>Moduł 5: Warstwa dostępu</h2>
<p>Warstwa Access jest miejscem połączenia urządzeń końcowych. Niezależnie od topologii dystrybucji, przełączniki dostępu zapewniają:</p>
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
<p><strong>Dostęp Funkcje bezpieczeństwa warstwy:</strong></p>
<ul>
<li>Uwierzytelnianie 802.1X / MAB</li>
<li>Dynamiczne przypisanie VLAN</li>
<li>Ochrona portu</li>
<li>DHCP węszy</li>
<li>Dynamiczna kontrola ARP</li>
<li>Strażnik źródeł IP</li>
</ul>
<hr />
<h2>Topologia modułowa</h2>
<p>Oto jak wszystkie moduły łączą się tworząc kompletną sieć przedsiębiorstw:</p>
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
<h2>Strategia podejścia IP z izolacją VRF</h2>
<h3>The Challenge of Multi- Segment, Multi- VRF Design</h3>
<p>Gdy sieci rozwijają się, aby obejmować wiele stref bezpieczeństwa, jednostek biznesowych lub granic zgodności,<strong>VRF (wirtualna trasa i spedycja)</strong>zapewnia izolację stołu trasy. Rozszerzenie VRF poprzez wiele poziomów zwiększa jednak złożoność:</p>
<ul>
<li>Każdy hop L3 wymaga podsieci tranzytowej</li>
<li>Podinterfejsy mnożą złożoność konfiguracji</li>
<li>Rozwiązywanie problemów obejmuje wiele tabel routingu</li>
<li>Dokumentacja musi śledzić członkostwo VRF na każdym poziomie</li>
</ul>
<h3>Strategia schematów podsieci</h3>
<p>Dobrze zaprojektowany schemat podsieci sprawia, że wzory rozpoznawalne, zmniejszając obciążenie poznawcze i błędy konfiguracji.</p>
<h4>Przykład: Duże miejsce produkcji (10.0.0.0 / 13)</h4>
<p><strong>Przydział strony:</strong>10.0.0.0 / 13 (Miejsce produkcji Alfa) - 524,286 żywic użytkowych</p>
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
<p><strong>Szczegóły segmentu tranzytowego (10.0.0.0 / 23 - 510 możliwych do wykorzystania IP):</strong></p>
<p>PROJEKT 124; Podsieć 124; Link Opis 124
- 124-- 124-- 124-- 124
10, 0, 0 / 30
Wewnątrz → Internal- Edge- B
12, 0; 10, 0, 8 / 30 12
12; 10, 0, 12 / 30
12, 0; 10, 0, 16 / 30 12
12, 0; 10, 0, 20 / 30 12
Distribution- Distribution- Distribution- Distribution- Distribution- Distribution- Distribution- Distribution- Distribution- Distribution- Distribution- Distribution- Distribution- Distribution- Distribution- Distribution- Distribution- Distribution- Distribution- Distribution- Distribution- Distribution Distribution- Distribution- Distribution- Distribution Distribution- Distribution- Distribution (Distribution)
Distribution- B Distribution- B- 124
Distribution- Distribution- Distribution- Distribution- Distribution- Distribution- Distribution- Distribution- Distribution
10, 0, 36 / 30, 12, Core- B → Distribution- B, 12
10, 0, 40 / 30, 124; Distribution- → Akcesoria - SW-1, 124
Distribution- B → Akcesoria - SW-1
124;... 124; (Wzór kontynuuje) 124</p>
<blockquote>
<p><strong>Uwaga:</strong>/ 31 podsieci (RFC 3021) może być również wykorzystywane do połączeń point-to-point, zachowując przestrzeń adresową.</p>
</blockquote>
<h3>Korzyści z rozpoznawania wzorów</h3>
<p>Jeżeli wzory podsieci są spójne w odniesieniu do VRF:</p>
<p>124; Co wiesz 124; Co możesz Infer 124
{C: $999966} {f:
124; Link tranzytowy w korporacyjnych zastosowań 10.0.0.40 / 30 XI124; ekwiwalent gości to 10.1.0.40 / 30 XI124
124; Akcesoria-SW- 5 są na 10.0.36.0 / 24 XI124; Kamery bezpieczeństwa na tym samym przełączniku są 10.2.36.0 / 24 XI124
Strefa Alpha wynosi 10.0.0.0 / 13, strefa Beta może wynosić 10.8.0.0 / 13</p>
<p>Umożliwia to inżynierom:</p>
<ul>
<li>Przewidywanie adresów IP bez konsultacji z dokumentacją</li>
<li>Natychmiast rozpoznaj źle skonfigurowane podsieci</li>
<li>Tworzenie szablonów automatyki pracujących w VRF</li>
<li>Szkolenie nowych pracowników na wzór, nie zapamiętywanie</li>
</ul>
<hr />
<h2>Rozmiar strony Szablony</h2>
<h3>Szablon małych stron (Branch Office)</h3>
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
<p><strong>Uwagi dotyczące projektowania małych stron:</strong></p>
<ul>
<li><strong>Zapadnięty projekt</strong>: Wszystkie funkcje w minimalnym sprzęcie</li>
<li><strong>Podsieć</strong>: / 24 lub / 23 na stronę</li>
<li><strong>Przykład</strong>: 10.100.1.0 / 24 (Site 001)</li>
</ul>
<h3>Szablon terenu średniego (Biuro Regionalne)</h3>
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
<p><strong>Uwagi do projektu strony średniej:</strong></p>
<ul>
<li><strong>Modularność częściowa</strong>: Poziomy różnicowe krawędzi i dostępu</li>
<li><strong>Podsieć</strong>: / 21 na miejsce (2,046 IP)</li>
<li><strong>Przykład</strong>: 10.50.0.0 / 21 (strona 050)</li>
</ul>
<h3>Duży szablon terenu (siedziba / kampus)</h3>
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
<p><strong>Uwagi dotyczące projektowania dużych obszarów:</strong></p>
<ul>
<li><strong>Pełna modularność</strong>: Wszystkie poziomy fizycznie oddzielone</li>
<li><strong>Podsieć</strong>: / 13 do / 15 na miejsce (na podstawie liczby VRF)</li>
<li><strong>Przykład</strong>: 10.0.0.0 / 13 (HQ) - 524,286 IP</li>
</ul>
<hr />
<h2>VRF i L3 segmentacja: korzyści i komplementarność</h2>
<h3>Korzyści z segmentacji L3 z podinterfejsów</h3>
<ol>
<li><strong>Izolacja bezpieczeństwa</strong>: Ruch między VRF musi przejść przez firewall lub urządzenie polityki</li>
<li><strong>Kondensacja promieniowania Blast</strong>: Skomplikowany segment nie może bezpośrednio dotrzeć do innych VRF</li>
<li><strong>Granice zgodności</strong>: PCI, HIPAA lub OT sieci w odrębnych domenach routingu</li>
<li><strong>Inżynieria ruchu</strong>: Różne polityki routingu na VRF</li>
</ol>
<h3>Uzupełniający handel</h3>
<p>W przypadku gdy segmenty muszą rozciągać się przez wiele poziomów, każda granica L3 dodaje górną konfigurację:</p>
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
<p><strong>Nagłówek konfiguracji:</strong></p>
<ul>
<li>5 podinterfejsów na VRF na ścieżkę</li>
<li>4 podpunkty VRF × 5 = 20 podinterfejsów na przełącznik</li>
<li>Uzupełnianie protokołów w każdym VRF</li>
<li>Reguły wycieku rurek lub zapory sieciowej dla ruchu VRF</li>
</ul>
<h3>Strategie łagodzenia zmiany klimatu</h3>
<ol>
<li><strong>Limit VRF</strong>: Tworzenie VRF tylko dla prawdziwych wymogów izolacji</li>
<li><strong>Scentralizuj routing między VRF</strong>: Pojedynczy punkt polityki firewall vs dystrybuted</li>
<li><strong>Użyj VXLAN / EVPN</strong>: Nakładanie zmniejsza rozprysk fizycznego podinterfejsu</li>
<li><strong>Automatyzacja rezerw</strong>: Szablony zapewniają spójną konfigurację</li>
<li><strong>Dokumentuj wzór</strong>: Po nauczeniu się, wzory są szybsze niż look up</li>
</ol>
<hr />
<h2>Podsumowanie: Budowa skalowalnego wzoru sieci</h2>
<p>Celem modułowego projektowania sieci jest stworzenie<strong>powtarzalny wzór</strong>który umożliwia:</p>
<p>124; skala 124; strony 124; wzór 124
{C: $999966} {f:
124; Małe 124; 10.000 + 124; Zwinięte UTM + pojedynczy przełącznik, / 24 na miejsce 124
124; średnie 124; 1000 + 124; dystrybucja Edge + MCLAG + dostęp, / 21 na miejsce 124
124; duży 124; 100 + 124; pełny modułowy (krawędź, wewnętrzna krawędź, rdzeń, warianty dystrybucji, tkanka DC), / 13- / 15 na miejsce 124</p>
<h3>Key Takeaways</h3>
<ol>
<li><strong>Moduły tworzą granice</strong>: Każdy moduł ma określony cel i interfejs</li>
<li><strong>Wzory włączają skalę</strong>: Ten sam projekt na każdym miejscu zmniejsza szkolenia i błędy</li>
<li><strong>VRF zapewniają izolację</strong>: Ale dodać złożoność konfiguracji na każdym poziomie</li>
<li><strong>Materia schematów podsieci</strong>: Przewidywalne podejście zmniejsza obciążenie poznawcze</li>
<li><strong>Dystrybucja w zależności od potrzeb</strong>: sąsiadujące L3, MCLAG / LACP, lub kręgosłup / liść</li>
<li><strong>Prawy rozmiar dla strony</strong>: Don 't over- engineering małe strony</li>
</ol>
<p>Ustanawiając te wzorce i stosując je konsekwentnie, organizacje mogą budować sieci, które skalują od jednego oddziału do globalnego przedsiębiorstwa - wszystko przy zachowaniu prostoty operacyjnej i pozycji bezpieczeństwa.</p>
<hr />
<p><em>Artykuł w wersji 2.0 Between 124; Opublikowane 2026- 02- 02 Between 124; Aktualizacja z PlantuML nwdiag diagramy</em></p>
