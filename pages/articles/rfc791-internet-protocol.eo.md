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

<p>RFC 791 estis skribita en 1981 por DARPA (Defense Advanced Research Projects Agency) fare de la Information Sciences Institute University of Southern California (Informsciencoj Instituto Universitato de Suda Kalifornio). La dokumento estas rompita en tri sekciojn, Enkondukon, Superrigardon, kaj Specifojn. Kvankam la Enkonduko kaj Superrigardo havas tre bonajn informojn tiu resumo fokusos sur la specifoj sed elstarigas afew sekciojn de la superrigardo.</p>
<h4>Ĉefa titolo</h4>
<p>Kiel vidite en la Frames kaj Packets artikolo en tiu ejo la IP-kapo aspektas kiel:</p>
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
<h4>Pliaj informoj</h4>
<p>Kiel vi povas vidi la datumgramon enhavas plurajn elementojn. La funkcio por ĉiu elemento estas:</p>
<ul>
<li>RFC 791 specife rilatas al versio 4</li>
<li>Internet Header Length (IHL) - Informas la reciferajn sistemojn la longo de la titolo kaj kiam datenoj komenciĝas</li>
<li>Tipo de servo (TOS) - Tiu 8 pecvaloro estas uzita por kvalito de servo.
<ul>
<li>0-2 estas antaŭĝojo
<ul>
<li>000 - Routine</li>
<li>001 - Antaŭeco</li>
<li>010 - Immediate</li>
<li>011 - Flash</li>
<li>100 - Flash Override</li>
<li>101 - CRITIC/ECP</li>
<li>110 - Internetwork Control</li>
<li>111 - Reta Kontrolo</li>
</ul>
</li>
<li>3 estas por normala prokrasto (0) aŭ malalta prokrasto (1)</li>
<li>peceto 4 estas por normala trairo (0) aŭ Alta trairo (1)</li>
<li>proksimume 5 estas por normala fidindeco (0) aŭ alta fidindeco (1)</li>
<li>Kiam RFC 791 estis skribita iomete 6 kaj 7 kie rezervite por estonta uzo</li>
</ul>
</li>
<li>Totala Length - La totala longo de la datengramo en bajtoj ĝis 65535 oktetoj. Tamen, sistemo povas akcepti minimumon de 567 oktetoj.</li>
<li>Identigo - Uzita en re-asemble fragmentigitaj datengramoj</li>
<li>Flagoj - uzitaj kun datengrama fragmentiĝo
<ul>
<li>0 estas rezervita kaj devas esti 0</li>
<li>1 se aro al 0 permesas datengramon esti malfortigita. Se metite al 1 la datengramo ne povas esti fragmentigita</li>
<li>2 Se aro al 0 indikis la lastan malfortigon. Se vi havas 1 pliajn fragmentojn</li>
</ul>
</li>
<li>Fragment Offset - Tells la sistemoj elfarantaj la datengraman malfortigon kie ĝi povas fragmentiĝi</li>
<li>Tempo por vivi - dediĉite kiom longa la datumgramo povas daŭri sur la reto. Se ĝi atingas 0 la datumgramon devas esti forĵetita</li>
<li>Protokolo - Indikas la venontan nivelprotokolon uzitan en la datenoj</li>
<li>Header Checksum - Validigas la datumgramon ĉe ĉiu punkto tra la reto</li>
<li>Fonto Adreso: 32 bitoj</li>
<li>Destination Address - 32 bitoj</li>
<li>Opcioj - Ekzistas multaj IPv4 opcioj kiuj povas aŭ eble ne estas uzitaj. Por kromaj detaloj bonvolu legi la plenan RFC specife paĝon 15-22</li>
<li>Ĉe la fino de la kapo, la datengramo estas remburita kun 0 ĝis ĝi finiĝas sur 32 peceto ligita</li>
</ul>
<h4>RFC resumo</h4>
<p>Ĉar kun tiu de ĉiu RFC tiu RFC postulas ke ĉiu indiafan kiu efektivigas la IP-datenojngram akordionon kun la normo tia ke ĉiu partio povas interagi kun la datengramo sur diversspecaj sistemoj. En sekcio 3 la IPv4 traktanta skemon estas diskutita en longo kiel estas la funkcioj resumitaj supre. Rilate al IPv4 tiu RFC difinas Class A, B, kaj C-retgrandecojn. Klaso A asignas 7 bitojn por reto kaj 24 bitoj por gastigantoj. Class B asignas 14 pecojn por reto kaj 16 bitoj por gastigantoj. Class C asignas 21 bitojn por reto kaj 8 bitoj por gastigantoj. Aldone al traktado de kabaloj la specifaj funkcioj de datengrama fragmentiĝo kaj re-asembleo estas diskutitaj en granda detalo ene de la RFC. Spektanta ke kelkaj opcioj povas aŭ eble ne estas inkluditaj kiam pakumo estas fragmentigita.</p>
<p>Rilatante reen al antaŭa statment pri efektivigado de la IP Datagram la RFC ankaŭ donas ekzemplojn pri kio devus esti prezentita al supraj tavolprotokoloj por konfiguracioelementoj por rapidigi pli facilan komunikadon kaj konfiguracion inter sistemoj. Tiuj elemeretoj estas la samaj elementoj uzitaj por konstrui la datengramon.</p>
