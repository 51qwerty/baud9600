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

<h3>Детальна конфігурація</h3>
<p>Будь ласка, зауважте, що така конфігурація вже налаштовує наступну документацію для розгортання постачальників.</p>
<h4>Перемикач Cisco IOS: DHCP сервер</h4>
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
<p>Наведений інтерфейс вже було налаштовано відповісти на запити DHCP.</p>
<h4>Windows Server 2008 - 2012: DHCP сервер</h4>
<p>Відкритий DHCP Manager</p>
<p>Клацніть правою кнопкою миші IPv6</p>
<p>Виберіть &quot;Попередньо визначені параметри</p>
<p>Від &quot;Оптіони класу&quot; виберіть &quot;DHCP Standard Options&quot; і натисніть кнопку &quot;Додати&quot;</p>
<p>У вікні &quot;Вибір&quot;</p>
<ul>
<li>Введіть ім'я для нової опції (тобто: capwap-ac-v6)</li>
<li>Встановити тип даних до &quot;IPv6 Адреса&quot;</li>
<li>Введіть код &quot;52&quot;</li>
<li>натисніть &quot;OK і &quot;OK&quot;</li>
</ul>
<p>Призначте новий варіант до сфери</p>
<ul>
<li>Розширення IPv6</li>
<li>Клацніть правою кнопкою миші &quot;Налаштування копіювання&quot;</li>
<li>Виберіть &quot;Налаштування&quot;
<ul>
<li>У вікні Параметри скопера</li>
<li>Доступні параметри списку - виберіть варіант &quot;00052 capwap-ac-v6&quot;</li>
<li>У полі &quot;Нова IPv6&quot; введіть адреси MGMT IPv6 для первинних, вторинних, тертиарних контролерів.</li>
<li>Натисніть Додати</li>
</ul>
</li>
</ul>
<h4>Linux ISC (керівники BIND) DHCP Server</h4>
<p>Відкрити &quot;dhcpd6.conf</p>
<p>визначити новий варіант</p>
<pre><code class="language-sh">option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
</code></pre>
<p>IPv6 Електронна пошта</p>
<pre><code class="language-sh">option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
</code></pre>
<p>Статус на сервери</p>
<pre><code class="language-sh">service isc-dhcp-server6 restart
</code></pre>
