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

<p>RFC 791 1981ean idatzi zuen DARPArentzat (Defense Advanced Research Projects Agency) Kaliforniako Hegoaldeko Informazio Zientzietako Institutuak. Dokumentua hiru ataletan banatzen da: Sarrera, Aurkezpen eta Zehaztapenak. Sarrerak eta Aurkezpenak oso informazio ona duten arren, laburpen honek zehaztapenetan zentratuko du, baina ikuspegi orokorretik hainbat atal nabarmenduko ditu.</p>
<h4>Goiburua</h4>
<p>Web gune honetako Frames eta Packets-en artikuluan ikusten denez, IP goiburua honelakoa da:</p>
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
<h4>Goiburuaren xehetasunak</h4>
<p>Datu-gramak hainbat elementu ditu. Elementu bakoitzaren funtzioa hau da:</p>
<ul>
<li>Bertsioa - RFC 791 zehazki 4. bertsioari dagokio</li>
<li>Interneteko goiburuaren luzera (IHL) - Atzeratutako sistemek goiburuaren luzera eta datuak hasten direnean informatzen dute</li>
<li>Zerbitzu mota (TOS) - 8 biteko balio hau zerbitzuaren kalitatean erabiltzen da.
<ul>
<li>0-2 bitak lehentasuna du
<ul>
<li>000 - Routine</li>
<li>001 - Lehentasuna</li>
<li>010 - Berehalakoa</li>
<li>011 - Flash</li>
<li>100 - Flash Override</li>
<li>101 - CRITIC/ECP</li>
<li>110 - Interneteko kontrola</li>
<li>111 - Sareko kontrola</li>
</ul>
</li>
<li>bit 3 atzerapen normala da (0) edo atzerapen baxua (1)</li>
<li>biteko 4a irteera normala (0) edo irteera handia (1)</li>
<li>bit 5 fidagarritasun normala da (0) edo fidagarritasun handia (1)</li>
<li>RFC 791 6. eta 7. bitak idatzi zirenean, etorkizuneko erabilerarako gordeak</li>
</ul>
</li>
<li>Luzera guztira - Datagramaren luzera guztira 65535 zortzitetara artekoa da. Hala ere, sistema batek gutxienez 567 oktets onartu behar ditu.</li>
<li>Identifikazioa - Datu-grama zatikatuen antzera erabiltzen da</li>
<li>Banderak - datagramaren zatiketarekin erabiltzen direnak
<ul>
<li>0 bita erreserbatuta dago eta 0 izan behar du</li>
<li>bit 1 0 ezartzen bada, datu-grama bat fragementa daiteke. 1 ezartzen bada, ezin da datagrama zatitu</li>
<li>0 balioak azken fragementa adierazten du. Beste zati bat gelditzen bada</li>
</ul>
</li>
<li>Fragment Offset - Datu-gramaren fragementazioa egiten duten sistemak esaten ditu non zati daitekeen</li>
<li>Bizitzeko ordua - datagramak sarean zenbat iraun dezakeen adierazten du. 0ra iristen bada, datagrama baztertu egin behar da</li>
<li>Protokoloa - Datagramean erabiltzen den hurrengo mailako protokoloa adierazten du</li>
<li>Goiburuko kontrol-batura: puntu bakoitzean datagrama balioztatzen du sarearen bidez</li>
<li>Iturburuko helbidea - 32 bit</li>
<li>Helburuko helbidea - 32 bit</li>
<li>Aukerak - IPv4 aukera asko daude, aplika daitezkeenak edo ez. Xehetasun gehiago nahi izanez gero, irakurri RFC osoa, zehazki 15-22 orrialdea</li>
<li>Goiburuaren amaieran, datagrama 0z josia dago 32 biteko mugan amaitu arte</li>
</ul>
<h4>RFC laburpena</h4>
<p>RFC guztiak bezala, RFC honek eskatzen du IP datu-grama estandarrarekin lerrokatzen duen edozein indivdual, edozeinek sistema ezberdinetako datagramarekin elkarreragin dezan. 3. atalean, IPv4 helbideratzeko eskemak luzeraz eztabaidatzen dira, goian laburtutako funtzioak bezala. IPv4ri dagokionez, RFC honek A, B eta C klaseko sareak definitzen ditu. A Klaseak 7 bit ematen ditu sarerako eta 24 bit ostalarientzako. B klaseak 14 bit ematen ditu sarean eta 16 bit ostalarientzat. C klaseak 21 bit ematen ditu sarerako eta 8 bit ostalarientzako. Eskemak aztertzeaz gain, datugramen zatiketaren eta berraztertzearen funtzio espezifikoak zehatz-mehatz eztabaidatzen dira RFC-en barruan. Pakete bat zatitzean aukera batzuk sar daitezkeen ala ez zehaztea.</p>
<p>IP Datagramaren inplementazioari buruzko aurreko estatistiketara itzuliz, RFC-ak adibide batzuk ematen ditu goiko geruzako protokoloei zer aurkeztu behar zaien konfigurazio-elementuei, sistemen arteko komunikazio eta konfigurazio errazago bati aurre egiteko. Elemeneto hauek datagrama eraikitzeko erabiltzen diren elementu berberak dira.</p>
