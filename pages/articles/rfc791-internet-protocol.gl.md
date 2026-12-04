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

<p>O RFC 791 foi escrito en 1981 para DARPA (Axencia de Proxectos de Investigación Avanzada en Defensa) polo Instituto de Ciencias da Información da Universidade do Sur de California. O documento divídese en tres seccións: Introdución, Visión xeral e especificacións. Aínda que a Introdución e Visión xeral teñen moi boa información, este resumo centrarase nas especificacións, pero destacará as seccións xerais.</p>
<h4>Cabeceira</h4>
<p>Como se ve no artigo Frames and Packets neste sitio a cabeceira IP parece:</p>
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
<h4>Detalles de cabeceira</h4>
<p>Como podedes ver, o conxunto contén varios elementos. A función de cada elemento é:</p>
<ul>
<li>RFC 791, versión 4</li>
<li>Lonxitude do encabezado de Internet (IHL) - Informa os sistemas de recepción da lonxitude do encabezado e cando os datos comezan</li>
<li>Tipo de servizo (TOS) - Este valor de 8 bits é usado para a calidade do servizo.
<ul>
<li>bit 0-2 para precedencia
<ul>
<li>000 - Rutina</li>
<li>001 Prioridade</li>
<li>010 - inmediata</li>
<li>011 - Flash</li>
<li>Baixar Flash Override</li>
<li>101 - CRITIC/ECP</li>
<li>110 - Control de Internet</li>
<li>111 Control de rede</li>
</ul>
</li>
<li>bit 3 é para demora normal (0) ou baixa demora (1)</li>
<li>bit 4 é para uso normal (0) ou superior rendemento (1)</li>
<li>bit 5 é para a fiabilidade normal (0) ou alta fiabilidade (1)</li>
<li>Cando o RFC 791 foi escrito bit 6 e 7 para uso futuro</li>
</ul>
</li>
<li>Duración total - É a lonxitude total do datagrama en bytes ata 65535 octets. Un sistema debe ser capaz de aceptar un mínimo de 567 octets.</li>
<li>Identificación - Usado para reasar datagramas fragmentados</li>
<li>Bandeiras usadas con fragmentación de datagramas
<ul>
<li>0 está reservado e debe ser 0</li>
<li>bit 1 se 0 permite que o datagrama sexa fragmentado. Se o datagrama 1 non pode ser fragmentado</li>
<li>bit 2 se 0 indica o último fragmento. Se aparece un fragmento máis</li>
</ul>
</li>
<li>Fragment Offset - Explica os sistemas que realizan a fragmentación de datagrama onde pode fragmentar</li>
<li>Tempo para vivir - Indica canto tempo pode persistir o datagrama na rede. Se chega a 0, o datagrama debe ser descartado</li>
<li>Protocolo: indica o protocolo de seguinte nivel utilizado no datagrama</li>
<li>Checksum - Valida o datagrama en cada punto a través da rede</li>
<li>Dirección: 32 bits</li>
<li>Dirección: 32 bits</li>
<li>Opcións - Hai moitas opcións de IPv4 que poden ou non ser implementadas. Para máis detalles, lea o RFC completo na páxina 15 - 22</li>
<li>Ao final da cabeceira, o datagrama está atado con 0 ata que remata cun límite de 32 bits</li>
</ul>
<h4>RFC Resumo</h4>
<p>Do mesmo xeito que todo RFC, este RFC require que calquera individual que implemente o datagrama IP aliñado co estándar de tal forma que calquera parte poida interactuar co datagrama en diferentes sistemas. Na sección 3 o esquema de enderezos IPv4 é discutido en lonxitude como son as funcións resumidas anteriormente. En relación co IPv4 este RFC define os tamaños de rede de clase A, B e C. Clase A asignan 7 bits para rede e 24 bits para hosts. Clase B: 14 bits para rede e 16 bits para hosts. Clase C: 21 bits para rede e 8 bits para hosts. Ademais de abordar os esquemas, as funcións específicas de fragmentación de datagramas e re-. son discutidos en gran detalle no RFC. Especificar que algunhas opcións poden ou non ser incluídas cando un paquete está fragmentado.</p>
<p>Referíndose a un estado anterior sobre a aplicación do Datagram IP, o RFC tamén ofrece exemplos sobre o que debe ser presentado aos protocolos de capa superior para os elementos de configuración para facilitar unha comunicación e configuración máis fácil entre sistemas. Estes elémenos son os mesmos elementos utilizados para construír o datagrama.</p>
