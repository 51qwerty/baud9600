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

<h3>Подробна конфигурация</h3>
<p>Моля, имайте предвид, че следната конфигурация предполага, че системите вече са конфигурирани след документацията на продавача.</p>
<h4>Cisco IOS превключвател: DHCP сървър</h4>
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
<p>Горната конфигурация предполага, че интерфейсът вече е конфигуриран, за да отговори на DHCP заявки.</p>
<h4>Windows Server 2008 - 2012: DHCP Server</h4>
<p>Отваряне на DHCP мениджър</p>
<p>Кликнете надясно IPv6</p>
<p>Избор на предварително определени настройки</p>
<p>От &quot;Опции клас&quot; изберете &quot;DHCP стандартни опции&quot; и натиснете &quot;Добави&quot;</p>
<p>В прозореца &quot;Вид на опцията&quot;</p>
<ul>
<li>Въведете име за новия вариант (т.е.: capwap-ac-v6)</li>
<li>Задаване на типа данни на &quot;IPv6 адрес&quot;</li>
<li>Въведете кода &quot;52&quot;</li>
<li>щракнете върху &quot;OK and &quot;OK&quot;</li>
</ul>
<p>Да се определи новата опция за обхват</p>
<ul>
<li>Разширяване на IPv6 Обхват</li>
<li>Кликнете с десния бутон върху &quot;Опции за сканиране&quot;</li>
<li>Изберете &quot;Опции за конфигуриране&quot;
<ul>
<li>В прозореца за настройки на обхвата</li>
<li>Налични Опции - изберете опция &quot;00052 capwap-ac-v6&quot;</li>
<li>В полето &quot;Нов IPv6 адрес&quot; въведете MGMT IPv6 Адреси за първични, вторични, третични контролери.</li>
<li>Добавяне</li>
</ul>
</li>
</ul>
<h4>Linux ISC (мейкъри на BIND) DHCP сървър</h4>
<p>Отваряне &quot;dhcpd6.conf</p>
<p>определяне на новата опция</p>
<pre><code class="language-sh">option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
</code></pre>
<p>Разположени IPv6 Обхват</p>
<pre><code class="language-sh">option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
</code></pre>
<p>Рестартиране на услугата DHCPv6</p>
<pre><code class="language-sh">service isc-dhcp-server6 restart
</code></pre>
