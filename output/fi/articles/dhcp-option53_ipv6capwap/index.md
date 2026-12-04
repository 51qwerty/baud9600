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

<h3>Yksityiskohtaiset asetukset</h3>
<p>Huomaathan, että seuraavat asetukset olettavat, että järjestelmät on jo konfiguroitu myyjän käyttöönottodokumentaation jälkeen.</p>
<h4>Cisco IOS-kytkin: DHCP- palvelin</h4>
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
<p>Yllä olevassa konfiguraatiossa oletetaan, että käyttöliittymä on jo määritetty vastaamaan DHCP-pyyntöihin.</p>
<h4>Windows Server 2008 - 2012: DHCP Server</h4>
<p>Avaa DHCP-hallinta</p>
<p>Oikealla napsauta IPv6</p>
<p>Valitse &quot;Esimääritetyt asetukset</p>
<p>Valitse kohdasta &quot;Options Class&quot; &quot;DHCP Standard Options&quot; ja napsauta &quot;Lisää&quot;</p>
<p>Vaihtoehdon tyyppi-ikkunassa</p>
<ul>
<li>Anna uuden vaihtoehdon nimi (esim. capwap-ac-v6)</li>
<li>Aseta datatyyppi &quot;IPv6-osoitteeseen&quot;</li>
<li>Syötä koodi &quot;52&quot;</li>
<li>klikkaa &quot;OK ja &quot;OK&quot;</li>
</ul>
<p>Uuden vaihtoehdon asettaminen soveltamisalan mukaan</p>
<ul>
<li>Laajenna IPv6:n soveltamisalaa</li>
<li>Klikkaa oikeaa &quot;Scope Options&quot;</li>
<li>Valitse &quot;Säädä asetukset&quot;
<ul>
<li>Laajuusvalinnoissa ikkuna</li>
<li>Vaihtoehdot lista - valitse vaihtoehto &quot;00052 capwap-ac-v6&quot;</li>
<li>&quot;Uusi IPv6-osoite&quot; -kentässä tulee GMMT IPv6 Addresses ensisijainen, toissijainen, korkea-asteen ohjaimet.</li>
<li>Napsauta Lisää</li>
</ul>
</li>
</ul>
<h4>Linux ISC (BINDin tekijät) DHCP-palvelin</h4>
<p>Avaa &quot;dhcpd6.conf</p>
<p>määritellä uusi vaihtoehto</p>
<pre><code class="language-sh">option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
</code></pre>
<p>Sijaitsee IPv6 Soveltamisala</p>
<pre><code class="language-sh">option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
</code></pre>
<p>Käynnistä DHCPv6-palvelu uudelleen</p>
<pre><code class="language-sh">service isc-dhcp-server6 restart
</code></pre>
