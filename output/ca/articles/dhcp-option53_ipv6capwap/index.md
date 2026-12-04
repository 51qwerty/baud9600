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

<h3>Configuració detallada</h3>
<p>Si us plau, tingueu present que la següent configuració assumeix que els sistemes ja estan configurats a la següent documentació del proveïdor desplegament.</p>
<h4>Cisco IOS Switch: servidor DHCPStencils</h4>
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
<p>La configuració de dalt assumeix que una interfície ja s' ha configurat per a respondre les peticions DHCP.</p>
<h4>Servidor Windows 2008 - 2012: servidor DHCP</h4>
<p>Obre el gestor DHCP</p>
<p>Clic dret IPv6</p>
<p>Seleccioneu les opcions predefinides</p>
<p>Des de la classe &quot;Opcions&quot; seleccioneu &quot;DHCP estàndard&quot; i cliqueu &quot;Afegeix&quot;</p>
<p>En la finestra &quot;Opció &quot;</p>
<ul>
<li>Introduïu un nom per a la nova opció (ead: capwap- v6)</li>
<li>Estableix el tipus de dades a l' adreça &quot;IPv6&quot;</li>
<li>Introduïu el codi de &quot;52&quot;</li>
<li>feu clic a &quot;D'acord i &quot;D'acord&quot;</li>
</ul>
<p>Per assignar la nova opció a un àmbit</p>
<ul>
<li>Expandeix el visor IPv6</li>
<li>Cliqueu amb el botó dret &quot;Optura&quot;</li>
<li>Seleccioneu &quot; Configura les opcions&quot;
<ul>
<li>En la finestra Opcions d' àmbit</li>
<li>Llista d' opcions disponibles - seleccioneu l' opció &quot;0052 capwap- v6&quot;</li>
<li>En el camp &quot;Nova IPv6,&quot; introduïu les adreces MGMITv6 per als controladors primaris, secundaris, tertiaris.</li>
<li>Cliqueu Afegeix</li>
</ul>
</li>
</ul>
<h4>Servidor Linux ISC (els responsables del BIND) DHCP</h4>
<p>Obre &quot;dhcpd6.conf</p>
<p>defineix la nova opció</p>
<pre><code class="language-sh">option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
</code></pre>
<p>Localitzat l' àmbit IPv6</p>
<pre><code class="language-sh">option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
</code></pre>
<p>Reinicia el servei DHCv6</p>
<pre><code class="language-sh">service isc-dhcp-server6 restart
</code></pre>
