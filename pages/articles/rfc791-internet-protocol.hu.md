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

<p>RFC 791 írta 1981-ben DARPA (Defense Advanced Research Projects Agency) az Information Sciences Institute University of Southern California. A dokumentum három részre bontható: Bevezetés, áttekintés és előírások. Bár a bevezetés és áttekintés nagyon jó információkkal rendelkezik, ez az összefoglaló a specifikációkra összpontosít majd, de az áttekintés néhány szakaszát kiemeli.</p>
<h4>Fejléc</h4>
<p>Amint a Frames and Packets cikk ezen az oldalon úgy néz ki, mint:</p>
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
<h4>A fejléc adatai</h4>
<p>Mint látható, az adatagram tartalmaz több elemet. Az egyes elemek funkciója:</p>
<ul>
<li>Verzió - RFC 791 kifejezetten utal verzió 4</li>
<li>Internetfejléc hossza (IHL) - Tájékoztatja a visszaszerző rendszereket a fejléc hosszáról, és amikor az adatok elkezdődnek</li>
<li>A szolgáltatás típusa (TOS) - Ezt a 8 bites értéket használják a szolgáltatás minőségéhez.
<ul>
<li>0- 2-es bit a precedenciára
<ul>
<li>1000 - Rutin</li>
<li>001 - Prioritás</li>
<li>010 - Azonnali</li>
<li>011 - Villám</li>
<li>100 - Flash felülírás</li>
<li>101 - KRITIC / ECP</li>
<li>110 - Internetes irányítás</li>
<li>111 - Hálózatirányítás</li>
</ul>
</li>
<li>3. bit a normál késésre (0) vagy alacsony késésre (1)</li>
<li>4. bit a normál (0) vagy nagy (1) áthaladáshoz</li>
<li>bit 5 a normál megbízhatóság (0) vagy a nagy megbízhatóság (1)</li>
<li>Amikor RFC 791 írták bit 6 és 7, ahol fenntartották a jövőbeni használatra</li>
</ul>
</li>
<li>Teljes hossz - A teljes hossza a datagram bájt akár 65535 oktets. A rendszernek azonban el kell tudnia fogadni legalább 567 oktát.</li>
<li>Azonosítás</li>
<li>Zászlók - használt adatagram töredezettség
<ul>
<li>bit 0 van fenntartva, és kell lennie 0</li>
<li>bit 1, ha be van állítva 0 lehetővé teszi, hogy egy datagram illatos. Ha be van állítva 1-re, az adatagram nem törhet szét</li>
<li>bit 2, ha be van állítva 0 jelzi az utolsó fragement. Ha be van állítva, még 1 szilánk jön</li>
</ul>
</li>
<li>Törött Offset - Megjeleníti az adatagram fragmentációt végző rendszereket, ahol töredezheti</li>
<li>Time to Live - Azt jelzi, hogy mennyi ideig tud az adatagram maradni a hálózaton. Ha eléri a 0-t, az adatagramot ki kell dobni</li>
<li>Protocol - Jelzi a következő szintű protokoll használt az adatagram</li>
<li>Fejléc Checksum - Az adatagram értékelése minden ponton a hálózaton keresztül</li>
<li>Forráscím - 32 bit</li>
<li>Rendeltetési cím - 32 bit</li>
<li>Opciók - Sok IPv4 opció van, amit lehet vagy nem lehet alkalmazni. További részletekért kérjük, olvassa el a teljes RFC külön oldal 15 - 22</li>
<li>A fejléc végén az adatagram 0-val van kipárnázva, amíg egy 32 bites dobásra nem ér véget</li>
</ul>
<h4>RFC-összefoglaló</h4>
<p>Mint minden RFC ez RFC megköveteli, hogy minden individual, amely végrehajtja az IP adatagram igazodik a szabvány, hogy bármely fél kölcsönhatásba léphet az adatagram különböző rendszerek. A 3. szakaszban az IPv4 címséma hosszirányban kerül megvitatásra, csakúgy, mint a fent összegzett funkciók. Az IPv4 tekintetében ez az RFC határozza meg az A, B és C osztályú hálózati méreteket. Az A osztály 7 bitet ad a hálózatnak és 24 bitet a házigazdáknak. A B osztály 14 bitet oszt a hálózathoz és 16 bitet a házigazdákhoz. A C osztály 21 bit-et ad a hálózathoz és 8 bit-et a házigazdákhoz. A rendszerek kezelése mellett az adatagram töredezettségének és újraösszeszerelésének sajátos funkcióit is részletesen tárgyalják az RFC-n belül. Annak meghatározása, hogy egyes opciók a csomag széttöredezettsége esetén szerepelhetnek-e vagy sem.</p>
<p>Az IP Datagram végrehajtásáról szóló korábbi nyilatkozathoz visszatérve az RFC példákat is ad arra vonatkozóan, hogy mit kell bemutatni a felső szintű protokolloknak a konfigurációs elemekhez, hogy a rendszerek közötti kommunikáció és konfiguráció könnyebb legyen. Ezek az elemek ugyanazok az elemek, amelyeket az adatagram létrehozásához használnak.</p>
