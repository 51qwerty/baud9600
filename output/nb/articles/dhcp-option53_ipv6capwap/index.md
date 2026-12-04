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

<h3>Detaljert oppsett</h3>
<p>Vær oppmerksom på at følgende konfigurasjon antar at systemene allerede er konfigurert etter leverandørens distribusjonsdokumentasjon.</p>
<h4>Cisco IOS-bryter: DHCP-server</h4>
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
<p>Konfigurasjonen ovenfor antar et grensesnitt allerede er konfigurert til å svare på DHCP-forespørsler.</p>
<h4>Windows Server 2008 - 2012: DHCP Server</h4>
<p>Åpne DHCP Manager</p>
<p>Høyreklikk IPv6</p>
<p>Velg &quot; Velg forhåndsdefinerte innstillinger</p>
<p>Fra &quot;Valgklasse&quot; velg &quot;DHCP Standardalternativer&quot; og klikk &quot;Legg til&quot;</p>
<p>I windowValgtype&quot; vinduet</p>
<ul>
<li>Skriv inn et navn på det nye alternativet (dvs. capwap-ac-v6)</li>
<li>Angi datatypen til &quot;IPv6-adresse&quot;</li>
<li>Skriv inn koden av &quot;52&quot;</li>
<li>klikk &quot;OK og &quot;OK&quot;</li>
</ul>
<p>Å tildele det nye alternativet til et omfang</p>
<ul>
<li>Utvid IPv6-område</li>
<li>Høyreklikk &quot;Skopealternativer&quot;</li>
<li>Velg &quot;Set opp alternativer&quot;
<ul>
<li>I vinduet Områdealternativer</li>
<li>Tilgjengelige alternativer - Velg alternativ &quot;00052 capwap-ac-v6&quot;</li>
<li>I feltet Ny IPv6-adresse skriver du inn MGMT IPv6 adresser for primær, sekundære, tertiære kontroller.</li>
<li>Klikk Legg til</li>
</ul>
</li>
</ul>
<h4>Linux ISC (produsenter av BIND) DHCP Server</h4>
<p>Åpen &quot;dhcpd6.conf</p>
<p>definere det nye alternativet</p>
<pre><code class="language-sh">option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
</code></pre>
<p>Ligger i IPv6-området</p>
<pre><code class="language-sh">option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
</code></pre>
<p>Start DHCPv6-tjenesten på nytt</p>
<pre><code class="language-sh">service isc-dhcp-server6 restart
</code></pre>
