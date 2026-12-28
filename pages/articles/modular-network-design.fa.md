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

<h1>طراحی شبکه استاندارد: چارچوب معماری مقیاس پذیر</h1>
<h2>مقدمه ای بر طراحی شبکه های مجتمع</h2>
<p>ماژولار شبکه عمل طراحی شبکه به عنوان بخش های متصل، هدف ساخته شده به جای ساختارهای تکlithic است. هر ماژول به یک تابع خاص خدمت می کند، مرزهای تعریف شده دارد و به ماژول های مجاور از طریق رابط های به خوبی درک می شود. این رویکرد طراحی شبکه را از یک هنر به یک رشته مهندسی تکراری تبدیل می کند.</p>
<p>قدرت مدولار بودن در توانایی خود برای ایجاد<strong>الگوهای قابل پیش بینی</strong>این می تواند به طور مداوم در سراسر کل زیرساخت سازمان اعمال شود - چه شامل ده ها هزار سایت کوچک، هزاران سایت متوسط، و یا صدها دانشگاه بزرگ کسب و کار.</p>
<h2>چرا صلاحیت اهمیت دارد</h2>
<h3>مزایای در تمام مقیاس های شبکه</h3>
<p>مزایای | سایت های کوچک | سایت های متوسط | سایت های بزرگ |
| | | |
😉<strong>ساده سازی عیب یابی</strong>یک مهندس واحد می تواند کل توپولوژی را درک کند، تیم ها می توانند با ماژول ها تخصص داشته باشند: مسیر پیشرفت بین صاحبان ماژول
😉<strong>مقیاس پذیری قابل پیش بینی</strong>ماژول ها را همانطور که لازم است اضافه کنید - الگوهای ثابت شده Clone بدون طراحی مجدد گسترش می یابد
😉<strong>امنیت مستمر</strong>● سیاست های مشابه در همه جا - وضعیت انطباق یکنواخت - مرزهای قابل حسابرسی
😉<strong>کارایی عملیاتی</strong>· استقرار مبتنی بر الگو | ارائه خودکار | استاندارد سازی مدیریت تغییر
😉<strong>کنترل هزینه</strong>اندازه مناسب هر ماژول | خرید فله با نوع ماژول | مدیریت چرخه زندگی توسط لایه |</p>
<h3>چالش مقیاس</h3>
<p>سازمان ها به ندرت ثابت می مانند. یک طراحی مدولار باید شامل:</p>
<ul>
<li><strong>۱۰۰۰۰+ سایت کوچک</strong>دفاتر شعبه، مکان های خرده فروشی، امکانات از راه دور</li>
<li><strong>1000+ سایت</strong>ادارات منطقه ای، مراکز توزیع، کارخانه های تولیدی</li>
<li><strong>100+ سایت بزرگ</strong>سرفصل ها، مراکز داده، دانشگاه های بزرگ</li>
</ul>
<p>بدون مدولار بودن، هر سایت تبدیل به یک دانه برف منحصر به فرد نیاز به اسناد سفارشی، آموزش تخصصی، و یک عیب یابی. با مدولار بودن، یک مهندس که الگوی را درک می کند می تواند به طور موثر در هر سایت کار کند.</p>
<hr />
<h2>ماژول های شبکه Core</h2>
<h3>ماژول 1: Internet Edge Segment</h3>
<p>اینترنت Edge جایی است که سازمان شما با جهان خارجی ملاقات می کند. این ماژول شامل:</p>
<ul>
<li><strong>مدارهای WAN / اینترنت</strong>(MPLS، DIA، پهنای باند، LTE/5G)</li>
<li><strong>روترهای Edge</strong>(BGP همتا، خاتمه WAN)</li>
<li><strong>فایروال ها</strong>(بررسی دولتی، NAT، خاتمه VPN)</li>
<li><strong>تقسیم بندی VLAN</strong>برای جدایی عملکردی</li>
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

<p><strong>اصول طراحی کلیدی:</strong></p>
<ul>
<li>مدارهای Redundant از ارائه دهندگان متنوع</li>
<li>دانلود بازی Firewall High- در دسترس بودن جفت ها</li>
<li>مرزهای شفاف VLAN بین مناطق اعتماد</li>
<li>لینک های نقطه به نقطه بین روتر و فایروال</li>
</ul>
<hr />
<h3>ماژول 2: Internal Edge / DMZ درجه</h3>
<p>برای سایت های متوسط و بزرگ، Edge داخلی یک لایه تجمعی برای خدماتی که نیاز به قرار گرفتن در معرض کنترل دارند یا به عنوان نقاط انتقال بین مناطق امنیتی خدمت می کنند، فراهم می کند.</p>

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

<p><strong>خدمات به طور معمول در داخل Edge:</strong></p>
<ul>
<li>کنترل کننده های Wireless LAN (WLC)</li>
<li>پروکسی های وب و فیلترهای محتوا</li>
<li>سازنده VPN</li>
<li>زیرساخت های DNS/DHCP</li>
<li>Load balancers</li>
<li>سرورهای Jump Host / Bacstion</li>
</ul>
<hr />
<h3>ماژول 3: Core Layer</h3>
<p>Core ستون فقرات با سرعت بالا است که تمام ماژول های دیگر را متصل می کند. باید بهینه سازی شود برای:</p>
<ul>
<li>حداکثر از طریق</li>
<li>حداقل تاخیر</li>
<li>دسترسی بالا</li>
<li>ساده و سریع ارسال</li>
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

<p><strong>اصول طراحی هسته:</strong></p>
<ul>
<li>دستگاه های کاربر نهایی به طور مستقیم متصل نیستند</li>
<li>مسیریابی L3 بین سوئیچ های هسته ای (بدون درخت پوش)</li>
<li>Multipath (ECMP) برای توزیع بار</li>
<li>پروتکل های همگرایی سریع</li>
</ul>
<hr />
<h3>ماژول 4: لایه توزیع</h3>
<p>لایه توزیع، سوئیچ های دسترسی را جمع می کند و سیاست را اجرا می کند. این جایی است که انتخاب های طراحی شبکه بیشترین تنوع را بر اساس الزامات سایت دارند.</p>
<hr />
<h2>توزیع تنوع</h2>
<h3>تنوع 1: L3 Adjacent (Roaded Access)</h3>
<p>در این طراحی، لایه های توزیع و دسترسی هستند<strong>L3 مجاور</strong>- هر سوئیچ دسترسی دارای Subnet IP و مسیرهای خود به طور مستقیم به توزیع است.</p>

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

<p><strong>مثال Subnet Allocation:</strong></p>
<p>لینک | Subnet |
|
توزیع به Core | 10.x.1.0/30, 10.x.1.4/30 |
Dist-A to Access-1 | 10.x.2.0/30 |
| Dist-B to Access-1 | 10.x.2.4/30 |
• Access-1 User VLAN | 10.x.32.0/24
• Access-2 User VLAN | 10.x.33.0/24</p>
<p><strong>مزایای:</strong></p>
<ul>
<li>جداسازی دامنه پخش در هر سوئیچ دسترسی</li>
<li>عیب یابی ساده (مسائل مربوط به Subnet)</li>
<li>هیچ درختی بین توزیع و دسترسی</li>
<li>انتشار امکان پذیر در لایه توزیع</li>
</ul>
<p><strong>ملاحظات:</strong></p>
<ul>
<li>نیاز به L3 سوئیچ دسترسی</li>
<li>تنظیمات رله DHCP در هر سوئیچ دسترسی</li>
<li>مدیریت آدرس IP پیچیده تر</li>
</ul>
<hr />
<h3>تغییرات 2: MCLAG با LACP Trunks</h3>
<p>این طراحی استفاده می کند<strong>Multi-Chassis Link Aggregation (MCLAG)</strong>توزیع با<strong>اوراق قرضه LACP</strong>برای دسترسی به سوئیچ هایی که VLAN را حمل می کنند.</p>
<blockquote>
<p><strong>فروش دهنده Terminology</strong>سیسکو این vPC (Virtual Port Channel)، Arista از MLAG استفاده می کند، Juniper از MC-LAG استفاده می کند و HPE/Aruba از VSX استفاده می کند. رفتار عملکردی در سراسر فروشندگان مشابه است.</p>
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

<p><strong>SVI Placement (VRRP VIP در توزیع Pair):</strong></p>
<ul>
<li>VLAN 100: 10.x.32.1/24</li>
<li>VLAN 110: 10.x.64.1/24</li>
<li>VLAN 120: 10.x.96.1/24</li>
</ul>
<p><strong>VLAN Trunk Configuration:</strong></p>
<p>| Port-Channel | VLANs
| |
Po1 (MCLAG) 100،110، 120
| Po2 (MCLAG) | 100,110,120,130 | Access-2 |
| Po3 (MCLAG) | 100,110 | Access-3 |
| بومی VLAN | 999 (unuse)</p>
<p><strong>مزایای MCLAG:</strong></p>
<ul>
<li>انتقال فعال (هر دو لینک مورد استفاده)</li>
<li>شکست های بعدی</li>
<li>یک تغییر منطقی از منظر دسترسی</li>
<li>بدون مسدود کردن درخت</li>
</ul>
<p><strong>ملاحظات:</strong></p>
<ul>
<li>VLAN ها دارای چندین سوئیچ دسترسی ( دامنه های پخش بزرگ تر) هستند</li>
<li>MCLAG-link می تواند تبدیل به تنگنا شود</li>
<li>STP هنوز به عنوان پشتیبان گیری از حلقه مورد نیاز است</li>
</ul>
<hr />
<h3>Variation 3: Frontier Leaf for Spine/Leafcenter Data</h3>
<p>در محیط های مرکز داده، لایه توزیع تبدیل به لایه توزیع می شود<strong>مرز →</strong>اتصال بدنه ستون فقرات / قطعه به بقیه شبکه شرکت.</p>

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

<p><strong>اطلاعات مرکز اطلاعات جزئیات:</strong></p>
<p>| تابع |
| |
😉<strong>زیرنویس</strong>eBGP (ASN در هر سوئیچ) یا OSPF
😉<strong>Overlay</strong>VXLAN با هواپیمای کنترل EVPN
😉<strong>مرز →</strong>دروازه VXLAN-to-VLAN، مسیرهای خارجی، مسیریابی Inter-VRF
😉<strong>دانلود بازی Leaf Workloads</strong>● تکمیل، ذخیره سازی، Voice/UC، زیرساخت</p>
<p><strong>مزایای:</strong></p>
<ul>
<li>مقیاس افقی بزرگ (دو جفت برگ اضافی به عنوان مورد نیاز)</li>
<li>معماری غیر بلوکی</li>
<li>Multi-tenancy از طریق VRF/VNI</li>
<li>الگوهای ترافیک شرق-غرب</li>
</ul>
<p><strong>ملاحظات:</strong></p>
<ul>
<li>پیچیدگی عملیاتی VXLAN / EVPN</li>
<li>مهارت های تخصصی مورد نیاز</li>
<li>هزینه های تجهیزات عالی</li>
</ul>
<hr />
<h2>ماژول 5: Access Layer</h2>
<p>لایه دسترسی جایی است که دستگاه های نهایی متصل می شوند. صرف نظر از توپولوژی توزیع، سوئیچ های دسترسی ارائه می دهند:</p>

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

<p><strong>ویژگی های Access Layer Security :</strong></p>
<ul>
<li>802.1X / MAB Authentication</li>
<li>Dynamic VLAN</li>
<li>امنیت پورت</li>
<li>DHCP</li>
<li>Dynamic ARP</li>
<li>IP Source Guard</li>
</ul>
<hr />
<h2>Topology کامل</h2>
<p>در اینجا چگونگی اتصال تمام ماژول ها به شکل یک شبکه کامل سازمانی:</p>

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
<h2>استراتژی آدرس IP با VRF Isolation</h2>
<h3>چالش Multi-Segment، Multi-VRF Design</h3>
<p>هنگامی که شبکه ها رشد می کنند تا چندین منطقه امنیتی، واحدهای تجاری یا مرزهای انطباق را شامل شوند،,<strong>VRF (Virtual Routing and Forwarding)</strong>انزوای جدول مسیر را فراهم می کند. با این حال، گسترش VRF از طریق چندین کراوات، پیچیدگی را اضافه می کند:</p>
<ul>
<li>هر L3 پرش نیاز به یک Subnet حمل و نقل دارد</li>
<li>Sub-interfaces پیچیدگی تنظیمات را ضرب می کند</li>
<li>عیب یابی طول می کشد چندین جدول مسیریابی</li>
<li>مستندات باید عضویت VRF را در هر لایه ردیابی کنند</li>
</ul>
<h3>استراتژی Subnet Schema</h3>
<p>یک طرح فرعی به خوبی طراحی شده الگوهای قابل تشخیص، کاهش بارگذاری شناختی و خطاهای پیکربندی را ایجاد می کند.</p>
<h4>مثال: سایت بزرگ تولید (10.0.0.0/10)</h4>
<p><strong>سایت Allocation:</strong>0.0.0/10 (مدیریت سایت آلفا) - 524،286 میزبان قابل استفاده</p>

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

<p><strong>جزئیات بخش حمل و نقل (10.0.0.0 / 23 - 510 IP قابل استفاده):</strong></p>
<p>Subnet | Link Description
| | | |
0.0.0/30 | FW-Inside
0.0.4/30 | FW-Inside | Internal-Edge-B |
0.0.8/30 | Internal-Edge-A
10.0.0.12/30 | Internal-Edge-A
10.0.0.16/30 | Internal-Edge-B
10.0.0.20/30 | Internal-Edge-B
10.0.0.24/30 | Core-A
10.0.0.28/30 | Core-A
10.0.0.32/30 | Core-B
10.0.0.36/30 | Core-B
10.0.0.40/30 | توزیع-A
10.0.0.44/30 | توزیع-B | Access-SW-1 |
(Pattern همچنان ادامه دارد)</p>
<blockquote>
<p><strong>توجه:</strong>/ 31 subnets (RFC 3021 همچنین می تواند برای لینک های نقطه به نقطه، حفظ فضای آدرس استفاده شود.</p>
</blockquote>
<h3>مزایای تشخیص الگو</h3>
<p>هنگامی که الگوهای Subnet در VRFs سازگار هستند:</p>
<p>آنچه شما می دانید، آنچه شما می توانید آن را استنتاج کنید
| | |
پیوند حمل و نقل در شرکت از 10.0.0.40/30 استفاده می کند، معادل مهمان 10.1.0.40/30 است
کاربران Access-SW-5 در 10.0.36.0 /24 قرار دارند، دوربین های امنیتی در همان سوئیچ 10.2.36.0 /24 هستند
سایت Alpha به ۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۱٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۱٫۰٫۱٫۱٫۱٫۱٫۱٫۱٫۱٫۰٫۱٫۱٫۱٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۱٫۱٫۱٫۱٫۰٫۱٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰٫۰</p>
<p>این اجازه می دهد تا مهندسان:</p>
<ul>
<li>پیش بینی آدرس های IP بدون مستندات مشاوره</li>
<li>شناسایی Subnet های پیکربندی شده بلافاصله</li>
<li>ایجاد قالب های اتوماسیون که در VRFs کار می کنند</li>
<li>آموزش کارکنان جدید در الگوی، نه حفظ</li>
</ul>
<hr />
<h2>قالب های اندازه سایت</h2>
<h3>Small Site Template (Branch Office)</h3>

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

<p><strong>یادداشت های طراحی سایت کوچک:</strong></p>
<ul>
<li><strong>طراحی شکست خورده</strong>همه توابع در حداقل سخت افزار</li>
<li><strong>Subnet</strong>/24 یا /23 در هر سایت</li>
<li><strong>مثال</strong>10.100.1.0/24 (سایت 001)</li>
</ul>
<h3>قالب سایت متوسط (اداره منطقه ای)</h3>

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

<p><strong>یادداشت های طراحی سایت متوسط:</strong></p>
<ul>
<li><strong>پیچیدگی های جزئی</strong>Distinct Edge و Access کراوات</li>
<li><strong>Subnet</strong>288 در هر سایت (2,046 IPs)</li>
<li><strong>مثال</strong>10.50.0.0/21 (سایت 050)</li>
</ul>
<h3>قالب سایت بزرگ (Headaries/Campus)</h3>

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

<p><strong>یادداشت های طراحی سایت بزرگ:</strong></p>
<ul>
<li><strong>کامل بودن</strong>همه کراوات ها از نظر فیزیکی جداگانه</li>
<li><strong>Subnet</strong>/10/15 در هر سایت (بر اساس آمار VRF)</li>
<li><strong>مثال</strong>0.0.0/10 (HQ) - 524,286 IPs</li>
</ul>
<hr />
<h2>VRF و L3 بخش بندی: مزایا و پیچیدگی</h2>
<h3>مزایای تقسیم بندی L3 با Sub-interfaces</h3>
<ol>
<li><strong>امنیت حل</strong>ترافیک بین VRF ها باید یک فایروال یا ابزار سیاسی را عبور دهد</li>
<li><strong>دانلود بازی Blast Radius Containment</strong>بخش تکمیل شده نمی تواند به طور مستقیم به سایر VRF ها برسد</li>
<li><strong>هماهنگی Boundaries</strong>PCI، HIPAA یا شبکه های OT در دامنه های جداگانه مسیریابی</li>
<li><strong>مهندسی ترافیک</strong>سیاست های مسیریابی مختلف در VRF</li>
</ol>
<h3>پیچیدگی تجارت</h3>
<p>هنگامی که بخش ها باید از طریق چندین کراوات گسترش یابند، هر مرز L3 دامنه پیکربندی را اضافه می کند:</p>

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

<p><strong>پیکربندی Overhead:</strong></p>
<ul>
<li>5 Sub-interfaces در هر مسیر</li>
<li>۴ VRFs × ۵ sub-ints = ۲۰ Sub-interfaces در هر سوئیچ</li>
<li>پروتکل مسیریابی در هر VRF</li>
<li>خط لوله یا قوانین فایروال برای ترافیک بین المللی</li>
</ul>
<h3>استراتژی های پذیرش</h3>
<ol>
<li><strong>شمارش محدود VRF</strong>فقط VRF را برای نیازهای انزوای واقعی ایجاد کنید</li>
<li><strong>مسیر inter-VRF</strong>نقطه سیاست تک فایروال در مقابل توزیع شده</li>
<li><strong>استفاده از VXLAN/EVPN</strong>Overlay کاهش می دهد زیر فضای فیزیکی گسترده</li>
<li><strong>خودکارسازی</strong>قالب ها اطمینان از پیکربندی ثابت</li>
<li><strong>الگو را مستند کنید</strong>هنگامی که آموخته شد، الگوهای سریعتر از نگاه کردن هستند</li>
</ol>
<hr />
<h2>ساخت یک الگوی شبکه مقیاس پذیر</h2>
<p>هدف طراحی شبکه مدولار ایجاد یک<strong>الگوی تکراری</strong>این امکان را فراهم می کند:</p>
<p>مقیاس | سایت | الگو |
| | |
| کوچک | 10,000+ | سقوط UTM + یک سوئیچ، /24 در هر سایت |
| Medium | 1000+ | Edge + MCLAG توزیع + دسترسی، 288 در هر سایت
| بزرگ | 100+ | Full مدولار (Edge، Internal Edge، Core، انواع توزیع، پارچه DC)، /10-/15 در هر سایت</p>
<h3>Key Takeaways</h3>
<ol>
<li><strong>ماژول ها مرزهای ایجاد می کنند</strong>هر ماژول دارای یک هدف و رابط تعریف شده است</li>
<li><strong>الگو ها مقیاس را فعال می کنند</strong>طراحی مشابه در هر سایت کاهش آموزش و خطا</li>
<li><strong>VRF ها انزوا را فراهم می کنند</strong>اضافه کردن پیچیدگی پیکربندی در هر لایه</li>
<li><strong>طرح های فرعی مهم</strong>پاسخ قابل پیش بینی کاهش بار شناختی</li>
<li><strong>توزیع با نیاز متفاوت است</strong>L3 مجاور، MCLAG/LACP، یا ستون فقرات/leaf</li>
<li><strong>اندازه مناسب برای سایت</strong>سایت های کوچک بیش از حد مهندسی نکنید</li>
</ol>
<p>با ایجاد این الگوها و استفاده از آنها به طور مداوم، سازمان ها می توانند شبکه هایی را بسازند که از یک دفتر واحد به یک شرکت جهانی اندازه گیری می کنند – همه در حالی که سادگی عملیاتی و حالت امنیتی را حفظ می کنند.</p>
<hr />
<p><em>نسخه ماده 2.0 | منتشر شده 2026-02-02-02-02 | به روز رسانی با نمودارهای گیاهیUML nwdiag</em></p>
