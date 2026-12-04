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

<p>RFC 791 skrevs 1981 för DARPA (Defense Advanced Research Projects Agency) av Information Sciences Institute University of Southern California. Dokumentet delas in i tre avsnitt, Introduktion, översikt och specifikationer. Även om introduktionen och översikten har mycket bra information kommer denna sammanfattning att fokusera på specifikationerna men kommer att belysa afew sektioner från översikten.</p>
<h4>Header</h4>
<p>Som framgår av artikeln Frames and Packets på denna webbplats ser IP-rubriken ut som:</p>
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
<h4>Huvuddetaljer</h4>
<p>Som du kan se innehåller datagrammet flera element. Funktionen för varje element är:</p>
<ul>
<li>Version - RFC 791 hänvisar specifikt till version 4</li>
<li>Internet Header Längd (IHL) - Informerar återvinningssystemens längd och när data börjar</li>
<li>Typ av service (TOS) - Detta 8-bitars värde används för servicekvalitet.
<ul>
<li>bit 0-2 är för Precedence
<ul>
<li>000 - Rutin</li>
<li>001 - Prioritet</li>
<li>010 - Omedelbart</li>
<li>011 - Flash</li>
<li>100 - Flash Override</li>
<li>101 - CRITIC/ECP</li>
<li>110 - Internetwork Control</li>
<li>111 - Nätverkskontroll</li>
</ul>
</li>
<li>bit 3 är för normal försening (0) eller låg försening (1)</li>
<li>bit 4 är för normal genomströmning (0) eller hög genomströmning (1)</li>
<li>bit 5 är för normal tillförlitlighet (0) eller hög tillförlitlighet (1)</li>
<li>När RFC 791 skrevs 6 och 7 där den reserverades för framtida användning</li>
</ul>
</li>
<li>Total längd - Är den totala längden på datagrammet i byte upp till 65535 oktets. Ett system måste dock kunna acceptera minst 567 oktets.</li>
<li>Identifiering - Används i återmontering av fragmenterade datagram</li>
<li>Flaggor - används med datagramfragmentering
<ul>
<li>bit 0 är reserverad och måste vara 0</li>
<li>bit 1 om den är inställd på 0 tillåter ett datagram att fragmenteras. Om inställt på 1 kan datagrammet inte fragmenteras</li>
<li>bit 2 om inställd på 0 indikerade den sista fragmentet. Om inställt på ytterligare 1 fragment kommer</li>
</ul>
</li>
<li>Fragment Offset - Berättar system som utför datagram fragmentering där det kan fragmentera</li>
<li>Dags att leva - Anger hur länge datagrammet kan kvarstå i nätverket. Om det når 0 måste datagrammet kasseras</li>
<li>Protokoll - Indikerar nästa nivåprotokoll som används i datagrammet</li>
<li>Header Checksum - validerar datagrammet vid varje punkt genom nätverket</li>
<li>Källa Adress - 32 bitar</li>
<li>Destination Adress - 32 bitar</li>
<li>Alternativ - Det finns massor av IPv4 alternativ som kan eller inte kan tillämpas. För ytterligare detaljer läs hela RFC specifikt sidan 15 - 22</li>
<li>I slutet av rubriken är datagrammet vadderat med 0: s tills det slutar på en 32 bit gräns</li>
</ul>
<h4>RFC sammanfattning</h4>
<p>Som med alla RFC: s kräver denna RFC att alla indivdualer som implementerar IP-datagrammet i linje med standarden så att någon part kan interagera med datagrammet på olika system. I avsnitt 3 diskuteras IPv4-adresseringsschemat i längd som de funktioner som sammanfattas ovan. I förhållande till IPv4 definierar denna RFC klass A, B och C-nätsstorlekar. Klass A fördelar 7 bitar för nätverk och 24 bitar för värdar. Klass B tilldelar 14 bitar för nätverk och 16 bitar för värdar. Klass C tilldelar 21 bitar för nätverk och 8 bitar för värdar. Förutom att hantera system diskuteras de specifika funktionerna i datagramfragmentering och ommontering i detalj inom RFC. Ange att vissa alternativ kan eller inte kan inkluderas när ett paket är fragmenterat.</p>
<p>Att återgå till en tidigare statistik om implementering av IP Datagram ger också exempel på vad som ska presenteras för övre lagerprotokoll för konfigurationselement för att underlätta en enklare kommunikation och konfiguration mellan system. Dessa elemenets är samma element som används för att konstruera datagrammet.</p>
