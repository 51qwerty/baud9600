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

<p>El RFC 791 va ser escrit el 1981 per DARPA (Agència avançada de Projectes de recerca) per la Universitat d'Institut de Ciències d'Informació del Sud de Califòrnia. El document està trencat en tres seccions, Introducció, Vista general i Especificacions. Tot i que la introducció i la vista general tenen molt bona informació aquest resum centrarà en les especificacions, però ressaltarà les seccions afew de la vista general.</p>
<h4>Capçalera</h4>
<p>Com l'article dels marcs i paquets d'aquest lloc sembla:</p>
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
<h4>Detalls de la capçalera</h4>
<p>Com podeu veure el datagram conté diversos elements. La funció per a cada element és:</p>
<ul>
<li>Versió - RFC 791 específicament es refereix a la versió 4</li>
<li>Longitud de la capçalera d' Internet (IHL) - Informa dels sistemes reincieving la longitud de la capçalera i quan les dades comencen</li>
<li>Tipus de servei (TOS) - Aquest valor de 8 bits s' usa per a qualitat del servei.
<ul>
<li>bit 0-2 són per Precència
<ul>
<li>000 - Routine</li>
<li>0000 - Prioritat</li>
<li>010 - Immediat</li>
<li>011 - Flaix</li>
<li>100 - El flaix sobreescriu</li>
<li>101 - CRIIC/ECCP</li>
<li>110 - Control de treball d' Internet</li>
<li>111 - Control de xarxa</li>
</ul>
</li>
<li>bit 3 és per retard normal (0) o un retard baix (1)</li>
<li>bit 4 és per a normal a través de rendiment (0) o High a travésput (1)</li>
<li>bit 5 és per fiabilitat normal (0) o alta fiabilitat (1)</li>
<li>Quan el RFC 791 va ser escrit una mica 6 i 7 on es va reservar per a ús futur</li>
</ul>
</li>
<li>Longitud total - És la longitud total de les dadesgrames en bytes fins a 6535ocets. Tanmateix, un sistema ha de ser capaç d'acceptar un mínim de 567octs.</li>
<li>Identificació - usada en dades fragmentades</li>
<li>Indicadors - usada amb fragmentació de dadesgram
<ul>
<li>bit 0 està reservat i ha de ser 0</li>
<li>bit 1 si s' estableix a 0 permet que es frageitzi una datagrama. Si s' estableix a 1 el programa de dades no es pot fragmentar</li>
<li>una mica 2 si s' estableix a 0 indica l' últim enfrontament. Si està establerta a 1 fragments més s'acosten</li>
</ul>
</li>
<li>Desplaçament del fragment - diu que els sistemes exerceixen la fracció de dadesgrama on es pot fragmentar</li>
<li>Temps per viure - Indica quant de temps pot persisteixen les dades a la xarxa. Si arriba a 0 s' ha de descartar el programa de dades</li>
<li>Protocol - Indica el següent protocol de nivell usat en el datagram</li>
<li>Suma de verificació de capçalera - Valida les dadesgrames a cada punt de la xarxa</li>
<li>Adreça d' origen - 32 bits</li>
<li>Adreça de destí - 32 bits</li>
<li>Opcions - Hi ha moltes opcions IPv4 que poden o no ser aplicades. Per als detalls addicionals, llegiu la pàgina RFC completa específicament 15 - 22</li>
<li>Al final de la capçalera, el datagrama s' indexa amb 0's fins que acabi amb una mica de 32 límits</li>
</ul>
<h4>Resum RFC</h4>
<p>Com amb tots els RFC aquest RFC requereix que qualsevol individual que implementa les dades IPgramal amb l'estàndard de manera que qualsevol partit pugui interactuar amb les dadesgrames en sistemes diversos. A la secció 3 es tractarà l' esquema IPv4 amb longitud tal i com es resumeixen les funcions anteriorment. En relació amb IPv4 aquest RFC defineix la classe A, B i les mides de xarxa C. La classe A assigna 7 bits per xarxa i 24 bits per a màquines. La classe B assigna 14 bits per xarxa i 16 bits per a màquines. La classe C assigna 21 bits per xarxa i 8 bits per a màquines. A més d'atacar esquemes, les funcions específiques de la fragmentació de dadesgrama i es tracten de manera molt detall dins del RFC. Especificar que algunes opcions poden o no ser incloses quan es fragmenta un paquet.</p>
<p>En referència a un estat d' execució anterior sobre l'aplicació de l'IP Datagram el RFC també ofereix exemples sobre el que s' ha de presentar als protocols de la capa superior per als elements de configuració per tal de realitzar una comunicació més senzilla i configuració entre sistemes. Aquests alemenats són els mateixos elements usats per construir el datagram.</p>
