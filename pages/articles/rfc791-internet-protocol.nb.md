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

<p>RFC 791 ble skrevet i 1981 for DARPA (Defense Advanced Research Projects Agency) av Information Sciences Institute University of Southern California. Dokumentet er delt inn i tre deler, Introduksjon, Oversikt og spesifikasjoner. Selv om introduksjonen og oversikten har veldig god informasjon, vil dette sammendraget fokusere på spesifikasjonene, men vil markere few-seksjoner fra oversikten.</p>
<h4>Topptekst</h4>
<p>Som sett i Frames and Packets-artikkelen på dette nettstedet ser IP-headeren ut som:</p>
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
<h4>Hoveddetaljer</h4>
<p>Som du kan se dataprogrammet inneholder flere elementer. Funksjonen for hvert element er:</p>
<ul>
<li>Versjon - RFC 791 refererer spesielt til versjon 4</li>
<li>Internet header Lengde (IHL) - Informerer recieving systemer lengden på hodet og når data starter</li>
<li>Type Service (TOS) - Denne 8 bits verdien brukes til kvalitet på tjenesten.
<ul>
<li>bit 0-2 er for precedence
<ul>
<li>000 - Rutine</li>
<li>001 - Prioritet</li>
<li>010 - Umiddelbart</li>
<li>011-Flash</li>
<li>100 - Flash Overstyr</li>
<li>101 - CRITIC/ECP</li>
<li>110 - Internett-kontroll</li>
<li>111 - Nettverkskontroll</li>
</ul>
</li>
<li>bit 3 er for normal forsinkelse (0) eller lav forsinkelse (1)</li>
<li>bit 4 er for normal gjennomstrømning (0) eller høy gjennomstrømning (1)</li>
<li>bit 5 er for normal pålitelighet (0) eller høy pålitelighet (1)</li>
<li>Når RFC 791 ble skrevet bit 6 og 7 hvor reservert for fremtidig bruk</li>
</ul>
</li>
<li>Total lengde - Er den totale lengden på datagrammet i byte inntil 65535 okteter. Et system må imidlertid kunne akseptere minst 567 oktetter.</li>
<li>Identifikasjon - Brukes i re-assemble fragmenterte datagram</li>
<li>Flagg - brukt med datagram fragmentering
<ul>
<li>bit 0 er reservert og må være 0</li>
<li>bit 1 hvis satt til 0 tillater et datagram å bli fragementert. Hvis satt til 1 kan datagram ikke fragmenteres</li>
<li>bit 2 dersom satt til 0 indikert den siste fragement. Hvis satt til 1 flere fragmenter kommer</li>
</ul>
</li>
<li>Fragment Offset - forteller systemene som utfører datagramfragementering hvor det kan fragmentere</li>
<li>Tid til å leve - indikert hvor lenge datagrammet kan vare på nettverket. Hvis den når 0 må datagrammet kastes</li>
<li>Protokol - angir den neste nivåprotokollen som brukes i datagrammet</li>
<li>Header Checksum - Validerer datagrammet hvert punkt gjennom nettverket</li>
<li>Adresse - 32 bits</li>
<li>Destinasjon Adresse - 32 bits</li>
<li>Alternativer - Det er mange IPv4-alternativer som kan eller ikke kan brukes. For ytterligere detaljer, les hele RFC spesifikt side 15 - 22</li>
<li>I slutten av overskriften er datagrammet polstret med 0 til det ender på en 32-bits grense</li>
</ul>
<h4>RFC-sammendrag</h4>
<p>Som med alle RFC-er krever denne RFC at alle indivduelle som implementerer IP-datagrammet, tilpasser seg standarden slik at alle parter kan samhandle med datagrammet på ulike systemer. I avsnitt 3 diskuteres IPv4-adresseringsskjemaet i lengden som de funksjoner som er oppsummert ovenfor. I forhold til IPv4 definerer denne RFC klasse A, B og C nettverksstørrelser. Klasse A tildeler 7 biter for nettverk og 24 biter for verter. Klasse B tildeler 14 biter for nettverk og 16 biter for verter. Klasse C tildeler 21 biter for nettverk og 8 biter for verter. I tillegg til å adressere ordninger diskuteres de spesifikke funksjonene til datagramfragmentering og ommontering i stor detalj i RFC. Angi at noen alternativer kan eller ikke kan inkluderes når en pakke er fragmentert.</p>
<p>Referer tilbake til en tidligere statement om å implementere IP-datagrammet, gir RFC også eksempler på hva som skal presenteres til øvre lagprotokoller for konfigurasjonselementer for å forenkle en lettere kommunikasjon og konfigurasjon mellom systemer. Disse elemenets er de samme elementene som brukes til å konstruere datagrammet.</p>
