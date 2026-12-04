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

<p>RFC 791 buvo parašyta 1981 už DARPA (Defence Advanced Research Projects Agency) Pietų Kalifornijos informacinių mokslų instituto universiteto. Dokumentas suskirstytas į tris dalis: Įvadas, apžvalga ir specifikacijos. Nors įvadas ir apžvalga turi labai gerą informaciją, šioje santraukoje dėmesys bus sutelktas į specifikacijas, bet bus išskirti keli skyriai iš apžvalgos.</p>
<h4>Antraštė</h4>
<p>Name</p>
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
<h4>Antraštės detalės</h4>
<p>Jūs galite pamatyti Datagram yra keletas elementų. kiekvieno elemento funkcija:</p>
<ul>
<li>Versija - RFC 791 konkrečiai nurodo 4 versiją</li>
<li>Internet Header Ilgis (IHL) - Informuoti gaunančias sistemas antraštės ilgis ir kai duomenys prasideda</li>
<li>Tarnybos tipas (TOS) - ši 8 bitų reikšmė naudojama paslaugos kokybei.
<ul>
<li>bit 0- - Precedence
<ul>
<li>000 - Rutina</li>
<li>001 - Prioritetas</li>
<li>070-080</li>
<li>011 - Flash</li>
<li>100 - Flash Override</li>
<li>101 - CRITIC / ECP</li>
<li>110 - Internetwork Control</li>
<li>111 - Tinklo kontrolė</li>
</ul>
</li>
<li>bit 3 yra Normalus vėlavimas (0) arba mažas vėlavimas (1)</li>
<li>bit 4 yra Normalus pralaidumas (0) arba didelis pralaidumas (1)</li>
<li>bit 5 yra Normalus patikimumas (0) arba didelis patikimumas (1)</li>
<li>RFC 791 buvo parašyta 6-7, kur rezervuota naudojimui ateityje</li>
</ul>
</li>
<li>Bendras ilgis: NAME OF TRANSLATORS sistemoje turi būti galimybė priimti ne mažiau kaip 567 oktetus.</li>
<li>Identifikacija - naudojama iš naujo surinkti fragmentuotas duomenų diagramas</li>
<li>Požymiai - naudojamas su Datagram fragmentacijos
<ul>
<li>bit 0 yra rezervuotas ir turi būti 0</li>
<li>bitų 1, jei nustatyti 0 leidžia datagram turi būti suskaidytas. @ info: whatsthis</li>
<li>bit 2, jei nustatyta 0 rodo paskutinį sutapimą. @ info: whatsthis</li>
</ul>
</li>
<li>Flagment Offset - Tapa sistemos, atliekančios Datagram fragmentacija, kur ji gali fragmentuoti</li>
<li>Laikas Live - Nurodyta, kiek laiko datagram gali tęstis tinkle. NAME OF TRANSLATORS</li>
<li>Protokolas - Rodo kito lygio protokolas naudojamas datagram</li>
<li>Header Checksum - tvirtina datagram kiekvieno taško per tinklą</li>
<li>Šaltinio adresas - 32 bitai</li>
<li>Paskirties adresas - 32 bitai</li>
<li>Parinktys - IPv4 variantų, kurie gali būti arba negali būti taikomi, yra daug. Detalesnė informacija pateikta išsamiame RFC puslapyje 15 - 22</li>
<li>Galų gale datagrama yra pridėta su 0 's, kol jis baigiasi 32 bitų Boundry</li>
</ul>
<h4>RFC santrauka</h4>
<p>RFC reikalauja, kad bet kuris indivdual, kuri įgyvendina IP Datagram suderinti su standartu, kad bet kuri šalis gali sąveikauti su įvairių sistemų Datagram. 3 skirsnyje IPv4 adresavimo schema, kaip ir pirmiau apibendrintos funkcijos, yra aptariama ilgai. IPv4 atžvilgiu RFC apibrėžia A, B ir C klasių tinklo dydžius. A klasei priskiriami 7 bitai tinklui ir 24 bitai mazgams. B klasė skirta 14 bitų tinklui ir 16 bitų mazgams. C klasė skirta 21 bitui tinklui ir 8 bitams mazgams. RFC ne tik nagrinėja schemas, bet ir išsamiai aptaria konkrečias Datagram fragmentacijos ir pakartotinio surinkimo funkcijas. Nurodant, kad kai kurios galimybės gali būti arba negali būti įtrauktos, kai paketas yra suskaidytas.</p>
<p>Grįžtant prie ankstesnio potvarkio dėl IP Datagram įgyvendinimo RFC taip pat pateikia pavyzdžių, kas turėtų būti pateikta viršutinio lygmens protokolų konfigūracijos elementų, siekiant palengvinti ryšį tarp sistemų ir konfigūracijos. Šie elementai yra tie patys elementai, naudojami statant Datagram.</p>
