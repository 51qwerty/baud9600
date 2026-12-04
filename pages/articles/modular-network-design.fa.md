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
<p><strong>یادداشت های طراحی سایت کوچک:</strong></p>
<ul>
<li><strong>طراحی شکست خورده</strong>همه توابع در حداقل سخت افزار</li>
<li><strong>Subnet</strong>/24 یا /23 در هر سایت</li>
<li><strong>مثال</strong>10.100.1.0/24 (سایت 001)</li>
</ul>
<h3>قالب سایت متوسط (اداره منطقه ای)</h3>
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
<p><strong>یادداشت های طراحی سایت متوسط:</strong></p>
<ul>
<li><strong>پیچیدگی های جزئی</strong>Distinct Edge و Access کراوات</li>
<li><strong>Subnet</strong>288 در هر سایت (2,046 IPs)</li>
<li><strong>مثال</strong>10.50.0.0/21 (سایت 050)</li>
</ul>
<h3>قالب سایت بزرگ (Headaries/Campus)</h3>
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
