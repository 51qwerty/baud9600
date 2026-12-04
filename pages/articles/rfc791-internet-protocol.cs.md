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

<p>RFC 791 byl napsán v roce 1981 pro DARPA (Defense Advanced Research Projects Agency) od Information Sciences Institute University of South California. Dokument je rozdělen do tří sekcí, Úvod, Přehled a Specifikace. I když úvod a přehled mají velmi dobré informace tento souhrn se zaměří na specifikace, ale zvýrazní další části z přehledu.</p>
<h4>Hlavička</h4>
<p>Jak je vidět v článku Frames a Packets na těchto stránkách hlavička IP vypadá takto:</p>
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
<h4>Podrobnosti o hlavičce</h4>
<p>Jak můžete vidět, datagram obsahuje několik prvků. Funkce pro každý prvek je:</p>
<ul>
<li>Verze - RFC 791 konkrétně odkazuje na verzi 4</li>
<li>Délka hlavičky Internetu (IHL) - Informuje přijímací systémy o délce hlavičky a kdy data začínají</li>
<li>Typ služby (TOS) - Tato 8 bitová hodnota se používá pro kvalitu služby.
<ul>
<li>bit 0-2 jsou pro přesnost
<ul>
<li>1000 - rutina</li>
<li>001 - Priorita</li>
<li>Ustanovení čl</li>
<li>011 - Flash</li>
<li>100 - Flash Override</li>
<li>101 - CRITIC / ECP</li>
<li>110 - Řízení mezi sítěmi</li>
<li>111 - Řízení sítě</li>
</ul>
</li>
<li>bit 3 je pro normální zpoždění (0) nebo nízké zpoždění (1)</li>
<li>bit 4 je pro normální propustnost (0) nebo vysokou propustnost (1)</li>
<li>bit 5 je pro normální spolehlivost (0) nebo vysokou spolehlivost (1)</li>
<li>Když RFC 791 byl napsán bit 6 a 7 kde vyhrazeno pro budoucí použití</li>
</ul>
</li>
<li>Celková délka - Je celková délka datagramu v bytech až 65535 oktů. Systém však musí být schopen akceptovat minimálně 567 oktů.</li>
<li>Identifikace - používá se při remontáži fragmentovaných datagramů</li>
<li>Vlajky - používané s fragmentací datagramu
<ul>
<li>bit 0 je vyhrazen a musí být 0</li>
<li>bit 1, pokud je nastaveno na 0, umožňuje, aby datagram byl fragmentován. Při nastavení na 1 nelze datagram roztříštit</li>
<li>bit 2, pokud je nastaveno na 0, indikuje poslední fragaci. Pokud je nastaveno na 1 další úlomky se blíží</li>
</ul>
</li>
<li>Fragment Offset - Označuje systémy provádějící fragmentaci datagramu, kde může fragovat</li>
<li>Čas žít - Indikuje, jak dlouho může datagram v síti přetrvávat. Pokud dosáhne 0, musí být datagram zlikvidován</li>
<li>Protokol - Označuje další level protokol použitý v datagramu</li>
<li>Záhlaví Checksum - Validuje datagram v každém bodě prostřednictvím sítě</li>
<li>Zdrojová adresa - 32 bitů</li>
<li>Adresa určení - 32 bitů</li>
<li>Možnosti - Existuje mnoho možností IPv4, které mohou nebo nemohou být použity. Další podrobnosti naleznete na stránce15 -22</li>
<li>Na konci záhlaví je datagram vypolstrovaný s 0, dokud neskončí na 32 bit skákání</li>
</ul>
<h4>Souhrn RFC</h4>
<p>Stejně jako u všech RFC tento RFC vyžaduje, aby každý indivdual, který implementuje IP datagram sladit se standardem tak, že každá strana může interagovat s datagram na různých systémech. V oddíle 3 je prodiskutováno schéma adresování IPv4, stejně jako výše uvedené funkce. Ve vztahu k IPv4 tato RFC definuje velikosti sítě třídy A, B a C. Třída A přiděluje 7 bitů pro síť a 24 bitů pro hostitele. Třída B přiděluje 14 bitů pro síť a 16 bitů pro hostitele. Třída C přiděluje 21 bitů pro síť a 8 bitů pro hostitele. Kromě řešení schémat jsou v rámci RFC podrobně projednávány specifické funkce fragmentace datagramu a remontáže. Upřesnění, že některé možnosti mohou nebo nemusí být zahrnuty, pokud je paket roztříštěný.</p>
<p>Refering zpět k předchozímu prohlášení o implementaci IP Datagramu RFC také uvádí příklady toho, co by mělo být předloženo do protokolů horní vrstvy pro konfigurační prvky, aby se usnadnila komunikace a konfigurace mezi systémy. Tyto elementy jsou stejné prvky používané pro konstrukci datagramu.</p>
