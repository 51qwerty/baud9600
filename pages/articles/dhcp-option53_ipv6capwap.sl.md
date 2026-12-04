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

<h3>Podrobna nastavitev</h3>
<p>Upoštevajte, da naslednje nastavitve predpostavljajo, da so sistemi že nastavljeni po dokumentaciji za uporabo prodajalca.</p>
<h4>Ciscovo IOS stikalo: strežnik DHCP</h4>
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
<p>Zgornja nastavitev predpostavlja, da je vmesnik že nastavljen tako, da odgovarja zahtevam DHCP.</p>
<h4>Windows Server 2008 - 2012: DHCP strežnik</h4>
<p>Odpri upravljalnik DHCP</p>
<p>Desno Kliknite IPv6</p>
<p>Izberite » Nastavi vnaprej določene možnosti</p>
<p>Iz &quot;Options Class&quot; izberite &quot;DHCP Standard Options&quot; in kliknite &quot;Dodaj&quot;</p>
<p>V oknu » Vrsta možnosti «</p>
<ul>
<li>Vnesite ime za novo možnost (tj. capwap-ac-v6)</li>
<li>Nastavite vrsto podatkov na &quot;IPv6 naslov&quot;</li>
<li>Vnesite kodo » 52 «</li>
<li>klikni &quot;OK in &quot;OK&quot;</li>
</ul>
<p>Dodelitev nove možnosti področju uporabe</p>
<ul>
<li>Razširi področje uporabe IPv6</li>
<li>Desno Kliknite &quot;Scope Options&quot;</li>
<li>Izberite » Nastavitve «
<ul>
<li>V oknu Možnosti obsega</li>
<li>Seznam razpoložljivih možnosti - izberite možnost &quot;00052 capwap-ac-v6&quot;</li>
<li>V polju &quot;Novi naslov IPv6&quot; vnesite naslove MGMT IPv6 za primarne, sekundarne, terciarne krmilnike.</li>
<li>Kliknite Dodaj</li>
</ul>
</li>
</ul>
<h4>Linux ISC (izdelovalci BIND) DHCP strežnik</h4>
<p>Odpri &quot;dhcpd6.conf</p>
<p>opredeli novo možnost</p>
<pre><code class="language-sh">option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
</code></pre>
<p>Nahaja se na področju uporabe IPv6</p>
<pre><code class="language-sh">option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
</code></pre>
<p>Znova zaženi storitev DHCPv6</p>
<pre><code class="language-sh">service isc-dhcp-server6 restart
</code></pre>
