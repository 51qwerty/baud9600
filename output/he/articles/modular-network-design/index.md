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
<p><strong>הערות עיצוב אתר קטן:</strong></p>
<ul>
<li><strong>עיצוב אבוד</strong>כל הפונקציות בחומרה מינימלית</li>
<li><strong>Subnet</strong>24/23 לאתר</li>
<li><strong>דוגמא</strong>10.100.1.0/24 (אתר 001)</li>
</ul>
<h3>פורמט אתר בינוני (Regional Office)</h3>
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
<p><strong>הערות עיצוב אתר בינוני:</strong></p>
<ul>
<li><strong>מודולריות</strong>המונחים: Distinct Edge and Access tiers</li>
<li><strong>Subnet</strong>• 21 לכל אתר (2,046 IPs)</li>
<li><strong>דוגמא</strong>10.50.0/21 (אתר 050)</li>
</ul>
<h3>פורמט אתר גדול (Head Quarters/Campus)</h3>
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
