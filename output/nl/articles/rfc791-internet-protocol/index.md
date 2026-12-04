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

<p>RFC 791 is geschreven in 1981 voor DARPA (Defense Advanced Research Projects Agency) door de Information Sciences Institute University of Southern California. Het document is onderverdeeld in drie secties, Inleiding, Overzicht en Specificaties. Hoewel de Introductie en Overzicht zeer goede informatie hebben zal deze samenvatting zich richten op de specificaties, maar zal een paar secties uit het overzicht benadrukken.</p>
<h4>Kop</h4>
<p>Zoals te zien is in het artikel Frames en Packets op deze site ziet de IP header eruit als:</p>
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
<h4>Kopdetails</h4>
<p>Zoals je kunt zien bevat het datagram verschillende elementen. De functie voor elk element is:</p>
<ul>
<li>Versie - RFC 791 verwijst specifiek naar versie 4</li>
<li>Internet Header Lengte (IHL) - Informeert de ontvangen systemen de lengte van de header en wanneer data begint</li>
<li>Type Service (TOS) - Deze 8 bit waarde wordt gebruikt voor de kwaliteit van de dienstverlening.
<ul>
<li>bit 0-2 zijn voor Precedence
<ul>
<li>000 - Routine</li>
<li>001 - Prioriteit</li>
<li>010 - Onmiddellijk</li>
<li>011 - Flash</li>
<li>100 - Flashoverride</li>
<li>101 - CRITISCH/ECP</li>
<li>110 - Internetwork Control</li>
<li>111 - Netwerkbeheer</li>
</ul>
</li>
<li>bit 3 is voor normale vertraging (0) of lage vertraging (1)</li>
<li>bit 4 is voor normale doorvoer (0) of hoge doorvoer (1)</li>
<li>bit 5 is voor normale betrouwbaarheid (0) of hoge betrouwbaarheid (1)</li>
<li>Toen RFC 791 werd geschreven bit 6 en 7 waar gereserveerd voor toekomstig gebruik</li>
</ul>
</li>
<li>Totale lengte - Is de totale lengte van het datagram in bytes tot 65535 octets. Een systeem moet echter minimaal 567 octets kunnen accepteren.</li>
<li>Identificatie - Gebruikt in herassembleren gefragmenteerde datagrams</li>
<li>Vlaggen - gebruikt met datagramfragmentatie
<ul>
<li>bit 0 is gereserveerd en moet 0 zijn</li>
<li>bit 1 als ingesteld op 0 maakt het mogelijk om een datagram te verfraaien. Indien ingesteld op 1 kan het datagram niet worden gefragmenteerd</li>
<li>bit 2 indien ingesteld op 0 gaf de laatste verloving aan. Indien ingesteld op 1 fragmenten komen</li>
</ul>
</li>
<li>Fragment Offset - Vertelt de systemen die de datagram fractuur waar het kan fragmenteren</li>
<li>Tijd om te leven - Opgegeven hoe lang het datagram kan blijven bestaan op het netwerk. Als het 0 bereikt moet het datagram weggegooid worden</li>
<li>Protocol - Geeft het volgende niveau protocol gebruikt in het datagram</li>
<li>Header Checksum - valideert het datagram op elk punt via het netwerk</li>
<li>Bronadres - 32 bits</li>
<li>Bestemmingsadres - 32 bits</li>
<li>Opties - Er zijn veel IPv4-opties die al dan niet worden toegepast. Voor meer informatie, lees de volledige RFC specifiek pagina 15 - 22</li>
<li>Aan het einde van de header wordt het datagram gepolsterd met 0's totdat het eindigt op een 32 bit grenzen</li>
</ul>
<h4>Samenvatting RFC</h4>
<p>Zoals bij alle RFC's vereist deze RFC dat elke indivdual die het IP-datagram implementeert, zodanig in lijn is met de standaard dat elke partij kan interageren met het datagram op diverse systemen. In deel 3 wordt het IPv4 adresseringsschema uitgebreid besproken, evenals de hierboven samengevatte functies. Met betrekking tot IPv4 definieert deze RFC de netwerkgroottes van klasse A, B en C. Klasse A kent 7 bits toe voor netwerk en 24 bits voor hosts. Klasse B kent 14 bits toe voor netwerk en 16 bits voor hosts. Klasse C kent 21 bits toe voor netwerk en 8 bits voor hosts. Naast het aanpakken van regelingen worden de specifieke functies van datagramfragmentatie en herassemblage binnen het RFC uitvoerig besproken. Opgeven dat sommige opties al dan niet worden opgenomen wanneer een pakket gefragmenteerd is.</p>
<p>Door terug te verwijzen naar een vorige situatie over de implementatie van het IP Datagram geeft de RFC ook voorbeelden over wat er gepresenteerd moet worden aan bovenste laag protocollen voor configuratie-elementen om een gemakkelijkere communicatie en configuratie tussen systemen te vergemakkelijken. Deze elemenets zijn dezelfde elementen die gebruikt worden om het datagram te construeren.</p>
