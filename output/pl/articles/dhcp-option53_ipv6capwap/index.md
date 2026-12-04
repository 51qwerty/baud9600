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

<h3>Szczegółowa konfiguracja</h3>
<p>Uwaga: poniższa konfiguracja zakłada, że systemy są już skonfigurowane zgodnie z dokumentacją wdrożeniową sprzedawcy.</p>
<h4>Przełącznik Cisco IOS: serwer DHCP</h4>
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
<p>Powyższa konfiguracja zakłada, że interfejs został już skonfigurowany, aby odpowiedzieć na żądania DHCP.</p>
<h4>Serwer Windows 2008 - 2012: Serwer DHCP</h4>
<p>Otwórz menedżer DHCP</p>
<p>Kliknij prawym przyciskiem myszy IPv6</p>
<p>Wybierz &quot;Ustaw wstępnie zdefiniowane opcje</p>
<p>Z &quot;Opcje klasy&quot; wybierz &quot;DHCP standardowe opcje&quot; i kliknij &quot;Dodaj&quot;</p>
<p>W oknie &quot;Typ opcji&quot;</p>
<ul>
<li>Podaj nazwę nowej opcji (tj.: capwap- ac- v6)</li>
<li>Ustaw typ danych na &quot;Adres IPv6&quot;</li>
<li>Wprowadź kod &quot;52&quot;</li>
<li>kliknij &quot;OK i&quot; OK &quot;</li>
</ul>
<p>Przypisanie nowej opcji do zakresu</p>
<ul>
<li>Rozszerzenie zakresu IPv6</li>
<li>Kliknij prawym przyciskiem myszy &quot;Opcje zakresu&quot;</li>
<li>Wybierz &quot;Konfiguracja opcji&quot;
<ul>
<li>W oknie Opcje zakresu</li>
<li>Lista dostępnych opcji - wybierz opcję &quot;00052 capwap- ac- v6&quot;</li>
<li>W polu &quot;Nowy adres IPv6&quot; wpisz adresy MGMT IPv6 dla kontrolerów pierwotnych, wtórnych, wyższych.</li>
<li>Kliknij przycisk Dodaj</li>
</ul>
</li>
</ul>
<h4>Linux ISC (twórcy BIND) DHCP Server</h4>
<p>Otwórz &quot;dhcpd6.conf</p>
<p>określić nową opcję</p>
<pre><code class="language-sh">option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
</code></pre>
<p>Położony IPv6 Scope</p>
<pre><code class="language-sh">option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
</code></pre>
<p>Uruchom usługę DHCPv6</p>
<pre><code class="language-sh">service isc-dhcp-server6 restart
</code></pre>
