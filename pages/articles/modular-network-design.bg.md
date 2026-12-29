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

<h1>Модулен дизайн на мрежа: Скалируема рамка за архитектура</h1>
<h2>Въведение в модулен дизайн на мрежа</h2>
<p>Мрежовата модулност е практика на проектиране на мрежи като взаимосвързана, целенасочена, а не монолитна структура. Всеки модул обслужва специфична функция, има определени граници и се свързва със съседни модули чрез добре разбрани интерфейси. Този подход превръща мрежовия дизайн от изкуство в повтаряща се инженерна дисциплина.</p>
<p>Силата на модулността се крие в способността му да създава<strong>предсказуеми модели</strong>която може да се прилага последователно в цялата инфраструктура на организацията, независимо дали обхваща десетки хиляди малки обекти, хиляди средни обекти или стотици големи предприятия кампуси.</p>
<h2>Защо модулността има значение</h2>
<h3>Ползи във всички мрежови мащаби</h3>
<p>| Benefit | Small Sites | Medium Sites | Large Sites |
...-------------------
- Да<strong>Опростено отстраняване на неизправности</strong>Необвързан инженер може да разбере цялата топология отборите могат да се специализират чрез модул
- Да<strong>Предвидимо скалиране</strong>Добави модули, както е необходимо .
- Да<strong>Последователна сигурност</strong>Същите политики навсякъде, несигурна поза за спазване на изискванията
- Да<strong>Оперативна ефективност</strong>Владеене на ценни книжа
- Да<strong>Контрол на разходите</strong>Закупуване на всеки модул по тип модул</p>
<h3>Предизвикателство за наклоняване</h3>
<p>Организациите рядко остават статични. Модулният дизайн трябва да отговаря на:</p>
<ul>
<li><strong>10 000+ малки обекти</strong>: Клонове, търговски обекти, отдалечени съоръжения</li>
<li><strong>1000+ средни места</strong>: Регионални офиси, разпределителни центрове, производствени предприятия</li>
<li><strong>100+ големи обекта</strong>: Щаб, центрове за данни, големи кампуси</li>
</ul>
<p>Без модулност всеки сайт се превръща в уникална снежинка, която изисква персонализирана документация, специализирано обучение и еднократно отстраняване на проблеми. С модулността, инженер, който разбира модела, може да работи ефективно на всяко място.</p>
<hr />
<h2>Основни мрежови модули</h2>
<h3>Модул 1: Интернет изходен сегмент</h3>
<p>Интернет Edge е мястото, където вашата организация среща външния свят. Този модул съдържа:</p>
<ul>
<li><strong>WAN/Internet вериги</strong>(MPLS, DIA, широколентов, LTE/5G)</li>
<li><strong>Сачмени рутери</strong>(BGP peering, WAN termination)</li>
<li><strong>Защитни стени</strong>(статуална проверка, NAT, VPN прекратяване)</li>
<li><strong>VLAN сегмент</strong>за функционално разделяне</li>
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

<p><strong>Принципи на ключовия дизайн:</strong></p>
<ul>
<li>Презареждане на веригите от различни доставчици</li>
<li>Защитна стена с висока мощност</li>
<li>Изчистване на границите на VLAN между доверителните зони</li>
<li>L3 връзки от точка до точка между рутер и защитна стена</li>
</ul>
<hr />
<h3>Модул 2: Вътрешен край / DMZ Подреждане</h3>
<p>За средни и големи обекти вътрешният ръб осигурява агрегация на слой за услуги, които изискват контролирана експозиция или служат като преходни точки между зоните за сигурност.</p>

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

<p><strong>Услуги Обикновено във вътрешния край:</strong></p>
<ul>
<li>Безжични контролери за LAN (WLC)</li>
<li>Уеб проксита и филтри за съдържание</li>
<li>Концентратори на VPN</li>
<li>DNS/DHCP инфраструктура</li>
<li>Товарни везни</li>
<li>Настолни / бастионни сървъри</li>
</ul>
<hr />
<h3>Модул 3: Основен слой</h3>
<p>Ядрото е високоскоростен гръбнак, който свързва всички други модули. Той трябва да бъде оптимизиран за:</p>
<ul>
<li>Максимална пропускателна способност</li>
<li>Минимална латентност</li>
<li>Висока наличност</li>
<li>Проста, бърза превъртане</li>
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

<p><strong>Принципи на основния дизайн:</strong></p>
<ul>
<li>Без директно прикрепени устройства за крайния потребител</li>
<li>L3 маршрутизиране между ядрото на прекъсвачите (без гребло)</li>
<li>Мултипати на равни разходи (ECMP) за разпределение на товара</li>
<li>Протоколи за бързо сближаване</li>
</ul>
<hr />
<h3>Модул 4: Разпределителен слой</h3>
<p>Слоят на дистрибуцията е с възможност за достъп до превключватели и налага политика. Това е мястото, където изборът на мрежови дизайн имат най-много промени въз основа на изискванията на сайта.</p>
<hr />
<h2>Вариации на капитала от първи ред на разпределение</h2>
<h3>Вариация 1: L3 Adjacent (Routed Access)</h3>
<p>В този дизайн, разпределението и достъпа слоеве са<strong>L3 съседна</strong>Всеки ключ за достъп има своя собствена IP поднет и маршрути директно до разпространението.</p>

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

<p><strong>Пример за разпределение на подмрежата:</strong></p>
<p>Превод и субтитри:
- Не
Дистрибуция на ядрото 10.x.1.0/30, 10.x.1.4/30 
Dist-A до Access-1 10.x.2.0/30
Dist-B до Access-1 10.x.2.4/30
год
год</p>
<p><strong>Ползи:</strong></p>
<ul>
<li>Излъчване на домейни на всеки превключвател за достъп</li>
<li>Опростено отстраняване на неизправности (тъкани, съдържащи се в подмрежата)</li>
<li>Няма гребло между разпространението и достъпа</li>
<li>Възможност за обобщаване на разпределения слой</li>
</ul>
<p><strong>Въпроси:</strong></p>
<ul>
<li>Изисква превключватели за достъп с възможност за достъп до L3</li>
<li>Конфигурация на DHCP релето на всеки ключ за достъп</li>
<li>По-сложно IP адрес управление</li>
</ul>
<hr />
<h3>Вариация 2: MCLAG с багажници на L АКТБ</h3>
<p>Този дизайн използва<strong>Multi-Chassis Link Aggregation (MCLAG)</strong>при разпределение с<strong>Облигации от АКТБ</strong>за достъп до превключватели, превозващи VLAN.</p>
<blockquote>
<p><strong>Търговци на едро</strong>: Cisco нарича този vPC (Virtual Port Channel), Arista използва MLAG, Juniper използва MC-LAG, и HPE/Aruba използва VSX. Функционалното поведение е подобно между продавачите.</p>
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

<p><strong>SVI Placement (VRRP VIP on Distribution Pair):</strong></p>
<ul>
<li>VLAN 100: 10.x.32.1/24</li>
<li>VLAN 110: 10.x.64.1/24</li>
<li>VLAN 120: 10.x.96.1/24</li>
</ul>
<p><strong>Конфигурация на багажника VLAN:</strong></p>
<p>Пристанищен канал ВЛАНС
- Да
По1 (MCLAG) 100,110,120 
год
год
год</p>
<p><strong>Ползи от MCLAG:</strong></p>
<ul>
<li>Активно-активна спедиция (и двете използвани връзки)</li>
<li>Подсекундно прекъсване</li>
<li>Един логичен превключвател от гледна точка на достъпа</li>
<li>Не обхващане на дървото блокиране</li>
</ul>
<p><strong>Въпроси:</strong></p>
<ul>
<li>VLAN обхваща множество превключватели за достъп (по-големи домейни за излъчване)</li>
<li>MCLAG peer-link може да стане boltneck</li>
<li>STP все още се изисква като резервен цикъл превенция</li>
</ul>
<hr />
<h3>Вариация 3: Граничен лист за Spine/Leaf Datacenter</h3>
<p>В средата на центъра на данните, дистрибуторският слой се превръща в<strong>Гранична листа</strong>свързване на гръбначната/листната тъкан с останалата част от мрежата на предприятието.</p>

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

<p><strong>Данни за центъра на данните:</strong></p>
<p>това е функция
- Не
- Да<strong>Underlay</strong>| eBGP (ASN per switch) or OSPF |
- Да<strong>Овърлей</strong>| VXLAN with EVPN control plane |
- Да<strong>Гранична листа</strong>VXLAN-to-VLAN gateway, външни маршрути, Inter-VRF..
- Да<strong>Листни товари</strong>Компют, съхранение, глас/UC, инфраструктура</p>
<p><strong>Ползи:</strong></p>
<ul>
<li>Масивна хоризонтална скала (добавете двойки листа при необходимост)</li>
<li>Архитектура на неблокиращи тъкани</li>
<li>Multi-tenance via VRF/VNI</li>
<li>Оптимален източно-западен трафик</li>
</ul>
<p><strong>Въпроси:</strong></p>
<ul>
<li>Оперативна сложност на VXLAN/EVPN</li>
<li>Необходими специализирани умения</li>
<li>По-високи разходи за оборудване</li>
</ul>
<hr />
<h2>Модул 5: Достъп до слой</h2>
<p>Слоят Access е мястото, където крайните устройства се свързват. Независимо от топологията на разпределението, превключвателите за достъп осигуряват:</p>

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

<p><strong>Достъп до функции за сигурност на слой:</strong></p>
<ul>
<li>802.1X / MAB удостоверяване</li>
<li>Динамична задача на VLAN</li>
<li>Охрана на пристанището</li>
<li>DHCP душене</li>
<li>Динамична проверка на ARP</li>
<li>IP Source Guard</li>
</ul>
<hr />
<h2>Пълна модулна топология</h2>
<p>Ето как всички модули се свързват, за да формират цялостна корпоративна мрежа:</p>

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
<h2>IP стратегия за справяне с изолацията на VRF</h2>
<h3>Предизвикателството на мултисегмента, мулти-VRF дизайн</h3>
<p>Когато мрежите растат, за да включват множество зони за сигурност, бизнес звена или граници за съответствие,<strong>VRF (Виртуален маршрут и спедиция)</strong>осигурява изолация на маршрутната маса. Въпреки това разширяването на ДПС чрез няколко подреждания добавя сложност:</p>
<ul>
<li>Всеки L3 хоп изисква транзитна подмрежа</li>
<li>Под interfaces умножават сложността на конфигурацията</li>
<li>Отстраняването обхваща множество таблици за маршрутизиране</li>
<li>Документацията трябва да проследява членството на VRF на всяко ниво</li>
</ul>
<h3>Subnet Schema Strategy</h3>
<p>Добре проектираната подмрежа прави моделите разпознаваеми, намалявайки когнитивния товар и конфигурационните грешки.</p>
<h4>Пример: Голям производствен сайт (10.0.0.0/13)</h4>
<p><strong>Разпределение на обекта:</strong>10.0.0.0/13 (Производителски сайт Алфа) - 524.286 използваеми хостове</p>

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

<p><strong>Данни за транзитния сегмент (10.0.00/23 - 510 използваеми IPs):</strong></p>
<p>Описание на линка
- Не
год
год
год
год. 10.0.12/30
год. 10.0.16/30
год. 10.0.20/30
год. 10.0.24/30
. 10.0.02.28/30 . . Core-A . . 
год. 10.0.32/30
год. 10.0.36/30
год. 10.0.40/30
10.0.0.44/30  год
год</p>
<blockquote>
<p><strong>Забележка:</strong>/31 подмрежи (RFC 3021) могат да се използват и за връзки от точка до точка, пестене на адрес пространство.</p>
</blockquote>
<h3>Ползи от разпознаването на модели</h3>
<p>Когато моделите на подмрежата са съгласувани между VRFs:</p>
<p>Какво знаеш? Какво можеш да направиш
- Не, не, не
годежен линк в корпоративните приложения 10.0.40/30  год
Потребителите на Access-SW-5 са на 10.0.36.0/24 . 
Сайт Алфа е 10.0.0/13</p>
<p>Това позволява на инженерите да:</p>
<ul>
<li>Предсказуеми IP адреси без документация</li>
<li>Разпознаване на погрешно конфигурирани подмрежи веднага</li>
<li>Създаване на модели за автоматизация, които работят през VRFs</li>
<li>Тренирай нов персонал на модела, не запомняне</li>
</ul>
<hr />
<h2>Шаблони за размер на сайта</h2>
<h3>Образец на малък сайт (Branch Office)</h3>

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

<p><strong>Бележки за дизайн на малък сайт:</strong></p>
<ul>
<li><strong>Сгъваем дизайн</strong>: Всички функции в минимален хардуер</li>
<li><strong>Подмрежа</strong>: /24 или / 23 на място</li>
<li><strong>Пример</strong>: 10.100.1.0/24 (сайт 001)</li>
</ul>
<h3>Шаблон за средни обекти (Регионална служба)</h3>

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

<p><strong>Медиум Design Notes:</strong></p>
<ul>
<li><strong>Частична модулация</strong>: Distance Edge and Access Seals</li>
<li><strong>Подмрежа</strong>: / 21 на място (2,046 IPs)</li>
<li><strong>Пример</strong>: 10.50.0/21 (сайт 050)</li>
</ul>
<h3>Образец на голям сайт (глави/кампус)</h3>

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

<p><strong>Бележки за дизайн на голям сайт:</strong></p>
<ul>
<li><strong>Пълна модулация</strong>: Всички нива са физически разделени</li>
<li><strong>Подмрежа</strong>: /13 до /15 на място (въз основа на броя на VRF)</li>
<li><strong>Пример</strong>: 10.0.0.0/13 (HQ) - 524.286 IPs</li>
</ul>
<hr />
<h2>VRF и L3 сегментация: Ползи и комплексност</h2>
<h3>Ползи от сегментирането на L3 с подинтерфейс</h3>
<ol>
<li><strong>Изолиране на сигурността</strong>: Трафикът между VRF трябва да пресече защитна стена или политическо устройство</li>
<li><strong>Съдържание на взривния радиус</strong>: Компрометираният сегмент не може да достигне директно други VRFs</li>
<li><strong>Граници на съответствието</strong>: PCI, HIPA или OT мрежи в отделни области за маршрутизиране</li>
<li><strong>Трафик инженеринг</strong>: Различни правила за маршрутизиране на VRF</li>
</ol>
<h3>Комплексната търговия</h3>
<p>Когато сегментите трябва да се простират през няколко подреждания, всяка граница на L3 добавя конфигурация в горната част:</p>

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

<p><strong>Надстройка на настройките:</strong></p>
<ul>
<li>5 междинни лица на VRF на път</li>
<li>4 VRF × 5 подинта = 20 подинтерфейса на превключвател</li>
<li>Рутинг протокол adjacents във всеки VRF</li>
<li>Правила за пропускане на маршрут или защитна стена за между-VRF трафик</li>
</ul>
<h3>Стратегии за уреждане на спорове</h3>
<ol>
<li><strong>Граничен брой VRF</strong>: Само създаване на VRF за истински изисквания за изолация</li>
<li><strong>Централизиране на маршрута между VRF</strong>: Единична защитна стена точка срещу разпределена</li>
<li><strong>Използване на VXLAN/EVPN</strong>: Овърлей намалява физическите под-интерфейс splow</li>
<li><strong>Автоматизиране</strong>: Шаблоните осигуряват последователна конфигурация</li>
<li><strong>Документиране на модела</strong>: Веднъж научили, моделите са по-бързи от търсенето</li>
</ol>
<hr />
<h2>Резюме: Изграждане на скалируем мрежов модел</h2>
<p>Целта на модулния дизайн на мрежата е да се създаде<strong>повтаряем модел</strong>което позволява:</p>
<p>Сателитни обекти
- Не
по-малък  по 10 000+  год
Edge + MCLAG разпределение + достъп, /21 на сайт
по-голям  гол 100+  год</p>
<h3>Ключови принадлежности</h3>
<ol>
<li><strong>Модулите създават граници</strong>: Всеки модул има определена цел и интерфейс</li>
<li><strong>Моделите позволяват мащаб</strong>: Един и същ дизайн на всеки сайт намалява обучението и грешките</li>
<li><strong>VRF осигурява изолация</strong>: Но добавете конфигурационна сложност на всяко ниво</li>
<li><strong>Субнетните схеми имат значение</strong>: Предвидимото адресиране намалява когнитивния товар</li>
<li><strong>Разпределението варира според нуждите</strong>: L3 в съседство, MCLAG/LACP, или гръбнака/листта</li>
<li><strong>Десен размер за сайта</strong>: Не пренареждайте малки обекти</li>
</ol>
<p>Чрез създаването на тези модели и прилагането им последователно, организациите могат да изградят мрежи, които мащабират от един офис клон до световно предприятие, като същевременно поддържат оперативна простота и поза сигурност.</p>
<hr />
<p><em>Версия на статията (0) Публикувана на 2026 (***)</em></p>
