<!--
.. title: DHCP Option 52
.. slug: dhcp-option53_ipv6capwap
.. date: 2025-12-26 15:00:00 UTC
.. tags: networking, calculator, tool
.. category:
.. link:
.. description: DHCP Option 52 - Networking reference article
.. type: text
-->

<h3>Λεπτομερής ρύθμιση</h3>
<p>Παρακαλείστε να σημειώσετε ότι οι παρακάτω ρυθμίσεις υποθέτουν ότι τα συστήματα έχουν ήδη ρυθμιστεί μετά από τεκμηρίωση εγκατάστασης του πωλητή.</p>
<h4>Διακόπτης Cisco IOS: εξυπηρετητής DHCP</h4>
<pre><code class="language-sh">configure terminal

ipv6 dhcp pool [pool name]

address prefix [IPv6-prefix] lifetime [TTL in seconds 5 to 4294967295 OR infinite]

link-address [IPv6-prefix]

vendor-specific [Vendor ID]

suboption [number 1-65535] [IPv6 Address or ASCII text or HEX string *dependant on option used*]

  * For option 52
  * suboption 52 [array of IPv6 Controller Addresses seperated by , or ; ]

end
</code></pre>
<p>Οι παραπάνω ρυθμίσεις υποθέτουν ότι μια διασύνδεση έχει ήδη ρυθμιστεί για να απαντήσει στα αιτήματα DHCP.</p>
<h4>Windows Server 2008 - 2012: DHCP Server</h4>
<p>Άνοιγμα διαχειριστή DHCP</p>
<p>Δεξί κλικ IPv6</p>
<p>Επιλογή &quot; Ορισμός προκαθορισμένων επιλογών</p>
<p>Από την κατηγορία &quot;Επιλογές&quot; επιλέξτε &quot;DHCP Standard Επιλογές&quot; και κάντε κλικ &quot;Προσθήκη&quot;</p>
<p>Στον τύπο &quot; επιλογή&quot; παράθυρο</p>
<ul>
<li>Εισάγετε ένα όνομα για τη νέα επιλογή (δηλαδή: capwap-ac-v6)</li>
<li>Ορισμός του τύπου δεδομένων στη διεύθυνση &quot;IPv6&quot;</li>
<li>Εισάγετε τον κωδικό των &quot;52&quot;1</li>
<li>κλικ &quot; Εντάξει και &quot;Εντάξει&quot;</li>
</ul>
<p>Για να ορίσετε τη νέα επιλογή σε ένα πεδίο εφαρμογής</p>
<ul>
<li>Επέκταση πεδίου εφαρμογής IPv6</li>
<li>Δεξί κλικ &quot; Επιλογές scope&quot;</li>
<li>Επιλογή &quot;Διαμόρφωση επιλογών&quot;
<ul>
<li>Στο παράθυρο επιλογών πεδίου εφαρμογής</li>
<li>Διαθέσιμη λίστα επιλογών - επιλέξτε επιλογή &quot;00052 capwap-ac-v6&quot;</li>
<li>Στη &quot;Νέα διεύθυνση IPv6&quot; πεδίο εισάγετε τις διευθύνσεις MGMT IPv6 για τους πρωτεύοντες, δευτερεύοντες, τριτοβάθμιους ελεγκτές.</li>
<li>Κλικ Προσθήκη</li>
</ul>
</li>
</ul>
<h4>Linux ISC (δημιουργοί του BIND) DHCP Server</h4>
<p>Άνοιγμα &quot;dhcpd6.conf</p>
<p>καθορισμός της νέας επιλογής</p>
<pre><code class="language-sh">option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
</code></pre>
<p>Βρίσκεται το πεδίο εφαρμογής IPv6</p>
<pre><code class="language-sh">option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
</code></pre>
<p>Επανεκκίνηση της υπηρεσίας DHCPv6</p>
<pre><code class="language-sh">service isc-dhcp-server6 restart
</code></pre>
