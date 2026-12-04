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

<p>RFC 791 został napisany w 1981 roku dla DARPA (Defense Advanced Research Projects Agency) przez Instytut Informacji Uniwersytetu Południowej Kalifornii. Dokument jest podzielony na trzy sekcje, Wprowadzenie, Przegląd i Specyfikacje. Chociaż we wstępie i przeglądzie zawarto bardzo dobre informacje, niniejsze streszczenie skupi się na specyfikacjach, ale podkreśli kilka sekcji z przeglądu.</p>
<h4>Nagłówek</h4>
<p>Jak widać w artykule Ramki i Pakiety na tej stronie nagłówek IP wygląda jak:</p>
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
<h4>Szczegóły nagłówka</h4>
<p>Jak widać, datagram zawiera kilka elementów. Funkcja dla każdego elementu to:</p>
<ul>
<li>Wersja - RFC 791 odnosi się konkretnie do wersji 4</li>
<li>Długość nagłówka Internetu (IHL) - Informuje systemy odbiorcze o długości nagłówka i momencie rozpoczęcia danych</li>
<li>Rodzaj usługi (TOS) - Ta 8-bitowa wartość jest używana do jakości usługi.
<ul>
<li>bit 0-2 są dla prewencji
<ul>
<li>000 - Rutyna</li>
<li>001 - Priorytet</li>
<li>Ekspozycje wobec rządów centralnych i banków centralnych</li>
<li>011 - Flash</li>
<li>100 - Flash Override</li>
<li>101 - CRITIC / ECP</li>
<li>110 - Kontrola sieci</li>
<li>111 - Kontrola sieci</li>
</ul>
</li>
<li>bit 3 jest dla zwykłego opóźnienia (0) lub niskiego opóźnienia (1)</li>
<li>bit 4 jest dla normalnej przepustowości (0) lub wysokiej przepustowości (1)</li>
<li>bit 5 jest dla normalnej niezawodności (0) lub wysokiej niezawodności (1)</li>
<li>Kiedy RFC 791 został napisany bit 6 i 7 gdzie zarezerwowane do przyszłego użytku</li>
</ul>
</li>
<li>Długość całkowita - Jest to całkowita długość datagramu w bajtach do 65535 oktetów. Jednakże system musi być w stanie zaakceptować co najmniej 567 oktetów.</li>
<li>Identyfikacja - stosowany w montowaniu rozdrobnionych danych</li>
<li>Flagi - używane z rozdrobnieniem datagramu
<ul>
<li>bit 0 jest zarezerwowany i musi być 0</li>
<li>bit 1 jeśli ustawiony na 0 pozwala na rozdrobnienie datagramu. Jeśli ustawiono na 1, nie można rozdrobnić datagramu</li>
<li>bit 2 jeśli ustawiony na 0 wskazuje ostatnie pęknięcie. Jeśli ustawione na 1 więcej fragmentów nadchodzą</li>
</ul>
</li>
<li>Fragment Offset - Opowiada o systemach wykonujących fragementację datagramową, gdzie może fragmentować</li>
<li>Czas na życie - Wskazano, jak długo datagram może trwać w sieci. Jeśli osiągnie 0, datagram należy wyrzucić</li>
<li>Protokół - Wskazuje protokół następnego poziomu stosowany w datagramie</li>
<li>Header Checksum - waliduje bagram danych w każdym punkcie sieci</li>
<li>Adres źródłowy - 32 bity</li>
<li>Adres docelowy - 32 bity</li>
<li>Opcje - Istnieje wiele opcji IPv4, które mogą lub nie mogą być stosowane. Więcej szczegółów na stronie 15 - 22</li>
<li>Na końcu nagłówka datagram jest dodawany z 0, dopóki nie skończy się na 32 bitowej odcieni</li>
</ul>
<h4>Podsumowanie RFC</h4>
<p>Podobnie jak w przypadku wszystkich RFC, RFC wymaga, aby każdy niepodzielny podmiot, który wdraża datagram IP, był zgodny ze standardem, tak aby każda ze stron mogła współdziałać z datagramem na różnych systemach. W sekcji 3 schematy adresowe IPv4 są omawiane na długość, podobnie jak funkcje podsumowane powyżej. W odniesieniu do IPv4 RFC określa rozmiary sieci klasy A, B i C. Klasa A przydziela 7 bitów dla sieci i 24 bitów dla hostów. Klasa B przydziela 14 bitów dla sieci i 16 bitów dla hostów. Klasa C przydziela 21 bitów dla sieci i 8 bitów dla hostów. Oprócz podejścia do programów szczegółowe funkcje rozdrobnienia i ponownego gromadzenia danych są przedmiotem dyskusji w ramach RFC. Określanie, że niektóre opcje mogą lub nie mogą być włączone, gdy pakiet jest rozdrobniony.</p>
<p>Refering back to a previous statut about implementation the IP Datagram the RFC also supposes about what should be presented to upper layer protocols for configuration elements to facilize a facility communication and configuration between systems. Elemenety te są tymi samymi elementami używanymi do budowy datagramu.</p>
