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

<p>RFC 791 on kirjutatud 1981. aastal DARPA (Defense Advanced Research Projects Agency) jaoks Lõuna-California Infoteaduste Instituudi poolt. Dokument on jagatud kolmeks osaks: sissejuhatus, ülevaade ja spetsifikatsioonid. Kuigi sissejuhatuses ja ülevaates on väga head teavet, keskendub see kokkuvõte spetsifikatsioonidele, kuid toob ülevaatest välja mõned jaotised.</p>
<h4>Päis</h4>
<p>Nagu näha selle saidi raamide ja pakettide artiklis, näeb IP-päis välja selline:</p>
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
<h4>Päise üksikasjad</h4>
<p>Nagu näete, sisaldab andmegramm mitmeid elemente. Iga elemendi funktsioon on:</p>
<ul>
<li>Versioon - RFC 791 viitab konkreetselt versioonile 4</li>
<li>Interneti päise pikkus (IHL) - teavitab vastuvõtusüsteeme päise pikkusest ja sellest, millal andmed algavad</li>
<li>Teenuse tüüp (TOS) - seda 8-bitist väärtust kasutatakse teenuse kvaliteedi jaoks.
<ul>
<li>bitt 0-2 on Precedence'i jaoks
<ul>
<li>000 - rutiinne</li>
<li>001 – prioriteet</li>
<li>010 - Kohene</li>
<li>011 - Välk</li>
<li>100 - Flash Override</li>
<li>101 – KRIITILINE/ECP</li>
<li>110 - Internetitöö kontroll</li>
<li>111 – võrgukontroll</li>
</ul>
</li>
<li>bit 3 on normaalne viivitus (0) või väike viivitus (1)</li>
<li>bit 4 on normaaljõudlusega (0) või suure jõudlusega (1)</li>
<li>bit 5 on normaalne töökindlus (0) või kõrge töökindlus (1)</li>
<li>Kui RFC 791 oli kirjutatud bitt 6 ja 7, kus reserveeritud tulevikus kasutamiseks</li>
</ul>
</li>
<li>Kogupikkus - Kas andmegrammi kogupikkus baitides on kuni 65535 okt. Siiski peab süsteem suutma vastu võtta vähemalt 567 oktetti.</li>
<li>Identifitseerimine – kasutatakse killustatud andmegrammide taaskoostamisel</li>
<li>Lipud - kasutatakse andmegrammi killustatusega
<ul>
<li>bit 0 on reserveeritud ja peab olema 0</li>
<li>bit 1, kui väärtus on 0, võimaldab andmegrammi killustada. 1 väärtuse korral ei saa andmegrammi killustada</li>
<li>bit 2, kui väärtuseks on seatud 0, näitab viimast murdu. Kui on määratud 1 fragmenti, siis tuleb veel</li>
</ul>
</li>
<li>Fragment Offset - ütleb süsteemidele, mis teostavad andmegrammi fragementi, kus see võib fragmenteerida</li>
<li>Aeg elada - näitab, kui kaua andmegramm võrgus püsib. Kui andmegramm jõuab 0-ni, tuleb see kustutada</li>
<li>Protokoll - näitab andmegrammis kasutatavat järgmise taseme protokolli</li>
<li>Päise kontrollsum - kontrollib andmegrammi igas võrgupunktis</li>
<li>Lähteaadress - 32 bitti</li>
<li>Sihtaadress - 32 bitti</li>
<li>Valikud - On palju IPv4 võimalusi, mida võib kasutada või mitte. Lisateabe saamiseks lugege kogu RFC-d, täpsemalt lk 15-22</li>
<li>Päise lõpus on andmegramm polsterdatud 0-ga, kuni see lõpeb 32-bitisel nööril</li>
</ul>
<h4>RFC kokkuvõte</h4>
<p>Nagu kõigi RFC-de puhul, nõuab ka see RFC, et iga individuaalne, mis rakendab IP-andmegrammi, vastaks standardile nii, et iga osapool saaks erinevate süsteemide andmegrammiga suhelda. Punktis 3 käsitletakse IPv4 adresseerimisskeemi pikalt, nagu ka eespool kokku võetud funktsioone. Seoses IPv4-ga määrab RFC A-, B- ja C-klassi võrgu suurused. A-klass eraldab 7 bitti võrgule ja 24 bitti hostidele. B-klass eraldab 14 bitti võrgule ja 16 bitti hostidele. C-klass eraldab võrgule 21 bitti ja hostidele 8 bitti. Lisaks skeemide käsitlemisele käsitletakse RFCs üksikasjalikult andmegrammide killustatuse ja uuesti kokkupanemise erifunktsioone. Määrab, et mõned valikud võivad olla kaasatud või mitte, kui pakett on killustatud.</p>
<p>Viidates varasemale statistikale IP-andmestiku rakendamise kohta, annab RFC ka näiteid selle kohta, mida tuleks konfiguratsioonielementide ülemise kihi protokollidele esitada, et hõlbustada süsteemidevahelist suhtlust ja konfiguratsiooni. Need elemenets on samad elemendid, mida kasutatakse andmegrammi koostamiseks.</p>
