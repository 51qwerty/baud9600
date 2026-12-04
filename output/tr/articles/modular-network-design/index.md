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

<h1>Modüler Network Design: A Scalable Architecture Framework</h1>
<h2>Modüler Network Design'a Giriş</h2>
<p>Ağ modülerliği, tek birbiriyle bağlantılı, amaçlanmış segmentleri monolithic yapılardan ziyade tasarlama pratiğidir. Her modül belirli bir işleve hizmet eder, sınırları tanımlar ve iyi korunmuş arayüzler aracılığıyla bitişik modüllere bağlanır. Bu yaklaşım, bir sanattan tekrarlanabilir bir mühendislik disiplinine ağ tasarımını dönüştürür.</p>
<p>Modülerliğin gücü, yaratma yeteneğinde yatıyor<strong>öngörülebilir desenler</strong>bu, bir organizasyonun tüm altyapı ayak izi boyunca sürekli uygulanabilir – bu, on binlerce küçük siteye, binlerce orta siteye veya yüzlerce büyük işletme kampüslerine yayılmıştır.</p>
<h2>Neden modülerlik Maddeleri</h2>
<h3>Across All Network Scales</h3>
<p>| Fayda | Küçük Siteler | Orta Siteler | Büyük Siteler |
|---- · · · · · · · · ·
|<strong>Basitleştirilmiş problem</strong>| Tek mühendis tüm topolojiyi anlayabilir | Takımlar modül tarafından uzmanlanabilir | modül sahipleri arasındaki Clear escalation yolları |
|<strong>Tahmin edilebilir Scaling</strong>| Gerekli modüller ekleyin | Clone kanıtlanmış desenler | Yeniden tasarım olmadan uzat |
|<strong>Consistent Security</strong>Her yerde aynı politikalar | Üniforma uyumluluk duruş | Denetlenebilir sınırlar |
|<strong>Operasyonel Verimlilik</strong>| Şablon tabanlı dağıtım | Otomatik düzenleme | Standartlaştırılmış değişim yönetimi |
|<strong>Maliyet Kontrolü</strong>| Doğru boyut her modülü | Kompiyon tipi tarafından satın alın | Yaşam döngüsü yönetimi</p>
<h3>Scaling Challenge</h3>
<p>Organizasyonlar nadiren statik kalır. Bir modüler tasarım karşılamalıdır:</p>
<ul>
<li><strong>10.000+ küçük siteler</strong>Bölüm ofisleri, perakende yerleri, uzaktan tesisler</li>
<li><strong>1.000+ orta site</strong>: Bölgesel ofisler, dağıtım merkezleri, üretim tesisleri</li>
<li><strong>100+ büyük siteler</strong>: Merkez, veri merkezleri, büyük kampüsler</li>
</ul>
<p>Modülerlik olmadan, her site özel belgeleri, özel eğitim gerektiren eşsiz bir karflake haline gelir ve tek bir sorun giderme. modülerlik ile, deseni anlayan bir mühendis herhangi bir sitede etkili bir şekilde çalışabilir.</p>
<hr />
<h2>Core Network Modülleri</h2>
<h3>Modül 1: Internet Edge Segment</h3>
<p>Internet Edge, organizasyonunuzun dış dünya ile buluştuğu yerdir. Bu modül içerir:</p>
<ul>
<li><strong>WAN/İnternet devreleri</strong>(MPLS, DIA, genişban, LTE/5G)</li>
<li><strong>Edge yönlendiricileri</strong>(BGP akran, WAN sonlandırma)</li>
<li><strong>Güvenlik Duvarı</strong>(Güncelleme, NAT, VPN sonlandırma)</li>
<li><strong>VLAN segmentasyon</strong>fonksiyonel ayrılık için</li>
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
<p><strong>Anahtar Tasarım İlkeleri:</strong></p>
<ul>
<li>Çeşitli sağlayıcıların Reddant devreleri</li>
<li>Yüksek kullanılabilirlik çiftliği</li>
<li>Güven bölgeleri arasındaki Clear VLAN sınırları</li>
<li>L3 noktası yönlendirici ve güvenlik duvarı arasındaki bağlantılar</li>
</ul>
<hr />
<h3>Modül 2: İç Edge / DMZ Katman</h3>
<p>Orta ve büyük siteler için, İç Edge, kontrollü maruz kalma gerektiren veya güvenlik bölgeleri arasındaki geçiş noktaları olarak hizmet etmek için bir kovalama katmanı sunar.</p>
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
<p><strong>Servisler genellikle İç Edge'de:</strong></p>
<ul>
<li>Kablosuz LAN kontrolörler (WLC)</li>
<li>Web proxy ve içerik filtreleri</li>
<li>VPN concentrators</li>
<li>DNS/DHCP altyapısı</li>
<li>Yük dengesi</li>
<li>Jump host / bastion servers</li>
</ul>
<hr />
<h3>Modül 3: Core Katman</h3>
<p>Core, diğer tüm modülleri birbirine bağlayan yüksek hızlı omurgadır. Bunun için optimize edilmesi gerekir:</p>
<ul>
<li>En fazla</li>
<li>Minimum latency</li>
<li>Yüksek kullanılabilirlik</li>
<li>Basit, hızlı</li>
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
<p><strong>Core Design Principles:</strong></p>
<ul>
<li>Doğrudan bağlı end-user cihazlar</li>
<li>L3 temel anahtarlar arasında routing (kırık ağaç)</li>
<li>Yük dağıtım için eşit maliyetli çoklupath (ECMP)</li>
<li>Hızlı yakınlaşma protokolleri</li>
</ul>
<hr />
<h3>Modül 4: Dağıtım Katmanı</h3>
<p>Dağıtım katmanı erişim anahtarları toplar ve politika uygular. Bu, ağ tasarım seçeneklerinin site gereksinimlerine göre en varyasyona sahip olduğu yerdir.</p>
<hr />
<h2>Dağıtım Katmanları Variations</h2>
<h3>Variation 1: L3 Adjacent (Rod Access)</h3>
<p>Bu tasarımda dağıtım ve erişim tabakaları vardır<strong>L3 bitişik</strong>-her erişim geçişi, doğrudan dağıtım için kendi IP subnet ve rotalara sahiptir.</p>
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
<p><strong>Subnet Allocation Örnek:</strong></p>
<p>| Link | Subnet |
|- ► ►
| Core | 10.x.1.0/30, 10.x.1.4/30 |
| Dist-A to Access-1 | 10.x.2.0/30 |
| Dist-B to Access-1 | 10.x.2.4/30 |
| Access-1 User VLAN | 10.x.32.0/24 |
| Access-2 User VLAN | 10.x.33.0/24 |</p>
<p><strong>Faydaları:</strong></p>
<ul>
<li>Yayıncı domaini her erişimde izolasyon</li>
<li>Basitleştirilmiş sorun giderme (pronet'e dahil edilen kitaplar)</li>
<li>Dağıtım ve erişim arasındaki ağaç yok</li>
<li>Summarization olası dağıtım katmanında</li>
</ul>
<p><strong>Tartışmalar:</strong></p>
<ul>
<li>L3-amaz erişim anahtarları</li>
<li>DHCP her erişim anahtarında konfigürasyon</li>
<li>Daha karmaşık IP adresi yönetimi</li>
</ul>
<hr />
<h3>Variation 2: MCLAG ile LACP Trunks</h3>
<p>Bu tasarım kullanır<strong>Multi-Chassis Link Aggregation (MCLAG)</strong>dağıtımda<strong>LACP bağları</strong>gövdeli VLAN'ları taşıyan erişim anahtarları.</p>
<blockquote>
<p><strong>Vendor Terminology</strong>: Cisco bu vPC (Virtual Port Channel), Arista MLAG kullanıyor, Juniper MC-LAG kullanıyor ve HPE/Aruba VSX kullanıyor. Fonksiyonel davranış satıcılar arasında benzer.</p>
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
<p><strong>SVI Placement (VRRP VIP on Dağıtım Pair):</strong></p>
<ul>
<li>VLAN 100: 10.x.32.1/24</li>
<li>VLAN 110: 10.x.64.1/24</li>
<li>VLAN 120: 10.x.96.1/24</li>
</ul>
<p><strong>VLAN Trunk Build:</strong></p>
<p>| Port-Channel | VLANs | Hedef |
|---- ----- -------|--- !!
| Po1 (MCLAG) | 100,110,120 | Access-1 |
| Po2 (MCLAG) | 100,110,120,130 | Access-2 |
| Po3 (MCLAG) | 100,110 | Access-3 |
| Yerli VLAN | 999 (gerekli) |</p>
<p><strong>MCLAG Faydaları:</strong></p>
<ul>
<li>Aktif-aktif forwarding (hem uplinks kullanılır)</li>
<li>Sub-saniye başarısız</li>
<li>Tek mantıksal erişim perspektifinden geçiş</li>
<li>No spanning tree blocked</li>
</ul>
<p><strong>Tartışmalar:</strong></p>
<ul>
<li>VLANs çoklu erişim anahtarları (larger yayın domainleri)</li>
<li>MCLAG a-link şişenck olabilir</li>
<li>STP hala döngü önleme yedekleme yedeklemesi olarak gereklidir</li>
</ul>
<hr />
<h3>Variation 3: Spine/Leaf Datacenter için Sınır Yaprak</h3>
<p>Datacenter ortamlarda, dağıtım katmanı dönüşür<strong>Border Leaf</strong>omurga/leaf kumaşı işletme ağının geri kalanına bağlar.</p>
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
<p><strong>Datacenter Fabric Details:</strong></p>
<p>|
|- ► ► ►
|<strong>Underlay</strong>| eBGP (ASN per switch) veya OSPF |
|<strong>Overlay</strong>VXLAN EVPN kontrol uçağı ile |
|<strong>Border Leaf</strong>| VXLAN-to-VLAN geçit, Dış rotalar, Inter-VRF routing |
|<strong>Leaf Workloads</strong>| Compute, Storage, Voice/UC, Infrastructure |</p>
<p><strong>Faydaları:</strong></p>
<ul>
<li>Massive yatay ölçek (örneğin yaprak çiftleri)</li>
<li>Kumaş mimarisi</li>
<li>VRF / VNI aracılığıyla çok fazla bebek</li>
<li>Optimal Doğu-batı trafik modelleri</li>
</ul>
<p><strong>Tartışmalar:</strong></p>
<ul>
<li>VXLAN/EVPN'in çalışma karmaşıklığı</li>
<li>Özelleştirilmiş beceriler gerekli</li>
<li>Daha yüksek ekipman maliyetleri</li>
</ul>
<hr />
<h2>Modül 5: Access Katman</h2>
<p>Access katmanı, son cihazların birbirine bağlandığı yerdir. Dağıtım topolojisine bakılmaksızın, erişim anahtarları sağlar:</p>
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
<p><strong>Access Katman Güvenlik Özellikleri:</strong></p>
<ul>
<li>802.1X / MAB doğrulama</li>
<li>Dinamik VLAN atama</li>
<li>Port security</li>
<li>DHCP snooping</li>
<li>Dinamik ARP denetim</li>
<li>IP Source Guard</li>
</ul>
<hr />
<h2>Tamam modüler Topology</h2>
<p>İşte tüm modüller tam bir işletme ağı oluşturmak için nasıl bağlanır:</p>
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
<h2>IP Adresing Strategy with VRF Isolation</h2>
<h3>Multi-Segment, Multi-VRF Design</h3>
<p>Ağlar birden fazla güvenlik bölgeleri, iş birimleri veya uyumluluk sınırları içerecek şekilde büyürken,<strong>VRF (Virtual Routing and Forwarding)</strong>yol masası izolasyonu sağlar. Bununla birlikte, VRF'leri birden fazla tiers aracılığıyla genişletmek karmaşıklaşır:</p>
<ul>
<li>Her L3 umut bir geçiş subnet gerektirir</li>
<li>Sub-interfaces yapılandırma karmaşıklığı</li>
<li>Problemshooting çok fazla routing tabloları</li>
<li>Dokümantasyon VRF üyeliğini her seviyede takip etmelidir</li>
</ul>
<h3>Subnet Schema Strateji</h3>
<p>İyi tasarlanmış bir altnet şeması, bilişsel yük ve yapılandırma hatalarının azaltılmasını sağlar.</p>
<h4>Örnek: Büyük Üretim Sitesi (10.0.0.0/13)</h4>
<p><strong>Site Allocation:</strong>10.0.0.0/13 (Manufacturing Site Alfa) - 524,286 kullanılabilir ev sahipliği</p>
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
<p><strong>Transit Segment Detayları (10.0.0.0/23 - 510 kullanılabilir IPs):</strong></p>
<p>| Subnet | Link Description |
| --- ►
| 10.0.0.0/30 | FW-Inside → Internal-Edge-A |
| 10.0.0.4/30 | FW-Inside → Internal-Edge-B |
| 10.0.0.8/30 | İç-Edge-A → Core-A |
| 10.0.0.12/30 | İç-Edge-A → Core-B |
| 10.0.0.16/30 | İç-Edge-B → Core-A |
10.0.0.20/30 | İç-Edge-B → Core-B |
| 10.0.0.24/30 | Core-A → Dağıtım-A |
| 10.0.0.28/30 | Core-A → Dağıtım-B |
| 10.0.0.32/30 | Core-B → Dağıtım-A |
| 10.0.0.36/30 | Core-B → Dağıtım-B |
| 10.0.0.40/30 | Dağıtım-A → Access-SW-1 |
| 10.0.0.44/30 | Dağıtım-B → Access-SW-1 |
| | (Pattern devam ediyor) |</p>
<blockquote>
<p><strong>Not:</strong>/31 altnetler (RFC 3021) aynı zamanda nokta bağlantıları için kullanılabilir, konserving adresi alanı.</p>
</blockquote>
<h3>Şekil Tanımlama Faydaları</h3>
<p>Subnet kalıpları VRF'lerde tutarlı olduğunda:</p>
<p>| What You Know | What You Can Infer |
|
| Kurumsalda Transit bağlantı 10.0.0.40/30 | Guest eşdeğer 10.1.0.40/30 |
| Access-SW-5 kullanıcıları aynı geçişte 10.0.36.0/24 | Güvenlik kameraları 10.2.36.0/24 |
Site Alfa 10.0.0.0/13 | Site Beta 10.8.0.0/13 |</p>
<p>Bu, mühendislere izin verir:</p>
<ul>
<li>Predict IP adresleri danışma belgeleri olmadan</li>
<li>Yeniden yapılandırılmış altnetler hemen</li>
<li>VRF'lerde çalışan otomasyon şablonları oluşturun</li>
<li>Modeldeki yeni personel, memorization değil</li>
</ul>
<hr />
<h2>Site Boyut Şablonları</h2>
<h3>Küçük Site Şablonu (Branch Office)</h3>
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
<p><strong>Küçük Site Tasarım Notları:</strong></p>
<ul>
<li><strong>Collapd Design</strong>: En az donanımda tüm fonksiyonlar</li>
<li><strong>Subnet</strong>: /24 veya /23 site başına</li>
<li><strong>Örnek</strong>10.100.1.0/24 (Site 001)</li>
</ul>
<h3>Medium Site Şablonu (Regional Office)</h3>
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
<p><strong>Medium Site Tasarım Notları:</strong></p>
<ul>
<li><strong>Kısmi Modülerity</strong>: Distinct Edge ve Access tiers</li>
<li><strong>Subnet</strong>: /21 site başına (2,046 IP)</li>
<li><strong>Örnek</strong>10.50.0.0/21 (Site 050)</li>
</ul>
<h3>Büyük Site Şablonu (Head centrals/Campus)</h3>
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
<p><strong>Büyük Site Tasarım Notları:</strong></p>
<ul>
<li><strong>Full modülerity</strong>: Tüm tiersler fiziksel olarak ayrı ayrı ayrı ayrı</li>
<li><strong>Subnet</strong>: /13 to / 15 site başına ( VRF sayıya göre)</li>
<li><strong>Örnek</strong>: 10.0.0.0/13 (HQ) - 524,286 IPs</li>
</ul>
<hr />
<h2>VRF ve L3 Segmentasyon: Faydaları ve Kompleksi</h2>
<h3>L3 Segmentasyon Faydaları Sub-Interfaces</h3>
<ol>
<li><strong>Güvenlik</strong>: VRF'ler arasındaki trafik bir güvenlik duvarı veya politika aygıtını geçmelidir</li>
<li><strong>Blast Radius Containment</strong>: Tamamlanmış segment doğrudan diğer VRF'lere ulaşamaz</li>
<li><strong>Uyumluluk Boundaries</strong>: PCI, HIPAA veya OT ağları ayrı routing domains</li>
<li><strong>Trafik Mühendisliği</strong>: VRF için farklı yönlendirme politikaları</li>
</ol>
<h3>Kompleksi Tradeoff</h3>
<p>Segmentler birden fazla tiers üzerinden uzatılırken, her L3 sınır konfigürasyonu gider:</p>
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
<p><strong>Overhead:</strong></p>
<ul>
<li>VRF başına 5 alt yüz</li>
<li>4 VRFs × 5 alt-ints = 20 sub-interfaces per switch</li>
<li>Her VRF'de eşgüdüm protokolü</li>
<li>Inter-VRF trafiği için rota veya güvenlik kuralları</li>
</ul>
<h3>Tartışma Stratejileri</h3>
<ol>
<li><strong>Limit VRF count</strong>: Sadece gerçek izolasyon gereksinimleri için VRF'ler yaratıyor</li>
<li><strong>Inter-VRF routing</strong>: Tek güvenlik politikası noktası vs. dağıtılmıştı</li>
<li><strong>VXLAN/EVPN</strong>: Overlay fiziksel alt-interface sprawl azaltır</li>
<li><strong>Automate düzenleme</strong>Şablonlar tutarlı yapılandırma sağlar</li>
<li><strong>Belgeler the pattern</strong>Öğrendikten sonra, desenler bakmaktan daha hızlıdır</li>
</ol>
<hr />
<h2>Özet: Bir Scalable Network Pattern</h2>
<p>Modüler ağ tasarımının amacı bir yaratmaktır<strong>tekrarlanabilir desen</strong>bu sağlar:</p>
<p>| Scale | Siteler | Desen |
|-- ►---|----
Küçük | 10.000+ | Collapd UTM + tek geçiş, /24 site başına |
| Medium | 1.000+ | Edge + MCLAG dağıtım + erişim, /21 site başına |
| Büyük | 100+ | Full modüler (Edge, Internal Edge, Core, Dağıtım varyantları, DC kumaş), /13-/15 site başına |</p>
<h3>Key Takeaways</h3>
<ol>
<li><strong>Modüller sınırları yaratır</strong>: Her modülün tanımlanmış bir amacı ve arayüzü vardır</li>
<li><strong>Desenler ölçek etkinleştirir</strong>: Her sitedeki aynı tasarım eğitim ve hataları azaltır</li>
<li><strong>VRF'ler izolasyon sağlar</strong>: Ama her katmanında yapılandırma karmaşıklığı ekleyin</li>
<li><strong>Subnet şemaları önemlidir</strong>: Tahmin edilebilir adresleme bilişsel yükü azaltır</li>
<li><strong>Dağıtım ihtiyacı ile değişir</strong>L3 bitişik, MCLAG /LACP, veya omurga /</li>
<li><strong>Site için doğru boyut</strong>: Küçük siteler üzerinde değil</li>
</ol>
<p>Bu desenleri kurarak ve onları sürekli olarak uygulayarak, organizasyonlar tek bir şubeden küresel bir işletmeye kadar ölçeklenebilir – tüm operasyonel basitliği ve güvenlik duruşunu korurken.</p>
<hr />
<p><em>Madde 2.0 | Yayınlanmış 2026-02 | PlantUML nwdiag diyagramları ile Güncelleme</em></p>
