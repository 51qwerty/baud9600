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

<h1>Модульний мережевий дизайн: масштабний архітектурний каркас</h1>
<h2>Вступ до модульного мережевого дизайну</h2>
<p>Мережева модульність – практика проектування мереж як міжключних, цілеспрямованих сегментів, а не монолітних конструкцій. Кожен модуль виконує певну функцію, має певні межі, а також з'єднання до сусідніх модулів через інтерфейси добре відмивних. Цей підхід трансформує мережевий дизайн з мистецтва в повторювану інженерну дисципліну.</p>
<p>Потужність модульності полягає в його здатності створювати<strong>передбачувані візерунки</strong>які можуть бути застосовані послідовно через всю інфраструктуру організації.</p>
<h2>Чому модульні речовини</h2>
<h3>Переваги Across всі мережеві ваги</h3>
<p>Ben  Ben  |  |  |  |  |
Статус на сервери
з<strong>Спрощена усунення несправностей</strong>Один інженер може зрозуміти всі топології команди може спеціалізуватися на модульних шляхах чіткої ескалації між модулями
з<strong>Попереднє визначення</strong>Add  Extend  |  |
з<strong>Безпека</strong>, , , , , , , , 
з<strong>Операційна ефективність</strong>Auto  change  |  |
з<strong>Контроль витрат</strong>Right  Right  |  by</p>
<h3>Виклик Scaling</h3>
<p>Організації рідко залишаються статичними. Модульний дизайн повинен вмістити:</p>
<ul>
<li><strong>10000+ невеликих сайтів</strong>: Офіси відділення, торгові місця, дистанційні приміщення</li>
<li><strong>1000+ середніх сайтів</strong>: Обласні офіси, розподільні центри, виробничі заводи</li>
<li><strong>100+ великих сайтів</strong>: Головні офіси, центри даних, основні кампуси</li>
</ul>
<p>Без модульності, кожен сайт стає унікальною сніжинкою, яка вимагає індивідуальної документації, спеціалізованої підготовки та усунення несправностей. З модульністю інженер, який розуміє шаблон, може ефективно працювати на будь-якому сайті.</p>
<hr />
<h2>Основні модулі мережі</h2>
<h3>Модуль 1: Інтернет-магазин Edge</h3>
<p>Інтернет-крамка, де ваша організація зустрічає зовнішній світ. Цей модуль містить:</p>
<ul>
<li><strong>WAN/Internet схеми</strong>(MPLS, DIA, широкосмуговий, LTE/5G)</li>
<li><strong>Крайові маршрутизатори</strong>(BGP дует, розірвання WAN)</li>
<li><strong>Брандмауери</strong>(повний огляд, NAT, VPN припинення)</li>
<li><strong>Сегментація VLAN</strong>для функціонального поділу</li>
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
<p><strong>Основні принципи проектування:</strong></p>
<ul>
<li>Редукторні схеми від різних постачальників</li>
<li>Пожежна стінка високодоступних пар</li>
<li>Очистити межі VLAN між зонами довіри</li>
<li>L3 точкові посилання між маршрутизатором та брандмауером</li>
</ul>
<hr />
<h3>Модуль 2: Внутрішній край / DMZ Шини</h3>
<p>Для середніх і великих сайтів, Внутрішній край надає агрегаційний шар для послуг, які вимагають контрольованого впливу або слугують перехідними точками між зонами безпеки.</p>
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
<p><strong>Послуги Зазвичай в Внутрішній край:</strong></p>
<ul>
<li>Бездротові локальні контролери (WLC)</li>
<li>Фільтри та фільтри вмісту</li>
<li>Концентратори VPN</li>
<li>DNS / DHCP інфраструктура</li>
<li>Навантажувачі</li>
<li>Статус на сервери</li>
</ul>
<hr />
<h3>Модуль 3: ядро шару</h3>
<p>Ядро - це швидкісний застібка, що з'єднує всі інші модулі. Вона повинна бути оптимізована для:</p>
<ul>
<li>Максимальна пропускна здатність</li>
<li>Мінімальна надійність</li>
<li>Висока доступність</li>
<li>Простий, швидкий переадресація</li>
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
<p><strong>Основні принципи проектування:</strong></p>
<ul>
<li>Немає безпосередньо прикріплених пристроїв кінцевого користувача</li>
<li>L3 маршрутизація між основними вимикачами (не просвітлення дерева)</li>
<li>Еквал-репортажний мультипат (ECMP) для розподілу навантаження</li>
<li>Швидкий протоколи конвергенції</li>
</ul>
<hr />
<h3>Модуль 4: розподільний шар</h3>
<p>Розширений шар розподільчих пристроїв Доступні вимикачі та правила виконання. Це де варіанти вибору мережевого дизайну на основі вимог сайту.</p>
<hr />
<h2>Сортування шин</h2>
<h3>Варіант 1: L3 Прихильник (Розміщений доступ)</h3>
<p>У цьому дизайні розподільні і шари доступу<strong>L3 сусіда</strong>Перемикач доступу — це власний IP-адреса та маршрути безпосередньо до розподілу.</p>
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
<p><strong>Приклад розміщення субмереж:</strong></p>
<p>й
Статус на сервери
English, Українська, Français..
Dist-A для доступу-1 .x.2.0/30 
JavaScript licenses API Веб-сайт Go1.13.8
JavaScript licenses API Веб-сайт Go1.13.8
JavaScript licenses API Веб-сайт Go1.13.8</p>
<p><strong>Переваги:</strong></p>
<ul>
<li>Радіоканал ізоляції домену в кожному перемикачі доступу</li>
<li>Спрощені усунення неполадок (переклади, що містяться в підмережі)</li>
<li>Не пробиваючи дерево між розподілом і доступом</li>
<li>Можливості узагальнення при розподілі шару</li>
</ul>
<p><strong>Розгляд:</strong></p>
<ul>
<li>Вимагає L3-розрядні перемикачі доступу</li>
<li>Налаштування реле DHCP на кожному перемикачі доступу</li>
<li>Комплексне управління IP-адресою</li>
</ul>
<hr />
<h3>Варіант 2: MCLAG з LACP траками</h3>
<p>Цей дизайн використовує<strong>Multi-Chassis Link Агрегіон (MCLAG)</strong>при розподілі з<strong>Юридичні послуги</strong>для перемикачів доступу, що перевозяться VLANs.</p>
<blockquote>
<p><strong>Термінологія</strong>: Cisco називає це VPC (Virtual Port Channel), Arista використовує MLAG, Juniper використовує MC-LAG, і HPE/Aruba використовує VSX. Функціональна поведінка схожа на постачальників.</p>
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
<p><strong>SVI Placement (VRRP VIP на розподільній парі):</strong></p>
<ul>
<li>VLAN 100: 10.x.32.1/24</li>
<li>VLAN 110: 10.x.64.1/24</li>
<li>VLAN 120: 10.x.96.1/24</li>
</ul>
<p><strong>Налаштування VLAN Trunk:</strong></p>
<p>Порт-Чанель ВЛАСТИВОСТІ
Статус на сервери
По1 (MCLAG) 100,110,120 Доступ-1
Türkçe, English, Українська..
По3 (MCLAG) 100,110 Доступ-3
CatalàDeutschEnglishEspañolFrançaisItalianoLatviešuLietuviųNederlandsNorskPolskiPortuguêsRomânăSlovenčinaSvenskaالعربيةفارسیעבריתΕλληνικάБългарскиРусскийСрпски / srpskiУкраїнська中文(台灣)</p>
<p><strong>Переваги MCLAG:</strong></p>
<ul>
<li>Активно-активне переадресування (включені посилання)</li>
<li>Субсекундний збій</li>
<li>Один логічний перемикач з точки зору доступу</li>
<li>Немає перекидання дерева</li>
</ul>
<p><strong>Розгляд:</strong></p>
<ul>
<li>VLANs пропускає кілька перемикачів доступу (великі домени мовлення)</li>
<li>MCLAG-link може стати пляшковим вирізом</li>
<li>STP все ще потрібно як резервне копіювання петлю</li>
</ul>
<hr />
<h3>Варіант 3: Прикордонний лист для Spine/Leaf Datacenter</h3>
<p>У середовищі датацентру розподільний шар стає<strong>Прикордонний лист</strong>з'єднуючи тканину хребта/листа до іншої мережі підприємства.</p>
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
<p><strong>Деталі Datacenter Fabric:</strong></p>
<p>浜у 灞 绀
Статус на сервери
з<strong>Підкладка</strong>ЭБГП (АСН за перемикач) або OSPF
з<strong>Наклейка</strong>CyberGhost VPN купони
з<strong>Прикордонний лист</strong>VXLAN-to-VLAN шлюз, зовнішні маршрути, Inter-VRF маршрути
з<strong>Листові навантаження</strong>English, Українська, Français..</p>
<p><strong>Переваги:</strong></p>
<ul>
<li>Масивна горизонтальна шкала (за потреби листків)</li>
<li>Неблокування тканинної архітектури</li>
<li>Багатосторонній зв'язок з VRF / VNI</li>
<li>Оптимальні східно-західні візерунки</li>
</ul>
<p><strong>Розгляд:</strong></p>
<ul>
<li>Оперативна складність VXLAN/EVPN</li>
<li>Спеціальні навички, необхідні</li>
<li>Вищі витрати обладнання</li>
</ul>
<hr />
<h2>Модуль 5: шар доступу</h2>
<p>Шар доступу, де з'єднуються кінцеві пристрої. Незалежно від топології розподілу, перемикачі доступу забезпечують:</p>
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
<p><strong>Особливості безпеки доступу:</strong></p>
<ul>
<li>802.1X / автентифікації MAB</li>
<li>Динамічне завдання VLAN</li>
<li>Безпека портів</li>
<li>DHCP снопіння</li>
<li>Динамічна перевірка ARP</li>
<li>IP джерело гвардії</li>
</ul>
<hr />
<h2>Повна модульна топологія</h2>
<p>Ось як з'єднуються всі модулі для формування повноцінної мережі підприємства:</p>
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
<h2>Стратегія IP-адресації з ізольованістю VRF</h2>
<h3>Виклик Multi-Segment, Multi-VRF Design</h3>
<p>Коли мережі ростуть, щоб включати в себе кілька зон безпеки, бізнес-блоків, або меж з дотриманням вимог,<strong>VRF (Virtual Маршрутизація та переадресація)</strong>забезпечує виділення таблиці маршруту. Тим не менш, розширення VRF через кілька ярусів додає складності:</p>
<ul>
<li>Кожен L3 хмелю вимагає транзитної підмережі</li>
<li>Під-інтерфейс багато конфігурації</li>
<li>Виправлення несправностей пропускає кілька маршрутних таблиць</li>
<li>Документація повинна відслідковувати членство VRF на кожному рівні</li>
</ul>
<h3>Стратегія Schema</h3>
<p>Визначено добре розроблену підмережу схему, що розпізнається, зменшуючи когнітивне навантаження та конфігурацію помилок.</p>
<h4>Приклад: Великий виробничий сайт (10.0.0.0/13)</h4>
<p><strong>Розміщення сайту:</strong>10.0.0.0/13 (Управління сайтом Альфа) - 524,286 Зручні господарі</p>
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
<p><strong>Перехідний Segment Detail (10.0.0.0/23 - 510 USB IPs):</strong></p>
<p>浜у 灞 绀
Статус на сервери
JavaScript licenses API Веб-сайт Go1.13.8
Türkçe, English, Русский, Українська..
0 товар(ов) - 0.00 р
Türkçe, English, Русский, Українська..
10.0.0.16/30 Внутрішня-Edge-B → Core-A
10.0.0.20/30 Внутрішня-Edge-B → Core-B
0 товар(ов) - 0.00 р
English, Українська, Français..
English, Українська, Français..
English, Українська, Français..
0 товар(ов) - 0.00 р
English, Українська, Français..
|  |  |</p>
<blockquote>
<p><strong>Примітка:</strong>/31 підмереж (RFC 3021) також може використовуватися для точкових посилань, консервування адресного простору.</p>
</blockquote>
<h3>Переваги розпізнавання шаблонів</h3>
<p>Коли шаблони підмереж є послідовними через VRF:</p>
<p>Що ви знаєте, що ви можете зробити
--------------
English, Українська, Français..
English, Українська, Français..
English, Українська, Français..</p>
<p>Це дозволяє інженерам:</p>
<ul>
<li>Вирок IP-адреси без консультаційної документації</li>
<li>Визначте неправильне налаштування підмереж відразу</li>
<li>Створення шаблонів автоматизації, які працюють у VRF</li>
<li>Поїзд нових співробітників на шаблоні, не запам'ятовування</li>
</ul>
<hr />
<h2>Шаблони розмірів сайту</h2>
<h3>Малий шаблон сайту (філія)</h3>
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
<p><strong>Примітки дизайну сайтів:</strong></p>
<ul>
<li><strong>Дизайн колапсу</strong>: Всі функції в мінімальному апараті</li>
<li><strong>Навігація</strong>: /24 або /23 на сайт</li>
<li><strong>Приклад</strong>10.100.1.0/24 (Сайт 001)</li>
</ul>
<h3>Середній шаблон сайту (Regional Office)</h3>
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
<p><strong>Примітки про дизайн сайту:</strong></p>
<ul>
<li><strong>Модульність</strong>: Випадковий край і яруси доступу</li>
<li><strong>Навігація</strong>: /21 на сайт (2,046 IPs)</li>
<li><strong>Приклад</strong>: 10.50.0.0/21 (Сайт 050)</li>
</ul>
<h3>Великий шаблон веб-сайтів (Headparts/Campus)</h3>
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
<p><strong>Великий дизайн сайту Примітки:</strong></p>
<ul>
<li><strong>Повна модульність</strong>: Всі яруси фізично відокремлені</li>
<li><strong>Навігація</strong>: /13 до /15 на сайт (на основі підрахунку VRF)</li>
<li><strong>Приклад</strong>10.0.0.0/13 (ХК) - 524,286 IPs</li>
</ul>
<hr />
<h2>VRF і L3 сегментація: переваги та складність</h2>
<h3>Переваги L3 Segmentation з суб-інтерфейсом</h3>
<ol>
<li><strong>Ізолація безпеки</strong>: трафік між VRF повинен перевернути брандмауер або пристрій політики</li>
<li><strong>Blast Radius Склад</strong>: Ускладнений сегмент не може безпосередньо дістатися до інших VRF</li>
<li><strong>Супутникові рішення</strong>: PCI, HIPAA або OT мережі в окремих маршрутних доменах</li>
<li><strong>Транспортна інженерія</strong>: Різні політики маршрутизації на VRF</li>
</ol>
<h3>Комплексність</h3>
<p>Коли сегменти повинні розширюватися через кілька ярусів, кожен край L3 додає конфігурацію накладної:</p>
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
<p><strong>Налаштування Overhead:</strong></p>
<ul>
<li>5 під-інтерфейсів на VRF на шляху</li>
<li>4 VRFs × 5 суб-ints = 20 суб-інтерфейсів на перемикач</li>
<li>Придбання протоколу маршрутизації в кожному ВВП</li>
<li>Правила маршрутизації або брандмауера для міжреєстратора</li>
</ul>
<h3>Стратегії міграції</h3>
<ol>
<li><strong>Обліковий запис VRF</strong>: Тільки створити VRF для справжніх вимог ізоляції</li>
<li><strong>Розгортання міжVR</strong>: Одна точка політики брандмауера проти поширення</li>
<li><strong>Використовуйте VXLAN / EVPN</strong>: Накладка знижує фізичну під-інтерфейс шприц</li>
<li><strong>Автоматизоване забезпечення</strong>: Шаблони забезпечують послідовну конфігурацію</li>
<li><strong>Документація шаблону</strong>: Як тільки навчилися, візерунки швидше, ніж пошук</li>
</ol>
<hr />
<h2>Резюме: Побудова масштабованої мережі шаблон</h2>
<p>Мета модульного дизайну мережі – створити<strong>багаторазовий візерунок</strong>що дозволяє:</p>
<p>浜у 灞 绀
Статус на сервери
УТМ + один вимикач, /24 за кішки
CatalàDeutschEnglishEspañolFrançaisItalianoLatviešuLietuviųNederlandsNorskPolskiPortuguêsRomânăSlovenčinaSvenskaالعربيةفارسیעבריתΕλληνικάБългарскиРусскийСрпски / srpskiУкраїнська中文(台灣)
CatalàDeutschEnglishEspañolFrançaisItalianoLatviešuLietuviųNederlandsNorskPolskiPortuguêsRomânăSlovenčinaSvenskaالعربيةفارسیעבריתΕλληνικάБългарскиРусскийСрпски / srpskiУкраїнська中文(台灣)</p>
<h3>Головна</h3>
<ol>
<li><strong>Модульи створюють межі</strong>: Кожен модуль має певну мету та інтерфейс</li>
<li><strong>Візерунки дозволяють масштабувати</strong>: Дизайн полум'я на кожному сайті зменшує підготовку та помилки</li>
<li><strong>VRF забезпечує ізоляцію</strong>: Але додайте складність конфігурації на кожному ярусі</li>
<li><strong>Підмережа schemas</strong>: Випереджена адресація зменшує когнітивне навантаження</li>
<li><strong>Розподіл залежить від потреб</strong>: L3 суміжні, MCLAG / LACP, або хребта / лупа</li>
<li><strong>Правий розмір для сайту</strong>: Не переважаючи дрібні сайти</li>
</ol>
<p>Встановивши ці візерунки і застосовуючи їх послідовно, організації можуть будувати мережі, які масштабуються від однієї філії до глобального підприємства.</p>
<hr />
<p><em>Версія статті 2.0 Опубліковано 2026-02-02 Оновлено з схемами PlantUML nwdiag</em></p>
