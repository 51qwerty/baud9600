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

<p>RFC 791 е написана през 1981 г. за DARPA (Defense Advanced Research Projects Agency) от Института по информационни науки на Южна Калифорния. Документът е разбит на три секции, Въведение, Преглед и спецификации. Въпреки че въведението и прегледът имат много добра информация това резюме ще се съсредоточи върху спецификациите, но ще подчертае няколко раздели от прегледа.</p>
<h4>Заглавна част</h4>
<p>Както се вижда в статията Frames и Packets на този сайт IP заглавието изглежда като:</p>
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
<h4>Данни за заглавната част</h4>
<p>Както можете да видите, програмата съдържа няколко елемента. Функцията за всеки елемент е:</p>
<ul>
<li>Версия - RFC 791 се отнася конкретно до версия 4</li>
<li>Дължина на заглавната част на Интернет (IHL) - Информира системите за възпроизвеждане на дължината на заглавната част и кога започват данните</li>
<li>Тип услуга (TOS) - Тази стойност на бита 8 се използва за качество на услугата.
<ul>
<li>bit 0-2 са за Precedence
<ul>
<li>000 - рутинна</li>
<li>001 - Приоритет</li>
<li>010 - Непосредствено</li>
<li>011 - Flash</li>
<li>100 - Flash Override</li>
<li>101 - CRITIC/ECP</li>
<li>110 - Контрол на интернет работата</li>
<li>111 - Мрежов контрол</li>
</ul>
</li>
<li>бит 3 е за нормално забавяне (0) или малко закъснение (1)</li>
<li>bit 4 е за Normal throughput (0) или High throughput (1)</li>
<li>бит 5 е за нормална надеждност (0) или висока надеждност (1)</li>
<li>Когато RFC 791 е написан бит 6 и 7, където е резервиран за бъдеща употреба</li>
</ul>
</li>
<li>Обща дължина - Е общата дължина на данните в байтове до 65535 октета. Системата обаче трябва да може да приема минимум 567 октета.</li>
<li>Идентификация - използва се при пресглобяване на фрагменти от данни</li>
<li>Флагове - използвани с фрагментация от данни
<ul>
<li>bit 0 е запазен и трябва да бъде 0</li>
<li>бит 1 ако настроите на 0 позволява на datagram да се ядоса. Ако е зададена на 1, програмата с данни не може да бъде фрагментирана</li>
<li>bit 2 ако зададете до 0 посочи последната ярост. Ако се настроят на още 1 фрагмента идват</li>
</ul>
</li>
<li>Разкъсване на фрагмента - Разказва на системите, които изпълняват фражментация на datagram, където може да фрагментира</li>
<li>Време за живот - Показа колко дълго може да продължи програмата за данни в мрежата. Ако достигне 0 данните трябва да се изхвърлят</li>
<li>Протокол - Показва следващия протокол от ниво, използван в програмата за данни</li>
<li>Чексума на заглавната част - Валидира графиката на данните във всяка точка през мрежата</li>
<li>Източник Адрес - 32 бита</li>
<li>Адрес на мястото на получаване - 32 бита</li>
<li>Настройки - Има много опции IPv4, които могат или не могат да бъдат прилагани. За повече подробности, моля прочетете цялата RFC специално страница 15 - 22</li>
<li>В края на заглавната част datagram е подплатени с 0's, докато не завърши на 32 битова граница</li>
</ul>
<h4>Резюме на RFC</h4>
<p>Както и при всички RFC, този RFC изисква всяко неделимо приложение, което прилага IP datagram, да съответства на стандарта, така че всяка страна да може да взаимодейства с datagram за различни системи. В раздел 3 схемата на IPv4 се обсъжда на дължина, както са обобщени по-горе. По отношение на IPv4 този RFC определя размерите на мрежата от клас A, B и C. Клас А разпределя 7 бита за мрежа и 24 бита за хостове. Клас B разпределя 14 бита за мрежа и 16 бита за хостове. Клас С разпределя 21 бита за мрежа и 8 бита за хостове. В допълнение към справянето със схемите специфичните функции на фрагментацията на данните и повторното сглобяване се обсъждат подробно в рамките на RFC. Посочване, че някои опции могат или не могат да бъдат включени, когато пакетът е фрагментиран.</p>
<p>Относно предишната статистика за прилагането на IP Datagram RFC дава и примери за това какво трябва да се представи на горните слоеве протоколи за конфигурационни елементи, за да се улесни комуникацията и конфигурацията между системите. Тези elemenets са същите елементи, използвани за изграждане на datagram.</p>
