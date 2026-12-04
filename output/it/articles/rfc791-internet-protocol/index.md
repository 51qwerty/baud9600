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

<p>RFC 791 è stato scritto nel 1981 per DARPA (Defense Advanced Research Projects Agency) dall'Università delle Scienze dell'Informazione della California del Sud. Il documento è suddiviso in tre sezioni, Introduzione, Panoramica e Specifiche. Anche se l'Introduzione e la Panoramica hanno informazioni molto buone questo riassunto si concentrerà sulle specifiche, ma metterà in evidenza le sezioni afew dalla panoramica.</p>
<h4>Intestazione</h4>
<p>Come visto nell'articolo Frames and Packets su questo sito l'intestazione IP sembra:</p>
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
<h4>Dettagli di intestazione</h4>
<p>Come si può vedere il datagram contiene diversi elementi. La funzione per ogni elemento è:</p>
<ul>
<li>Versione - RFC 791 si riferisce specificamente alla versione 4</li>
<li>Internet Header Lunghezza (IHL) - Informa i sistemi di recinzione la lunghezza dell'intestazione e quando i dati iniziano</li>
<li>Tipo di servizio (TOS) - Questo valore a 8 bit viene utilizzato per la qualità del servizio.
<ul>
<li>bit 0-2 sono per Precedence
<ul>
<li>000 - Routine</li>
<li>001 - Priorità</li>
<li>010 - Immediato</li>
<li>011 - Flash</li>
<li>100 - Flash Override</li>
<li>101 - CRITIC/ECP</li>
<li>110 - Controllo Internet</li>
<li>111 - Controllo di rete</li>
</ul>
</li>
<li>bit 3 è per ritardo normale (0) o ritardo basso (1)</li>
<li>bit 4 è per il throughput normale (0) o ad alta produttività (1)</li>
<li>bit 5 è per affidabilità normale (0) o alta affidabilità (1)</li>
<li>Quando RFC 791 è stato scritto bit 6 e 7 dove si riserva per uso futuro</li>
</ul>
</li>
<li>Lunghezza totale - È la lunghezza totale del datagramma in byte fino a 65535 ottetti. Tuttavia un sistema deve essere in grado di accettare un minimo di 567 ottetti.</li>
<li>Identificazione - Utilizzato in rimontaggio di datagrammi frammentati</li>
<li>Bandiere - utilizzate con frammentazione dei datagram
<ul>
<li>bit 0 è riservato e deve essere 0</li>
<li>bit 1 se impostato a 0 consente di frammentare un datagram. Se impostato su 1 il datagramma non può essere frammentato</li>
<li>bit 2 se impostato a 0 indica l'ultimo frazionamento. Se impostato su 1 ulteriori frammenti stanno arrivando</li>
</ul>
</li>
<li>Fragment Offset - Indica i sistemi che eseguono la frammentazione dei datagram dove può frammentare</li>
<li>Tempo di vivere - Indicato quanto tempo il datagram può persistere sulla rete. Se raggiunge 0 il datagramma deve essere scartato</li>
<li>Protocollo - Indica il protocollo di livello successivo utilizzato nel datagramma</li>
<li>Header Checksum - Convalida il datagramma ad ogni punto attraverso la rete</li>
<li>Indirizzo sorgente - 32 bit</li>
<li>Indirizzo della destinazione - 32 bit</li>
<li>Opzioni - Ci sono un sacco di opzioni IPv4 che possono o non possono essere applicate. Per ulteriori dettagli si prega di leggere l'intero RFC specifica pagina 15 - 22</li>
<li>Alla fine dell'intestazione il datagram è imbottito di 0 fino a quando non termina su un limite di 32 bit</li>
</ul>
<h4>Sintesi della RFC</h4>
<p>Come per tutti i RFC questo RFC richiede che qualsiasi indivduale che implementa il datagram IP allinea con lo standard tale che qualsiasi parte possa interagire con il datagram su sistemi diversi. Nella sezione 3 lo schema di indirizzi IPv4 viene discusso in lunghezza come le funzioni sopra riassunte. In relazione a IPv4 questo RFC definisce le dimensioni della rete Classe A, B e C. Classe A assegna 7 bit per rete e 24 bit per host. Classe B assegna 14 bit per rete e 16 bit per host. Classe C assegna 21 bit per rete e 8 bit per host. Oltre ad affrontare i programmi le funzioni specifiche di frammentazione e riassemblaggio dei datagrammi sono discusse in grande dettaglio all'interno della RFC. Specificare che alcune opzioni possono o non possono essere incluse quando un pacchetto è frammentato.</p>
<p>Riferendosi a un precedente statment sull'implementazione del Datagram IP, RFC fornisce anche esempi su ciò che dovrebbe essere presentato ai protocolli di livello superiore per gli elementi di configurazione per facilitare una comunicazione e una configurazione più facile tra i sistemi. Questi elemenets sono gli stessi elementi utilizzati per costruire il datagram.</p>
