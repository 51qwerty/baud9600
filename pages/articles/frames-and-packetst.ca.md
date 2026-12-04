<!--
.. title: Frames & Packets
.. slug: frames-and-packetst
.. date: 2025-12-26 15:00:00 UTC
.. tags: networking, calculator, tool
.. category:
.. link:
.. description: Frames & Packets - Networking reference article
.. type: text
-->

<h1>Marcs &quot; ethernet &quot;</h1>
<p>El marc ethernet resideix a la capa d'enllaç de dades del model de la capa de l' OSM 7. Són el bloc base de xarxes IP modernes. Com un sistema treu les dades del cable físic el marc ethernet és la primera capa que s' ha d' eliminar o descaular abans de llegir la informació.</p>
<h3>Marc Ethernet</h3>
<table style="width:100%" border="1px solid black">
    <tr>
        <td class="text-center">8 Bytes</td>
        <td class="text-center">1 Byte</td> 
        <td class="text-center">6 Bytes</td>
        <td class="text-center">6 Bytes</td>
        <td class="text-center">4 Bytes</td>
        <td class="text-center">2 Bytes</td>
        <td class="text-center">9000 Bytes (Jumbo Frames)</td>
        <td class="text-center">4 Bytes</td>
    </tr>
    <tr>
        <td class="text-center">Preamble</td>
        <td class="text-center">SFD (Start Frame Delimeter)</td> 
        <td class="text-center">Destination Address</td>
        <td class="text-center">Source Address</td>
        <td class="text-center">VLAN TAG</td>
        <td class="text-center">Type / Length</td>
        <td class="text-center">DATA</td>
        <td class="text-center">Frame Check Sequence (CRC)</td>
    </tr>
</table>
<hr />
<h1>IPv4 i IPv6</h1>
<p>Ambdós IPv4 i IPv6 resideixen a la capa de xarxa del model OSM 7 capa. Proporcionen l'adreça als sistemes per comunicar-se fora de la subxarxa local. Una vegada un sistema ha desordenat el marc Ethernet que avalua la informació IP que es presenta. Svv4 va ser creat el 1981 com a part de la IETF RFC 791 però es va usar per primera vegada<a href="https://www.iana.org/numbers">1983</a>Tot i que Internet es va fer evident que l'espai d' IPv4 s'havia consumit completament i es va preguntar la creació de IPv6. L' espai d' adreça IPv4 ha estat expulsat oficialment<a href="https://www.arin.net/resources/request/ipv4_countdown.html">El 24 de setembre del 2015.</a>Com ara IPv6 és l'únic que es pot comprar de<a href="https://www.arin.net">ARIN</a>aquesta és la Registre americana dels números d'Internet.<a href="https://www.iana.org">ANA</a>és l' organitzador global de l' espai d' adreces d' Internet i hi ha altres regions.</p>
<h3>Capçalera IPv4</h3>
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
<h3>Capçalera IPv6</h3>
<table style="width:100%" border="1px solid black">
<tr>
    <td colspan="33" class="text-center">IPv6 Header (128 bits)</td>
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
    <td class="text-center" colspan="8">Traffic Class</td>
    <td class="text-center" colspan="20">Flow Label</td>
</tr>
<tr>
    <td class="text-center">4</td>
    <td class="text-center" colspan="16">Payload Length</td>
    <td class="text-center" colspan="8">Next Header</td>
    <td class="text-center" colspan="8">Hop Limit</td>
</tr>
<tr>
    <td class="text-center">8-20</td>
    <td class="text-center" colspan="32">Source Address</td>
</tr>
<tr>
    <td class="text-center">24 - 36</td>
    <td class="text-center" colspan="32">Destination Address</td>
</tr>
</table>
<h1>Capçalera TCP</h1>
<p>TCP és una de les capes d' encapçament final abans d' introduir el sistema operatiu. Els servidors normalment escoltaran en un port específic per a que funcioni un protocol. Per exemple, un servidor web sense encriptar normalment escolta el port TCP 80.</p>
<table style="width:100%" border="1px solid black">
<tr>
    <td colspan="33" class="text-center">TCP Header (60 Bytes)</td>
</tr>
<tr>
    <td class="text-center" colspan="1">Starting Byte</td>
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
    <td class="text-center" colspan="16">Source Port # (16 bits)</td>
    <td class="text-center" colspan="16">Destination Port # (16 bits)</td>
</tr>
<tr>
    <td class="text-center">4/td>
    <td class="text-center" colspan="32">Sequence Number (32 bits)</td>
</tr>
<tr>
    <td class="text-center">8</td>
    <td class="text-center" colspan="32">Acknowledgement Number (32 bits)</td>
</tr>
<tr>
    <td class="text-center">12</td>
    <td class="text-center" colspan="4">Header Length (4)</td>
    <td class="text-center" colspan="6">Reserved (6)</td>
    <td class="text-center" colspan="1">URG</td>
    <td class="text-center" colspan="1">ACK</td>
    <td class="text-center" colspan="1">PSH</td>
    <td class="text-center" colspan="1">RST</td>
    <td class="text-center" colspan="1">SYN</td>
    <td class="text-center" colspan="1">FIN</td>
    <td class="text-center" colspan="16">Window Size (16 bits)</td>
</tr>
<tr>
    <td class="text-center">16</td>
    <td class="text-center" colspan="16">TCP Checksum (16 bits)</td>
    <td class="text-center" colspan="16">Urgent Pointer (16 bit)</td>
</tr>
<tr>
    <td class="text-center">20</td>
    <td class="text-center" colspan="32">Options (if any, variable length, padded with 0's)</td>
</tr>
<tr>
    <td class="text-center">24</td>
    <td class="text-center" colspan="32">Actual Data Payload</td>
</tr>
</table>
<h1>Capçalera UDP</h1>
<p>UDP és al mateix nivell que TCP en què també una de les capes encapsulat abans d'entrar al sistema operatiu. Els servidors normalment escoltaran en un port específic per a que funcioni un protocol. Per exemple, un servidor DHCP llistarà al port UDP 67 i 68 per a una petició DHCP.</p>
<table style="width:100%" border="1px solid black">
<tr>
    <td colspan="33" class="text-center">UDP Header (8 Bytes)</td>
</tr>
<tr>
    <td class="text-center" colspan="1">Starting Byte</td>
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
    <td class="text-center" colspan="16">Source Port # (16 bits)</td>
    <td class="text-center" colspan="16">Destination Port # (16 bits)</td>
</tr>
<tr>
    <td class="text-center">4</td>
    <td class="text-center" colspan="16">Length (16 bits)</td>
    <td class="text-center" colspan="16">Checksum (16 bits)</td>
</tr>
</table>
<h1>Capçalera ICMP</h1>
<p>ICMP està al mateix nivell que TCP i UDP però s'utilitza per al control de xarxa amb ARP i ping.</p>
<table style="width:100%" border="1px solid black">
<tr>
    <td colspan="33" class="text-center">ICMP Header (8 Bytes)</td>
</tr>
<tr>
    <td class="text-center" colspan="1">Starting Byte</td>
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
    <td class="text-center" colspan="8">Type (8 bits)</td>
    <td class="text-center" colspan="8">Code (8 bits)</td>
    <td class="text-center" colspan="16">Checksum (16 bits)</td>
</tr>
<tr>
    <td class="text-center">4</td>
    <td class="text-center" colspan="32">Other Message Specific Information (32 bits)</td>
</tr>
</table>
<h1>Capçalera IGMP</h1>
<p>IGMP és al mateix nivell que TCP i UDP i ICMP, però s'utilitza per a comunicacions multidifusives. El següent és la capçalera IGMPv1</p>
<h3>Capçalera IGMP versió 1</h3>
<table style="width:100%" border="1px solid black">
<tr>
    <td colspan="33" class="text-center">IGMP Header Version1 (8 Bytes)</td>
</tr>
<tr>
    <td class="text-center" colspan="1">Starting Byte</td>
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
    <td class="text-center" colspan="4">Version (4 bits)</td>
    <td class="text-center" colspan="4">Type (4 bits)</td>
    <td class="text-center" colspan="8">Unused (8 bits)</td>
    <td class="text-center" colspan="16">Checksum (16 bits)</td>
</tr>
<tr>
    <td class="text-center">4</td>
    <td class="text-center" colspan="32">Group Address (32 bits)</td>
</tr>
</table>
<h3>Capçalera IGMP versió 2</h3>
<table style="width:100%" border="1px solid black">
<tr>
    <td colspan="33" class="text-center">IGMP Header Version2 (8 Bytes)</td>
</tr>
<tr>
    <td class="text-center" colspan="1">Starting Byte</td>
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
    <td class="text-center" colspan="8">Type (8 bits)</td>
    <td class="text-center" colspan="8">Max Response Time (8 bits)</td>
    <td class="text-center" colspan="16">Checksum (16 bits)</td>
</tr>
<tr>
    <td class="text-center">4</td>
    <td class="text-center" colspan="32">Group Address (32 bits)</td>
</tr>
</table>
<h1>Capçalera del protocol de seguretat d' Internet (IPSEC) Name</h1>
<p>IPSEC és un paquet de protocol de seguretat construït per a comunicacions IP. Cada paquet està autenticat i xifrat abans de la transmissió.</p>
<h3>Capçalera d' autenticació IPSEC</h3>
<table style="width:100%" border="1px solid black">
<tr>
    <td colspan="33" class="text-center">IPSEC Authentication Header(12 Bytes)</td>
</tr>
<tr>
    <td class="text-center" colspan="1">Starting Byte</td>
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
    <td class="text-center" colspan="8">Next Header (8 bits)</td>
    <td class="text-center" colspan="8">Payload Length (8 bits)</td>
    <td class="text-center" colspan="16">Reserved (16 bits)</td>
</tr>
<tr>
    <td class="text-center">4</td>
    <td class="text-center" colspan="32">Security Parameters Index (SPI) (32 bits)</td>
</tr>
<tr>
    <td class="text-center">8</td>
    <td class="text-center" colspan="32">Sequence Number (32 bits)</td>
</tr>
<tr>
    <td class="text-center">16</td>
    <td class="text-center" colspan="32">Integrity Check Value (ICV) (32 bits or more as required)</td>
</tr>
</table>
<h3>Capçalera IPSEC ESP</h3>
<table style="width:100%" border="1px solid black">
<tr>
    <td colspan="33" class="text-center">IPSEC Encapsulating Security Payload (ESP) Header</td>
</tr>
<tr>
    <td class="text-center" colspan="1">Starting Byte</td>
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
    <td class="text-center" colspan="32">Security Parameter Index (SPI) (32 bits)</td>
</tr>
<tr>
    <td class="text-center">4</td>
    <td class="text-center" colspan="32">Sequence Number (32 bits)</td>
</tr>
<tr>
    <td class="text-center">8</td>
    <td class="text-center" colspan="32">Payload Data (32 bits or more)</td>
</tr>
<tr>
    <td class="text-center">...</td>
    <td class="text-center" colspan="32">Padding (0 - 255 Bytes)</td>
</tr>
<tr>
    <td class="text-center">...</td>
    <td class="text-center" colspan="8">Padding Length (8 Bytes)</td>
    <td class="text-center" colspan="8">Next Header (8 Bytes)</td>
    <td class="text-center" colspan="16">Integrity Check Value (ICV) (4 bytes or more)</td>
</tr>
</table>
<h1>Capçalera genèric Routing E encapsulat (GRE)</h1>
<p>El GRE és un protocol de túnel que encapsulat altres dades. Una vegada que les dades siguin encapsulat el trànsit apareixerà un usuari final per a ser un punt d'enllaç encara que pugui haver- hi diverses connexions guiades el túnel. Pot ser útil transferir un tipus de xarxa, com tràfic d' invitats, sobre una altra xarxa, com ara una xarxa corporatiu, si no es requereix xifrat.</p>
<table style="width:100%" border="1px solid black">
    <tr>
        <td colspan="33" class="text-center">Generic Routing Encapsulation Header(16 Bytes)</td>
    </tr>
    <tr>
        <td class="text-center" colspan="1">Starting Byte</td>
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
        <td class="text-center" colspan="1">Checksum Present (1 bits)</td>
        <td class="text-center" colspan="12">Reserved (12 bits)</td>
        <td class="text-center" colspan="3">Version Number (3 bits)</td>
        <td class="text-center" colspan="16">Protocol Type (16 bits)</td>
    </tr>
    <tr>
        <td class="text-center">4</td>
        <td class="text-center" colspan="16">Checksum (optional) (16 bits)</td>
        <td class="text-center" colspan="16">Reserved (optional) (16 bits)</td>
    </tr>
</table>
<h3>Capçalera genèric Routing E encapsulat (GRE) ampliat</h3>
<p>En setembre de 2000 la IETF en RFC<a href="http://tools.ietf.org/html/rfc2890">2890</a>van afegir extensions a la capçalera GRE.</p>
<table style="width:100%" border="1px solid black">
    <tr>
        <td colspan="33" class="text-center">Generic Routing Encapsulation Header(32 Bytes)</td>
    </tr>
    <tr>
        <td class="text-center" colspan="1">Starting Byte</td>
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
        <td class="text-center" colspan="1">Checksum Present (1 bits)</td>
        <td class="text-center" colspan="1">Key Present (1 bits)</td>
        <td class="text-center" colspan="1">Sequence Number Present (1 bits)</td>
        <td class="text-center" colspan="10">Reserved (12 bits)</td>
        <td class="text-center" colspan="3">Version Number (3 bits)</td>
        <td class="text-center" colspan="16">Protocol Type (16 bits)</td>
    </tr>
    <tr>
        <td class="text-center">4</td>
        <td class="text-center" colspan="16">Checksum (optional) (16 bits)</td>
        <td class="text-center" colspan="16">Reserved (optional) (16 bits)</td>
    </tr>
    <tr>
        <td class="text-center">8</td>
        <td class="text-center" colspan="32">Key (optional) (32 bits)</td>
    </tr>
    <tr>
        <td class="text-center">12</td>
        <td class="text-center" colspan="32">Sequence Number (optional) (32 bits)</td>
    </tr>
</table>
<h2>Model de la capa SOI 7</h2>
<h2>Com aquest article fa referència al model de la capa de l' OSM 7</h2>
<p>Presentació<br />
Sessió<br />
Transport<br />
Xarxa<br />
Enllaç de dades<br />
Física</p>
