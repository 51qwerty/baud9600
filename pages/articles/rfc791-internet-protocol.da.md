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

<p>RFC 791 blev skrevet i 1981 for DARPA (Defense Advanced Research Projects Agency) af Information Sciences Institute University of Southern California. Dokumentet er opdelt i tre afsnit, Introduktion, Oversigt og Specifikationer. Selv om Introduktion og Oversigt har meget gode oplysninger vil dette resumé fokusere på specifikationerne, men vil fremhæve et par afsnit fra overblikket.</p>
<h4>Hoveder</h4>
<p>Som det ses i Frames og Packets artiklen på dette websted IP header ligner:</p>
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
<h4>Header-detaljer</h4>
<p>Som du kan se datagrammet indeholder flere elementer. Funktionen for hvert element er:</p>
<ul>
<li>Version - RFC 791 refererer specifikt til version 4</li>
<li>Internet Header Længde (IHL) - Informerer recipientsystemer længden af header og når data begynder</li>
<li>Service type (TOS) - Denne 8 bit værdi bruges til kvalitet af service.
<ul>
<li>bit 0-2 er for Precedence
<ul>
<li>000 - Rutine</li>
<li>001 - Prioritering</li>
<li>010 - Øjeblikkelig</li>
<li>011 - Flash</li>
<li>100 - Flash Override</li>
<li>101 - CRITIC / ECP</li>
<li>110 - Internetkontrol</li>
<li>111 - Netværkskontrol</li>
</ul>
</li>
<li>bit 3 er for Normal forsinkelse (0) eller lav forsinkelse (1)</li>
<li>bit 4 er for normal gennemstrømning (0) eller høj gennemstrømning (1)</li>
<li>bit 5 er for normal pålidelighed (0) eller høj pålidelighed (1)</li>
<li>Når RFC 791 blev skrevet bit 6 og 7 hvor reserveret til fremtidig brug</li>
</ul>
</li>
<li>Samlet længde - er den samlede længde af datagrammet i bytes op til 65535 octetter. Et system skal dog kunne acceptere mindst 567 oktots.</li>
<li>Identifikation - Anvendes i gensamling af fragmenterede datagre</li>
<li>Flag - bruges med datagram fragmentering
<ul>
<li>bit 0 er reserveret og skal være 0</li>
<li>bit 1 hvis indstillet til 0 tillader et datagram at blive fragmenteret. Hvis indstillet til 1 kan datagrammet ikke fragmenteres</li>
<li>bit 2 hvis indstillet til 0 indikerede den sidste friktion. Hvis sat til 1 flere fragmenter er på vej</li>
</ul>
</li>
<li>Fragment Offset - Fortæller de systemer, der udfører datagramfragementet, hvor det kan fragmentere</li>
<li>Tid til at leve - Indiceret hvor længe datagrammet kan fortsætte på netværket. Hvis det når 0, skal datagrammet kasseres</li>
<li>Protokol - Angiver den næste niveauprotokol, der anvendes i datagrammet</li>
<li>Header Checksum - Validerer datagrammet på hvert punkt gennem netværket</li>
<li>Kildeadresse - 32 bit</li>
<li>Bestemmelsesadresse - 32 bit</li>
<li>Indstillinger - Der er masser af IPv4 muligheder, der kan eller ikke kan anvendes. For yderligere oplysninger læs den fulde RFC specifikt side 15 - 22</li>
<li>I slutningen af headeren er datagrammet polstret med 0 'er indtil det ender på en 32 bit hoppet</li>
</ul>
<h4>RFC-resumé</h4>
<p>Som med alle RFC 'er denne RFC kræver, at enhver indivdual, der gennemfører IP datagram tilpasse sig standarden, således at enhver part kan interagere med datagram på forskellige systemer. I afsnit 3 drøftes IPv4-adresseringsskemaet i lang tid ligesom de ovenfor opsummerede funktioner. I forbindelse med IPv4 definerer denne RFC klasse A, B og C netværksstørrelser. Klasse A tildeler 7 bit til netværk og 24 bit til værter. Klasse B tildeler 14 bit til netværk og 16 bit til værter. Klasse C tildeler 21 bit til netværk og 8 bit til værter. Ud over at behandle ordninger de specifikke funktioner af datagram fragmentering og omsamling er drøftet i detaljer inden for RFC. Angivelse af, at nogle muligheder kan eller ikke kan være inkluderet, når en pakke er fragmenteret.</p>
<p>Afviser tilbage til en tidligere statement om gennemførelse af IP Datagram RFC også giver eksempler på, hvad der skal præsenteres for øvre lag protokoller for konfigurationselementer til at lette kommunikation og konfiguration mellem systemer. Disse grundstoffer er de samme elementer, der bruges til at konstruere datagrammet.</p>
