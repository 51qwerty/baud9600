<!--
.. title: Modular Network Design: A Scalable Architecture Framework
.. slug: modular-network-design
.. date: 2026-02-02 12:00:00 UTC
.. tags: networking, design, architecture, enterprise
.. category: articles
.. link:
.. description: A comprehensive guide to designing modular, scalable network architectures for organizations of all sizes
.. type: text
-->

<h1>Σχεδίαση δικτύων: Ένα πλαίσιο αρχιτεκτονικής με δυνατότητα κλιμάκωσης</h1>
<h2>Εισαγωγή στο Modular Network Design</h2>
<p>Η modularity του δικτύου είναι η πρακτική του σχεδιασμού δικτύων ως διασυνδεδεμένων, φτιαγμένων από σκοπό τμημάτων και όχι μονολιθικών δομών. Κάθε μονάδα εξυπηρετεί μια συγκεκριμένη λειτουργία, έχει καθορισμένα όρια, και συνδέεται με παρακείμενες ενότητες μέσω καλά καταληπτών διεπαφών. Αυτή η προσέγγιση μετατρέπει το σχεδιασμό του δικτύου από μια τέχνη σε μια επαναλαμβανόμενη μηχανική πειθαρχία.</p>
<p>Η δύναμη της modularity έγκειται στην ικανότητά της να δημιουργεί<strong>προβλέψιμα πρότυπα</strong>αυτό μπορεί να εφαρμοστεί με συνέπεια σε ολόκληρο το αποτύπωμα υποδομής ενός οργανισμού—είτε αυτό καλύπτει δεκάδες χιλιάδες μικρές τοποθεσίες, χιλιάδες μεσαίες τοποθεσίες, ή εκατοντάδες μεγάλες επιχειρήσεις πανεπιστημιούπολη.</p>
<h2>Γιατί Έχει Σημασία η Μορφικότητα</h2>
<h3>Οφέλη Σε Όλες τις Κλίμακες Δικτύου</h3>
<p>| Benefit | Small Sites | Medium Sites | Large Sites |
|---------|-------------|--------------|-------------|
|<strong>Απλοποιημένη Αντιμετώπιση προβλημάτων</strong>| Single engineer can understand entire topology | Teams can specialize by module | Clear escalation paths between module owners |
|<strong>Προβλεπόμενη κλιμάκωση</strong>| Add modules as needed | Clone proven patterns | Extend without redesign |
|<strong>Συνετή Ασφάλεια</strong>| Same policies everywhere | Uniform compliance posture | Auditable boundaries |
|<strong>Επιχειρησιακή απόδοση</strong>| Template-based deployment | Automated provisioning | Standardized change management |
|<strong>Έλεγχος κόστους</strong>| Right-size each module | Bulk purchasing by module type | Lifecycle management by tier |</p>
<h3>Η πρόκληση της κλιμάκωσης</h3>
<p>Οι οργανισμοί σπάνια παραμένουν στατικοί. Ένα αρθρωτό σχέδιο πρέπει να περιλαμβάνει:</p>
<ul>
<li><strong>10.000+ μικρές τοποθεσίες</strong>: Γραφεία υποκαταστημάτων, καταστήματα λιανικής, απομακρυσμένες εγκαταστάσεις</li>
<li><strong>1000+ μεσαίες θέσεις</strong>: Περιφερειακά γραφεία, κέντρα διανομής, μονάδες παραγωγής</li>
<li><strong>100+ μεγάλες τοποθεσίες</strong>: Έδρα, data centers, μεγάλες πανεπιστημιουπόλεις</li>
</ul>
<p>Χωρίς modularity, κάθε τοποθεσία γίνεται μια μοναδική νιφάδα χιονιού που απαιτεί προσαρμοσμένη τεκμηρίωση, εξειδικευμένη εκπαίδευση, και μια-off αντιμετώπιση προβλημάτων. Με modularity, ένας μηχανικός που καταλαβαίνει το μοτίβο μπορεί να λειτουργήσει αποτελεσματικά σε οποιαδήποτε τοποθεσία.</p>
<hr />
<h2>Βασικές ενότητες δικτύου</h2>
<h3>Ενότητα 1: Τμήμα ακρών Διαδικτύου</h3>
<p>Το Internet Edge είναι όπου η οργάνωσή σας συναντά τον έξω κόσμο. Αυτό το άρθρωμα περιέχει:</p>
<ul>
<li><strong>WAN/διαδικτυακά κυκλώματα</strong>(MPLS, DIA, ευρυζωνική, LTE/5G)</li>
<li><strong>Ρυθμιστές άκρων</strong>(BGP peering, WAN τερματισμός)</li>
<li><strong>Πυρίμαχοι τοίχοι</strong>(ενδεικτική επιθεώρηση, NAT, τερματισμός VPN)</li>
<li><strong>Κατάτμηση VLAN</strong>για λειτουργικό διαχωρισμό</li>
</ul>
<pre><code class="language-plantuml">@startuml Internet Edge Module
!define ICONURL https://raw.githubusercontent.com/Roemer/plantuml-office/master/office2014
skinparam backgroundColor #FEFEFE
skinparam handwritten false

nwdiag {
    internet [shape = cloud, description = &quot;Internet&quot;];

    network ISP_Transit {
        address = &quot;VLAN 10-12&quot;
        color = &quot;#FFE4E1&quot;
        description = &quot;ISP/MPLS Transit&quot;

        internet;
        ISP_A [description = &quot;ISP-A\nCircuit&quot;];
        ISP_B [description = &quot;ISP-B\nCircuit&quot;];
        MPLS [description = &quot;MPLS\nCircuit&quot;];
    }

    network Edge_Router_Segment {
        address = &quot;VLAN 10,11,12&quot;
        color = &quot;#E6E6FA&quot;
        description = &quot;Edge Router Aggregation&quot;

        ISP_A;
        ISP_B;
        MPLS;
        Edge_Router [description = &quot;Edge Router\n(BGP Peering)&quot;];
    }

    network FW_Outside {
        address = &quot;VLAN 100&quot;
        color = &quot;#FFFACD&quot;
        description = &quot;Firewall Outside&quot;

        Edge_Router;
        FW_Primary [description = &quot;Firewall\nPrimary&quot;];
        FW_Secondary [description = &quot;Firewall\nSecondary&quot;];
    }

    network FW_HA_Sync {
        address = &quot;VLAN 101&quot;
        color = &quot;#F0FFF0&quot;
        description = &quot;HA Sync Link&quot;

        FW_Primary;
        FW_Secondary;
    }

    network FW_Inside {
        address = &quot;VLAN 102&quot;
        color = &quot;#E0FFFF&quot;
        description = &quot;To Internal Edge&quot;

        FW_Primary;
        FW_Secondary;
    }
}
@enduml
</code></pre>
<p><strong>Βασικές αρχές σχεδιασμού:</strong></p>
<ul>
<li>Αποσυρόμενα κυκλώματα από διάφορους παρόχους</li>
<li>Ζεύγη υψηλής διαθεσιμότητας του τοίχου</li>
<li>Καθαρά όρια VLAN μεταξύ των ζωνών εμπιστοσύνης</li>
<li>L3 point-to-point συνδέσεις μεταξύ δρομολογητή και τείχους προστασίας</li>
</ul>
<hr />
<h3>Ενότητα 2: Εσωτερική άκρη / DMZ Βαθμίδα</h3>
<p>Για τις μεσαίες και τις μεγάλες τοποθεσίες, το εσωτερικό άκρο παρέχει ένα στρώμα συγκέντρωσης για υπηρεσίες που απαιτούν ελεγχόμενη έκθεση ή χρησιμεύουν ως σημεία μετάβασης μεταξύ των ζωνών ασφαλείας.</p>
<pre><code class="language-plantuml">@startuml Internal Edge Module
skinparam backgroundColor #FEFEFE

nwdiag {
    network From_Internet_Edge {
        address = &quot;VLAN 102&quot;
        color = &quot;#E0FFFF&quot;
        description = &quot;From Firewall Inside&quot;

        IntEdge_A [description = &quot;Internal Edge\nSwitch A&quot;];
        IntEdge_B [description = &quot;Internal Edge\nSwitch B&quot;];
    }

    network MCLAG_Peer {
        address = &quot;Peer-Link&quot;
        color = &quot;#DDA0DD&quot;
        description = &quot;MCLAG/vPC Peer&quot;

        IntEdge_A;
        IntEdge_B;
    }

    network WLC_Mgmt {
        address = &quot;VLAN 200 - 10.x.200.0/24&quot;
        color = &quot;#FFE4B5&quot;
        description = &quot;WLC Management&quot;

        IntEdge_A;
        IntEdge_B;
        WLC [description = &quot;Wireless LAN\nController&quot;];
    }

    network Proxy_Farm {
        address = &quot;VLAN 201 - 10.x.201.0/24&quot;
        color = &quot;#FFDAB9&quot;
        description = &quot;Proxy Services&quot;

        IntEdge_A;
        IntEdge_B;
        Proxy [description = &quot;Web Proxy\nServers&quot;];
    }

    network VPN_Services {
        address = &quot;VLAN 202 - 10.x.202.0/24&quot;
        color = &quot;#E6E6FA&quot;
        description = &quot;VPN Termination&quot;

        IntEdge_A;
        IntEdge_B;
        VPN [description = &quot;VPN\nConcentrator&quot;];
    }

    network Infrastructure {
        address = &quot;VLAN 204 - 10.x.204.0/24&quot;
        color = &quot;#F0FFF0&quot;
        description = &quot;Infrastructure Services&quot;

        IntEdge_A;
        IntEdge_B;
        DNS_DHCP [description = &quot;DNS/DHCP\nServers&quot;];
    }

    network To_Core {
        address = &quot;VLAN 205&quot;
        color = &quot;#B0E0E6&quot;
        description = &quot;Core Transit&quot;

        IntEdge_A;
        IntEdge_B;
    }
}
@enduml
</code></pre>
<p><strong>Υπηρεσίες Τυπικά στο εσωτερικό άκρο:</strong></p>
<ul>
<li>Ασύρματα χειριστήρια LAN (WLC)</li>
<li>Πληρεξούσια ιστού και φίλτρα περιεχομένου</li>
<li>Συγκεντρωτές VPN</li>
<li>Υποδομή DNS/DHCP</li>
<li>Ισοσταθμιστές φορτίου</li>
<li>Εξυπηρετητές / προμαχώνες</li>
</ul>
<hr />
<h3>Ενότητα 3: Κεντρικό στρώμα</h3>
<p>Ο πυρήνας είναι η ραχοκοκαλιά υψηλής ταχύτητας που διασυνδέει όλες τις άλλες μονάδες. Θα πρέπει να βελτιστοποιηθεί για:</p>
<ul>
<li>Μέγιστη είσοδος</li>
<li>Ελάχιστη λανθάνουσα ισχύς</li>
<li>Υψηλή διαθεσιμότητα</li>
<li>Απλή, γρήγορη προώθηση</li>
</ul>
<pre><code class="language-plantuml">@startuml Core Module
skinparam backgroundColor #FEFEFE

nwdiag {
    network From_Internal_Edge {
        address = &quot;L3 Routed&quot;
        color = &quot;#B0E0E6&quot;
        description = &quot;From Internal Edge&quot;

        Core_A [description = &quot;Core Switch A\n100G Backbone&quot;];
        Core_B [description = &quot;Core Switch B\n100G Backbone&quot;];
    }

    network Core_Interconnect {
        address = &quot;100G+ ISL&quot;
        color = &quot;#FFB6C1&quot;
        description = &quot;High-Speed Interconnect\nOSPF/IS-IS/BGP&quot;

        Core_A;
        Core_B;
    }

    network To_Distribution_1 {
        address = &quot;L3 P2P&quot;
        color = &quot;#98FB98&quot;
        description = &quot;Building A&quot;

        Core_A;
        Core_B;
        Dist_1 [description = &quot;Distribution 1\n(L3 Adjacent)&quot;];
    }

    network To_Distribution_2 {
        address = &quot;L3 P2P&quot;
        color = &quot;#DDA0DD&quot;
        description = &quot;Building B&quot;

        Core_A;
        Core_B;
        Dist_2 [description = &quot;Distribution 2\n(MCLAG)&quot;];
    }

    network To_Distribution_3 {
        address = &quot;L3 P2P&quot;
        color = &quot;#FFDAB9&quot;
        description = &quot;Building C&quot;

        Core_A;
        Core_B;
        Dist_3 [description = &quot;Distribution 3\n(MCLAG)&quot;];
    }

    network To_DC_Border {
        address = &quot;L3 Routed&quot;
        color = &quot;#87CEEB&quot;
        description = &quot;Datacenter&quot;

        Core_A;
        Core_B;
        Border_Leaf [description = &quot;Border Leaf\n(DC Fabric)&quot;];
    }
}
@enduml
</code></pre>
<p><strong>Βασικές αρχές σχεδιασμού:</strong></p>
<ul>
<li>Δεν υπάρχουν άμεσα συνδεδεμένες συσκευές τελικού χρήστη</li>
<li>L3 δρομολόγηση μεταξύ core switches (χωρίς άνοιγμα δέντρου)</li>
<li>Πολυδιαδρομή ίσου κόστους (ECMP) για κατανομή φορτίου</li>
<li>Πρωτόκολλα ταχείας σύγκλισης</li>
</ul>
<hr />
<h3>Ενότητα 4: Στρώμα διανομής</h3>
<p>Το στρώμα διανομής αθροίζει τους διακόπτες πρόσβασης και επιβάλλει την πολιτική. Εδώ είναι που οι επιλογές σχεδιασμού δικτύου έχουν την μεγαλύτερη παραλλαγή με βάση τις απαιτήσεις του ιστότοπου.</p>
<hr />
<h2>Μεταβολές σε κατηγορίες διανομής</h2>
<h3>Μεταβολή 1: L3 Adjacent (Roted Access)</h3>
<p>Σε αυτό το σχεδιασμό, τα στρώματα διανομής και πρόσβασης είναι<strong>L3 δίπλα</strong>—κάθε διακόπτης πρόσβασης έχει το δικό του υποδίκτυο IP και διαδρομές απευθείας προς τη διανομή.</p>
<pre><code class="language-plantuml">@startuml Distribution Variation 1 - L3 Adjacent
skinparam backgroundColor #FEFEFE

nwdiag {
    network From_Core {
        address = &quot;L3 ECMP&quot;
        color = &quot;#B0E0E6&quot;
        description = &quot;From Core Layer&quot;

        Dist_A [description = &quot;Distribution A\n(L3 Router)&quot;];
        Dist_B [description = &quot;Distribution B\n(L3 Router)&quot;];
    }

    network Dist_iBGP {
        address = &quot;iBGP Peering&quot;
        color = &quot;#DDA0DD&quot;
        description = &quot;ECMP/iBGP&quot;

        Dist_A;
        Dist_B;
    }

    network P2P_Access_1 {
        address = &quot;10.x.2.0/30&quot;
        color = &quot;#98FB98&quot;
        description = &quot;L3 Point-to-Point&quot;

        Dist_A;
        Dist_B;
        Access_1 [description = &quot;Access SW-1\n(L3 Gateway)&quot;];
    }

    network P2P_Access_2 {
        address = &quot;10.x.2.8/30&quot;
        color = &quot;#FFE4B5&quot;
        description = &quot;L3 Point-to-Point&quot;

        Dist_A;
        Dist_B;
        Access_2 [description = &quot;Access SW-2\n(L3 Gateway)&quot;];
    }

    network P2P_Access_3 {
        address = &quot;10.x.2.16/30&quot;
        color = &quot;#FFDAB9&quot;
        description = &quot;L3 Point-to-Point&quot;

        Dist_A;
        Dist_B;
        Access_3 [description = &quot;Access SW-3\n(L3 Gateway)&quot;];
    }

    network User_VLAN_1 {
        address = &quot;10.x.32.0/24&quot;
        color = &quot;#F0FFF0&quot;
        description = &quot;Users - SW1&quot;

        Access_1;
        Laptop_1 [description = &quot;Laptops&quot;];
        Phone_1 [description = &quot;Phones&quot;];
    }

    network User_VLAN_2 {
        address = &quot;10.x.33.0/24&quot;
        color = &quot;#FFF0F5&quot;
        description = &quot;Users - SW2&quot;

        Access_2;
        Laptop_2 [description = &quot;Laptops&quot;];
        Camera_2 [description = &quot;Cameras&quot;];
    }

    network User_VLAN_3 {
        address = &quot;10.x.34.0/24&quot;
        color = &quot;#F5FFFA&quot;
        description = &quot;Users - SW3&quot;

        Access_3;
        Laptop_3 [description = &quot;Workstations&quot;];
        Camera_3 [description = &quot;Cameras&quot;];
    }
}
@enduml
</code></pre>
<p><strong>Παράδειγμα κατανομής υποδικτύων:</strong></p>
<p>| Link | Subnet |
|------|--------|
Διανομή στον πυρήνα 10.x.1.0/30, 10.x.1.4/30
| Dist-A to Access-1 | 10.x.2.0/30 |
| Dist-B to Access-1 | 10.x.2.4/30 |
| Access-1 User VLAN | 10.x.32.0/24 |
| Access-2 User VLAN | 10.x.33.0/24 |</p>
<p><strong>Οφέλη:</strong></p>
<ul>
<li>Απομόνωση τομέα μετάδοσης σε κάθε διακόπτη πρόσβασης</li>
<li>Απλοποιημένη αντιμετώπιση προβλημάτων (θέματα που περιέχονται στο subnet)</li>
<li>Δεν εκτείνεται δέντρο μεταξύ διανομής και πρόσβασης</li>
<li>Δυνατή σύνθεση στο στρώμα κατανομής</li>
</ul>
<p><strong>Προτάσεις:</strong></p>
<ul>
<li>Απαιτεί διακόπτες πρόσβασης με δυνατότητα πρόσβασης L3-</li>
<li>Διαμόρφωση ρελέ DHCP σε κάθε διακόπτη πρόσβασης</li>
<li>Πιο περίπλοκη διαχείριση διευθύνσεων IP</li>
</ul>
<hr />
<h3>Μεταβολή 2: MCLAG με τραννκ LACP</h3>
<p>Αυτό το σχέδιο χρησιμοποιεί<strong>Συγκέντρωση δεσμού πολλαπλών κλιμάκων (MCLAG)</strong>σε διανομή με<strong>Ομόλογα ΛΑΚΕ</strong>στους διακόπτες πρόσβασης που μεταφέρουν κορμούς VLAN.</p>
<blockquote>
<p><strong>Ορολογία Προμηθευτή</strong>: Η Cisco αποκαλεί αυτό το vPC (Virtual Port Channel), η Arista χρησιμοποιεί το MLAG, η Juniper χρησιμοποιεί το MC-LAG, και η HPE/Aruba χρησιμοποιεί το VSX. Η λειτουργική συμπεριφορά είναι παρόμοια σε όλους τους πωλητές.</p>
</blockquote>
<pre><code class="language-plantuml">@startuml Distribution Variation 2 - MCLAG
skinparam backgroundColor #FEFEFE

nwdiag {
    network From_Core {
        address = &quot;L3 Routed Uplinks&quot;
        color = &quot;#B0E0E6&quot;
        description = &quot;From Core Layer&quot;

        Dist_A [description = &quot;Distribution A\n(MCLAG Member)&quot;];
        Dist_B [description = &quot;Distribution B\n(MCLAG Member)&quot;];
    }

    network MCLAG_Peer_Link {
        address = &quot;Peer-Link&quot;
        color = &quot;#FFB6C1&quot;
        description = &quot;MCLAG/vPC Peer-Link&quot;

        Dist_A;
        Dist_B;
    }

    network LACP_To_Access {
        address = &quot;Po1 - LACP Trunk&quot;
        color = &quot;#DDA0DD&quot;
        description = &quot;VLANs 100,110,120 Trunked&quot;

        Dist_A;
        Dist_B;
        Access_1 [description = &quot;Access SW-1\n(L2 Switch)&quot;];
    }

    network Data_VLAN {
        address = &quot;VLAN 100 - 10.x.32.0/24&quot;
        color = &quot;#98FB98&quot;
        description = &quot;Data VLAN&quot;

        Access_1;
        Laptops [description = &quot;Laptops\nWorkstations&quot;];
    }

    network Voice_VLAN {
        address = &quot;VLAN 110 - 10.x.64.0/24&quot;
        color = &quot;#FFE4B5&quot;
        description = &quot;Voice VLAN&quot;

        Access_1;
        Phones [description = &quot;IP Phones&quot;];
    }

    network Security_VLAN {
        address = &quot;VLAN 120 - 10.x.96.0/24&quot;
        color = &quot;#FFDAB9&quot;
        description = &quot;Security VLAN&quot;

        Access_1;
        Cameras [description = &quot;Cameras\nBadge Readers&quot;];
    }
}
@enduml
</code></pre>
<p><strong>SVI Τοποθέτηση (VRRP VIP στο ζεύγος διανομής):</strong></p>
<ul>
<li>VLAN 100: 10.x.32.1/24</li>
<li>VLAN 110: 10.x.64.1/24</li>
<li>VLAN 120: 10.x.96.1/24</li>
</ul>
<p><strong>Configuration προφυλακτήρα VLAN:</strong></p>
<p>| Port-Channel | VLANs | Destination |
|--------------|-------|-------------|
| Po1 (MCLAG) | 100,110,120 | Access-1 |
| Po2 (MCLAG) | 100,110,120,130 | Access-2 |
| Po3 (MCLAG) | 100,110 | Access-3 |
| Native VLAN | 999 (unused) | — |</p>
<p><strong>Οφέλη MCLAG:</strong></p>
<ul>
<li>Ενεργός-ενεργός προώθηση (και οι δύο uplinks που χρησιμοποιούνται)</li>
<li>Αποτυχία υποδευτερολέπτου</li>
<li>Μια λογική αλλαγή από την οπτική πρόσβασης</li>
<li>Δεν υπάρχει φραγμός δέντρου</li>
</ul>
<p><strong>Προτάσεις:</strong></p>
<ul>
<li>VLANs καλύπτουν πολλαπλές διακόπτες πρόσβασης (μεγαλύτερες περιοχές εκπομπής)</li>
<li>MCLAG peer-link μπορεί να γίνει συμφόρηση</li>
<li>STP εξακολουθεί να απαιτείται ως αντιγράφων ασφαλείας πρόληψης βρόχου</li>
</ul>
<hr />
<h3>Διακύμανση 3: Φύλλο Συνόρων για το Spine/Leaf Datacenter</h3>
<p>Σε περιβάλλοντα datacenter, το στρώμα διανομής γίνεται το<strong>Φύλλο περιγράμματος</strong>σύνδεση της σπονδυλικής στήλης/φύλλου με το υπόλοιπο δίκτυο επιχειρήσεων.</p>
<pre><code class="language-plantuml">@startuml Distribution Variation 3 - Border Leaf Datacenter
skinparam backgroundColor #FEFEFE

nwdiag {
    network Enterprise_Core {
        address = &quot;L3 Routed (eBGP/OSPF)&quot;
        color = &quot;#B0E0E6&quot;
        description = &quot;From Enterprise Core&quot;

        Border_A [description = &quot;Border Leaf A\nVXLAN Gateway&quot;];
        Border_B [description = &quot;Border Leaf B\nVXLAN Gateway&quot;];
    }

    network Border_EVPN {
        address = &quot;VXLAN EVPN&quot;
        color = &quot;#DDA0DD&quot;
        description = &quot;EVPN Type-5 Routes&quot;

        Border_A;
        Border_B;
        Spine_1 [description = &quot;Spine 1&quot;];
        Spine_2 [description = &quot;Spine 2&quot;];
    }

    network Spine_Fabric {
        address = &quot;eBGP Underlay&quot;
        color = &quot;#FFB6C1&quot;
        description = &quot;Spine Layer&quot;

        Spine_1;
        Spine_2;
    }

    network Leaf_Tier_1 {
        address = &quot;VTEP&quot;
        color = &quot;#98FB98&quot;
        description = &quot;Compute Rack 1&quot;

        Spine_1;
        Spine_2;
        Leaf_1 [description = &quot;Leaf 1&quot;];
        Leaf_2 [description = &quot;Leaf 2&quot;];
    }

    network Leaf_Tier_2 {
        address = &quot;VTEP&quot;
        color = &quot;#FFE4B5&quot;
        description = &quot;Storage/Services&quot;

        Spine_1;
        Spine_2;
        Leaf_3 [description = &quot;Leaf 3&quot;];
        Leaf_4 [description = &quot;Leaf 4&quot;];
    }

    network Server_Rack_1 {
        address = &quot;VNI 10001&quot;
        color = &quot;#F0FFF0&quot;
        description = &quot;Compute Servers&quot;

        Leaf_1;
        Leaf_2;
        Servers_1 [description = &quot;Rack Servers\nVMs/Containers&quot;];
    }

    network Storage_Network {
        address = &quot;VNI 10002&quot;
        color = &quot;#FFDAB9&quot;
        description = &quot;Storage Arrays&quot;

        Leaf_3;
        Storage [description = &quot;SAN/NAS\nStorage&quot;];
    }

    network Voice_Services {
        address = &quot;VNI 10003&quot;
        color = &quot;#E6E6FA&quot;
        description = &quot;UC Systems&quot;

        Leaf_4;
        PBX [description = &quot;PBX/UC\nSystems&quot;];
    }
}
@enduml
</code></pre>
<p><strong>Λεπτομέρειες υφάσματος datacenter:</strong></p>
<p>| Component | Function |
|-----------|----------|
|<strong>Υπόστρωμα</strong>| eBGP (ASN per switch) or OSPF |
|<strong>Επικάλυψη</strong>| VXLAN with EVPN control plane |
|<strong>Φύλλο περιγράμματος</strong>| VXLAN-to-VLAN gateway, External routes, Inter-VRF routing |
|<strong>Φορτία εργασίας φύλλων</strong>| Compute, Storage, Voice/UC, Infrastructure |</p>
<p><strong>Οφέλη:</strong></p>
<ul>
<li>Μαζική οριζόντια κλίμακα (προσθέστε ζεύγη φύλλων ανάλογα με τις ανάγκες)</li>
<li>Αρχιτεκτονική υφάσματος χωρίς φραγμό</li>
<li>Πολυενίσχυση μέσω VRF/VNI</li>
<li>Βέλτιστα μοτίβα κυκλοφορίας Ανατολής-Δύσης</li>
</ul>
<p><strong>Προτάσεις:</strong></p>
<ul>
<li>Λειτουργική πολυπλοκότητα VXLAN/EVPN</li>
<li>Απαιτούμενες εξειδικευμένες δεξιότητες</li>
<li>Υψηλότερες δαπάνες εξοπλισμού</li>
</ul>
<hr />
<h2>Ενότητα 5: Στρώμα πρόσβασης</h2>
<p>Το στρώμα Access είναι το σημείο σύνδεσης των τελικών συσκευών. Ανεξάρτητα από την τοπολογία διανομής, οι διακόπτες πρόσβασης παρέχουν:</p>
<pre><code class="language-plantuml">@startuml Access Layer Module
skinparam backgroundColor #FEFEFE

nwdiag {
    network Distribution_Uplink {
        address = &quot;L3 or LACP Trunk&quot;
        color = &quot;#B0E0E6&quot;
        description = &quot;Uplinks to Distribution&quot;

        Access_SW [description = &quot;48-Port Access Switch\nPoE+ Capable&quot;];
    }

    network Data_VLAN {
        address = &quot;VLAN 100 - Ports 1-8, 25-32&quot;
        color = &quot;#98FB98&quot;
        description = &quot;Data VLAN&quot;

        Access_SW;
        Laptops [description = &quot;Laptops\nWorkstations&quot;];
    }

    network Voice_VLAN {
        address = &quot;VLAN 110 - Ports 9-16&quot;
        color = &quot;#FFE4B5&quot;
        description = &quot;Voice VLAN&quot;

        Access_SW;
        Phones [description = &quot;IP Phones&quot;];
    }

    network Camera_VLAN {
        address = &quot;VLAN 120 - Ports 17-24&quot;
        color = &quot;#FFDAB9&quot;
        description = &quot;Security VLAN&quot;

        Access_SW;
        Cameras [description = &quot;IP Cameras&quot;];
    }

    network Wireless_VLAN {
        address = &quot;VLAN 130 - Ports 33-40&quot;
        color = &quot;#DDA0DD&quot;
        description = &quot;Wireless AP VLAN&quot;

        Access_SW;
        APs [description = &quot;Wireless APs&quot;];
    }

    network Mgmt_VLAN {
        address = &quot;VLAN 999 - Ports 41-44&quot;
        color = &quot;#F0FFF0&quot;
        description = &quot;Management VLAN&quot;

        Access_SW;
    }
}
@enduml
</code></pre>
<p><strong>Χαρακτηριστικά ασφαλείας στρώματος πρόσβασης:</strong></p>
<ul>
<li>802.1X / MAB ταυτοποίησης</li>
<li>Δυναμική ανάθεση VLAN</li>
<li>Ασφάλεια λιμένα</li>
<li>DHCP κατασκοπεύει</li>
<li>Δυναμική επιθεώρηση ARP</li>
<li>Προφυλακτήρας πηγαίου κώδικα IP</li>
</ul>
<hr />
<h2>Πλήρης αρθρωτή τοπολογία</h2>
<p>Εδώ είναι πώς όλες οι ενότητες συνδέονται για να σχηματίσουν ένα πλήρες δίκτυο επιχειρήσεων:</p>
<pre><code class="language-plantuml">@startuml Complete Modular Network Topology
skinparam backgroundColor #FEFEFE
title Complete Enterprise Modular Network

nwdiag {
    internet [shape = cloud, description = &quot;Internet/WAN&quot;];

    network Internet_Edge {
        address = &quot;Module 1&quot;
        color = &quot;#FFE4E1&quot;
        description = &quot;INTERNET EDGE MODULE&quot;

        internet;
        ISP_A [description = &quot;ISP-A&quot;];
        ISP_B [description = &quot;ISP-B&quot;];
        MPLS [description = &quot;MPLS&quot;];
        Edge_RTR [description = &quot;Edge Router&quot;];
        FW_A [description = &quot;FW-A&quot;];
        FW_B [description = &quot;FW-B&quot;];
    }

    network Internal_Edge {
        address = &quot;Module 2&quot;
        color = &quot;#E6E6FA&quot;
        description = &quot;INTERNAL EDGE / DMZ MODULE&quot;

        FW_A;
        FW_B;
        IntEdge_A [description = &quot;IntEdge-A&quot;];
        IntEdge_B [description = &quot;IntEdge-B&quot;];
        WLC [description = &quot;WLC&quot;];
        Proxy [description = &quot;Proxy&quot;];
        VPN [description = &quot;VPN&quot;];
        DNS [description = &quot;DNS/DHCP&quot;];
    }

    network Core {
        address = &quot;Module 3&quot;
        color = &quot;#B0E0E6&quot;
        description = &quot;CORE MODULE&quot;

        IntEdge_A;
        IntEdge_B;
        Core_A [description = &quot;Core-A&quot;];
        Core_B [description = &quot;Core-B&quot;];
    }

    network Distribution_L3 {
        address = &quot;Variation 1&quot;
        color = &quot;#98FB98&quot;
        description = &quot;DIST - L3 Adjacent\n(Building A)&quot;

        Core_A;
        Core_B;
        Dist_1A [description = &quot;Dist-1A&quot;];
        Dist_1B [description = &quot;Dist-1B&quot;];
        Access_L3 [description = &quot;Access\n(L3)&quot;];
    }

    network Distribution_MCLAG {
        address = &quot;Variation 2&quot;
        color = &quot;#DDA0DD&quot;
        description = &quot;DIST - MCLAG\n(Building B)&quot;

        Core_A;
        Core_B;
        Dist_2A [description = &quot;Dist-2A&quot;];
        Dist_2B [description = &quot;Dist-2B&quot;];
        Access_L2 [description = &quot;Access\n(L2)&quot;];
    }

    network Datacenter {
        address = &quot;Variation 3&quot;
        color = &quot;#FFE4B5&quot;
        description = &quot;DATACENTER\n(Spine/Leaf)&quot;

        Core_A;
        Core_B;
        Border_Leaf [description = &quot;Border\nLeaf&quot;];
        Spine [description = &quot;Spine&quot;];
        Leaf [description = &quot;Leaf&quot;];
        Servers [description = &quot;Servers\nStorage\nPBX&quot;];
    }

    network Campus_Users {
        address = &quot;End Devices&quot;
        color = &quot;#F0FFF0&quot;
        description = &quot;Campus Users&quot;

        Access_L3;
        Access_L2;
        Users [description = &quot;Laptops\nPhones\nCameras&quot;];
    }
}
@enduml
</code></pre>
<hr />
<h2>IP Αντιμετώπιση Στρατηγικής με απομόνωση VRF</h2>
<h3>Η πρόκληση του Multi-Segment, Multi-VRF Design</h3>
<p>Όταν τα δίκτυα αναπτύσσονται ώστε να περιλαμβάνουν πολλαπλές ζώνες ασφαλείας, επιχειρηματικές μονάδες ή όρια συμμόρφωσης,<strong>VRF (εικονική διαδρομή και προώθηση)</strong>παρέχει την απομόνωση του τραπεζιού διαδρομής. Ωστόσο, η επέκταση των VRF μέσω πολλαπλών βαθμίδων προσθέτει πολυπλοκότητα:</p>
<ul>
<li>Κάθε λυκίσκος L3 απαιτεί ένα υποδίκτυο διαμετακόμισης</li>
<li>Οι υποεπαφές πολλαπλασιάζουν την πολυπλοκότητα των ρυθμίσεων</li>
<li>Αντιμετώπιση προβλημάτων καλύπτει πολλαπλούς πίνακες δρομολόγησης</li>
<li>Η τεκμηρίωση πρέπει να παρακολουθεί την εγγραφή VRF σε κάθε βαθμίδα</li>
</ul>
<h3>Στρατηγική υποδικτύου</h3>
<p>Ένα καλοσχεδιασμένο σχήμα υποδικτύου κάνει τα πρότυπα αναγνωρίσιμα, μειώνοντας το γνωστικό φορτίο και τα σφάλματα διαμόρφωσης.</p>
<h4>Παράδειγμα: Μεγάλος τόπος παραγωγής (10.0.0.0/13)</h4>
<p><strong>Κατανομή site:</strong>10.0.0.0/13 (Κατασκευαστική Περιοχή Alpha) - 524.286 χρησιμοποιήσιμοι οικοδεσπότες</p>
<pre><code class="language-plantuml">@startuml VRF Subnet Schema
skinparam backgroundColor #FEFEFE
title Large Site VRF Allocation Schema (10.0.0.0/13)

nwdiag {
    network Corporate_VRF {
        address = &quot;VRF: CORPORATE\n10.0.0.0/17&quot;
        color = &quot;#98FB98&quot;
        description = &quot;Production Users&quot;

        Corp_Transit [description = &quot;Transit\n10.0.0.0/23&quot;];
        Corp_Users [description = &quot;Users\n10.0.32.0/19&quot;];
        Corp_Voice [description = &quot;Voice\n10.0.64.0/19&quot;];
        Corp_Wireless [description = &quot;Wireless\n10.0.96.0/19&quot;];
        Corp_Server [description = &quot;Servers\n10.0.112.0/20&quot;];
    }

    network Guest_VRF {
        address = &quot;VRF: GUEST\n10.1.0.0/17&quot;
        color = &quot;#FFE4B5&quot;
        description = &quot;Visitor Network&quot;

        Guest_Transit [description = &quot;Transit\n10.1.0.0/23&quot;];
        Guest_Users [description = &quot;Users\n10.1.32.0/19&quot;];
    }

    network Security_VRF {
        address = &quot;VRF: SECURITY\n10.2.0.0/17&quot;
        color = &quot;#FFDAB9&quot;
        description = &quot;Physical Security&quot;

        Sec_Transit [description = &quot;Transit\n10.2.0.0/23&quot;];
        Sec_Camera [description = &quot;Cameras\n10.2.32.0/19&quot;];
        Sec_Badge [description = &quot;Badge Readers\n10.2.64.0/19&quot;];
        Sec_NVR [description = &quot;NVR/VMS\n10.2.96.0/20&quot;];
    }

    network IOT_VRF {
        address = &quot;VRF: IOT\n10.3.0.0/17&quot;
        color = &quot;#E6E6FA&quot;
        description = &quot;Manufacturing OT&quot;

        IOT_Transit [description = &quot;Transit\n10.3.0.0/23&quot;];
        IOT_PLC [description = &quot;PLCs\n10.3.32.0/19&quot;];
        IOT_HMI [description = &quot;HMIs\n10.3.64.0/19&quot;];
        IOT_SCADA [description = &quot;SCADA\n10.3.96.0/20&quot;];
    }
}
@enduml
</code></pre>
<p><strong>Στοιχεία τμήματος διαμετακόμισης (10.0.0.0/23 - 510 χρησιμοποιήσιμα IP):</strong></p>
<p>| Subnet | Link Description |
|--------|------------------|
| 10.0.0.0/30 | FW-Inside → Internal-Edge-A |
| 10.0.0.4/30 | FW-Inside → Internal-Edge-B |
| 10.0.0.8/30 | Internal-Edge-A → Core-A |
| 10.0.0.12/30 | Internal-Edge-A → Core-B |
| 10.0.0.16/30 | Internal-Edge-B → Core-A |
| 10.0.0.20/30 | Internal-Edge-B → Core-B |
| 10.0.0.24/30 | Core-A → Distribution-A |
| 10.0.0.28/30 | Core-A → Distribution-B |
| 10.0.0.32/30 | Core-B → Distribution-A |
| 10.0.0.36/30 | Core-B → Distribution-B |
| 10.0.0.40/30 | Distribution-A → Access-SW-1 |
| 10.0.0.44/30 | Distribution-B → Access-SW-1 |
| ... | (Pattern continues) |</p>
<blockquote>
<p><strong>Σημείωση:</strong>/31 υποδίκτυα (RFC 3021) μπορούν επίσης να χρησιμοποιηθούν για συνδέσμους από σημείο σε σημείο, συντηρώντας χώρο διευθύνσεων.</p>
</blockquote>
<h3>Οφέλη Αναγνώρισης Μοτίβων</h3>
<p>Όταν τα μοντέλα υποδικτύων είναι συνεπή σε VRF:</p>
<p>Τι ξέρεις; Τι μπορείς να πεις
|---------------|-------------------|
| Transit link in Corporate uses 10.0.0.40/30 | Guest equivalent is 10.1.0.40/30 |
| Access-SW-5 users are on 10.0.36.0/24 | Security cameras on same switch are 10.2.36.0/24 |
| Site Alpha is 10.0.0.0/13 | Site Beta could be 10.8.0.0/13 |</p>
<p>Αυτό επιτρέπει στους μηχανικούς να:</p>
<ul>
<li>Προβλεπόμενες διευθύνσεις IP χωρίς να ζητείται η γνώμη εγγράφων</li>
<li>Αναγνώριση λανθασμένων υποδιαγραμμάτων αμέσως</li>
<li>Δημιουργία προτύπων αυτοματισμού που λειτουργούν σε VRF</li>
<li>Εκπαιδεύστε νέο προσωπικό στο σχέδιο, όχι απομνημόνευση</li>
</ul>
<hr />
<h2>Πρότυπα μεγέθους τοποθεσίας</h2>
<h3>Μικρό πρότυπο τοποθεσίας (Branch Office)</h3>
<pre><code class="language-plantuml">@startuml Small Site Template
skinparam backgroundColor #FEFEFE
title Small Site Template (&lt; 50 users)

nwdiag {
    internet [shape = cloud];

    network WAN {
        color = &quot;#FFE4E1&quot;
        description = &quot;ISP/MPLS Circuit&quot;

        internet;
        UTM [description = &quot;UTM/SD-WAN\nAppliance\n(Router+FW+VPN+WLC)&quot;];
    }

    network LAN {
        address = &quot;10.100.x.0/24&quot;
        color = &quot;#98FB98&quot;
        description = &quot;Single Subnet&quot;

        UTM;
        Access [description = &quot;Access Switch\n(or UTM ports)&quot;];
    }

    network Endpoints {
        color = &quot;#F0FFF0&quot;
        description = &quot;End Devices&quot;

        Access;
        AP [description = &quot;WiFi AP&quot;];
        Users [description = &quot;Users&quot;];
        Phones [description = &quot;Phones&quot;];
    }
}
@enduml
</code></pre>
<p><strong>Μικρές σημειώσεις σχεδιασμού site:</strong></p>
<ul>
<li><strong>Καταρρέουσα σχεδίαση</strong>: Όλες οι λειτουργίες στο ελάχιστο υλικό</li>
<li><strong>Υποδίκτυο</strong>: /24 ή /23 ανά τοποθεσία</li>
<li><strong>Παράδειγμα</strong>: 10.100.1.0/24 (Site 001)</li>
</ul>
<h3>Μέσο Πρότυπο Ιστοσελίδας (Περιφερειακό Γραφείο)</h3>
<pre><code class="language-plantuml">@startuml Medium Site Template
skinparam backgroundColor #FEFEFE
title Medium Site Template (50-500 users)

nwdiag {
    internet [shape = cloud];

    network WAN_Edge {
        color = &quot;#FFE4E1&quot;
        description = &quot;Internet Edge&quot;

        internet;
        ISP_A [description = &quot;ISP-A&quot;];
        ISP_B [description = &quot;ISP-B/MPLS&quot;];
        Edge_RTR [description = &quot;Edge Router&quot;];
    }

    network Firewall_Tier {
        color = &quot;#FFDAB9&quot;
        description = &quot;Firewall HA Pair&quot;

        Edge_RTR;
        FW_A [description = &quot;FW-A&quot;];
        FW_B [description = &quot;FW-B&quot;];
    }

    network Distribution {
        address = &quot;10.50.x.0/21&quot;
        color = &quot;#DDA0DD&quot;
        description = &quot;MCLAG Distribution\n(Dist/Core Combined)&quot;

        FW_A;
        FW_B;
        Dist_A [description = &quot;Dist-A&quot;];
        Dist_B [description = &quot;Dist-B&quot;];
    }

    network Access_Tier {
        color = &quot;#98FB98&quot;
        description = &quot;Access Switches (LACP)&quot;

        Dist_A;
        Dist_B;
        Acc1 [description = &quot;Acc1&quot;];
        Acc2 [description = &quot;Acc2&quot;];
        Acc3 [description = &quot;Acc3&quot;];
        Acc4 [description = &quot;Acc4&quot;];
        Acc5 [description = &quot;Acc5&quot;];
    }

    network Users {
        color = &quot;#F0FFF0&quot;
        description = &quot;End Devices&quot;

        Acc1;
        Acc2;
        Acc3;
        Acc4;
        Acc5;
        Endpoints [description = &quot;Laptops/Phones\nCameras/APs&quot;];
    }
}
@enduml
</code></pre>
<p><strong>Μεσαίου σχεδιασμού site σημειώσεις:</strong></p>
<ul>
<li><strong>Μερική συχνότητα</strong>: Διακριτικά άκρα και βαθμίδες πρόσβασης</li>
<li><strong>Υποδίκτυο</strong>: 21 ανά τοποθεσία (2.046 IPs)</li>
<li><strong>Παράδειγμα</strong>10.50.0.0/21 (Δάση 050)</li>
</ul>
<h3>Μεγάλο Πρότυπο Ιστοσελίδας (κεφάλαια/Campus)</h3>
<pre><code class="language-plantuml">@startuml Large Site Template
skinparam backgroundColor #FEFEFE
title Large Site Template (500+ users)

nwdiag {
    internet [shape = cloud];

    network Internet_Edge {
        color = &quot;#FFE4E1&quot;
        description = &quot;INTERNET EDGE MODULE&quot;

        internet;
        ISP_A [description = &quot;ISP-A&quot;];
        ISP_B [description = &quot;ISP-B&quot;];
        MPLS [description = &quot;MPLS&quot;];
        Edge_RTR [description = &quot;Edge-RTR&quot;];
        FW_A [description = &quot;FW-A&quot;];
        FW_B [description = &quot;FW-B&quot;];
    }

    network Internal_Edge {
        color = &quot;#E6E6FA&quot;
        description = &quot;INTERNAL EDGE MODULE&quot;

        FW_A;
        FW_B;
        IntEdge_A [description = &quot;IntEdge-A&quot;];
        IntEdge_B [description = &quot;IntEdge-B&quot;];
        WLC [description = &quot;WLC&quot;];
        Proxy [description = &quot;Proxy&quot;];
        VPN [description = &quot;VPN&quot;];
        DNS [description = &quot;DNS&quot;];
    }

    network Core {
        color = &quot;#B0E0E6&quot;
        description = &quot;CORE MODULE&quot;

        IntEdge_A;
        IntEdge_B;
        Core_A [description = &quot;Core-A&quot;];
        Core_B [description = &quot;Core-B&quot;];
    }

    network Dist_Var1 {
        color = &quot;#98FB98&quot;
        description = &quot;L3 Adjacent&quot;

        Core_A;
        Core_B;
        Dist_1 [description = &quot;Dist-1&quot;];
        Access_1 [description = &quot;Access&quot;];
    }

    network Dist_Var2 {
        color = &quot;#DDA0DD&quot;
        description = &quot;MCLAG Trunk&quot;

        Core_A;
        Core_B;
        Dist_2 [description = &quot;Dist-2&quot;];
        Access_2 [description = &quot;Access&quot;];
    }

    network Dist_Var3 {
        color = &quot;#FFE4B5&quot;
        description = &quot;MCLAG Trunk&quot;

        Core_A;
        Core_B;
        Dist_3 [description = &quot;Dist-3&quot;];
        Access_3 [description = &quot;Access&quot;];
    }

    network Datacenter {
        color = &quot;#87CEEB&quot;
        description = &quot;SPINE/LEAF DC&quot;

        Core_A;
        Core_B;
        Border [description = &quot;Border-Leaf&quot;];
        Spine [description = &quot;Spine&quot;];
        Leaf [description = &quot;Leaf&quot;];
        Servers [description = &quot;Servers&quot;];
    }
}
@enduml
</code></pre>
<p><strong>Μεγάλες σημειώσεις σχεδιασμού site:</strong></p>
<ul>
<li><strong>Πλήρης τροποποίηση</strong>: Όλες οι βαθμίδες διαχωρίζονται φυσικά</li>
<li><strong>Υποδίκτυο</strong>: /13 έως /15 ανά τοποθεσία (βάσει του αριθμού VRF)</li>
<li><strong>Παράδειγμα</strong>10.0.0.0/13 (HQ) - 524.286 IPs</li>
</ul>
<hr />
<h2>VRF και L3 κατάτμηση: Οφέλη και πολυπλοκότητα</h2>
<h3>Οφέλη του L3 κατάτμηση με υπο-interfaces</h3>
<ol>
<li><strong>Απομόνωση ασφαλείας</strong>: Η κυκλοφορία μεταξύ VRFs πρέπει να διασχίζει ένα τείχος προστασίας ή μια συσκευή πολιτικής</li>
<li><strong>Περιορισμός ακτίνας έκρηξης</strong>: Συμβιβασμένο τμήμα δεν μπορεί να φτάσει άμεσα σε άλλα VRF</li>
<li><strong>Όρια συμμόρφωσης</strong>: PCI, HIPAA, ή δίκτυα OT σε ξεχωριστούς τομείς δρομολόγησης</li>
<li><strong>Μηχανική κυκλοφορίας</strong>: Διαφορετικές πολιτικές δρομολόγησης ανά VRF</li>
</ol>
<h3>Το Εμπόριο Πολυπλοκότητας</h3>
<p>Όταν τα τμήματα πρέπει να επεκτείνονται μέσω πολλαπλών βαθμίδων, κάθε όριο L3 προσθέτει τη διαμόρφωση γενικά:</p>
<pre><code class="language-plantuml">@startuml Multi-VRF Path Through Tiers
skinparam backgroundColor #FEFEFE
title Multi-VRF Traffic Path: Camera to NVR

nwdiag {
    network Camera_Segment {
        address = &quot;VLAN 120\n10.2.36.0/24&quot;
        color = &quot;#FFDAB9&quot;
        description = &quot;VRF: SECURITY&quot;

        Camera [description = &quot;Camera&quot;];
        Access_SW [description = &quot;Access-SW\nSub-int: 10.2.0.40/30&quot;];
    }

    network Access_to_Dist {
        address = &quot;10.2.0.40/30&quot;
        color = &quot;#DDA0DD&quot;
        description = &quot;VRF: SECURITY&quot;

        Access_SW;
        Distribution [description = &quot;Distribution\nSub-int: 10.2.0.24/30&quot;];
    }

    network Dist_to_Core {
        address = &quot;10.2.0.24/30&quot;
        color = &quot;#B0E0E6&quot;
        description = &quot;VRF: SECURITY&quot;

        Distribution;
        Core [description = &quot;Core\nSub-int: 10.2.0.8/30&quot;];
    }

    network Core_to_IntEdge {
        address = &quot;10.2.0.8/30&quot;
        color = &quot;#E6E6FA&quot;
        description = &quot;VRF: SECURITY&quot;

        Core;
        Internal_Edge [description = &quot;Internal-Edge\nSub-int: 10.2.0.0/30&quot;];
    }

    network IntEdge_to_FW {
        address = &quot;10.2.0.0/30&quot;
        color = &quot;#FFE4E1&quot;
        description = &quot;VRF: SECURITY&quot;

        Internal_Edge;
        Firewall [description = &quot;Firewall\nInter-VRF Policy&quot;];
    }

    network DC_Path {
        address = &quot;VXLAN/EVPN&quot;
        color = &quot;#87CEEB&quot;
        description = &quot;Datacenter Fabric&quot;

        Firewall;
        Border_Leaf [description = &quot;Border-Leaf&quot;];
        Spine [description = &quot;Spine&quot;];
        Leaf [description = &quot;Leaf&quot;];
        NVR [description = &quot;NVR&quot;];
    }
}
@enduml
</code></pre>
<p><strong>Configuration πάνω κεφαλής:</strong></p>
<ul>
<li>5 επιμέρους παρεμβολές ανά VRF ανά διαδρομή</li>
<li>4 VRF × 5 sub-ints = 20 υπο-interfaces ανά διακόπτη</li>
<li>Προδιαγραφές πρωτοκόλλου δρομολόγησης σε κάθε VRF</li>
<li>Κανόνες για την κυκλοφορία μεταξύ VRF</li>
</ul>
<h3>Μετριαστικές στρατηγικές</h3>
<ol>
<li><strong>Όριο αριθμού VRF</strong>: Δημιουργία μόνο VRF για πραγματικές απαιτήσεις απομόνωσης</li>
<li><strong>Συγκέντρωση δρομολόγησης μεταξύ VRF</strong>: Ενιαίο σημείο πολιτικής τείχους προστασίας έναντι κατανεμημένων</li>
<li><strong>Χρήση VXLAN/EVPN</strong>: Επικάλυψη μειώνει τη φυσική υποδιάσταση sprawl</li>
<li><strong>Αυτόματη πρόβλεψη</strong>: Τα πρότυπα εξασφαλίζουν συνεπή διαμόρφωση</li>
<li><strong>Τεκμηρίωση του μοτίβου</strong>: Μόλις μάθουν, τα πρότυπα είναι πιο γρήγορα από την αναζήτηση</li>
</ol>
<hr />
<h2>Περίληψη: Κατασκευή ενός κλιμακούμενου προτύπου δικτύου</h2>
<p>Στόχος του modular network design είναι η δημιουργία ενός<strong>επαναλαμβανόμενο μοτίβο</strong>αυτό επιτρέπει:</p>
<p>| Scale | Sites | Pattern |
|-------|-------|---------|
| Small | 10,000+ | Collapsed UTM + single switch, /24 per site |
| Medium | 1,000+ | Edge + MCLAG distribution + access, /21 per site |
| Large | 100+ | Full modular (Edge, Internal Edge, Core, Distribution variants, DC fabric), /13-/15 per site |</p>
<h3>Κλειδί Takeways</h3>
<ol>
<li><strong>Οι ενότητες δημιουργούν όρια</strong>: Κάθε ενότητα έχει καθορισμένο σκοπό και διεπαφή</li>
<li><strong>Μοτίβο ενεργοποίησης κλίμακας</strong>: Ίδιος σχεδιασμός σε κάθε τοποθεσία μειώνει την εκπαίδευση και τα λάθη</li>
<li><strong>Τα VRF παρέχουν απομόνωση</strong>: Αλλά προσθέστε πολυπλοκότητα διαμόρφωσης σε κάθε βαθμίδα</li>
<li><strong>Ύλη υποδικτύου</strong>: Η προβλέψιμη αντιμετώπιση μειώνει το γνωστικό φορτίο</li>
<li><strong>Η κατανομή ποικίλλει ανάλογα με την ανάγκη</strong>: L3 δίπλα, MCLAG/LACP, ή σπονδυλική στήλη/φύλλο</li>
<li><strong>Δεξιό μέγεθος για το site</strong>: Μην υπερμηχανικές μικρές τοποθεσίες</li>
</ol>
<p>Με την καθιέρωση αυτών των προτύπων και την εφαρμογή τους με συνέπεια, οι οργανισμοί μπορούν να κατασκευάσουν δίκτυα που κλιμακώνονται από ένα και μόνο γραφείο τμήματος σε μια παγκόσμια επιχείρηση, διατηρώντας παράλληλα επιχειρησιακή απλότητα και στάση ασφαλείας.</p>
<hr />
<p><em>Άρθρο έκδοση 2.0 </em></p>
