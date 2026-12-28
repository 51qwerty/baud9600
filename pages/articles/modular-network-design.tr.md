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

<p><strong>Küçük Site Tasarım Notları:</strong></p>
<ul>
<li><strong>Collapd Design</strong>: En az donanımda tüm fonksiyonlar</li>
<li><strong>Subnet</strong>: /24 veya /23 site başına</li>
<li><strong>Örnek</strong>10.100.1.0/24 (Site 001)</li>
</ul>
<h3>Medium Site Şablonu (Regional Office)</h3>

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

<p><strong>Medium Site Tasarım Notları:</strong></p>
<ul>
<li><strong>Kısmi Modülerity</strong>: Distinct Edge ve Access tiers</li>
<li><strong>Subnet</strong>: /21 site başına (2,046 IP)</li>
<li><strong>Örnek</strong>10.50.0.0/21 (Site 050)</li>
</ul>
<h3>Büyük Site Şablonu (Head centrals/Campus)</h3>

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
