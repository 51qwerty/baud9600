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

<h3>Детальная конфигурация</h3>
<p>Обратите внимание, что следующая конфигурация предполагает, что системы уже настроены в соответствии с документацией о развертывании поставщика.</p>
<h4>Коммутатор Cisco IOS: DHCP Server</h4>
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
<p>Приведенная выше конфигурация предполагает, что интерфейс уже был настроен для ответа на запросы DHCP.</p>
<h4>Windows Server 2008-2012: DHCP Server</h4>
<p>Открытый DHCP менеджер</p>
<p>Правильно щелкните IPv6</p>
<p>Выберите «Установить предопределенные варианты»</p>
<p>Из «Класса вариантов» выберите «Стандартные опции DHCP» и нажмите «Добавить»</p>
<p>В окне «Тип опции»</p>
<ul>
<li>Введите имя для нового варианта (то есть: capwap-ac-v6)</li>
<li>Установите тип данных на «адрес IPv6»</li>
<li>Введите код «52»</li>
<li>нажмите «ОК» и «ОК»</li>
</ul>
<p>Назначить новый вариант сферой применения</p>
<ul>
<li>Расширение охвата IPv6</li>
<li>Правильный клик «Scope Options»</li>
<li>Выберите «Настройка опций»
<ul>
<li>В окне Scope Options</li>
<li>Доступный список опций - выберите опцию &quot;00052 capwap-ac-v6&quot;</li>
<li>В поле «Новый адрес IPv6» введите адреса MGMT IPv6 для первичных, вторичных, третичных контроллеров.</li>
<li>Нажмите Добавить</li>
</ul>
</li>
</ul>
<h4>Linux ISC (производитель BIND) DHCP Server</h4>
<p>Открыть &quot;dhcpd6.conf&quot;</p>
<p>определите новый вариант</p>
<pre><code class="language-sh">option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
</code></pre>
<p>Область применения IPv6 Scope</p>
<pre><code class="language-sh">option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
</code></pre>
<p>Перезапуск службы DHCPv6</p>
<pre><code class="language-sh">service isc-dhcp-server6 restart
</code></pre>
