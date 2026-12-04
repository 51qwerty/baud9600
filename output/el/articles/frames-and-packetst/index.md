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

<h1>Πλαίσια Ethernet</h1>
<p>Τα Ethernet Frames κατοικούν στο στρώμα Data Link του μοντέλου OSI 7 Layer. Είναι το βασικό μπλοκ δικτύου των σύγχρονων δικτύων IP. Καθώς ένα σύστημα τραβάει τα δεδομένα από το φυσικό καλώδιο το πλαίσιο Ethernet είναι το πρώτο στρώμα που πρέπει να αφαιρεθεί ή να αποκεφαλιστεί πριν από την ανάγνωση των πληροφοριών.</p>
<h3>Πλαίσιο Ethernet</h3>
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
<h1>IPv4 και IPv6</h1>
<p>Τόσο το IPv4 όσο και το IPv6 κατοικούν στο επίπεδο δικτύου του μοντέλου OSI 7 Layer. Παρέχουν τη διεύθυνση για συστήματα επικοινωνίας εκτός του τοπικού υποδικτύου. Μόλις ένα σύστημα αποκεφαλίσει το πλαίσιο Ethernet το σύστημα αξιολογεί τις πληροφορίες IP που παρουσιάζονται. Η IPv4 δημιουργήθηκε το 1981 ως μέρος της IETF RFC 791, αλλά αναπτύχθηκε για πρώτη φορά στο<a href="https://www.iana.org/numbers">1983</a>. Ωστόσο, καθώς μεγάλωνε το διαδίκτυο έγινε προφανές ότι ο δημόσιος χώρος IPv4 θα κατανάλωνε πλήρως κάτι που ώθησε τη δημιουργία του IPv6. Ο χώρος διευθύνσεων IPv4 είχε επίσημα εξαντληθεί<a href="https://www.arin.net/resources/request/ipv4_countdown.html">24 Σεπτεμβρίου 2015.</a>Δεδομένου ότι αυτό το IPv6 είναι τώρα το μόνο που μπορεί να αγοραστεί από<a href="https://www.arin.net">ΑΡΙΝ</a>που είναι το Αμερικανικό Μητρώο Αριθμών Διαδικτύου.<a href="https://www.iana.org">ΙΑΝΑ</a>είναι ο παγκόσμιος οργανωτής του χώρου Internet Address και υπάρχουν άλλες περιοχές.</p>
<h3>Κεφαλίδα IPv4</h3>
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
<h3>Κεφαλίδα IPv6</h3>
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
<h1>Κεφαλίδα TCP</h1>
<p>Το TCP είναι ένα από το τελικό στρώμα εγκλωβισμού πριν εισέλθει στο λειτουργικό σύστημα. Οι εξυπηρετητές θα ακούσουν συνήθως σε μια συγκεκριμένη θύρα για να λειτουργήσει ένα πρωτόκολλο. Για παράδειγμα ένας μη κρυπτογραφημένος web server ακούει συνήθως στη θύρα 80 του TCP.</p>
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
<h1>Κεφαλίδα UDP</h1>
<p>Το UDP βρίσκεται στο ίδιο επίπεδο με το TCP κατά το ότι είναι επίσης ένα από τα τελικά στρώματα εγκλωβισμού πριν εισέλθει στο λειτουργικό σύστημα. Οι εξυπηρετητές θα ακούσουν συνήθως σε μια συγκεκριμένη θύρα για να λειτουργήσει ένα πρωτόκολλο. Για παράδειγμα, ένας εξυπηρετητής DHCP θα εμφανίζεται στη θύρα 67 και 68 του UDP για μια αίτηση DHCP.</p>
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
<h1>Κεφαλίδα ICMP</h1>
<p>Το ICMP βρίσκεται στο ίδιο επίπεδο με το TCP και το UDP αλλά χρησιμοποιείται για τον έλεγχο του δικτύου με το ARP και το ping.</p>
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
<h1>Κεφαλίδα IGMP</h1>
<p>Το IGMP βρίσκεται στο ίδιο επίπεδο με το TCP και το UDP και το ICMP αλλά χρησιμοποιείται για επικοινωνίες πολλαπλών εκπομπών. Ακολουθεί η κεφαλίδα IGMPv1</p>
<h3>Έκδοση κεφαλίδας IGMP 1</h3>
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
<h3>Έκδοση κεφαλίδας IGMP 2</h3>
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
<h1>Κεφαλίδα Ασφάλειας Πρωτοκόλλου Διαδικτύου (IPSEC)</h1>
<p>Το IPSEC είναι μια σουίτα πρωτοκόλλου ασφαλείας κατασκευασμένη για επικοινωνίες IP. Κάθε πακέτο είναι επικυρωμένο και κρυπτογραφημένο πριν από τη μετάδοση.</p>
<h3>Κεφαλίδα ταυτοποίησης IPSEC</h3>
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
<h3>Κεφαλίδα IPSEC ESP</h3>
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
<h1>Γενική κεφαλίδα εγκλωβισμού κύλισης (GRE)</h1>
<p>Η GRE είναι ένα πρωτόκολλο τομής που περικλείει άλλα δεδομένα. Μόλις τα δεδομένα εγκλωβιστούν η κυκλοφορία θα φαίνεται σε έναν τελικό χρήστη να είναι ένα σημείο προς σημείο σύνδεσης, ακόμα και αν μπορεί να υπάρχουν αρκετές δρομολογημένες συνδέσεις οι τραβέρσες σήραγγα. Μπορεί να είναι χρήσιμη η μεταφορά ενός τύπου δικτύου, όπως η guest traffic, σε ένα άλλο δίκτυο, όπως ένα εταιρικό δίκτυο, αν δεν απαιτείται κρυπτογράφηση.</p>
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
<h3>Γενική Κεφαλίδα Εντοπισμού Routing (GRE) - Εκτεταμένη</h3>
<p>Τον Σεπτέμβριο του 2000 το IETF στην RFC<a href="http://tools.ietf.org/html/rfc2890">2890</a>πρόσθεσε επεκτάσεις στην κεφαλίδα GRE.</p>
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
<h2>Μοντέλο στρώματος OSI 7</h2>
<h2>Όπως αναφέρεται στο άρθρο αυτό, το μοντέλο OSI 7 Layer περιλαμβάνεται ως εφαρμογή αναφοράς</h2>
<p>Παρουσίαση<br />
Συνεδρία<br />
Μεταφορές<br />
Δίκτυο<br />
Δεσμός δεδομένων<br />
Φυσικό</p>
