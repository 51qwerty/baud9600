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

<p>RFC 791 wurde 1981 für die DARPA (Defense Advanced Research Projects Agency) des Instituts für Informationswissenschaften der Universität Südkalifornien geschrieben. Das Dokument ist in drei Abschnitte unterteilt, Einführung, Übersicht und Spezifikationen. Obwohl die Einführung und die Übersicht sehr gute Informationen haben, wird diese Zusammenfassung sich auf die Spezifikationen konzentrieren, aber sie wird aus der Übersicht herausstellen.</p>
<h4>Kopf</h4>
<p>Wie in den Frames und Packets Artikel auf dieser Seite sieht die IP-Header aus:</p>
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
<h4>Header Details</h4>
<p>Wie Sie sehen können, enthält das Datagram mehrere Elemente. Die Funktion für jedes Element ist:</p>
<ul>
<li>Version - RFC 791 bezieht sich speziell auf Version 4</li>
<li>Internet Header Länge (IHL) - Informiert die zurückgebenden Systeme die Länge des Headers und wenn Daten beginnen</li>
<li>Art des Dienstes (TOS) - Dieser 8-Bit-Wert wird für die Qualität des Dienstes verwendet.
<ul>
<li>bit 0-2 sind für Vorangegangene
<ul>
<li>000 - Routine</li>
<li>001 - Priorität</li>
<li>010 - Sofort</li>
<li>011 - Flash</li>
<li>100 - Flash Override</li>
<li>101 - CRITIC/ECP</li>
<li>110 - Internetbedienung</li>
<li>111 - Netzwerksteuerung</li>
</ul>
</li>
<li>bit 3 ist für normale Verzögerung (0) oder niedrige Verzögerung (1)</li>
<li>bit 4 ist für Normaldurchsatz (0) oder Hochdurchsatz (1)</li>
<li>bit 5 ist für normale Zuverlässigkeit (0) oder hohe Zuverlässigkeit (1)</li>
<li>Als RFC 791 Bit 6 und 7 geschrieben wurde, wo für die zukünftige Nutzung reserviert</li>
</ul>
</li>
<li>Gesamtlänge - Ist die Gesamtlänge des Datengramms in Bytes bis zu 65535 Oktetten. Ein System muss jedoch mindestens 567 Oktette aufnehmen können.</li>
<li>Identifikation - Wird in der Neumontage von fragmentierten Datengrammen verwendet</li>
<li>Fahnen - verwendet mit Datagram Fragmentation
<ul>
<li>bit 0 ist reserviert und muss 0 sein</li>
<li>bit 1 wenn auf 0 gesetzt erlaubt, ein Datengramm zu trennen. Wenn auf 1 gesetzt, kann das Datengramm nicht fragmentiert werden</li>
<li>bit 2, wenn auf 0 gesetzt, die letzte Fragment. Wenn auf 1 gesetzt, kommen weitere Fragmente</li>
</ul>
</li>
<li>Fragment Offset - Erklärt die Systeme, die das Datagram Fragmentation durchführen, wo es Fragment</li>
<li>Zeit zu leben - Indiziert, wie lange das Datengramm im Netzwerk bestehen kann. Wenn es 0 erreicht, muss das Datengramm verworfen werden</li>
<li>Protokoll - Zeigt das nächste Level-Protokoll, das im Datagram verwendet wird</li>
<li>Header Checksum - Validiert das Datengramm an jedem Punkt durch das Netzwerk</li>
<li>Quelle Adresse - 32 Bit</li>
<li>Zieladresse - 32 Bit</li>
<li>Optionen - Es gibt viele IPv4-Optionen, die angewendet werden können oder nicht. Für weitere Details lesen Sie bitte die vollständige RFC-spezifische Seite 15 - 22</li>
<li>Am Ende des Headers wird das Datengramm mit 0's gepolstert, bis es auf einem 32-Bit-Band endet</li>
</ul>
<h4>Zusammenfassung</h4>
<p>Wie bei allen RFCs erfordert dieser RFC, dass jedes Indivdual, das das IP-Datengramm implementiert, mit dem Standard so ausrichten, dass jede Partei mit dem Datengramm auf verschiedenen Systemen interagieren kann. In Abschnitt 3 wird das IPv4-Adressierungsschema ausführlich diskutiert, wie die oben zusammengefassten Funktionen. In Bezug auf IPv4 definiert diese RFC Netzwerkgrößen der Klasse A, B und C. Klasse A gibt 7 Bits für Netzwerk und 24 Bit für Hosts an. Die Klasse B vergibt 14 Bit für Netzwerk und 16 Bit für Hosts. Die Klasse C vergibt 21 Bit für Netzwerk und 8 Bit für Hosts. Neben der Adressierung von Schemata werden im RFC die spezifischen Funktionen von Datagrammfragmentierung und Neumontage ausführlich diskutiert. Geben Sie an, dass einige Optionen enthalten sein können oder nicht, wenn ein Paket fragmentiert ist.</p>
<p>In Bezug auf die Implementierung des IP-Datagrams gibt die RFC auch Beispiele dafür, was den oberen Schichtprotokollen für Konfigurationselemente zur Erleichterung der Kommunikation und Konfiguration zwischen Systemen vorgelegt werden soll. Diese elemenets sind die gleichen Elemente, die zur Erstellung des Datengramms verwendet werden.</p>
