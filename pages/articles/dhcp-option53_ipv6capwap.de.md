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

<h3>Detaillierte Konfiguration</h3>
<p>Bitte beachten Sie, dass die folgende Konfiguration davon ausgeht, dass die Systeme bereits nach Hersteller-Deployment-Dokumentation konfiguriert sind.</p>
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
<p>Die obige Konfiguration geht davon aus, dass eine Schnittstelle bereits konfiguriert wurde, um DHCP-Anfragen zu beantworten.</p>
<h4>Windows Server 2008 - 2012: DHCP Server</h4>
<p>DHCP Manager öffnen</p>
<p>Klicken Sie auf IPv6</p>
<p>Wählen Sie &quot;Vordefinierte Optionen einstellen</p>
<p>Aus &quot;Optionen Klasse&quot; wählen Sie &quot;DHCP Standard Optionen&quot; und klicken Sie auf &quot;Add&quot;</p>
<p>Im Fenster &quot;Optionstyp&quot;</p>
<ul>
<li>Geben Sie einen Namen für die neue Option ein (d.h.: capwap-ac-v6)</li>
<li>Setzen Sie den Datentyp auf &quot;IPv6 Adresse&quot;</li>
<li>Geben Sie den Code von &quot;52&quot;</li>
<li>klicken Sie auf &quot;OK und &quot;OK&quot;</li>
</ul>
<p>Um die neue Option einem Bereich zuzuordnen</p>
<ul>
<li>Erweiterung IPv6 Scope</li>
<li>Klicken Sie mit der rechten Maustaste auf &quot;Optionen kopieren&quot;</li>
<li>Wählen Sie &quot;Optionen anpassen&quot;
<ul>
<li>In den Scope-Optionen Fenster</li>
<li>Verfügbare Optionsliste - Auswahl Option &quot;00052 capwap-ac-v6&quot;</li>
<li>Im Feld &quot;Neue IPv6-Adresse&quot; geben Sie die MGMT IPv6-Adressen für die primären, sekundären, tertiären Regler ein.</li>
<li>Klicken Sie auf</li>
</ul>
</li>
</ul>
<h4>Linux ISC (Hersteller von BIND) DHCP Server</h4>
<p>Öffnen Sie &quot;dhcpd6.conf</p>
<p>die neue option definieren</p>
<pre><code class="language-sh">option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
</code></pre>
<p>Das IPv6 Scope</p>
<pre><code class="language-sh">option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
</code></pre>
<p>Starten Sie den DHCPv6 Service</p>
<pre><code class="language-sh">service isc-dhcp-server6 restart
</code></pre>
