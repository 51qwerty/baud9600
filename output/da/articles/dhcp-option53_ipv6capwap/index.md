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

<h3>Detaljeret indstilling</h3>
<p>Bemærk, at følgende konfiguration forudsætter, at systemerne allerede er konfigureret efter leverandørens implementeringsdokumentation.</p>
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
<p>Ovenstående konfiguration forudsætter en grænseflade er allerede blevet konfigureret til at besvare DHCP anmodninger.</p>
<h4>Windows Server 2008 - 2012: DHCP Server</h4>
<p>Åbn DHCP- håndtering</p>
<p>Højreklik på IPv6</p>
<p>Vælg &quot;Sæt foruddefinerede indstillinger</p>
<p>Fra &quot;Options Class&quot; vælg &quot;DHCP Standard Options&quot; og klik på &quot;Tilføj&quot;</p>
<p>I &quot;Options Type&quot; vinduet</p>
<ul>
<li>Indtast et navn for den nye indstilling (dvs: capwap- ac- v6)</li>
<li>Sæt datatypen til &quot;IPv6 adresse&quot;</li>
<li>Indtast koden for &quot;52&quot;</li>
<li>klik på &quot;OK og&quot; OK &quot;</li>
</ul>
<p>For at tildele den nye indstilling til et anvendelsesområde</p>
<ul>
<li>Udvid IPv6 anvendelsesområde</li>
<li>Højre klik på &quot;Scope options&quot;</li>
<li>Vælg &quot;Indstil indstillinger&quot;
<ul>
<li>I vinduet Scope Options</li>
<li>Tilgængelige Indstillinger liste - vælg &quot;00052 capwap- ac- v6&quot;</li>
<li>I feltet &quot;Ny IPv6-adresse&quot; indtastes MGMT IPv6-adresser for de primære, sekundære, tertiære controllere.</li>
<li>Klik på Tilføj</li>
</ul>
</li>
</ul>
<h4>Linux ISC (producenter af BIND) DHCP Server</h4>
<p>Åbn &quot;dhcpd6.conf</p>
<p>definere den nye indstilling</p>
<pre><code class="language-sh">option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
</code></pre>
<p>Beliggende IPv6 Scope</p>
<pre><code class="language-sh">option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
</code></pre>
<p>Genstart DHCPv6-tjenesten</p>
<pre><code class="language-sh">service isc-dhcp-server6 restart
</code></pre>
