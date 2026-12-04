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

<h3>Gedetailleerde configuratie</h3>
<p>Let op: de volgende configuratie gaat ervan uit dat de systemen al zijn geconfigureerd na de implementatiedocumentatie van de leverancier.</p>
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
<p>De bovenstaande configuratie gaat ervan uit dat er al een interface is ingesteld om DHCP-verzoeken te beantwoorden.</p>
<h4>Windows Server 2008 - 2012: DHCP Server</h4>
<p>DHCP-beheer openen</p>
<p>Rechter muisknop IPv6</p>
<p>Selecteer &quot;Set voorgedefinieerde opties</p>
<p>Selecteer &quot;DHCP Standard Options&quot; en klik op &quot;Toevoegen&quot;</p>
<p>In het venster &quot;Optietype&quot;</p>
<ul>
<li>Geef een naam voor de nieuwe optie (d.w.z. capwap-ac-v6)</li>
<li>Het gegevenstype instellen op &quot;IPv6 Address&quot;</li>
<li>Voer de code van &quot;52&quot; in</li>
<li>klik op &quot;OK&quot; en &quot;OK&quot;</li>
</ul>
<p>De nieuwe optie toewijzen aan een toepassingsgebied</p>
<ul>
<li>IPv6-bereik uitbreiden</li>
<li>Klik met de rechtermuisknop op &quot;Scope Options&quot;</li>
<li>Selecteer &quot;Opties instellen&quot;
<ul>
<li>In het toepassingsgebied Opties venster</li>
<li>Beschikbare optieslijst - selecteer optie &quot;00052 capwap-ac-v6&quot;</li>
<li>In het veld &quot;New IPv6 address&quot; voert u de MGMT IPv6 adressen in voor de primaire, secundaire, tertiaire controllers.</li>
<li>Klik op Toevoegen</li>
</ul>
</li>
</ul>
<h4>Linux ISC (makers van BIND) DHCP Server</h4>
<p>Open &quot;dhcpd6.conf</p>
<p>de nieuwe optie definiëren</p>
<pre><code class="language-sh">option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
</code></pre>
<p>Het IPv6-bereik</p>
<pre><code class="language-sh">option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
</code></pre>
<p>De DHCPv6-dienst opnieuw opstarten</p>
<pre><code class="language-sh">service isc-dhcp-server6 restart
</code></pre>
