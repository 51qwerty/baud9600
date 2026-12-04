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

<h1>Frames Ethernet</h1>
<p>Frames Ethernet residem na camada de link de dados do modelo OSI 7. Eles são o bloco de rede base de redes IP modernas. Como um sistema tira os dados do fio físico, o Frame Ethernet é a primeira camada que deve ser removida ou decapitada antes de ler as informações.</p>
<h3>Frame Ethernet</h3>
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
<h1>IPv4 e IPv6</h1>
<p>Tanto IPv4 quanto IPv6 residem na camada de rede do modelo OSI 7. Fornecem o endereçamento dos sistemas para comunicar fora da sub-rede local. Uma vez que um sistema descapsulou o Frame Ethernet, o sistema avalia as informações de IP apresentadas. O IPv4 foi criado em 1981 como parte da IETF RFC 791 mas foi implantado pela primeira vez em<a href="https://www.iana.org/numbers">1983</a>No entanto, à medida que a internet crescia, tornou-se evidente que o espaço público IPv4 seria totalmente consumido, o que motivou a criação do IPv6. O espaço do endereço IPv4 foi oficialmente esgotado<a href="https://www.arin.net/resources/request/ipv4_countdown.html">24 de setembro de 2015.</a>Como tal, IPv6 é agora tudo o que pode ser comprado de<a href="https://www.arin.net">ARIN</a>que é o Registro Americano de Números de Internet.<a href="https://www.iana.org">IANA</a>é o organizador global do espaço de endereço de Internet e há outras regiões.</p>
<h3>Cabeçalho IPv4</h3>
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
<h3>Cabeçalho IPv6</h3>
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
<h1>Cabeçalho TCP</h1>
<p>TCP é uma das camadas finais de encapsulamento antes de entrar no sistema operacional. Os servidores normalmente ouvirão em uma porta específica para um protocolo funcionar. Por exemplo, um servidor web não criptografado normalmente escuta na porta TCP 80.</p>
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
<h1>Cabeçalho UDP</h1>
<p>O UDP está no mesmo nível que o TCP, na medida em que também é uma das camadas finais de encapsulamento antes de entrar no sistema operacional. Os servidores normalmente ouvirão em uma porta específica para um protocolo funcionar. Por exemplo, um servidor DHCP será listado na porta UDP 67 e 68 para uma solicitação DHCP.</p>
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
<h1>Cabeçalho ICMP</h1>
<p>ICMP está no mesmo nível que TCP e UDP, mas é usado para controle de rede com ARP e ping.</p>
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
<h1>Cabeçalho do IGMP</h1>
<p>IGMP está no mesmo nível que TCP e UDP e ICMP, mas é usado para comunicações multicast. O seguinte é o cabeçalho IGMPv1</p>
<h3>Cabeçalho IGMP Versão 1</h3>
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
<h3>Cabeçalho IGMP Versão 2</h3>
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
<h1>Cabeçalho de Segurança do Protocolo da Internet (IPSEC)</h1>
<p>O IPSEC é um conjunto de protocolos de segurança construído para comunicações IP. Cada pacote é autenticado e criptografado antes da transmissão.</p>
<h3>Cabeçalho de autenticação IPSEC</h3>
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
<h3>Cabeçalho IPSEC ESP</h3>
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
<h1>Cabeçalho Genérico de Encapsulamento de Roteamento (GRE)</h1>
<p>GRE é um protocolo de túnel que encapsula outros dados. Uma vez que os dados são encapsulados, o tráfego irá parecer para um usuário final para ser um ponto para apontar link, mesmo que possa haver várias conexões roteadas o túnel atravessa. Pode ser útil transferir um tipo de rede, como o tráfego de hóspedes, por outra rede, como uma rede corporativa, se a criptografia não for necessária.</p>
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
<h3>Cabeçalho Genérico de Encapsulamento de Roteamento (GRE) - Extended</h3>
<p>Em Setembro de 2000, o IETF na RFC<a href="http://tools.ietf.org/html/rfc2890">2890</a>adicionou extensões ao cabeçalho GRE.</p>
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
<h2>Modelo de camada OSI 7</h2>
<h2>Como este artigo faz referência ao modelo OSI 7 Layer está sendo incluído como uma aplicação de referência</h2>
<p>Apresentação<br />
Sessão<br />
Transportes<br />
Rede<br />
Ligação de Dados<br />
Física</p>
