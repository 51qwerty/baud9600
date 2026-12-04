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

<p>RFC 791 γράφτηκε το 1981 για το DARPA (Defense Advanced Research Projects Agency) από το Ινστιτούτο Επιστημών της Πληροφορίας Πανεπιστήμιο της Νότιας Καλιφόρνια. Το έγγραφο είναι σπασμένο σε τρία τμήματα, Εισαγωγή, Επισκόπηση, και Προδιαγραφές. Αν και η Εισαγωγή και Επισκόπηση έχουν πολύ καλές πληροφορίες αυτή η περίληψη θα επικεντρωθεί στις προδιαγραφές, αλλά θα τονίσει μερικά τμήματα από την επισκόπηση.</p>
<h4>Κεφαλίδα</h4>
<p>Όπως φαίνεται στο άρθρο Frames and Packets σε αυτό το site η κεφαλίδα IP μοιάζει με:</p>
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
<h4>Λεπτομέρειες κεφαλίδας</h4>
<p>Όπως μπορείτε να δείτε το datagram περιέχει αρκετά στοιχεία. Η συνάρτηση για κάθε στοιχείο είναι:</p>
<ul>
<li>Έκδοση - RFC 791 αναφέρεται συγκεκριμένα στην έκδοση 4</li>
<li>Internet Header Μήκος (IHL) - Πληροφορεί τα συστήματα ανάκτησης το μήκος της κεφαλίδας και όταν τα δεδομένα αρχίζουν</li>
<li>Τύπος υπηρεσίας (TOS) - Αυτή η τιμή 8 bit χρησιμοποιείται για την ποιότητα της υπηρεσίας.
<ul>
<li>bit 0-2 είναι για Precedence
<ul>
<li>000 - Ρουτίνα</li>
<li>001 - Προτεραιότητα</li>
<li>010 - Άμεση</li>
<li>011 - Φλας</li>
<li>100 - Παράκαμψη Φλας</li>
<li>101 - ΚΡΙΤΙΚΗ/ΕΚΠ</li>
<li>110 - Έλεγχος εργασιών στο Διαδίκτυο</li>
<li>111 - Έλεγχος δικτύου</li>
</ul>
</li>
<li>bit 3 είναι για κανονική καθυστέρηση (0) ή χαμηλή καθυστέρηση (1)</li>
<li>bit 4 είναι για την κανονική είσοδο (0) ή υψηλή απόδοση (1)</li>
<li>bit 5 είναι για κανονική αξιοπιστία (0) ή υψηλή αξιοπιστία (1)</li>
<li>Όταν RFC 791 γράφτηκε bit 6 και 7 όπου αποθεματικό για μελλοντική χρήση</li>
</ul>
</li>
<li>Συνολικό μήκος - Το συνολικό μήκος του datagram σε bytes έως 65535 octets. Ωστόσο, ένα σύστημα πρέπει να μπορεί να δέχεται τουλάχιστον 567 octets.</li>
<li>Ταυτοποίηση - Χρησιμοποιείται στην επανασυγκρότηση κατακερματισμένων δεδομένων</li>
<li>Σημαίες - που χρησιμοποιούνται με τον κατακερματισμό datagram
<ul>
<li>το bit 0 είναι δεσμευμένο και πρέπει να είναι 0</li>
<li>bit 1 αν οριστεί στο 0 επιτρέπει ένα datagram να είναι fagemented. Εάν οριστεί στο 1 το datagram δεν μπορεί να κατακερματιστεί</li>
<li>bit 2 αν οριστεί στο 0 υποδεικνύει το τελευταίο fagement. Αν ρυθμιστεί σε 1 ακόμα θραύσματα έρχονται</li>
</ul>
</li>
<li>Μετατόπιση τεμαχισμού - Λέει στα συστήματα που εκτελούν τη γκρίνια του datagram όπου μπορεί να κομματιάσει</li>
<li>Ώρα να Ζήσετε - Ενδείκνυται πόσο καιρό το datagram μπορεί να επιμείνει στο δίκτυο. Εάν φτάσει στο 0 το datagram πρέπει να απορριφθεί</li>
<li>Πρωτόκολλο - Δηλώνει το πρωτόκολλο επόμενου επιπέδου που χρησιμοποιείται στο datagram</li>
<li>Header Checksum - Επικυρώνει το datagram σε κάθε σημείο μέσω του δικτύου</li>
<li>Διεύθυνση πηγαίου κώδικα - 32 bits</li>
<li>Διεύθυνση προορισμού - 32 bits</li>
<li>Επιλογές - Υπάρχουν πολλές επιλογές IPv4 που μπορεί να εφαρμοστούν ή όχι. Για περισσότερες λεπτομέρειες διαβάστε το πλήρες RFC ειδικά σελίδα 15 - 22</li>
<li>Στο τέλος της κεφαλίδας το datagram είναι γεμάτο με 0's μέχρι να τελειώσει σε ένα όριο 32 bit</li>
</ul>
<h4>Περίληψη RFC</h4>
<p>Όπως και με όλα τα RFC's αυτό το RFC απαιτεί ότι κάθε υποθετικό που εφαρμόζει το IP datagram ευθυγραμμίζεται με το πρότυπο έτσι ώστε κάθε μέρος να μπορεί να αλληλεπιδρά με το datagram σε διαφορετικά συστήματα. Στο τμήμα 3 το σχήμα IPv4 που απευθύνεται συζητείται σε μήκος όπως και οι συναρτήσεις που συνοψίζονται παραπάνω. Σε σχέση με το IPv4 το RFC αυτό ορίζει τα μεγέθη δικτύου των κατηγοριών Α, Β και Γ. Η κατηγορία Α διαθέτει 7 bits για το δίκτυο και 24 bits για τους ξενιστές. Η κατηγορία Β διαθέτει 14 bits για το δίκτυο και 16 bits για τους οικοδεσπότες. Η κατηγορία C διαθέτει 21 bits για το δίκτυο και 8 bits για τους οικοδεσπότες. Εκτός από τα συστήματα αντιμετώπισης, οι συγκεκριμένες λειτουργίες του κατακερματισμού και της επανασυναρμολόγησης των δεδομένων συζητούνται με μεγάλη λεπτομέρεια εντός του RFC. Προσδιορίζοντας ότι ορισμένες επιλογές μπορούν να συμπεριληφθούν ή όχι όταν ένα πακέτο είναι κατακερματισμένο.</p>
<p>Αναφερόμενος σε μια προηγούμενη δήλωση σχετικά με την εφαρμογή του IP Datagram, ο RFC δίνει επίσης παραδείγματα σχετικά με το τι θα πρέπει να παρουσιαστεί στα πρωτόκολλα του ανώτερου στρώματος για στοιχεία διαμόρφωσης ώστε να διευκολυνθεί η επικοινωνία και η διαμόρφωση μεταξύ των συστημάτων. Αυτά τα elemenets είναι τα ίδια στοιχεία που χρησιμοποιούνται για την κατασκευή του datagram.</p>
