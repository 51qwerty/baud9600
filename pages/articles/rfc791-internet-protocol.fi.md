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

<p>RFC 791 kirjoitti vuonna 1981 DARPA (Defense Advanced Research Projects Agency) Information Sciences Institute University of Southern California. Asiakirja on jaettu kolmeen osaan: Johdanto, yleiskatsaus ja eritelmät. Vaikka johdannossa ja yleiskatsauksessa on erittäin hyviä tietoja, tässä tiivistelmässä keskitytään eritelmiin, mutta siinä korostetaan yleiskatsauksen joitakin kohtia.</p>
<h4>Otsikko</h4>
<p>Kuten nähdään Frames ja Packets artikkeli tällä sivustolla IP-otsake näyttää:</p>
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
<h4>Otsikkotiedot</h4>
<p>Kuten näette, datagrammi sisältää useita elementtejä. Kunkin elementin tehtävä on:</p>
<ul>
<li>Versio - RFC 791 viittaa erityisesti versioon 4</li>
<li>Internet Header Length (IHL) - Informoi takaisin järjestelmiä pituus otsikko ja kun tiedot alkavat</li>
<li>Palvelutyyppi - Tätä 8 bitin arvoa käytetään palvelun laatuun.
<ul>
<li>bit 0-2 on Precedence
<ul>
<li>000 - Rutiini</li>
<li>001 - Painopiste</li>
<li>SCR:n täyttämiseksi hyväksyttävä oma varallisuus yhteensä</li>
<li>011 - Salama</li>
<li>100 - Salaman ohitus</li>
<li>101 - KRIITINEN/ECP</li>
<li>110 - Internet-ohjaus</li>
<li>111 - Verkkojen valvonta</li>
</ul>
</li>
<li>bitti 3 on normaali viive (0) tai pieni viive (1)</li>
<li>bitti 4 on normaali syöttö (0) tai korkea syöttö (1)</li>
<li>bitti 5 on normaali luotettavuus (0) tai korkea luotettavuus (1)</li>
<li>Kun RFC 791 oli kirjoitettu bittiä 6 ja 7 jossa varattiin tulevaa käyttöä varten</li>
</ul>
</li>
<li>Kokonaispituus - Onko datagrammin kokonaispituus tavuina enintään 65535 oktettia. Järjestelmän on kuitenkin voitava hyväksyä vähintään 567 oktettia.</li>
<li>Tunnistus - Käytetään sirpaleiden datagrammien kokoamisessa</li>
<li>Liput - käytetään datagrammien pirstaleisuuden kanssa
<ul>
<li>bitti 0 on varattu ja sen on oltava 0</li>
<li>bitti 1, jos asetettu nollaan, mahdollistaa datagrammin yhdistämisen. Jos asetus on 1, datagrammi ei voi olla hajanainen</li>
<li>bitti 2, jos asetettu nollaan, osoittaa viimeisen särötyksen. Jos yksikin sirpale on tulossa</li>
</ul>
</li>
<li>Fragment Offset - Kertoo datagrammifragementaatiota suorittavat järjestelmät, joissa se voi sirpaloitua</li>
<li>Aikaa elää - Tieto siitä, kuinka kauan datagrammi voi jatkua verkossa. Jos se saavuttaa 0, datagrammi on hävitettävä</li>
<li>Protokolla - Osoittaa seuraavan tason protokolla käytetään datagrammi</li>
<li>Otsikko Checksum - validoi datagrammin jokaisessa pisteessä verkon kautta</li>
<li>Lähdeosoite - 32 bittiä</li>
<li>Kohdeosoite - 32 bittiä</li>
<li>Vaihtoehdot On olemassa paljon IPv4 vaihtoehtoja, joita voidaan soveltaa tai ei sovelleta. Lisätietoja saa koko RFC erityisesti sivulta 15 - 22</li>
<li>Otsikon lopussa datagrammi on pehmustettu 0: lla, kunnes se päättyy 32 bitin rajapintaan</li>
</ul>
<h4>Yhteenveto</h4>
<p>Kuten kaikki RFC:t, tämä RFC edellyttää, että kaikki IP-datagrammin täytäntöönpanevat indivduaalit vastaavat standardia siten, että kaikki osapuolet voivat olla vuorovaikutuksessa erilaisten järjestelmien datagrammin kanssa. Luvussa 3 IPv4 käsitellään skeema käsitellään pituus samoin kuin edellä tiivistetyt toiminnot. IPv4:n osalta RFC määrittelee luokan A, B ja C verkkokoot. Luokka A jakaa 7 bittiä verkkoon ja 24 bittiä isäntille. Luokka B jakaa 14 bittiä verkkoon ja 16 bittiä isännille. Luokka C jakaa 21 bittiä verkkoon ja 8 bittiä isännille. Ohjelmien käsittelyn lisäksi RFC:ssä käsitellään yksityiskohtaisesti datagrammien hajanaisuuden ja uudelleen kokoamisen erityistehtäviä. Määritetään, että jotkin vaihtoehdot voivat olla mukana, jos paketti on pirstaleinen.</p>
<p>Kun viitataan aikaisempaan IP-datagrammin täytäntöönpanoa koskevaan kertomukseen, RFC antaa myös esimerkkejä siitä, mitä olisi esitettävä ylemmän tason protokollille konfiguraatioelementeille, jotta helpotettaisiin järjestelmien välistä viestintää ja konfiguraatiota. Nämä elemenetit ovat samoja elementtejä, joita käytetään datagrammin rakentamiseen.</p>
