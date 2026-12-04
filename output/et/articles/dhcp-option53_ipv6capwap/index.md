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

<h3>Üksikasjalik seadistamine</h3>
<p>Pange tähele, et järgmine konfiguratsioon eeldab, et süsteemid on juba seadistatud pärast müüja kasutuselevõtu dokumentatsiooni.</p>
<h4>Cisco IOS lüliti: DHCP server</h4>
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
<p>Ülaltoodud konfiguratsioon eeldab, et liides on juba seadistatud vastama DHCP päringutele.</p>
<h4>Windows Server 2008 - 2012: DHCP Server</h4>
<p>DHCP halduri avamine</p>
<p>Paremklõpsake IPv6</p>
<p>Vali &quot;Eelmääratud valikute määramine&quot;</p>
<p>Valige &quot;Valikud klassis&quot; &quot;DHCP standardvalikud&quot; ja klõpsake &quot;Add&quot;</p>
<p>Aknas &quot;Valikutüüp&quot;</p>
<ul>
<li>Sisesta uue võtme nimi (ie: capwap- ac- v6)</li>
<li>Määra andmetüübiks &quot;IPv6 aadress&quot;</li>
<li>Sisesta kood &quot;52&quot;</li>
<li>kliki &quot;OK ja &quot;OK&quot;</li>
</ul>
<p>Uue võimaluse kohaldamisala määramine</p>
<ul>
<li>IPv6 ulatuse laiendamine</li>
<li>Paremklõpsuga nupule &quot;Scope Options&quot;</li>
<li>Vali &quot; Seadistamise valikud&quot;
<ul>
<li>Ulatusvalikute aken</li>
<li>Saadaolevate valikute nimekiri - vali valik &quot;00052 capwap-ac-v6&quot;</li>
<li>Väljale &quot;Uus IPv6 aadress&quot; sisestage MGMT IPv6 aadressid esmase, teise, kolmanda kontrolleri jaoks.</li>
<li>Klõpsa Lisa</li>
</ul>
</li>
</ul>
<h4>Linux ISC (BIND) DHCP server</h4>
<p>Ava &quot;dhcpd6.conf&quot;</p>
<p>uue võimaluse määratlemine</p>
<pre><code class="language-sh">option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
</code></pre>
<p>Leiti IPv6 rakendusala</p>
<pre><code class="language-sh">option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
</code></pre>
<p>DHCPv6 teenuse taaskäivitamine</p>
<pre><code class="language-sh">service isc-dhcp-server6 restart
</code></pre>
