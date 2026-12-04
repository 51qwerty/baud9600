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

<h3>Detaljerad konfiguration</h3>
<p>Observera att följande konfiguration förutsätter att systemen redan är konfigurerade efter leverantörsdokumentation.</p>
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
<p>Ovanstående konfiguration förutsätter att ett gränssnitt redan har konfigurerats för att svara på DHCP-förfrågningar.</p>
<h4>Windows Server 2008 - 2012: DHCP Server</h4>
<p>Öppen DHCP Manager</p>
<p>Högerklicka på IPv6</p>
<p>Välj &quot;Ställ in fördefinierade alternativ</p>
<p>Från &quot;Options Class&quot; välj &quot;DHCP Standard Options&quot; och klicka på &quot;Lägg till&quot;</p>
<p>I fönstret &quot;Option Type&quot;</p>
<ul>
<li>Ange ett namn för det nya alternativet (dvs. capwap-ac-v6)</li>
<li>Ange datatypen till &quot;IPv6-adress&quot;</li>
<li>Ange koden av &quot;52&quot;</li>
<li>klicka på &quot;OK och &quot;OK&quot;</li>
</ul>
<p>Att tilldela det nya alternativet till ett omfång</p>
<ul>
<li>Expandera IPv6 Scope</li>
<li>Högerklicka på &quot;Scope Options&quot;</li>
<li>Välj &quot;Konfigurera alternativ&quot;
<ul>
<li>I skoalternativfönstret</li>
<li>Tillgängliga alternativ lista - välj alternativ &quot;00052 capwap-ac-v6&quot;</li>
<li>I fältet &quot;New IPv6&quot; anger MGMT IPv6-adresser för primära, sekundära, tertiära styrenheter.</li>
<li>Klicka på Lägg till</li>
</ul>
</li>
</ul>
<h4>Linux ISC (tillverkare av BIND) DHCP Server</h4>
<p>Öppna &quot;dhcpd6.conf</p>
<p>definiera det nya alternativet</p>
<pre><code class="language-sh">option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
</code></pre>
<p>Beläget IPv6 Scope</p>
<pre><code class="language-sh">option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
</code></pre>
<p>Starta DHCPv6 Service</p>
<pre><code class="language-sh">service isc-dhcp-server6 restart
</code></pre>
