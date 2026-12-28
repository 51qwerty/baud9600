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

<p><strong>Примітки дизайну сайтів:</strong></p>
<ul>
<li><strong>Дизайн колапсу</strong>: Всі функції в мінімальному апараті</li>
<li><strong>Навігація</strong>: /24 або /23 на сайт</li>
<li><strong>Приклад</strong>10.100.1.0/24 (Сайт 001)</li>
</ul>
<h3>Середній шаблон сайту (Regional Office)</h3>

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

<p><strong>Примітки про дизайн сайту:</strong></p>
<ul>
<li><strong>Модульність</strong>: Випадковий край і яруси доступу</li>
<li><strong>Навігація</strong>: /21 на сайт (2,046 IPs)</li>
<li><strong>Приклад</strong>: 10.50.0.0/21 (Сайт 050)</li>
</ul>
<h3>Великий шаблон веб-сайтів (Headparts/Campus)</h3>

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
