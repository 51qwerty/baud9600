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

<h3>Podrobné nastavenie</h3>
<p>Upozorňujeme, že nasledujúca konfigurácia predpokladá, že systémy sú už nastavené podľa dokumentácie o nasadení dodávateľa.</p>
<h4>Prepínač Cisco IOS: DHCP Server</h4>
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
<p>Vyššie uvedená konfigurácia predpokladá, že rozhranie už bolo nastavené tak, aby zodpovedalo požiadavkám DHCP.</p>
<h4>Windows Server 2008 - 2012: DHCP Server</h4>
<p>Otvoriť správcu DHCP</p>
<p>Kliknutím na tlačidlo IPv6</p>
<p>Vyberte &quot;Nastaviť preddefinované možnosti</p>
<p>Z &quot;Možnosti Trieda&quot; vyberte &quot;DHCP Štandardné možnosti&quot; a kliknite na tlačidlo &quot;Pridať&quot;</p>
<p>V okne &quot;Typ možnosti&quot;</p>
<ul>
<li>Zadajte názov novej možnosti (tj: capwap-ac-v6)</li>
<li>Nastaviť dátový typ na &quot;IPv6 adresu&quot;</li>
<li>Uveďte kód &quot;52&quot;</li>
<li>kliknite na tlačidlo &quot;OK a &quot;OK&quot;</li>
</ul>
<p>Priradiť novú možnosť rozsahu pôsobnosti</p>
<ul>
<li>Rozšíriť rozsah pôsobnosti IPv6</li>
<li>Kliknite pravým tlačidlom &quot;Možnosti rozpisu&quot;</li>
<li>Vyberte &quot;Možnosti konfigurácie&quot;
<ul>
<li>V okne možností rozsahu</li>
<li>Dostupný zoznam možností - vyberte možnosť &quot;00052 capwap-ac-v6&quot;</li>
<li>V poli &quot;Nová IPv6 adresa&quot; zadajte adresu MGMT IPv6 pre primárne, sekundárne, terciárne regulátory.</li>
<li>Kliknite na tlačidlo Pridať</li>
</ul>
</li>
</ul>
<h4>Linux ISC (tvorcovia BIND) DHCP Server</h4>
<p>Otvorené &quot;dhcpd6.conf</p>
<p>definovať novú možnosť</p>
<pre><code class="language-sh">option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
</code></pre>
<p>Nachádza sa rozsah IPv6</p>
<pre><code class="language-sh">option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
</code></pre>
<p>Reštartovať službu DHCPv6</p>
<pre><code class="language-sh">service isc-dhcp-server6 restart
</code></pre>
