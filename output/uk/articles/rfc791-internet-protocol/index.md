<!--
.. title: RFC 791 - Internet Protocol - Summary
.. slug: rfc791-internet-protocol
.. date: 2025-12-26 15:00:00 UTC
.. tags: networking, IETF, RFC, article
.. category:
.. link:
.. description: RFC 791-Internet Protocol - Summary - IETF RFC Summary
.. type: text
-->

<p>RFC 791 було написано в 1981 році для DARPA (Defense Advanced Research Projects Agency) Університетом інформаційних наук Південної Каліфорнії. Документ розбивається на три розділи, введення, огляд і специфікації. Незважаючи на те, що вступ і огляд мають дуже хорошу інформацію, цей підсумок буде зосереджений на специфікаціях, але висвітлювати розділи afew з огляду.</p>
<h4>Заголовок</h4>
<p>Як видно в кадрах і пакетах статті на цьому сайті заголовок IP виглядає так:</p>
<table style="width:100%" border="1px solid black">
  <tr>
    <td colspan="33" class="text-center">IPv4 Header (32 bits)</td>
  </tr>
  <tr><td class="text-center" colspan="1">Starting Byte</td>
    <td class="text-center" colspan="8">Byte</td>
    <td class="text-center" colspan="8">Byte</td>
    <td class="text-center" colspan="8">Byte</td>
    <td class="text-center" colspan="8">Byte</td>
  </tr>
  <tr>
    <td class="text-center"></td>
    <td class="text-center">0</td>
    <td class="text-center">1</td>
    <td class="text-center">2</td>
    <td class="text-center">3</td>
    <td class="text-center">4</td>
    <td class="text-center">5</td>
    <td class="text-center">6</td>
    <td class="text-center">7</td>
    <td class="text-center">8</td>
    <td class="text-center">9</td>
    <td class="text-center">10</td>
    <td class="text-center">11</td>
    <td class="text-center">12</td>
    <td class="text-center">13</td>
    <td class="text-center">14</td>
    <td class="text-center">15</td>
    <td class="text-center">16</td>
    <td class="text-center">17</td>
    <td class="text-center">18</td>
    <td class="text-center">19</td>
    <td class="text-center">20</td>
    <td class="text-center">21</td>
    <td class="text-center">22</td>
    <td class="text-center">23</td>
    <td class="text-center">24</td>
    <td class="text-center">25</td>
    <td class="text-center">26</td>
    <td class="text-center">27</td>
    <td class="text-center">28</td>
    <td class="text-center">29</td>
    <td class="text-center">30</td>
    <td class="text-center">31</td>
  </tr>
  <tr>
    <td class="text-center">0</td>
    <td class="text-center" colspan="4">Version</td>
    <td class="text-center" colspan="4">IHL (header Len)</td>
    <td class="text-center" colspan="8">Type Of Server (TOS)</td>
    <td class="text-center" colspan="16">Total Length</td>
  </tr>
  <tr>
    <td class="text-center">4</td>
    <td class="text-center" colspan="16">Identification</td>
    <td class="text-center" colspan="3">IP Flag</td>
    <td class="text-center" colspan="13">Fragment Offset</td>
  </tr>
  <tr>
    <td class="text-center">8</td>
    <td class="text-center" colspan="8">Time To Line (TTL)</td>
    <td class="text-center" colspan="8">Protocol</td>
    <td class="text-center" colspan="16">Header Checksum</td>
  </tr>
  <tr>
    <td class="text-center">12</td>
    <td class="text-center" colspan="32">Source Address</td>
  </tr>
  <tr>
    <td class="text-center">16</td>
    <td class="text-center" colspan="32">Destination Address</td>
  </tr>
  <tr>
    <td class="text-center">20</td>
    <td class="text-center" colspan="32">IP Option (Variable Length, Optional, not common)</td>
  </tr>
</table>
<h4>Деталі заголовка</h4>
<p>Як ви можете бачити даніграму містить кілька елементів. Функції для кожного елемента:</p>
<ul>
<li>Версія - RFC 791 спеціально відноситься до версії 4</li>
<li>Довжина заголовка Інтернету (IHL) - Інформує системи відбиття довжини заголовка і коли дані починається</li>
<li>Тип сервісу (TOS) - Це 8 біт значення використовується для якості обслуговування.
<ul>
<li>bit 0-2 для преценції
<ul>
<li>000 - Рутин</li>
<li>001 - Пріоритет</li>
<li>010 - Іммедіате</li>
<li>011 - Флеш</li>
<li>100 - Флеш Override</li>
<li>101 - КРИТИЧНО-ЕКП</li>
<li>110 - Управління Інтернетом</li>
<li>111 - Мережевий контроль</li>
</ul>
</li>
<li>трохи 3 для нормальної затримки (0) або низька затримка (1)</li>
<li>біт 4 для нормального введення (0) або Висока пропускна здатність (1)</li>
<li>bit 5 для нормальної надійності (0) або Висока надійність (1)</li>
<li>Коли RFC 791 було написано трохи 6 і 7 де заброньовано для подальшого використання</li>
</ul>
</li>
<li>Загальна довжина - Загальна довжина графіка в байтах до 65535 octets. Однак система повинна бути в змозі прийняти мінімум 567 октетів.</li>
<li>Ідентифікація - Використовуються в повторному зібранні фрагментованих діаграм</li>
<li>Прапори - використовуються з фрагментацією даних
<ul>
<li>0 товар(ов) - 0.00 €</li>
<li>трохи 1, якщо встановити до 0, дає можливість отримати фрагментацію. При наборі до 1 грам не можна фрагментувати</li>
<li>трохи 2, якщо встановити до 0, вказав останній fragement. При наборі до 1 більше фрагментів</li>
</ul>
</li>
<li>Фрагмент Оффсет - Скажіть системи, що виконують фрагментацію даних, де він може фрагментувати фрагмент</li>
<li>Час жити - Індикатор, як довго даніграма може зберігатися в мережі. Якщо він досягає 0, необхідно відкинути</li>
<li>Протокол - Індексує наступний протокол рівня, який використовується в діаграмі даних</li>
<li>Заголовок Checksum - Дійсні дані в кожній точці через мережу</li>
<li>Адреса джерела - 32 біт</li>
<li>Адреса призначення - 32 біт</li>
<li>Варіанти - Є багато варіантів IPv4, які можуть або не можуть застосовуватися. Для додаткових деталей, будь ласка, прочитайте повну RFC особливо сторінку 15 - 22</li>
<li>В кінці заголовка, датаграма підкладається з 0 до кінця на 32 біт</li>
</ul>
<h4>RFC резюме</h4>
<p>У зв'язку з цим, RFC вимагає, що будь-який непередбачуваний, що реалізує IP-карту, що вирівнюється з стандартом, таким чином, будь-яка сторона може взаємодіяти з данимиграмою на різних системах. У розділі 3 IPv4 адресна схема обговорюється в довжину, як є функції, підведені вище. У зв'язку з IPv4 це RFC визначає Клас A, B і C мережевих розмірів. Клас A виділяє 7 біт для мережі і 24 біт для господарів. Клас B виділяє 14 біт для мережі та 16 біт для проведення. Клас C виділяє 21 біт для мережі та 8 біт для господарів. На додаток до адресних схем розглянуто специфічні функції фрагментації діаграми та повторного складання. Вкажіть, що деякі параметри можуть або не можуть бути включені, коли пакет фрагментується.</p>
<p>Відновити резервну копію до попереднього стану щодо впровадження IP Datagram RFC також дає приклади про те, що потрібно пред’явити до протоколів верхнього шару для конфігураційних елементів, щоб забезпечити більш простий зв’язок та конфігурацію між системами. Ці селеменети – ті ж елементи, які використовуються для побудови графіка даних.</p>
