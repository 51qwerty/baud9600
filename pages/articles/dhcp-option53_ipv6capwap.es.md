<!--
.. title: DHCP Option 52
.. slug: dhcp-option53_ipv6capwap
.. date: 2025-12-26 15:00:00 UTC
.. tags: networking, calculator, tool
.. category:
.. link:
.. description: DHCP Option 52 - Networking reference article
.. type: text
-->

<h3>Configuración detallada</h3>
<p>Tenga en cuenta que la configuración siguiente supone que los sistemas ya están configurados después de la documentación de despliegue de proveedores.</p>
<h4>Cisco IOS Switch: DHCP Server</h4>
<pre><code class="language-sh">configure terminal

ipv6 dhcp pool [pool name]

address prefix [IPv6-prefix] lifetime [TTL in seconds 5 to 4294967295 OR infinite]

link-address [IPv6-prefix]

vendor-specific [Vendor ID]

suboption [number 1-65535] [IPv6 Address or ASCII text or HEX string *dependant on option used*]

  * For option 52
  * suboption 52 [array of IPv6 Controller Addresses seperated by , or ; ]

end
</code></pre>
<p>La configuración anterior supone que una interfaz ya ha sido configurada para responder a las solicitudes DHCP.</p>
<h4>Windows Server 2008 - 2012: DHCP Server</h4>
<p>Open DHCP Manager</p>
<p>Haga clic derecho IPv6</p>
<p>Seleccione &quot;Set Opciones predefinidas</p>
<p>Desde &quot;Options Class&quot; seleccione &quot;DHCP Standard Options&quot; y haga clic en &quot;Add&quot;</p>
<p>En la ventana &quot;Option Type&quot;</p>
<ul>
<li>Escriba un nombre para la nueva opción (es decir: capwap-ac-v6)</li>
<li>Establecer el tipo de datos para &quot;dirección IPv6&quot;</li>
<li>Introduzca el Código de &quot;52&quot;</li>
<li>&quot;OK and &quot;OK&quot;</li>
</ul>
<p>Asignar la nueva opción a un alcance</p>
<ul>
<li>Ampliar el alcance IPv6</li>
<li>Haga clic derecho &quot;Opciones de solución&quot;</li>
<li>Seleccione &quot;Opciones de configuración&quot;
<ul>
<li>En la ventana Opciones de alcance</li>
<li>Lista de opciones disponibles - selección de opción &quot;00052 capwap-ac-v6&quot;</li>
<li>En el campo &quot;Nueva dirección IPv6&quot; ingrese las direcciones MGMT IPv6 para los controladores primarios, secundarios y terciarios.</li>
<li>Haga clic en Agregar</li>
</ul>
</li>
</ul>
<h4>Linux ISC (makers of BIND) DHCP Server</h4>
<p>Abra &quot;dhcpd6.conf</p>
<p>definir la nueva opción</p>
<pre><code class="language-sh">option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
</code></pre>
<p>Ubicada en la plataforma IPv6</p>
<pre><code class="language-sh">option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
</code></pre>
<p>Reinicie el servicio DHCPv6</p>
<pre><code class="language-sh">service isc-dhcp-server6 restart
</code></pre>
