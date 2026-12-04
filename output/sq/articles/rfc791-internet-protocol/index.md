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

<p>RFC 791 u shkrua në vitin 1981 për DARPA (Agjencia e Projekteve Kërkimore të Përparuara Defense) nga Universiteti i Shkencave Informative të Kalifornisë Jugore. Dokumenti ndahet në tre seksione, hyrje, Mbivizim dhe specifikime. Megjithëse prezantimi dhe Overview kanë informacione shumë të mira kjo përmbledhje do të përqendrohet në specifikimet, por do të nxjerrë në pah seksionet e afewit nga përmbledhjet.</p>
<h4>Lexo</h4>
<p>Siç shihet në artikullin e frame dhe Pakets në këtë sit, titulli IP duket si:</p>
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
<h4>Detajet e kreut</h4>
<p>Siç mund ta shihni, programi i të dhënave përmban disa elemente. për është:</p>
<ul>
<li>Versioni - RFC 791 i referohet në mënyrë specifike versionit 4</li>
<li>Gjatësia e kreut të Internetit (IHL) - Informon sistemet e përtëritjes gjatësinë e titullit dhe kur fillon e dhëna</li>
<li>Lloji i shërbimit (TOS) - Kjo vlerë 8 bit është përdorur për cilësinë e shërbimit.
<ul>
<li>bit 0-2 janë për Precedencë
<ul>
<li>000 - Rutinë</li>
<li>001 - Prioritet</li>
<li>010 - E menjëhershme</li>
<li>011 - Flash</li>
<li>Mbishkruaj 100 - Flash</li>
<li>101 - CRITIC/ECP</li>
<li>Kontrolli 110 - Internet</li>
<li>Kontrolli i rrjetit 111</li>
</ul>
</li>
<li>është për poshtë</li>
<li>është për sipër sipër sipër sipër</li>
<li>është për</li>
<li>Kur RFC 791 u shkrua bit 6 dhe 7 ku u ruajt për përdorim të ardhshëm</li>
</ul>
</li>
<li>Gjatësia e përgjithshme - Është gjatësia totale e të dhënave në bytes deri në 65535 octets. Megjithatë një sistem duhet të jetë në gjendje të pranojë një minimum prej 567 oktetesh.</li>
<li>Identifikim i përdorur në të dhëna të fragmentuara</li>
<li>Flags - të përdorura me fragmentimin e të dhënave
<ul>
<li>është dhe 0</li>
<li>1 nëse vendoset në 0 lejon një program të dhënash të ndahet. Nëse vendosur në 1 programi nuk mund të shpërbëhet</li>
<li>2 nëse vendosur në 0 treguar fjalën e fundit. Nëse vendosur në 1 fragmente të tjera po vijnë</li>
</ul>
</li>
<li>Fragment Ofset - U tregon sistemeve që kryejnë intervalimin e të dhënave ku mund të shpërbëhet</li>
<li>Koha për të jetuar tregon sa gjatë mund të vazhdojë programi i të dhënave në rrjet. Nëse arrin 0 programi duhet hequr</li>
<li>Protokolli - përcakton protokollin e nivelit në vazhdim të përdorur në programin e të dhënave</li>
<li>Titull checksum - Vlefton programin e të dhënave në çdo pikë të rrjetit</li>
<li>Adresa Burimi - 32 pjesë</li>
<li>Adresa e destinuar - 32 pjesë</li>
<li>Mundësitë - Ka shumë opsione IPv4 që mund të zbatohen ose jo. Për hollësi shtesë ju lutemi lexoni të gjithë RFC - në në, faqe specifike 15 - 22</li>
<li>Në fund të titullit, programi i të dhënave është mbushur me 0 deri sa të përfundojë në një rreth 32</li>
</ul>
<h4>Përmbledhja RFC</h4>
<p>Si me gjithë RFC-në kjo RFC-ja kërkon që çdo indivdual që zbaton të dhënat IP të jetë në përputhje me standartin e tillë që çdo parti mund të ndërveprojë me të dhënat në sisteme të ndryshme. Në seksionin 3 është diskutuar me gjatësi skemat IPv4 siç janë përmbledhur më sipër. Në lidhje me IPv4 kjo RFC përcakton madhësinë e klasës A, B dhe C të rrjetit. Klasa A cakton 7 pjesë për rrjetin dhe 24 pjesë për mikpritësit. Klasa B cakton 14 pjesë për rrjetin dhe 16 pjesë për mikpritësit. Klasa C cakton 21 pjesë për rrjetin dhe 8 pjesë për mikpritësit. Përveç trajtimit të skemave funksionet specifike të fragmentimit të të dhënave dhe riformulimit janë diskutuar në detaje të mëdha brenda RFC. Duke përcaktuar se disa mundësi mund të përfshihen ose mund të mos përfshihen kur bëhet copë - copë një pako.</p>
<p>Referimi prapa në një statment të mëparshëm në lidhje me zbatimin e IP Datagram RFC jep gjithashtu shembuj rreth asaj se çfarë duhet paraqitur në protokollet e nivelit të lartë për elementët e konfigurimit për të ruajtur një komunikim më të lehtë dhe konfigurimin midis sistemeve. Këto elemine janë të njëjtat elemente që përdoren për të ndërtuar programin e të dhënave.</p>
