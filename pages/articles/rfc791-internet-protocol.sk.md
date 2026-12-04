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

<p>RFC 791 bola napísaná v roku 1981 pre DARPA (Defense Advanced Research Projects Agency) od Information Sciences Institute University of Southern California. Dokument je rozdelený do troch častí, Úvod, Prehľad a Špecifikácie. Hoci úvod a prehľad majú veľmi dobré informácie, tento súhrn sa zameria na špecifikácie, ale z prehľadu zvýrazní niekoľko častí.</p>
<h4>Hlavička</h4>
<p>Ako je vidieť v článku Rámčeky a pakety na tejto stránke hlavička IP vyzerá ako:</p>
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
<h4>Detaily hlavičky</h4>
<p>Ako môžete vidieť datagram obsahuje niekoľko prvkov. Funkcia každého prvku je:</p>
<ul>
<li>Verzia - RFC 791 špecificky odkazuje na verziu 4</li>
<li>Dĺžka záhlavia internetu (IHL) - informuje o recidivujúcich systémoch dĺžku záhlavia a kedy sa dáta začínajú</li>
<li>Typ služby (TOS) - Táto 8 bitová hodnota sa používa pre kvalitu služby.
<ul>
<li>bit 0-2 sú pre Precedence
<ul>
<li>000 - rutina</li>
<li>001 - Priorita</li>
<li>010 - Okamžite</li>
<li>011 - Flash</li>
<li>100 - Flash Override</li>
<li>101 - CRITIC/ECP</li>
<li>110 - Internetwork Control</li>
<li>111 - Sieťové riadenie</li>
</ul>
</li>
<li>bit 3 je pre normálne oneskorenie (0) alebo nízke oneskorenie (1)</li>
<li>bit 4 je pre normálny výkon (0) alebo vysoký výkon (1)</li>
<li>bit 5 je pre normálnu spoľahlivosť (0) alebo vysokú spoľahlivosť (1)</li>
<li>Keď RFC 791 bol napísaný bit 6 a 7, kde rezervované pre budúce použitie</li>
</ul>
</li>
<li>Celková dĺžka Je celková dĺžka datagramu v bajtoch až 65535 oktetov. Systém však musí byť schopný akceptovať minimálne 567 oktov.</li>
<li>Identifikácia - používa sa pri premontovaní roztrieštených datagramov</li>
<li>Vlajky - používané s datagram fragmentáciou
<ul>
<li>bit 0 je rezervovaný a musí byť 0</li>
<li>bit 1 ak je nastavený na 0 umožňuje rozhnevať datagram. Ak je nastavený na 1 dátovýgram nemožno roztriešteť</li>
<li>bit 2 ak je nastavený na 0 udáva posledný rozruch. Ak je nastavený na 1 ďalšie fragmenty prichádzajú</li>
</ul>
</li>
<li>Fragment Offset - Prezrádza systémy vykonávajúce datagram fragmentácie, kde môže fragmentovať</li>
<li>Čas do života - uvedený ako dlho môže datagram pretrvávať v sieti. Ak dosiahne hodnotu 0, datagram sa musí zlikvidovať</li>
<li>Protokol - označuje protokol ďalšej úrovne použitý v datagrame</li>
<li>Kontrola hlavičky - potvrdzuje datagram v každom bode siete</li>
<li>Zdrojová adresa - 32 bitov</li>
<li>Cieľová adresa - 32 bitov</li>
<li>Možnosti - Existuje veľa možností IPv4, ktoré môžu, ale nemusia byť použité. Ďalšie podrobnosti si prečítajte v celom RFC konkrétne na strane 15 - 22</li>
<li>Na konci záhlavia je datagram čalúnený 0 až kým sa neskončí na 32 bitovom viazaní</li>
</ul>
<h4>Zhrnutie RFC</h4>
<p>Rovnako ako u všetkých RFC je tento RFC vyžaduje, aby akýkoľvek indivdual, ktorý vykonáva IP datagram zladiť so štandardom tak, že každá strana môže komunikovať s datagramom na rôznych systémoch. V oddiele 3 sa IPv4 zaoberá schéma je prerokovaná na dĺžku, ako sú funkcie zhrnuté vyššie. Vo vzťahu k IPv4 tento RFC definuje veľkosť siete triedy A, B a C. Trieda A prideľuje 7 bitov pre sieť a 24 bitov pre hostiteľov. Trieda B prideľuje 14 bitov pre sieť a 16 bitov pre hostiteľov. Trieda C prideľuje 21 bitov pre sieť a 8 bitov pre hostiteľov. Okrem riešenia systémov sa v rámci RFC podrobne rozoberajú aj osobitné funkcie fragmentácie a opätovného zostavenia dátovýchgramov. Uveďte, či niektoré možnosti môžu alebo nemusia byť zahrnuté v prípade fragmentácie balíčka.</p>
<p>Odvolávajúc sa na predchádzajúcu situáciu týkajúcu sa implementácie IP Datagramu RFC uvádza tiež príklady toho, čo by malo byť prezentované v protokoloch hornej vrstvy pre konfiguračné prvky s cieľom uľahčiť komunikáciu a konfiguráciu medzi systémami. Tieto elemenety sú rovnaké prvky používané na vytvorenie datagramu.</p>
