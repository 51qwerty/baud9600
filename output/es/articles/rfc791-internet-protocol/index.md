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

<p>RFC 791 fue escrito en 1981 para DARPA (Defense Advanced Research Projects Agency) por la Universidad del Instituto de Ciencias de la Información del Sur de California. El documento se divide en tres secciones, Introducción, Resúmenes y Especificaciones. Aunque la Introducción y la Resúmenes tienen muy buena información este resumen se centrará en las especificaciones, pero destacará las pocas secciones de la sinopsis.</p>
<h4>Header</h4>
<p>Como se ve en el artículo Frames y Packets en este sitio, el encabezado IP parece:</p>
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
<h4>Detalles del encabezado</h4>
<p>Como puede ver el datagrama contiene varios elementos. La función de cada elemento es:</p>
<ul>
<li>Versión - RFC 791 se refiere específicamente a la versión 4</li>
<li>Longitud del encabezado de Internet (IHL) - Informa a los sistemas de reproducción de la longitud del encabezado y cuando los datos comienzan</li>
<li>Tipo de servicio (TOS) - Este valor de 8 bits se utiliza para la calidad del servicio.
<ul>
<li>bit 0-2 son para Precedencia
<ul>
<li>000 - Rutina</li>
<li>001 - Prioridad</li>
<li>010 - Inmediata</li>
<li>011 - Flash</li>
<li>100 - Flash Override</li>
<li>101 - CRITIC/ECP</li>
<li>110 - Control de Internet</li>
<li>111 - Control de redes</li>
</ul>
</li>
<li>bit 3 es para demora normal (0) o baja demora (1)</li>
<li>bit 4 es para el rendimiento normal (0) o High throughput (1)</li>
<li>bit 5 es para fiabilidad normal (0) o alta fiabilidad (1)</li>
<li>Cuando RFC 791 fue escrito bit 6 y 7 donde reservado para uso futuro</li>
</ul>
</li>
<li>Duración total - Es la longitud total del datagrama en bytes hasta 65535 octets. Sin embargo un sistema debe ser capaz de aceptar un mínimo de 567 octets.</li>
<li>Identificación - Se utiliza para reensamblar datagramas fragmentados</li>
<li>Banderas - utilizado con fragmentación de datagram
<ul>
<li>bit 0 está reservado y debe ser 0</li>
<li>bit 1 si se establece a 0 permite que un datagram se fragemente. Si se establece a 1 el datagrama no puede ser fragmentado</li>
<li>bit 2 si se establece a 0 indica el último fragement. Si se establece a 1 fragmentos más están llegando</li>
</ul>
</li>
<li>Fragment Offset - Indica los sistemas que ejecutan la fragementación de datagram donde se puede fragmentar</li>
<li>Tiempo para vivir - Indicado cuánto tiempo puede persistir el datagrama en la red. Si llega a 0 el datagrama debe ser descartado</li>
<li>Protocolo - Indica el próximo protocolo de nivel utilizado en el datagrama</li>
<li>Header Checksum - Valida el datagrama en cada punto a través de la red</li>
<li>Dirección de Fuente - 32 bits</li>
<li>Dirección de destino - 32 bits</li>
<li>Opciones - Hay muchas opciones IPv4 que pueden o no ser aplicadas. Para más detalles, lea la página completa RFC específicamente 15 - 22</li>
<li>Al final de la cabecera, el datagrama se acolcha con 0's hasta que termina en un límite de 32 bits</li>
</ul>
<h4>Resumen de RFC</h4>
<p>Al igual que con todos los RFC este RFC requiere que cualquier indivdual que implemente el datagram IP se ajuste a la norma tal que cualquier parte pueda interactuar con el datagram en diversos sistemas. En la sección 3, el esquema de abordaje IPv4 se examina en longitud, así como las funciones resumidas anteriormente. En relación con IPv4 este RFC define los tamaños de la red Clase A, B y C. Clase A asigna 7 bits para red y 24 bits para hosts. Clase B asigna 14 bits para red y 16 bits para hosts. Clase C asigna 21 bits para red y 8 bits para hosts. Además de abordar los esquemas, las funciones específicas de fragmentación y reasignación de datagramas se examinan con gran detalle dentro de la RFC. Especificar que algunas opciones pueden o no ser incluidas cuando se fragmenta un paquete.</p>
<p>Refiriéndose a una estadística anterior sobre la implementación del Datagram IP, el RFC también da ejemplos sobre lo que debe presentarse a protocolos de capa superior para que elementos de configuración puedan facilitar la comunicación y configuración entre sistemas. Estos elemenets son los mismos elementos utilizados para construir el datagrama.</p>
