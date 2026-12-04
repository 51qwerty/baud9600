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
<p><strong>Notas de diseño de sitios pequeños:</strong></p>
<ul>
<li><strong>Diseño colapsado</strong>: Todas las funciones en hardware mínimo</li>
<li><strong>Subnet</strong>: /24 o /23 por sitio</li>
<li><strong>Ejemplo</strong>: 10.100.1.0/24 (Site 001)</li>
</ul>
<h3>Plantilla de Sitio Media (Oficina Regional)</h3>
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
<p><strong>Notas de diseño de sitios medios:</strong></p>
<ul>
<li><strong>Modularidad parcial</strong>: Distinct Edge and Access tiers</li>
<li><strong>Subnet</strong>: 21 por sitio (2.046 IPs)</li>
<li><strong>Ejemplo</strong>: 10.50.0.0/21 (Site 050)</li>
</ul>
<h3>Plantilla de sitio grande (Headquarters/Campus)</h3>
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
