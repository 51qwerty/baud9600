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

<p>RFC 791 je bila napisana leta 1981 za DARPA (Defense Advanced Research Projects Agency), ki jo je napisal Inštitut za informacijske vede Univerze Južne Kalifornije. Dokument je razdeljen na tri dele, Uvod, Pregled, in specifikacije. Čeprav imata uvod in pregled zelo dobre informacije, se bo ta povzetek osredotočil na specifikacije, vendar bo izpostavil nekaj oddelkov iz pregleda.</p>
<h4>Glava</h4>
<p>Kot je razvidno v članku okvirji in paketi na tej strani IP glava izgleda kot:</p>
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
<h4>Podrobnosti o glavi</h4>
<p>Kot lahko vidite datagram vsebuje več elementov. Funkcija za vsak element je:</p>
<ul>
<li>Različica - RFC 791 se posebej nanaša na različico 4</li>
<li>Dolžina glave interneta (IHL) - Obvešča sisteme za sprejem dolžine glave in kdaj se začnejo podatki</li>
<li>Vrsta storitve (TOS) - Ta 8-bitna vrednost se uporablja za kakovost storitve.
<ul>
<li>bit 0-2 so za Procedence
<ul>
<li>000 – rutina</li>
<li>001 - Prednost</li>
<li>010 – Takojšnja</li>
<li>011 - Flash</li>
<li>100 - Povoz bliskavice</li>
<li>101 – KRITIK/EKP</li>
<li>110 - Nadzor internetnega dela</li>
<li>111 - Nadzor omrežja</li>
</ul>
</li>
<li>bit 3 je za normalno zakasnitev (0) ali majhno zakasnitev (1)</li>
<li>bit 4 je za normalno pretok (0) ali visok pretok (1)</li>
<li>bit 5 je za normalno zanesljivost (0) ali visoko zanesljivost (1)</li>
<li>Ko je RFC 791 napisan bit 6 in 7, kjer je rezerviran za prihodnjo uporabo</li>
</ul>
</li>
<li>Skupna dolžina Je skupna dolžina datagrama v bajtih do 65535 oktetov. Vendar mora biti sistem sposoben sprejeti najmanj 567 oktetov.</li>
<li>Identifikacija – uporaba pri ponovnem sestavljanju razdrobljenih datagramov</li>
<li>Zastave - uporablja se z fragmentacijo podatkovnegagrama
<ul>
<li>bit 0 je rezerviran in mora biti 0</li>
<li>bit 1, če je nastavljen na 0, omogoča, da se datagram drobi. Če je nastavljeno na 1, datagram ne more biti razdrobljen</li>
<li>bit 2, če je nastavljen na 0, označuje zadnji fragement. Če je nastavljeno na 1 več fragmentov prihajajo</li>
</ul>
</li>
<li>Fragmentni odmik - pove sistem, ki izvaja datagram fragementation, kjer lahko fragmentira</li>
<li>Čas za življenje - Navedel, kako dolgo lahko datagram vztraja v omrežju. Če doseže 0, je treba datagram zavreči</li>
<li>Protokol - Označuje protokol naslednje ravni, ki se uporablja v podatkovnemgramu</li>
<li>Kontrolna vsota glave - validira datagram na vsaki točki preko omrežja</li>
<li>Naslov vira - 32 bitov</li>
<li>Namembni naslov - 32 bitov</li>
<li>Možnosti - Obstaja veliko možnosti IPv4, ki se lahko uporabijo ali ne. Za dodatne informacije preberite celoten RFC posebej strani 15 – 22</li>
<li>Na koncu glave je datagram podložen z 0's, dokler se ne konča na 32- bitni meji</li>
</ul>
<h4>Povzetek RFC</h4>
<p>Kot pri vseh RFC ta RFC zahteva, da se vsak individual, ki izvaja IP datagram, uskladi s standardom, tako da lahko katera koli stranka sodeluje s podatkovnimgramom o različnih sistemih. V oddelku 3 je shema IPv4 obravnavana po dolžini, kakor tudi zgoraj navedene funkcije. V zvezi z IPv4 ta RFC opredeljuje velikosti omrežij razredov A, B in C. Razred A dodeli 7 bitov za omrežje in 24 bitov za gostitelje. Razred B dodeli 14 bitov za omrežje in 16 bitov za gostitelje. Razred C dodeli 21 bitov za omrežje in 8 bitov za gostitelje. Poleg obravnavanja shem se v okviru RFC zelo podrobno razpravlja o posebnih funkcijah razdrobljenosti in ponovnega sestavljanja podatkovnih programov. Določanje, da se nekatere možnosti lahko vključijo, če je paket razdrobljen.</p>
<p>Ob sklicevanju na prejšnjo statistiko o izvajanju programa IP Datagram RFC navaja tudi primere o tem, kaj je treba predstaviti protokolom zgornjega sloja za konfiguracijske elemente, ki omogočajo lažjo komunikacijo in konfiguracijo med sistemi. Ti elemeniti so isti elementi, ki se uporabljajo za izdelavo datagrama.</p>
