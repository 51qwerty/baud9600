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
<p><strong>Бележки за дизайн на малък сайт:</strong></p>
<ul>
<li><strong>Сгъваем дизайн</strong>: Всички функции в минимален хардуер</li>
<li><strong>Подмрежа</strong>: /24 или / 23 на място</li>
<li><strong>Пример</strong>: 10.100.1.0/24 (сайт 001)</li>
</ul>
<h3>Шаблон за средни обекти (Регионална служба)</h3>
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
<p><strong>Медиум Design Notes:</strong></p>
<ul>
<li><strong>Частична модулация</strong>: Distance Edge and Access Seals</li>
<li><strong>Подмрежа</strong>: / 21 на място (2,046 IPs)</li>
<li><strong>Пример</strong>: 10.50.0/21 (сайт 050)</li>
</ul>
<h3>Образец на голям сайт (глави/кампус)</h3>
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
