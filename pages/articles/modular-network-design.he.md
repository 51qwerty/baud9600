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

<h1>Modular Network Design: A Scalable Architecture Framework</h1>
<h2>עיצוב רשת Modular Network Design</h2>
<p>מודולריות רשת היא הנוהג של תכנון רשתות כמו פלחות מקושרות, בנויות מטרה ולא מבנים מונוליטיים. כל מודול משרת פונקציה מסוימת, הגדיר גבולות, ומתחבר למודולים סמוכים באמצעות ממשקים ממושמעים היטב. גישה זו הופכת את עיצוב הרשת מאמנות למשמעת הנדסית חוזרת.</p>
<p>הכוח של המודולריות הוא ביכולתו ליצור<strong>תבניות צפויות</strong>זה יכול להיות מיושם באופן עקבי על כל טביעת הרגל של תשתיות הארגון - בין אם זה משתרע על עשרות אלפי אתרים קטנים, אלפי אתרים בינוניים, או מאות קמפוסים ארגוניים גדולים.</p>
<h2>למה נורמטיביות משנה</h2>
<h3>יתרונות בכל רשתות</h3>
<p>בונוס | Small Sites | Medium Sites | Large Sites
----------------------------------------------------------------------------------------------------
|<strong>פתרון בעיות</strong>מהנדס יחיד יכול להבין את הטופולוגיה כולה; צוותים יכולים להתמחות על ידי מודול | נתיבי הסלמה ברורים בין בעלי מודולים
|<strong>תגית: Scaling</strong>הוסף מודולים לפי הצורך | Clone מוכח דפוסים
|<strong>אבטחה עקבית</strong>אותה מדיניות בכל מקום | אחידות יציבה
|<strong>יעילות תפעול</strong>פריסה המבוססת על תבנית | הקצאה אוטומטית | ניהול שינוי סטנדרטי
|<strong>בקרת עלויות</strong>• איכות נכונה כל מודול | רכישת בולק על ידי סוג מודול | ניהול מחזור חיים על ידי שכבה</p>
<h3>The Scaling Challenge</h3>
<p>ארגונים לעתים רחוקות נשארים סטטיים. עיצוב מודולרי חייב להתאים:</p>
<ul>
<li><strong>10,000 אתרים קטנים</strong>משרדים, מיקומים קמעונאיים, מתקנים מרוחקים</li>
<li><strong>1,000 אתרים בינוניים</strong>משרדים אזוריים, מרכזי הפצה, מפעלי ייצור</li>
<li><strong>100+ אתרים גדולים</strong>מטה, מרכזי נתונים, קמפוסים גדולים</li>
</ul>
<p>ללא מודולריות, כל אתר הופך פתית שלג ייחודית הדורשת תיעוד מותאם אישית, הכשרה מיוחדת ופתרון בעיות חד פעמי. עם מודולריות, מהנדס שמבין את התבנית יכול לעבוד ביעילות בכל אתר.</p>
<hr />
<h2>מודול רשתות Core</h2>
<h3>המונחים: Internet Edge Segment</h3>
<p>האינטרנט Edge הוא המקום שבו הארגון שלך פוגש את העולם החיצון. מודול זה מכיל:</p>
<ul>
<li><strong>WAN / Internet Circles</strong>(MPLS, DIA, פס רחב, LTE/5G)</li>
<li><strong>המונחים:</strong>(BGP peering, WAN End)</li>
<li><strong>חומת אש</strong>(בדיקה ממשלתית, NAT, VPN End)</li>
<li><strong>VLAN</strong>הפרדה פונקציונלית</li>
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

<p><strong>עקרונות עיצוב מרכזיים:</strong></p>
<ul>
<li>מעגלים אדומים של ספקים מגוונים</li>
<li>טפט גבוה זמינות זוגות</li>
<li>גבולות ברורים בין אזורי אמון</li>
<li>L3 Point-to-point קישורים בין נתב ופיירוול</li>
</ul>
<hr />
<h3>המונחים: Internal Edge / DMZ Tier</h3>
<p>עבור אתרים בינוניים וגדולים, ה- Internal Edge מספק שכבת ggregation עבור שירותים הדורשים חשיפה מבוקרת או לשמש נקודות מעבר בין אזורי אבטחה.</p>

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

<p><strong>שירותים בדרך כלל ב- Internal Edge:</strong></p>
<ul>
<li>Wireless LAN Controller (WLC)</li>
<li>Web Proxies ופילטרי תוכן</li>
<li>VPN concentrators</li>
<li>תשתיות DNS/DHCP</li>
<li>תגית: Balancers</li>
<li>Jump מארחים / bastion server</li>
</ul>
<hr />
<h3>מודול 3: Core Layer</h3>
<p>הליבה היא עמוד השדרה המהיר המקשר בין כל המודולים האחרים. זה צריך להיות מותאם עבור:</p>
<ul>
<li>מקסימום באמצעותput</li>
<li>מינימום</li>
<li>זמינות גבוהה</li>
<li>פשוט, מהיר</li>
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

<p><strong>עקרונות עיצוב:</strong></p>
<ul>
<li>לא מחובר ישירות למשתמשי קצה</li>
<li>L3 routing בין מתגי ליבה (ללא עץ המשתרע)</li>
<li>שווה ערך רבפט (ECMP) עבור הפצה</li>
<li>פרוטוקולי התכנסות מהירים</li>
</ul>
<hr />
<h3>מודול 4: שכבת הפצה</h3>
<p>שכבת ההפצה מצטברת מתגי Access ואכיפת מדיניות. זה המקום שבו אפשרויות עיצוב רשת יש את הווריאציות ביותר בהתבסס על דרישות האתר.</p>
<hr />
<h2>המונחים: Tier Variations</h2>
<h3>המונחים: L3 Adjacent (Routed Access)</h3>
<p>בעיצוב זה, שכבות ההפצה והגישה הם<strong>L3</strong>לכל מתג גישה יש תת-רשת IP משלה ודרכים ישירות להפצה.</p>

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

<p><strong>המונחים:</strong></p>
<p>קישור | Subnet
----------
הפצה ל Core | 10.x.1.0/30, 10.x.1.4/30
Dist-A to Access-1 | 10.x.2.0/30
Dist-B to Access-1 | 10.x.2.4/30
Access-1 User VLAN | 10.x.32.0/24
Access-2 User VLAN | 10.x.33.0/24</p>
<p><strong>יתרונות:</strong></p>
<ul>
<li>בידוד התחום בכל מתג גישה</li>
<li>פתרון בעיות מפוכח (מספרים הכלולים ב- Subnet)</li>
<li>אין מעבר לעץ בין הפצה וגישה</li>
<li>Summarization אפשרי ב שכבת הפצה</li>
</ul>
<p><strong>שיקולים:</strong></p>
<ul>
<li>דרושים L3-capable Access tags</li>
<li>תצורה של DHCP לכל מתג גישה</li>
<li>ניהול IP מורכב יותר</li>
</ul>
<hr />
<h3>המונחים: MCLAG with LACP Trunks</h3>
<p>עיצוב זה משתמש<strong>Multi-Chassis Link Aggregation (MCLAG)</strong>הפצה עם<strong>LACP</strong>לגימני גישה שנשאו VLAN.</p>
<blockquote>
<p><strong>המונחים Terminology</strong>סיסקו מכנה את ערוץ ה- vPC (Virtual Port Channel), Arista משתמשת ב-MLAG, ג'וניפר משתמשת ב- MC-LAG, ו-HPE/Aruba משתמשת ב- VSX. התנהגות פונקציונלית דומה על ידי ספקים.</p>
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

<p><strong>SVI Placement (VRRP VIP on Distribution Pair):</strong></p>
<ul>
<li>VLAN 100: 10.x.32.1/24</li>
<li>VLAN 110: 10.x.64.1/24</li>
<li>VLAN 120: 10.x.96.1/24</li>
</ul>
<p><strong>VLAN Trunk Configuration:</strong></p>
<p>פורט-צ'נל | VLANs
...----------------------------------------
פו1 (MCLAG) | 100,110,120 | Access-1
פו2 (MCLAG) | 100,110,120,130 | Access-2
פו3 (MCLAG) | 100,110 | Access-3
Native VLAN | 999 (לא בשימוש)</p>
<p><strong>יתרונות MCLAG:</strong></p>
<ul>
<li>קידום פעיל (הן קישורים מנוצלים)</li>
<li>הכשל השני</li>
<li>מתג הגיוני יחיד מנקודת מבט גישה</li>
<li>לא חסימת עץ</li>
</ul>
<p><strong>שיקולים:</strong></p>
<ul>
<li>VLANs משתרעת על פני מתגי גישה מרובים (שטחים משודרים גדולים)</li>
<li>MCLAG peer-link יכול להפוך לצוואר בקבוק</li>
<li>STP עדיין נדרש כגיבוי למניעה</li>
</ul>
<hr />
<h3>מיקום: Border Leaf for Spine/Leaf Datacenter</h3>
<p>בסביבות מרכזי נתונים, שכבת ההפצה הופכת להיות<strong>Border Leaf</strong>מחבר את הבד עמוד השדרה/לף לשאר רשת הארגון.</p>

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

<p><strong>פרטים נוספים:</strong></p>
<p>המונחים: Function
----------
|<strong>המונחים</strong>EBGP (ASN לכל מתג) או OSPF
|<strong>Overlay</strong>VXLAN עם מטוס בקרת VPN
|<strong>Border Leaf</strong>VXLAN-to-VLAN Gateway, מסלולים חיצוניים, Inter-VRF routing
|<strong>תגית: Leaf Workloads</strong>אחסון, קול / מדע, תשתיות</p>
<p><strong>יתרונות:</strong></p>
<ul>
<li>סולם האופקי מסיבי (add על זוגות במידת הצורך)</li>
<li>אדריכלות ללא בלוק</li>
<li>תדירות באמצעות VRF/VNI</li>
<li>דפוסי תנועה מזרח-מערביים</li>
</ul>
<p><strong>שיקולים:</strong></p>
<ul>
<li>מורכבות תפעולית של VXLAN/EVPN</li>
<li>כישורים מיוחדים דרושים</li>
<li>עלויות ציוד גבוהות יותר</li>
</ul>
<hr />
<h2>קטגוריה 5: Access Layer</h2>
<p>שכבת Access היא המקום שבו מכשירים הקצה מתחברים. ללא קשר לטופולוגיה הפצה, מתגי הגישה מספקים:</p>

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

<p><strong>תכונות אבטחה שכבתיות:</strong></p>
<ul>
<li>802.1X / MAB אימות</li>
<li>דינמיקה VLAN</li>
<li>נמל אבטחה</li>
<li>DHCP snooping</li>
<li>דינמיקה ARP</li>
<li>IP Source Guard</li>
</ul>
<hr />
<h2>Total Modular Topology</h2>
<p>הנה איך כל המודולים מתחברים ליצירת רשת ארגונית מלאה:</p>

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
<h2>אסטרטגיה עם VRF Isolation</h2>
<h3>האתגר של Multi-Segment, Multi-VRF Design</h3>
<p>כאשר רשתות צומחות לכלול אזורי אבטחה מרובים, יחידות עסקיות או גבולות עמידה,<strong>VRF (Virtual Routing and Forwarding)</strong>מספק בידוד שולחן. עם זאת, הרחבת VRFs באמצעות מספר tiers מוסיפה מורכבות:</p>
<ul>
<li>כל דגם L3 דורש תת-תחבורה</li>
<li>מגמות משנה מכפילות מורכבות תצורה</li>
<li>פתרון בעיות טבלאות מרובות</li>
<li>מסמך חייב לעקוב אחר חברות VRF בכל שכבה</li>
</ul>
<h3>אסטרטגיית Subnet Schema</h3>
<p>Schema subnet מעוצב היטב עושה דפוסים לזיהוי, צמצום שגיאות עומס קוגניטיבי ותצורה.</p>
<h4>אתר הייצור הגדול (10.0.0.0/13)</h4>
<p><strong>אתר Allocation:</strong>10.0.0.0/13 (ניהול אתר אלפא) - 524,286 מארחים</p>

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

<p><strong>העברת מידע (10.0.0/23 - 510 IPable):</strong></p>
<p>תגית: Link Description
-------------------
10.0.0/30 | FW-Inside
10.0.0.4/30 | FW-Inside
10.0.8/30 | Internal-Edge-A
10.0.0.12/30 | Internal-Edge-A
10.0.0.16/30 | Internal-Edge-B
10.0.20/30 | Internal-Edge-B
10.0.24/30 | Core-A
10.0.28/30 | Core-A
10.0.0.32/30 | Core-B
10.0.0.36/30 | Core-B
10.0.0.40/30 | הפצה-A
10.0.0.44/30 | הפצה-B
(Pattern ממשיך)</p>
<blockquote>
<p><strong>הערה:</strong>/31 subnets (RFC 3021) ניתן להשתמש גם עבור קישורים נקודה לנקודה, שמירה על שטח כתובת.</p>
</blockquote>
<h3>יתרונות זיהוי דפוס</h3>
<p>כאשר תבניות תת-נט עקביות ב- VRFs:</p>
<p>מה אתה יודע / What You Can Infer
---------------------------------------
קישור המעבר בתאגיד משתמש 10.0.0.40/30; המקבילה לאורחים היא 10.1.0.40/30
משתמשי Access-SW-5 נמצאים ב-10.0.36.0/24 | מצלמות אבטחה באותו מתג הן 10.2.36.0/24
Site Alpha הוא 10.0.0.0.0/13 | אתר Beta יכול להיות 10.8.0.0/13</p>
<p>זה מאפשר למהנדסים:</p>
<ul>
<li>חיזוי כתובות IP ללא מסמכי ייעוץ</li>
<li>זיהוי תת-קרקעיות לא מוגדרות באופן מיידי</li>
<li>יצירת תבניות אוטומציה שפועלות ברחבי VRFs</li>
<li>לאמן צוות חדש על התבנית, לא תזכיר</li>
</ul>
<hr />
<h2>תבניות אתר</h2>
<h3>פורמט אתר קטן (Branch Office)</h3>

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

<p><strong>הערות עיצוב אתר קטן:</strong></p>
<ul>
<li><strong>עיצוב אבוד</strong>כל הפונקציות בחומרה מינימלית</li>
<li><strong>Subnet</strong>24/23 לאתר</li>
<li><strong>דוגמא</strong>10.100.1.0/24 (אתר 001)</li>
</ul>
<h3>פורמט אתר בינוני (Regional Office)</h3>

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

<p><strong>הערות עיצוב אתר בינוני:</strong></p>
<ul>
<li><strong>מודולריות</strong>המונחים: Distinct Edge and Access tiers</li>
<li><strong>Subnet</strong>• 21 לכל אתר (2,046 IPs)</li>
<li><strong>דוגמא</strong>10.50.0/21 (אתר 050)</li>
</ul>
<h3>פורמט אתר גדול (Head Quarters/Campus)</h3>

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

<p><strong>Site Design Notes:</strong></p>
<ul>
<li><strong>מידות שלמות</strong>כל הטיפים בנפרד פיזית</li>
<li><strong>Subnet</strong>13 עד 15 לאתר (מבוסס על ספירת VRF)</li>
<li><strong>דוגמא</strong>10.0.0.0/13 (HQ) - 524,286 IPs</li>
</ul>
<hr />
<h2>VRF ו- L3 Segmentation: יתרונות ומורכבות</h2>
<h3>היתרונות של L3 Segmentation with Sub-interfaces</h3>
<ol>
<li><strong>בידוד אבטחה</strong>תנועה בין VRFs חייבת לחצות חומת אש או מכשיר מדיניות</li>
<li><strong>Blast Radius Containment</strong>מגזר מבוזר לא יכול להגיע ישירות VRFs אחרים</li>
<li><strong>עקבו אחרי Boundaries</strong>PCI, HIPAA או OT רשתות בתחומים נפרדים</li>
<li><strong>הנדסה</strong>מדיניות שונה ל- VRF</li>
</ol>
<h3>סחר המורכבות</h3>
<p>כאשר מגזרים חייבים להרחיב באמצעות מספר tiers, כל גבול L3 מוסיף תצורה overhead:</p>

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

<p><strong>המונחים:</strong></p>
<ul>
<li>5 תת-קרקעיות ל- VRF בדרך</li>
<li>4 VRFs × 5 sub-ints = 20 sub-interfaces לכל מתג</li>
<li>חידוש פרוטוקולים בכל VRF</li>
<li>כללי ניווט או חומת אש לתנועה בין-VRF</li>
</ul>
<h3>אסטרטגיות מייגציה</h3>
<ol>
<li><strong>ספירת VRF</strong>רק ליצור VRFs דרישות בידוד אמיתיות</li>
<li><strong>המונחים:-VRF routing</strong>נקודת מדיניות של חומת אש יחידה לעומת הפצת</li>
<li><strong>שימוש ב-VXLAN/EVPN</strong>Overlay מקטין את ספירת תת-קרקעית פיזית</li>
<li><strong>אספקה אוטומטית</strong>תבניות מבטיחות תצורה עקבית</li>
<li><strong>מסמך התבנית</strong>פעם למדו, הדפוסים מהירים יותר מהמראה</li>
</ol>
<hr />
<h2>תגית: Building a Scalable Network Pattern</h2>
<p>המטרה של עיצוב רשת מודולרי היא ליצור<strong>דפוס חוזר</strong>זה מאפשר:</p>
<p>סולם | אתרים | תבנית
----------
קטן | 10,000+ | Collapsed UTM + מתג יחיד /24 לכל אתר
| Medium | 1000+ | Edge + MCLAG הפצה + גישה / 21 לכל אתר
גדול | 100+ | מודולרי מלא (Edge, Internal Edge, Core, גרסאות הפצה, DC הבד), / 13/15 לכל אתר</p>
<h3>דרושים Key Takeaways</h3>
<ol>
<li><strong>מודולים יוצרים גבולות</strong>לכל מודול יש מטרה מוגדרת וממשק</li>
<li><strong>תבניות מאפשרות</strong>אותו עיצוב בכל אתר מקטין אימון וטעויות</li>
<li><strong>VRFs מספק בידוד</strong>אבל להוסיף מורכבות תצורה בכל שכבה</li>
<li><strong>חומר schemas</strong>טיפול צפוי מפחית עומס קוגניטיבי</li>
<li><strong>הפצה משתנה לפי הצורך</strong>L3 הסמוך, MCLAG/LACP, או עמוד השדרה/leafafaf</li>
<li><strong>גודל מתאים לאתר</strong>אל תוותרו על אתרים קטנים יותר</li>
</ol>
<p>על ידי הקמת דפוסים אלה ויישום אותם באופן עקבי, ארגונים יכולים לבנות רשתות בקנה מידה של משרד סניף יחיד לארגון גלובלי - כל זאת תוך שמירה על פשטות תפעולית ונוחות אבטחה.</p>
<hr />
<p><em>גרסה 2.0 | Published 2026-02-02-02 | עדכון עם דיאגרמות PlantUML Nwdiag</em></p>
