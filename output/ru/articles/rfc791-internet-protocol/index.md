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

<p>RFC 791 был написан в 1981 году для DARPA (Defense Advanced Research Projects Agency) Университетом информационных наук Южной Калифорнии. Документ разбит на три раздела: Введение, Обзор и Спецификации. Хотя Введение и Обзор имеют очень хорошую информацию, это резюме будет сосредоточено на спецификациях, но выделит несколько разделов из обзора.</p>
<h4>Заголовок</h4>
<p>Как видно из статьи Frames and Packets на этом сайте, заголовок IP выглядит так:</p>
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
<h4>Подробности заголовка</h4>
<p>Как видите, дейтаграмма содержит несколько элементов. Функцией для каждого элемента является:</p>
<ul>
<li>RFC 791 специально относится к версии 4</li>
<li>Internet Header Length (IHL) - Информирует принимающие системы о длине заголовка и о том, когда данные начинаются</li>
<li>Тип обслуживания (TOS) - это 8-битное значение используется для качества обслуживания.
<ul>
<li>бит 0-2 для Прецедентности
<ul>
<li>000 - Рутина</li>
<li>001 - Приоритет</li>
<li>010 - немедленно</li>
<li>011 - Флэш</li>
<li>100 - Flash Override</li>
<li>101 - CRITIC/ECP</li>
<li>110 - Управление Интернетом</li>
<li>111 Сетевой контроль</li>
</ul>
</li>
<li>бит 3 для нормальной задержки (0) или низкой задержки (1)</li>
<li>бит 4 для нормальной пропускной способности (0) или высокой пропускной способности (1)</li>
<li>бит 5 для нормальной надежности (0) или высокой надежности (1)</li>
<li>Когда RFC 791 был написан бит 6 и 7, где резервируется для будущего использования</li>
</ul>
</li>
<li>Общая длина - Это общая длина дейтаграммы в байтах до 65535 октетов. Однако система должна быть способна принимать не менее 567 октетов.</li>
<li>Идентификация - используется при сборке фрагментированных дейтаграмм</li>
<li>Флаги - используются с фрагментацией датаграмм
<ul>
<li>бит 0 зарезервирован и должен быть 0</li>
<li>бит 1, если он установлен на 0, позволяет фрагментировать дейтаграмму. При установке на 1 датаграмма не может быть фрагментирована</li>
<li>бит 2, если он установлен на 0, указывает на последний фрагмент. Если набрать еще 1 фрагмент</li>
</ul>
</li>
<li>Fragment Offset - сообщает системам, выполняющим фрагментацию дейтаграммы, где она может фрагментироваться</li>
<li>Время, чтобы жить - указывается, как долго датаграмма может сохраняться в сети. Если он достигает 0, датаграмма должна быть удалена</li>
<li>Протокол - Указывает протокол следующего уровня, используемый в дейтаграмме</li>
<li>Header Checksum - проверяет дейтаграмму в каждой точке сети</li>
<li>Адрес источника - 32 бита</li>
<li>Адрес назначения - 32 бита</li>
<li>Варианты - Существует множество вариантов IPv4, которые могут применяться или не применяться. Для получения дополнительной информации, пожалуйста, прочитайте полный RFC, а именно страницу 15 - 22</li>
<li>В конце заголовка дейтаграмма заполнена 0's, пока она не закончится на 32-битной строке</li>
</ul>
<h4>Резюме RFC</h4>
<p>Как и во всех RFC, этот RFC требует, чтобы любой индивдуал, который реализует IP-датаграмму, соответствовал стандарту, чтобы любая сторона могла взаимодействовать с дейтаграммой в различных системах. В разделе 3 схема адресации IPv4 обсуждается подробно, как и функции, описанные выше. В отношении IPv4 RFC определяет размеры сетей класса A, B и C. Класс А выделяет 7 бит для сети и 24 бита для хостов. Класс B выделяет 14 бит для сети и 16 бит для хостов. Класс C выделяет 21 бит для сети и 8 бит для хостов. В дополнение к схемам адресации конкретные функции фрагментации и повторной сборки дейтаграмм подробно обсуждаются в RFC. Определение того, что некоторые опции могут включаться или не включаться, когда пакет фрагментирован.</p>
<p>Возвращаясь к предыдущему заявлению о реализации IP Datagram, RFC также приводит примеры того, что должно быть представлено протоколам верхнего уровня для элементов конфигурации, чтобы облегчить связь и конфигурацию между системами. Эти элеменеты являются теми же элементами, которые используются для построения дейтаграммы.</p>
