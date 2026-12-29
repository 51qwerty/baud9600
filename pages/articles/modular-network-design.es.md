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

<h1>Diseño de red modular: un marco de arquitectura escalable</h1>
<h2>Introducción al diseño de redes modulares</h2>
<p>La modularidad de la red es la práctica de diseñar redes como segmentos interconectados y construidos a propósito en lugar de estructuras monolíticas. Cada módulo sirve una función específica, ha definido límites y se conecta a módulos adyacentes a través de interfaces bien comprendidas. Este enfoque transforma el diseño de red desde un arte en una disciplina de ingeniería repetible.</p>
<p>El poder de la modularidad radica en su capacidad de crear<strong>pautas predecibles</strong>que se puede aplicar constantemente a través de toda la huella de infraestructura de una organización, ya sea que abarca decenas de miles de sitios pequeños, miles de sitios medianos, o cientos de grandes campus empresariales.</p>
<h2>Por qué la modularidad importa</h2>
<h3>Beneficios en todas las escalas de red</h3>
<p>TENIDO Beneficio TENIDO Pequeños Sitios TENIDO Sitios Medios TENIDO Grandes Sitios TENIDO
Silencio------------------------------------------------------------------
Silencio<strong>Solución simplificada de problemas</strong>← Un ingeniero único puede entender la topología completa Silencio Teams puede especializarse por módulo Silencio Borrar las trayectorias de escalada entre los propietarios de módulos
Silencio<strong>Escalada predictible</strong>Silencio Añadir módulos según sea necesario Ø Clone patrones probados Silencio sin rediseñar
Silencio<strong>Seguridad constante</strong>Silencio Mismo políticas en todas partes
Silencio<strong>Eficiencia operacional</strong>← Implementación basada en la plantilla TENIDO Aprovisionamiento automatizado
Silencio<strong>Control de costos</strong>← Tamaño derecho de cada módulo ← Compra a granel por tipo módulo ← Gestión del ciclo de vida por tier</p>
<h3>El desafío de escalar</h3>
<p>Las organizaciones rara vez permanecen estáticas. Un diseño modular debe acomodar:</p>
<ul>
<li><strong>10.000+ pequeños sitios</strong>: Sucursales, locales comerciales, instalaciones remotas</li>
<li><strong>1.000+ sitios medianos</strong>: Oficinas regionales, centros de distribución, plantas de fabricación</li>
<li><strong>100+ sitios grandes</strong>: Sede, centros de datos, principales campus</li>
</ul>
<p>Sin modularidad, cada sitio se convierte en un exclusivo copo de nieve que requiere documentación personalizada, entrenamiento especializado y solución de problemas. Con modularidad, un ingeniero que entiende el patrón puede funcionar eficazmente en cualquier sitio.</p>
<hr />
<h2>Módulos básicos de red</h2>
<h3>Módulo 1: Segmento de borde de Internet</h3>
<p>El Internet Edge es donde su organización se encuentra con el mundo exterior. Este módulo contiene:</p>
<ul>
<li><strong>Circuitos WAN/Internet</strong>(MPLS, DIA, banda ancha, LTE/5G)</li>
<li><strong>Rutas de borde</strong>(BGP peering, WAN termination)</li>
<li><strong>Cortafuegos</strong>(inspección definitiva, NAT, terminación VPN)</li>
<li><strong>Serie de sesiones VLAN</strong>para la separación funcional</li>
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

<p><strong>Principios clave de diseño:</strong></p>
<ul>
<li>Circuitos de Redundant de diversos proveedores</li>
<li>Parejas de alta disponibilidad de cortafuegos</li>
<li>Borrar los límites de VLAN entre las zonas de confianza</li>
<li>L3 enlaces punto a punto entre router y cortafuegos</li>
</ul>
<hr />
<h3>Módulo 2: Edge interno / DMZ Tier</h3>
<p>Para sitios medianos y grandes, el borde interno proporciona una capa de agregación para servicios que requieren exposición controlada o sirven como puntos de transición entre zonas de seguridad.</p>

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

<p><strong>Servicios Típicamente en el borde interno:</strong></p>
<ul>
<li>Controladores LAN inalámbricos (WLC)</li>
<li>Proxies web y filtros de contenido</li>
<li>Concentradores VPN</li>
<li>DNS/DHCP infrastructure</li>
<li>Salarios de carga</li>
<li>Saltar hosts / servidores bastion</li>
</ul>
<hr />
<h3>Módulo 3: Capa de núcleo</h3>
<p>El núcleo es la columna vertebral de alta velocidad que interconecta todos los demás módulos. Debe optimizarse para:</p>
<ul>
<li>Máximo rendimiento</li>
<li>Latencia mínima</li>
<li>Alta disponibilidad</li>
<li>Avanzado simple, rápido</li>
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

<p><strong>Principios básicos de diseño:</strong></p>
<ul>
<li>No hay dispositivos de usuario final directamente conectados</li>
<li>L3 routing between core switchs (no spanning tree)</li>
<li>Equal-cost multipath (ECMP) for load distribution</li>
<li>Protocolos de convergencia rápida</li>
</ul>
<hr />
<h3>Módulo 4: Capa de distribución</h3>
<p>La capa de distribución agrega los interruptores de acceso y aplica la política. Aquí es donde las opciones de diseño de red tienen la mayor variación basada en los requisitos del sitio.</p>
<hr />
<h2>Distribución Tier Variaciones</h2>
<h3>Variación 1: L3 Adjacent (Acceso Sur)</h3>
<p>En este diseño, las capas de distribución y acceso son<strong>L3 adyacente</strong>— Cada interruptor de acceso tiene su propia subred IP y rutas directamente a la distribución.</p>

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

<p><strong>Ejemplo:</strong></p>
<p>Silencio Silencio Silencio
Silencio..
TENIDA Distribución a Core TENENCIA 10.x.1.0/30, 10.x.1.4/30
← Dist-A to Access-1 Silencio 10.x.2.0/30
TENIDA Dist-B to Access-1 TEN 10.x.2.4/30
tención Access-1 Usuario VLAN Silenciosos 10.x.32.0/24
TENIDO Access-2 Usuario VLAN TENIDO 10.x.33.0/24</p>
<p><strong>Beneficios:</strong></p>
<ul>
<li>Aislamiento de dominio de radiodifusión en cada interruptor de acceso</li>
<li>Solución de problemas simplificada (sues contenidos en subnet)</li>
<li>No azote entre distribución y acceso</li>
<li>Summarización posible en la capa de distribución</li>
</ul>
<p><strong>Consideraciones:</strong></p>
<ul>
<li>Requiere interruptores de acceso compatibles con L3</li>
<li>Configuración de relé DHCP en cada interruptor de acceso</li>
<li>Gestión de direcciones IP más compleja</li>
</ul>
<hr />
<h3>Variación 2: MCLAG con Trunks LACP</h3>
<p>Este diseño utiliza<strong>Multi-Chassis Link Aggregation (MCLAG)</strong>en distribución con<strong>LACP bonds</strong>a los interruptores de acceso que llevan VLANs troncales.</p>
<blockquote>
<p><strong>Vendor Terminología</strong>: Cisco llama a este vPC (Virtual Port Channel), Arista utiliza MLAG, Juniper utiliza MC-LAG y HPE/Aruba utiliza VSX. El comportamiento funcional es similar a través de los proveedores.</p>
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

<p><strong>SVI Placement (VRRP VIP en Pareja de Distribución):</strong></p>
<ul>
<li>VLAN 100: 10.x.32.1/24</li>
<li>VLAN 110: 10.x.64.1/24</li>
<li>VLAN 120: 10.x.96.1/24</li>
</ul>
<p><strong>Configuración VLAN Trunk:</strong></p>
<p>Silencio Port-Channel
Silencio----------------------------------
Silencio Po1 (MCLAG) Silencio 100,110,120 Silenciosos Access-1 Silencio
Silencio Po2 (MCLAG) Silencio 100,110,120,130 Silencioso Access-2 Silencio
tención Po3 (MCLAG) Silencio 100,110 Silenciosos Access-3 Silencio
Silencio para el VLAN Nativo</p>
<p><strong>MCLAG Ventajas:</strong></p>
<ul>
<li>Reenvío activo-activo (ambos enlaces utilizados)</li>
<li>Subsegundo fallo</li>
<li>Cambio lógico único desde la perspectiva de acceso</li>
<li>Sin azotes bloqueantes</li>
</ul>
<p><strong>Consideraciones:</strong></p>
<ul>
<li>VLANs abarca múltiples interruptores de acceso (dominios de transmisión más grandes)</li>
<li>MCLAG par-link puede convertirse en cuello de botella</li>
<li>STP todavía requerido como respaldo de prevención de bucle</li>
</ul>
<hr />
<h3>Variación 3: Hoja de frontera para el centro de datos de columna / hoja</h3>
<p>En entornos de centro de datos, la capa de distribución se convierte en la<strong>Leaf de frontera</strong>conectar el tejido de la columna vertebral al resto de la red empresarial.</p>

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

<p><strong>Detalles del tejido del centro de datos:</strong></p>
<p>Ø Componente Silencioso Silencioso
Silencio..
Silencio<strong>Underlay</strong>tención eBGP (ASN por conmutador) o OSPF
Silencio<strong>Superposición</strong>Silencio VXLAN con plano de control EVPN
Silencio<strong>Leaf de frontera</strong>Puerta VXLAN a VLAN, Rutas externas, enrutamiento Inter-VRF
Silencio<strong>Carga de trabajo de hoja</strong>← Compute, Almacenamiento, Voz/UC, Infraestructura</p>
<p><strong>Beneficios:</strong></p>
<ul>
<li>Escala horizontal masiva (pantallas agregadas según sea necesario)</li>
<li>Arquitectura de tejidos no bloqueantes</li>
<li>Multitenancy via VRF/VNI</li>
<li>Patrones óptimos de tráfico este-oeste</li>
</ul>
<p><strong>Consideraciones:</strong></p>
<ul>
<li>Complejidad operacional de VXLAN/EVPN</li>
<li>Necesidades especializadas</li>
<li>Gastos superiores de equipo</li>
</ul>
<hr />
<h2>Módulo 5: Access Layer</h2>
<p>La capa Access es donde se conectan los dispositivos finales. Independientemente de la topología de distribución, los interruptores de acceso proporcionan:</p>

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

<p><strong>Características de seguridad de la capa de acceso:</strong></p>
<ul>
<li>802.1X / autentificación MAB</li>
<li>Asignación dinámica VLAN</li>
<li>Seguridad portuaria</li>
<li>DHCP snooping</li>
<li>Inspección dinámica de ARP</li>
<li>IP Fuente Guard</li>
</ul>
<hr />
<h2>Topología modular completa</h2>
<p>Así se conectan todos los módulos para formar una red empresarial completa:</p>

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
<h2>IP Addressing Strategy with VRF Isolation</h2>
<h3>El reto del diseño multisegmento, multi-VRF</h3>
<p>Cuando las redes crecen para incluir múltiples zonas de seguridad, unidades de negocio o límites de cumplimiento,<strong>VRF (Virtual Routing and Forwarding)</strong>proporciona aislamiento de la mesa de ruta. Sin embargo, la ampliación de los VRF a través de múltiples niveles añade complejidad:</p>
<ul>
<li>Cada tubo L3 requiere un subnet de tránsito</li>
<li>Subinterfaces multiplican la complejidad de la configuración</li>
<li>Troubleshooting spans multiple routing tables</li>
<li>La documentación debe hacer un seguimiento de la composición del VRF en cada nivel</li>
</ul>
<h3>Subnet Schema Strategy</h3>
<p>Un esquema de subnet bien diseñado hace que los patrones sean reconocibles, reduciendo errores de carga y configuración cognitivas.</p>
<h4>Ejemplo: Sitio de fabricación grande (10.0.0.0/13)</h4>
<p><strong>Localización:</strong>10.0.0.0/13 (Manufacturing Site Alpha) - 524.286 hosts utilizables</p>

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

<p><strong>Detalle de segmento de tránsito (10.0.0.0/23 - 510 IPs utilizables):</strong></p>
<p>Subnet Silencio Enlace Descripción Silencio
Silencio..
Silencio 10.0.0.0/30 Silencio FW-Inside → Interna-Edge-A Silencio
tención 10.0.0.4/30 Silencio FW-Inside → Interna-Edge-B
tención 10.0.0.8/30 Silencio Interna-Edge-A → Core-A Silencio
tención 10.0.0.12/30
tención 10.0.0.16/30 Silencio Interna-Edge-B → Core-A Silencio
tención 10.0.0.20/30 Silencio Interna-Edge-B → Core-B
Silenciosos 10.0.0.24/30 Silencio Core-A → Distribución-A
Silenciosos 10.0.0.28/30 Silencio Core-A → Distribución-B
tención 10.0.0.32/30 Silencio Core-B → Distribución-A Silencio
Silenciosos 10.0.0.36/30 Silencio Core-B → Distribución-B
tención 10.0.0.40/30 Silencioso Distribución-A → Access-SW-1
tención 10.0.0.44/30 Silencioso Distribución-B → Access-SW-1
Silencio ... Silencio (Pattern continúa)</p>
<blockquote>
<p><strong>Nota:</strong>/31 subnets (RFC 3021) también se pueden utilizar para enlaces de punto a punto, conservando espacio de dirección.</p>
</blockquote>
<h3>Beneficios de reconocimiento del patrón</h3>
<p>Cuando los patrones de subnet son consistentes en VRFs:</p>
<p>Silencio Lo que usted sabe tóxico Lo que usted puede inferir
Silencio..
Enlace de Tránsito en usos corporativos 10.0.0.40/30
Los usuarios de Access-SW-5 están en 10.0.36.0/24 Las cámaras de seguridad en el mismo interruptor son 10.2.36.0/24 Silencio
Silencioso Sitio Alfa es 10.0.0.0/13 Silencio Sitio Beta podría ser 10.8.0.0/13</p>
<p>Esto permite a los ingenieros:</p>
<ul>
<li>Predecir direcciones IP sin documentación de consulta</li>
<li>Reconocer subreds malconfigurados inmediatamente</li>
<li>Crear plantillas de automatización que funcionen en VRFs</li>
<li>Capacitar a nuevos funcionarios sobre el patrón, no memorización</li>
</ul>
<hr />
<h2>Plantillas de tamaño del sitio</h2>
<h3>Plantilla pequeña del sitio (oficina de apertura)</h3>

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

<p><strong>Notas de diseño de sitios pequeños:</strong></p>
<ul>
<li><strong>Diseño colapsado</strong>: Todas las funciones en hardware mínimo</li>
<li><strong>Subnet</strong>: /24 o /23 por sitio</li>
<li><strong>Ejemplo</strong>: 10.100.1.0/24 (Site 001)</li>
</ul>
<h3>Plantilla de Sitio Media (Oficina Regional)</h3>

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

<p><strong>Notas de diseño de sitios medios:</strong></p>
<ul>
<li><strong>Modularidad parcial</strong>: Distinct Edge and Access tiers</li>
<li><strong>Subnet</strong>: 21 por sitio (2.046 IPs)</li>
<li><strong>Ejemplo</strong>: 10.50.0.0/21 (Site 050)</li>
</ul>
<h3>Plantilla de sitio grande (Headquarters/Campus)</h3>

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

<p><strong>Notas de diseño de sitios grandes:</strong></p>
<ul>
<li><strong>Modularidad completa</strong>Todos los niveles físicamente separados</li>
<li><strong>Subnet</strong>: /13 a /15 por sitio (basado en el recuento VRF)</li>
<li><strong>Ejemplo</strong>: 10.0.0.0/13 (HQ) - 524.286 IPs</li>
</ul>
<hr />
<h2>VRF y L3 Segmentation: Benefits and Complexity</h2>
<h3>Beneficios de la Segmentación L3 con Sub-Interfaces</h3>
<ol>
<li><strong>Resolución de seguridad</strong>: El tráfico entre VRFs debe atravesar un cortafuegos o un dispositivo de política</li>
<li><strong>Blast Radius Containment</strong>: El segmento comprometido no puede llegar directamente a otros VRF</li>
<li><strong>Cumplimiento de límites</strong>: PCI, HIPAA o redes OT en dominios de enrutamiento separados</li>
<li><strong>Ingeniería de tráfico</strong>: Diferentes políticas de enrutamiento por VRF</li>
</ol>
<h3>The Complexity Tradeoff</h3>
<p>Cuando los segmentos deben extenderse a través de múltiples niveles, cada límite L3 añade configuración sobrecabeza:</p>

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

<p><strong>Configuration Overhead:</strong></p>
<ul>
<li>5 subinterfaces por VRF por ruta</li>
<li>4 VRFs × 5 sub-ints = 20 sub-interfaces por interruptor</li>
<li>Actualización de adyacencias de protocolo en cada VRF</li>
<li>Reglas de lanzamiento o cortafuegos para el tráfico inter-VRF</li>
</ul>
<h3>Mitigation Strategies</h3>
<ol>
<li><strong>Limit VRF count</strong>: Sólo crea VRFs para requisitos de aislamiento genuinos</li>
<li><strong>Centralizar las rutas inter-VRF</strong>: Single firewall policy point vs. distributed</li>
<li><strong>Use VXLAN/EVPN</strong>: Overlay reduce la sub-interfase física</li>
<li><strong>Automatizar la provisión</strong>: Las plantillas aseguran una configuración consistente</li>
<li><strong>Documentar el patrón</strong>: Una vez aprendido, los patrones son más rápidos que la búsqueda</li>
</ol>
<hr />
<h2>Resumen: Construcción de un patrón de red escalable</h2>
<p>El objetivo del diseño modular de red es crear un<strong>patrón repetible</strong>que permite:</p>
<p>TENIDO Scale TENIDO Sitios TENIDO Pattern
Silencio----------
← Small TEN 10,000+ TENIDO Acoplado UTM + interruptor único, /24 por sitio TEN
Silencio Medio Silencio 1000+ Silencio Edge + distribución MCLAG + acceso, /21 por sitio Silencio
Silencio Grande Silencio 100+ Silencio Completo modular (Edge, borde interno, núcleo, variantes de distribución, tejido DC), /13-/15 por sitio viv</p>
<h3>Key Takeaways</h3>
<ol>
<li><strong>Los módulos crean límites</strong>: Cada módulo tiene un propósito definido e interfaz</li>
<li><strong>Los patrones permiten escala</strong>: El mismo diseño en cada sitio reduce el entrenamiento y los errores</li>
<li><strong>VRFs provide isolation</strong>: Pero añadir complejidad de configuración en cada nivel</li>
<li><strong>Subnet schemas matter</strong>: El tratamiento predictivo reduce la carga cognitiva</li>
<li><strong>La distribución varía según las necesidades</strong>: L3 adyacente, MCLAG/LACP, o espina/leaf</li>
<li><strong>Tamaño derecho para el sitio</strong>: No sobre-motor pequeños sitios</li>
</ol>
<p>Al establecer estas pautas y aplicarlas de manera sistemática, las organizaciones pueden crear redes que se escalan de una oficina de una sola rama a una empresa mundial, manteniendo al mismo tiempo la simplicidad operacional y la postura de seguridad.</p>
<hr />
<p><em>Versión del artículo 2.0 Silencio Publicado 2026-02-02 Silencio Actualizado con diagramas de nwdiag PlantUML</em></p>
