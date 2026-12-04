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

<h1>Cadres Ethernet</h1>
<p>Les cadres Ethernet résident à la couche Data Link du modèle OSI 7 Layer. Ils constituent le bloc réseau de base des réseaux IP modernes. Comme un système retire les données du fil physique, le cadre Ethernet est la première couche qui doit être enlevée ou décapité avant de lire l'information.</p>
<h3>Cadre Ethernet</h3>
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
<h1>IPv4 et IPv6</h1>
<p>IPv4 et IPv6 résident à la couche réseau du modèle OSI 7 Layer. Ils permettent aux systèmes de communiquer en dehors du sous-réseau local. Une fois qu'un système a décapité le cadre Ethernet, le système évalue les informations IP présentées. IPv4 a été créé en 1981 dans le cadre de l'IETF RFC 791 mais a été déployé pour la première fois en<a href="https://www.iana.org/numbers">1983</a>. Cependant, à mesure que l'Internet s'est développé, il est devenu évident que l'espace public IPv4 serait pleinement consommé, ce qui a entraîné la création d'IPv6. L'espace d'adresse IPv4 a été officiellement épuisé sur<a href="https://www.arin.net/resources/request/ipv4_countdown.html">24 septembre 2015.</a>Comme tel IPv6 est maintenant tout ce qui peut être acheté de<a href="https://www.arin.net">ARIN</a>qui est le Registre américain des numéros Internet.<a href="https://www.iana.org">IANA</a>est l'organisateur mondial de l'espace d'adresse Internet et il y a d'autres régions.</p>
<h3>En-tête IPv4</h3>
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
<h3>En-tête IPv6</h3>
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
<h1>En-tête TCP</h1>
<p>TCP est l'une des couches d'encapsulation finales avant d'entrer dans le système d'exploitation. Les serveurs écoutent généralement sur un port spécifique pour qu'un protocole fonctionne. Par exemple, un serveur Web non chiffré écoute habituellement le port TCP 80.</p>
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
<h1>En-tête UDP</h1>
<p>UDP est au même niveau que TCP en ce sens qu'il est également l'une des couches d'encapsulation finales avant d'entrer dans le système d'exploitation. Les serveurs écoutent généralement sur un port spécifique pour qu'un protocole fonctionne. Par exemple, un serveur DHCP sera listé sur les ports UDP 67 et 68 pour une requête DHCP.</p>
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
<h1>En-tête ICMP</h1>
<p>ICMP est au même niveau que TCP et UDP mais est utilisé pour le contrôle réseau avec ARP et ping.</p>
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
<h1>En-tête de l'IGMP</h1>
<p>IGMP est au même niveau que TCP et UDP et ICMP mais est utilisé pour les communications multicast. Ce qui suit est l'en-tête IGMPv1</p>
<h3>En-tête IGMP Version 1</h3>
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
<h3>En-tête IGMP Version 2</h3>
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
<h1>En-tête de la sécurité du protocole Internet (IPSEC)</h1>
<p>IPSEC est une suite de protocole de sécurité construite pour les communications IP. Chaque paquet est authentifié et chiffré avant la transmission.</p>
<h3>En-tête d'authentification IPSEC</h3>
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
<h3>En-tête ESP IPSEC</h3>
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
<h1>En-tête générique d'encapsulation de routage (GRE)</h1>
<p>Le GRE est un protocole de tunnel qui encapsule d'autres données. Une fois les données encapsulées, le trafic apparaîtra à un utilisateur final pour être un lien point à point, même s'il peut y avoir plusieurs liaisons routées que le tunnel traverse. Il peut être utile de transférer un type de réseau, comme le trafic invité, sur un autre réseau, comme un réseau d'entreprise, si le chiffrement n'est pas nécessaire.</p>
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
<h3>En-tête générique d'encapsulation (GRE) - Étendu</h3>
<p>En septembre 2000, l'IETF en RFC<a href="http://tools.ietf.org/html/rfc2890">2890</a>ajout d'extensions à l'en-tête GRE.</p>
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
<h2>Modèle de calque OSI 7</h2>
<h2>Étant donné que cet article renvoie le modèle OSI 7 Layer, il est inclus comme application de référence</h2>
<p>Présentation<br />
Séance<br />
Transports<br />
Réseau<br />
Lien de données<br />
Physique</p>
