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

```plantuml
@startuml Internet Edge Module
!define ICONURL https://raw.githubusercontent.com/Roemer/plantuml-office/master/office2014
skinparam backgroundColor #FEFEFE
skinparam handwritten false

nwdiag {
    internet [shape = cloud, description = "Internet"];

    network ISP_Transit {
        address = "VLAN 10-12"
        color = "#FFE4E1"
        description = "ISP/MPLS Transit"

        internet;
        ISP_A [description = "ISP-A\nCircuit"];
        ISP_B [description = "ISP-B\nCircuit"];
        MPLS [description = "MPLS\nCircuit"];
    }

    network Edge_Router_Segment {
        address = "VLAN 10,11,12"
        color = "#E6E6FA"
        description = "Edge Router Aggregation"

        ISP_A;
        ISP_B;
        MPLS;
        Edge_Router [description = "Edge Router\n(BGP Peering)"];
    }

    network FW_Outside {
        address = "VLAN 100"
        color = "#FFFACD"
        description = "Firewall Outside"

        Edge_Router;
        FW_Primary [description = "Firewall\nPrimary"];
        FW_Secondary [description = "Firewall\nSecondary"];
    }

    network FW_HA_Sync {
        address = "VLAN 101"
        color = "#F0FFF0"
        description = "HA Sync Link"

        FW_Primary;
        FW_Secondary;
    }

    network FW_Inside {
        address = "VLAN 102"
        color = "#E0FFFF"
        description = "To Internal Edge"

        FW_Primary;
        FW_Secondary;
    }
}
@enduml
```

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

```plantuml
@startuml Internal Edge Module
skinparam backgroundColor #FEFEFE

nwdiag {
    network From_Internet_Edge {
        address = "VLAN 102"
        color = "#E0FFFF"
        description = "From Firewall Inside"

        IntEdge_A [description = "Internal Edge\nSwitch A"];
        IntEdge_B [description = "Internal Edge\nSwitch B"];
    }

    network MCLAG_Peer {
        address = "Peer-Link"
        color = "#DDA0DD"
        description = "MCLAG/vPC Peer"

        IntEdge_A;
        IntEdge_B;
    }

    network WLC_Mgmt {
        address = "VLAN 200 - 10.x.200.0/24"
        color = "#FFE4B5"
        description = "WLC Management"

        IntEdge_A;
        IntEdge_B;
        WLC [description = "Wireless LAN\nController"];
    }

    network Proxy_Farm {
        address = "VLAN 201 - 10.x.201.0/24"
        color = "#FFDAB9"
        description = "Proxy Services"

        IntEdge_A;
        IntEdge_B;
        Proxy [description = "Web Proxy\nServers"];
    }

    network VPN_Services {
        address = "VLAN 202 - 10.x.202.0/24"
        color = "#E6E6FA"
        description = "VPN Termination"

        IntEdge_A;
        IntEdge_B;
        VPN [description = "VPN\nConcentrator"];
    }

    network Infrastructure {
        address = "VLAN 204 - 10.x.204.0/24"
        color = "#F0FFF0"
        description = "Infrastructure Services"

        IntEdge_A;
        IntEdge_B;
        DNS_DHCP [description = "DNS/DHCP\nServers"];
    }

    network To_Core {
        address = "VLAN 205"
        color = "#B0E0E6"
        description = "Core Transit"

        IntEdge_A;
        IntEdge_B;
    }
}
@enduml
```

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

```plantuml
@startuml Core Module
skinparam backgroundColor #FEFEFE

nwdiag {
    network From_Internal_Edge {
        address = "L3 Routed"
        color = "#B0E0E6"
        description = "From Internal Edge"

        Core_A [description = "Core Switch A\n100G Backbone"];
        Core_B [description = "Core Switch B\n100G Backbone"];
    }

    network Core_Interconnect {
        address = "100G+ ISL"
        color = "#FFB6C1"
        description = "High-Speed Interconnect\nOSPF/IS-IS/BGP"

        Core_A;
        Core_B;
    }

    network To_Distribution_1 {
        address = "L3 P2P"
        color = "#98FB98"
        description = "Building A"

        Core_A;
        Core_B;
        Dist_1 [description = "Distribution 1\n(L3 Adjacent)"];
    }

    network To_Distribution_2 {
        address = "L3 P2P"
        color = "#DDA0DD"
        description = "Building B"

        Core_A;
        Core_B;
        Dist_2 [description = "Distribution 2\n(MCLAG)"];
    }

    network To_Distribution_3 {
        address = "L3 P2P"
        color = "#FFDAB9"
        description = "Building C"

        Core_A;
        Core_B;
        Dist_3 [description = "Distribution 3\n(MCLAG)"];
    }

    network To_DC_Border {
        address = "L3 Routed"
        color = "#87CEEB"
        description = "Datacenter"

        Core_A;
        Core_B;
        Border_Leaf [description = "Border Leaf\n(DC Fabric)"];
    }
}
@enduml
```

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

```plantuml
@startuml Distribution Variation 1 - L3 Adjacent
skinparam backgroundColor #FEFEFE

nwdiag {
    network From_Core {
        address = "L3 ECMP"
        color = "#B0E0E6"
        description = "From Core Layer"

        Dist_A [description = "Distribution A\n(L3 Router)"];
        Dist_B [description = "Distribution B\n(L3 Router)"];
    }

    network Dist_iBGP {
        address = "iBGP Peering"
        color = "#DDA0DD"
        description = "ECMP/iBGP"

        Dist_A;
        Dist_B;
    }

    network P2P_Access_1 {
        address = "10.x.2.0/30"
        color = "#98FB98"
        description = "L3 Point-to-Point"

        Dist_A;
        Dist_B;
        Access_1 [description = "Access SW-1\n(L3 Gateway)"];
    }

    network P2P_Access_2 {
        address = "10.x.2.8/30"
        color = "#FFE4B5"
        description = "L3 Point-to-Point"

        Dist_A;
        Dist_B;
        Access_2 [description = "Access SW-2\n(L3 Gateway)"];
    }

    network P2P_Access_3 {
        address = "10.x.2.16/30"
        color = "#FFDAB9"
        description = "L3 Point-to-Point"

        Dist_A;
        Dist_B;
        Access_3 [description = "Access SW-3\n(L3 Gateway)"];
    }

    network User_VLAN_1 {
        address = "10.x.32.0/24"
        color = "#F0FFF0"
        description = "Users - SW1"

        Access_1;
        Laptop_1 [description = "Laptops"];
        Phone_1 [description = "Phones"];
    }

    network User_VLAN_2 {
        address = "10.x.33.0/24"
        color = "#FFF0F5"
        description = "Users - SW2"

        Access_2;
        Laptop_2 [description = "Laptops"];
        Camera_2 [description = "Cameras"];
    }

    network User_VLAN_3 {
        address = "10.x.34.0/24"
        color = "#F5FFFA"
        description = "Users - SW3"

        Access_3;
        Laptop_3 [description = "Workstations"];
        Camera_3 [description = "Cameras"];
    }
}
@enduml
```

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

```plantuml
@startuml Distribution Variation 2 - MCLAG
skinparam backgroundColor #FEFEFE

nwdiag {
    network From_Core {
        address = "L3 Routed Uplinks"
        color = "#B0E0E6"
        description = "From Core Layer"

        Dist_A [description = "Distribution A\n(MCLAG Member)"];
        Dist_B [description = "Distribution B\n(MCLAG Member)"];
    }

    network MCLAG_Peer_Link {
        address = "Peer-Link"
        color = "#FFB6C1"
        description = "MCLAG/vPC Peer-Link"

        Dist_A;
        Dist_B;
    }

    network LACP_To_Access {
        address = "Po1 - LACP Trunk"
        color = "#DDA0DD"
        description = "VLANs 100,110,120 Trunked"

        Dist_A;
        Dist_B;
        Access_1 [description = "Access SW-1\n(L2 Switch)"];
    }

    network Data_VLAN {
        address = "VLAN 100 - 10.x.32.0/24"
        color = "#98FB98"
        description = "Data VLAN"

        Access_1;
        Laptops [description = "Laptops\nWorkstations"];
    }

    network Voice_VLAN {
        address = "VLAN 110 - 10.x.64.0/24"
        color = "#FFE4B5"
        description = "Voice VLAN"

        Access_1;
        Phones [description = "IP Phones"];
    }

    network Security_VLAN {
        address = "VLAN 120 - 10.x.96.0/24"
        color = "#FFDAB9"
        description = "Security VLAN"

        Access_1;
        Cameras [description = "Cameras\nBadge Readers"];
    }
}
@enduml
```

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

```plantuml
@startuml Distribution Variation 3 - Border Leaf Datacenter
skinparam backgroundColor #FEFEFE

nwdiag {
    network Enterprise_Core {
        address = "L3 Routed (eBGP/OSPF)"
        color = "#B0E0E6"
        description = "From Enterprise Core"

        Border_A [description = "Border Leaf A\nVXLAN Gateway"];
        Border_B [description = "Border Leaf B\nVXLAN Gateway"];
    }

    network Border_EVPN {
        address = "VXLAN EVPN"
        color = "#DDA0DD"
        description = "EVPN Type-5 Routes"

        Border_A;
        Border_B;
        Spine_1 [description = "Spine 1"];
        Spine_2 [description = "Spine 2"];
    }

    network Spine_Fabric {
        address = "eBGP Underlay"
        color = "#FFB6C1"
        description = "Spine Layer"

        Spine_1;
        Spine_2;
    }

    network Leaf_Tier_1 {
        address = "VTEP"
        color = "#98FB98"
        description = "Compute Rack 1"

        Spine_1;
        Spine_2;
        Leaf_1 [description = "Leaf 1"];
        Leaf_2 [description = "Leaf 2"];
    }

    network Leaf_Tier_2 {
        address = "VTEP"
        color = "#FFE4B5"
        description = "Storage/Services"

        Spine_1;
        Spine_2;
        Leaf_3 [description = "Leaf 3"];
        Leaf_4 [description = "Leaf 4"];
    }

    network Server_Rack_1 {
        address = "VNI 10001"
        color = "#F0FFF0"
        description = "Compute Servers"

        Leaf_1;
        Leaf_2;
        Servers_1 [description = "Rack Servers\nVMs/Containers"];
    }

    network Storage_Network {
        address = "VNI 10002"
        color = "#FFDAB9"
        description = "Storage Arrays"

        Leaf_3;
        Storage [description = "SAN/NAS\nStorage"];
    }

    network Voice_Services {
        address = "VNI 10003"
        color = "#E6E6FA"
        description = "UC Systems"

        Leaf_4;
        PBX [description = "PBX/UC\nSystems"];
    }
}
@enduml
```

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

```plantuml
@startuml Access Layer Module
skinparam backgroundColor #FEFEFE

nwdiag {
    network Distribution_Uplink {
        address = "L3 or LACP Trunk"
        color = "#B0E0E6"
        description = "Uplinks to Distribution"

        Access_SW [description = "48-Port Access Switch\nPoE+ Capable"];
    }

    network Data_VLAN {
        address = "VLAN 100 - Ports 1-8, 25-32"
        color = "#98FB98"
        description = "Data VLAN"

        Access_SW;
        Laptops [description = "Laptops\nWorkstations"];
    }

    network Voice_VLAN {
        address = "VLAN 110 - Ports 9-16"
        color = "#FFE4B5"
        description = "Voice VLAN"

        Access_SW;
        Phones [description = "IP Phones"];
    }

    network Camera_VLAN {
        address = "VLAN 120 - Ports 17-24"
        color = "#FFDAB9"
        description = "Security VLAN"

        Access_SW;
        Cameras [description = "IP Cameras"];
    }

    network Wireless_VLAN {
        address = "VLAN 130 - Ports 33-40"
        color = "#DDA0DD"
        description = "Wireless AP VLAN"

        Access_SW;
        APs [description = "Wireless APs"];
    }

    network Mgmt_VLAN {
        address = "VLAN 999 - Ports 41-44"
        color = "#F0FFF0"
        description = "Management VLAN"

        Access_SW;
    }
}
@enduml
```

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

```plantuml
@startuml Complete Modular Network Topology
skinparam backgroundColor #FEFEFE
title Complete Enterprise Modular Network

nwdiag {
    internet [shape = cloud, description = "Internet/WAN"];

    network Internet_Edge {
        address = "Module 1"
        color = "#FFE4E1"
        description = "INTERNET EDGE MODULE"

        internet;
        ISP_A [description = "ISP-A"];
        ISP_B [description = "ISP-B"];
        MPLS [description = "MPLS"];
        Edge_RTR [description = "Edge Router"];
        FW_A [description = "FW-A"];
        FW_B [description = "FW-B"];
    }

    network Internal_Edge {
        address = "Module 2"
        color = "#E6E6FA"
        description = "INTERNAL EDGE / DMZ MODULE"

        FW_A;
        FW_B;
        IntEdge_A [description = "IntEdge-A"];
        IntEdge_B [description = "IntEdge-B"];
        WLC [description = "WLC"];
        Proxy [description = "Proxy"];
        VPN [description = "VPN"];
        DNS [description = "DNS/DHCP"];
    }

    network Core {
        address = "Module 3"
        color = "#B0E0E6"
        description = "CORE MODULE"

        IntEdge_A;
        IntEdge_B;
        Core_A [description = "Core-A"];
        Core_B [description = "Core-B"];
    }

    network Distribution_L3 {
        address = "Variation 1"
        color = "#98FB98"
        description = "DIST - L3 Adjacent\n(Building A)"

        Core_A;
        Core_B;
        Dist_1A [description = "Dist-1A"];
        Dist_1B [description = "Dist-1B"];
        Access_L3 [description = "Access\n(L3)"];
    }

    network Distribution_MCLAG {
        address = "Variation 2"
        color = "#DDA0DD"
        description = "DIST - MCLAG\n(Building B)"

        Core_A;
        Core_B;
        Dist_2A [description = "Dist-2A"];
        Dist_2B [description = "Dist-2B"];
        Access_L2 [description = "Access\n(L2)"];
    }

    network Datacenter {
        address = "Variation 3"
        color = "#FFE4B5"
        description = "DATACENTER\n(Spine/Leaf)"

        Core_A;
        Core_B;
        Border_Leaf [description = "Border\nLeaf"];
        Spine [description = "Spine"];
        Leaf [description = "Leaf"];
        Servers [description = "Servers\nStorage\nPBX"];
    }

    network Campus_Users {
        address = "End Devices"
        color = "#F0FFF0"
        description = "Campus Users"

        Access_L3;
        Access_L2;
        Users [description = "Laptops\nPhones\nCameras"];
    }
}
@enduml
```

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

```plantuml
@startuml VRF Subnet Schema
skinparam backgroundColor #FEFEFE
title Large Site VRF Allocation Schema (10.0.0.0/13)

nwdiag {
    network Corporate_VRF {
        address = "VRF: CORPORATE\n10.0.0.0/17"
        color = "#98FB98"
        description = "Production Users"

        Corp_Transit [description = "Transit\n10.0.0.0/23"];
        Corp_Users [description = "Users\n10.0.32.0/19"];
        Corp_Voice [description = "Voice\n10.0.64.0/19"];
        Corp_Wireless [description = "Wireless\n10.0.96.0/19"];
        Corp_Server [description = "Servers\n10.0.112.0/20"];
    }

    network Guest_VRF {
        address = "VRF: GUEST\n10.1.0.0/17"
        color = "#FFE4B5"
        description = "Visitor Network"

        Guest_Transit [description = "Transit\n10.1.0.0/23"];
        Guest_Users [description = "Users\n10.1.32.0/19"];
    }

    network Security_VRF {
        address = "VRF: SECURITY\n10.2.0.0/17"
        color = "#FFDAB9"
        description = "Physical Security"

        Sec_Transit [description = "Transit\n10.2.0.0/23"];
        Sec_Camera [description = "Cameras\n10.2.32.0/19"];
        Sec_Badge [description = "Badge Readers\n10.2.64.0/19"];
        Sec_NVR [description = "NVR/VMS\n10.2.96.0/20"];
    }

    network IOT_VRF {
        address = "VRF: IOT\n10.3.0.0/17"
        color = "#E6E6FA"
        description = "Manufacturing OT"

        IOT_Transit [description = "Transit\n10.3.0.0/23"];
        IOT_PLC [description = "PLCs\n10.3.32.0/19"];
        IOT_HMI [description = "HMIs\n10.3.64.0/19"];
        IOT_SCADA [description = "SCADA\n10.3.96.0/20"];
    }
}
@enduml
```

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

```plantuml
@startuml Small Site Template
skinparam backgroundColor #FEFEFE
title Small Site Template (< 50 users)

nwdiag {
    internet [shape = cloud];

    network WAN {
        color = "#FFE4E1"
        description = "ISP/MPLS Circuit"

        internet;
        UTM [description = "UTM/SD-WAN\nAppliance\n(Router+FW+VPN+WLC)"];
    }

    network LAN {
        address = "10.100.x.0/24"
        color = "#98FB98"
        description = "Single Subnet"

        UTM;
        Access [description = "Access Switch\n(or UTM ports)"];
    }

    network Endpoints {
        color = "#F0FFF0"
        description = "End Devices"

        Access;
        AP [description = "WiFi AP"];
        Users [description = "Users"];
        Phones [description = "Phones"];
    }
}
@enduml
```

<p><strong>Μικρές σημειώσεις σχεδιασμού site:</strong></p>
<ul>
<li><strong>Καταρρέουσα σχεδίαση</strong>: Όλες οι λειτουργίες στο ελάχιστο υλικό</li>
<li><strong>Υποδίκτυο</strong>: /24 ή /23 ανά τοποθεσία</li>
<li><strong>Παράδειγμα</strong>: 10.100.1.0/24 (Site 001)</li>
</ul>
<h3>Μέσο Πρότυπο Ιστοσελίδας (Περιφερειακό Γραφείο)</h3>

```plantuml
@startuml Medium Site Template
skinparam backgroundColor #FEFEFE
title Medium Site Template (50-500 users)

nwdiag {
    internet [shape = cloud];

    network WAN_Edge {
        color = "#FFE4E1"
        description = "Internet Edge"

        internet;
        ISP_A [description = "ISP-A"];
        ISP_B [description = "ISP-B/MPLS"];
        Edge_RTR [description = "Edge Router"];
    }

    network Firewall_Tier {
        color = "#FFDAB9"
        description = "Firewall HA Pair"

        Edge_RTR;
        FW_A [description = "FW-A"];
        FW_B [description = "FW-B"];
    }

    network Distribution {
        address = "10.50.x.0/21"
        color = "#DDA0DD"
        description = "MCLAG Distribution\n(Dist/Core Combined)"

        FW_A;
        FW_B;
        Dist_A [description = "Dist-A"];
        Dist_B [description = "Dist-B"];
    }

    network Access_Tier {
        color = "#98FB98"
        description = "Access Switches (LACP)"

        Dist_A;
        Dist_B;
        Acc1 [description = "Acc1"];
        Acc2 [description = "Acc2"];
        Acc3 [description = "Acc3"];
        Acc4 [description = "Acc4"];
        Acc5 [description = "Acc5"];
    }

    network Users {
        color = "#F0FFF0"
        description = "End Devices"

        Acc1;
        Acc2;
        Acc3;
        Acc4;
        Acc5;
        Endpoints [description = "Laptops/Phones\nCameras/APs"];
    }
}
@enduml
```

<p><strong>Μεσαίου σχεδιασμού site σημειώσεις:</strong></p>
<ul>
<li><strong>Μερική συχνότητα</strong>: Διακριτικά άκρα και βαθμίδες πρόσβασης</li>
<li><strong>Υποδίκτυο</strong>: 21 ανά τοποθεσία (2.046 IPs)</li>
<li><strong>Παράδειγμα</strong>10.50.0.0/21 (Δάση 050)</li>
</ul>
<h3>Μεγάλο Πρότυπο Ιστοσελίδας (κεφάλαια/Campus)</h3>

```plantuml
@startuml Large Site Template
skinparam backgroundColor #FEFEFE
title Large Site Template (500+ users)

nwdiag {
    internet [shape = cloud];

    network Internet_Edge {
        color = "#FFE4E1"
        description = "INTERNET EDGE MODULE"

        internet;
        ISP_A [description = "ISP-A"];
        ISP_B [description = "ISP-B"];
        MPLS [description = "MPLS"];
        Edge_RTR [description = "Edge-RTR"];
        FW_A [description = "FW-A"];
        FW_B [description = "FW-B"];
    }

    network Internal_Edge {
        color = "#E6E6FA"
        description = "INTERNAL EDGE MODULE"

        FW_A;
        FW_B;
        IntEdge_A [description = "IntEdge-A"];
        IntEdge_B [description = "IntEdge-B"];
        WLC [description = "WLC"];
        Proxy [description = "Proxy"];
        VPN [description = "VPN"];
        DNS [description = "DNS"];
    }

    network Core {
        color = "#B0E0E6"
        description = "CORE MODULE"

        IntEdge_A;
        IntEdge_B;
        Core_A [description = "Core-A"];
        Core_B [description = "Core-B"];
    }

    network Dist_Var1 {
        color = "#98FB98"
        description = "L3 Adjacent"

        Core_A;
        Core_B;
        Dist_1 [description = "Dist-1"];
        Access_1 [description = "Access"];
    }

    network Dist_Var2 {
        color = "#DDA0DD"
        description = "MCLAG Trunk"

        Core_A;
        Core_B;
        Dist_2 [description = "Dist-2"];
        Access_2 [description = "Access"];
    }

    network Dist_Var3 {
        color = "#FFE4B5"
        description = "MCLAG Trunk"

        Core_A;
        Core_B;
        Dist_3 [description = "Dist-3"];
        Access_3 [description = "Access"];
    }

    network Datacenter {
        color = "#87CEEB"
        description = "SPINE/LEAF DC"

        Core_A;
        Core_B;
        Border [description = "Border-Leaf"];
        Spine [description = "Spine"];
        Leaf [description = "Leaf"];
        Servers [description = "Servers"];
    }
}
@enduml
```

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

```plantuml
@startuml Multi-VRF Path Through Tiers
skinparam backgroundColor #FEFEFE
title Multi-VRF Traffic Path: Camera to NVR

nwdiag {
    network Camera_Segment {
        address = "VLAN 120\n10.2.36.0/24"
        color = "#FFDAB9"
        description = "VRF: SECURITY"

        Camera [description = "Camera"];
        Access_SW [description = "Access-SW\nSub-int: 10.2.0.40/30"];
    }

    network Access_to_Dist {
        address = "10.2.0.40/30"
        color = "#DDA0DD"
        description = "VRF: SECURITY"

        Access_SW;
        Distribution [description = "Distribution\nSub-int: 10.2.0.24/30"];
    }

    network Dist_to_Core {
        address = "10.2.0.24/30"
        color = "#B0E0E6"
        description = "VRF: SECURITY"

        Distribution;
        Core [description = "Core\nSub-int: 10.2.0.8/30"];
    }

    network Core_to_IntEdge {
        address = "10.2.0.8/30"
        color = "#E6E6FA"
        description = "VRF: SECURITY"

        Core;
        Internal_Edge [description = "Internal-Edge\nSub-int: 10.2.0.0/30"];
    }

    network IntEdge_to_FW {
        address = "10.2.0.0/30"
        color = "#FFE4E1"
        description = "VRF: SECURITY"

        Internal_Edge;
        Firewall [description = "Firewall\nInter-VRF Policy"];
    }

    network DC_Path {
        address = "VXLAN/EVPN"
        color = "#87CEEB"
        description = "Datacenter Fabric"

        Firewall;
        Border_Leaf [description = "Border-Leaf"];
        Spine [description = "Spine"];
        Leaf [description = "Leaf"];
        NVR [description = "NVR"];
    }
}
@enduml
```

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
