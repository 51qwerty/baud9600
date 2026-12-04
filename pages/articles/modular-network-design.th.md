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

<h1>การออกแบบเครือข่ายเชิงกราน: สถาปัตยกรรมแบบ Squarable flimes</h1>
<h2>แนะ นํา ให้ ออก แบบ เครือ ข่าย สังคม</h2>
<p>เครือข่ายสาธารณูปโภค เป็นการฝึกการออกแบบเครือข่ายเป็นส่วนต่างๆ ที่ไม่ต่อเนื่องกัน แต่ละโมดูลมีฟังก์ชันเฉพาะ, ได้กําหนดขอบเขต, และเชื่อมต่อกับโมดูลที่ชิด ผ่านส่วนเชื่อมต่อแบบละเอียด วิธี นี้ จะ เปลี่ยน รูป แบบ เครือ ข่าย จาก ศิลปะ มา เป็น วินัย ทาง วิศวกรรม แบบ ซ้ํา ได้.</p>
<p>พลังของความเหลื่อมล้ํา คือความสามารถในการสร้างสรรค์<strong>รูปแบบที่คาดเดาได้</strong>ซึ่งสามารถนําไปใช้ได้อย่างต่อเนื่อง ตลอดระบบโครงสร้างพื้นฐานขององค์กร ไม่ว่าจะเป็นพื้นที่กว่าหมื่นแห่ง.</p>
<h2>เหตุ ผล ที่ มี ความ ขัด แย้ง กัน</h2>
<h3>ผล ประโยชน์ ทั่ว โลก</h3>
<p>○ ได้ รับ ประโยชน์
|----------------------------------------- |---
○<strong>การยิงแบบขยาย</strong>○ วิศวกร โสด สามารถ เข้าใจ ระบบ นิเวศ วิทยา ทั้ง หมด ○ ทีม ต่าง ๆ สามารถ ทํา งาน ได้ โดย โมดูล ○ ทํา ความ เข้าใจ เส้น ทาง เดิน เรือ ที่ เป็น เส้น ทาง ระหว่าง เจ้าของ มอดูล ○
○<strong>การไล่เลขทศนิยม</strong>○ เพิ่ม โมดูล ตาม ความ จําเป็น
○<strong>ความปลอดภัยที่สอดคล้องกัน</strong>○ นโยบาย เดียว กัน ทุก หน ทุก แห่ง
○<strong>ความเที่ยงตรงของปฏิบัติการ</strong>○ การใช้โปรแกรมแม่แบบอัตโนมัติ ○ การจัดการการเปลี่ยนแปลงมาตรฐาน ○
○<strong>ควบคุมค่าใช้จ่าย</strong>○ กําหนดขนาดให้ขวา ○ บักด์ สวาป โดยประเภทโมดูล | ไลฟ์ซีเคิลจัดการโดย Lunner |</p>
<h3>ข้อ ท้าทาย ที่ น่า กลัว</h3>
<p>องค์กรไม่ค่อยสงบ การ ออก แบบ แบบ แบบ เครื่อง บิน ต้อง จุ ได้:</p>
<ul>
<li><strong>100,000 + เว็บไซต์ขนาดเล็ก</strong>สํานักงาน สาขา สถาน ที่ ค้า ปลีก อาคาร ที่ อยู่ ห่าง ไกล</li>
<li><strong>เว็บไซต์ขนาดปานกลาง 1,000+</strong>2551 : สํานักงานเขต ศูนย์จําหน่าย โรงงานผลิต</li>
<li><strong>100+ เว็บไซต์ขนาดใหญ่</strong>สํานักงานใหญ่ ศูนย์ข้อมูล มหาวิทยาลัยใหญ่</li>
</ul>
<p>โดยไม่ต้องมีความคล่องตัว แต่ละเว็บไซต์จะกลายเป็นเกล็ดหิมะที่ไม่ซ้ํากัน ต้องการเอกสารที่กําหนดเอง ด้วย ความ ยืดหยุ่น วิศวกร ที่ เข้าใจ รูป แบบ สามารถ ทํา งาน ได้ อย่าง มี ประสิทธิภาพ ใน สถาน ที่ ใด ก็ ได้.</p>
<hr />
<h2>มอดูลเครือข่ายหลัก</h2>
<h3>มอดูล 1: Edate ของอินเทอร์เน็ต</h3>
<p>The Internet Edge คือที่ที่องค์กรของคุณพบกับโลกภายนอก มอดูลนี้บรรจุ:</p>
<ul>
<li><strong>วงจร WAN/ Internet</strong>(MPLS, DIA, วงกว้าง, LTE/5G)</li>
<li><strong>ตัวนําร่องขอบ</strong>(BGP looking, WAN หยุด)</li>
<li><strong>ไฟร์วอลล์</strong>(การตรวจสอบตามรัฐ, NAT, VPN)</li>
<li><strong>การตัดส่วน VLAN</strong>สําหรับแยกการทํางาน</li>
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
<p><strong>หลักการการออกแบบกุญแจ:</strong></p>
<ul>
<li>หมวด Reundant จาก ผู้ จัด หา หลาก หลาย</li>
<li>คู่คู่ปรับความจุสูงของไฟร์วอลล์</li>
<li>ล้างขอบเขตของ VLAN ระหว่างพื้นที่ความไว้วางใจ</li>
<li>L3 จุด-จุดเชื่อมโยงระหว่างเส้นทางไปยังไฟร์วอลล์</li>
</ul>
<hr />
<h3>มอดูล 2: ด้านใน / DMZ เทียน</h3>
<p>สําหรับ เว็บไซต์ ขนาด กลาง และ ขนาด ใหญ่ ขอบ ด้าน ภาย ใน เป็น ชั้น ที่ ใช้ สําหรับ บริการ ซึ่ง ต้อง มี การ ควบคุม การ รับ แสง หรือ ใช้ เป็น จุด เปลี่ยน ระหว่าง เขต ปลอด ภัย.</p>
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
<p><strong>บริการโดยทั่วไปในขอบภายใน:</strong></p>
<ul>
<li>โปรแกรมควบคุม LANC แบบไร้สาย (WLC)</li>
<li>ตัวกรองการตั้งค่าเว็บและเนื้อหา</li>
<li>ตัวรวม VPN</li>
<li>โครงสร้างพื้นฐาน DNS/ DHCP</li>
<li>โหลดเครื่องชั่งเงิน</li>
<li>โฮสต์กระโดด / เซิร์ฟเวอร์ย่อย</li>
</ul>
<hr />
<h3>มอดูล 3: เลเยอร์</h3>
<p>แกนเป็นกระดูกสันหลังความเร็วสูง ที่เชื่อมต่อโมดูลอื่น ๆ ทั้งหมด มันน่าจะเหมาะกับ:</p>
<ul>
<li>ค่าสูงสุดที่ผ่าน</li>
<li>อัตราการหน่วงน้อยที่สุด</li>
<li>มีความสามารถสูง</li>
<li>การส่งต่อแบบเรียบง่าย</li>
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
<p><strong>หลักการการออกแบบแกนหลัก:</strong></p>
<ul>
<li>ไม่มีอุปกรณ์ท้ายกระดาษที่แนบมาโดยตรง</li>
<li>L3 routing ระหว่างสวิตช์แกน (ไม่มีต้นไม้ที่สแปน)</li>
<li>พิมพ์แบบหลายรูปแบบแบบเท่ากัน (ECMP) สําหรับการโหลด</li>
<li>โพรโทคอลการรวมวัตถุแบบเร็ว</li>
</ul>
<hr />
<h3>มอดูล 4: เลเยอร์</h3>
<p>โครงสร้างชั้นสิ่งทอ จะรวมการสลับการเข้าใช้และบังคับใช้นโยบาย นี่คือจุดที่ตัวเลือกการออกแบบเครือข่าย มีความแตกต่างมากที่สุดตามความต้องการของเว็บไซต์.</p>
<hr />
<h2>ลวดลาย</h2>
<h3>ความเหลื่อมล้ํา 1: L3 Adjacent (การเข้าถึงแบบนอกระบบ)</h3>
<p>ในการออกแบบนี้ การจัดจําหน่ายและชั้นเข้าถึง<strong>ชิด L3</strong>สวิตช์การเข้าถึงแต่ละตัวมีเครือข่าย IP และเส้นทางโดยตรงที่จะจําหน่าย.</p>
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
<p><strong>ตัวอย่างการแทนที่ของเครือข่ายย่อย:</strong></p>
<p>| ลิ้งค์ | Subnet |
-
○ กระจาย ไป ยัง โคเร 10x 1.0/30, 10.x.4/30 |
| Det-A เข้าถึง 1 | 10.x 2.0/30 |
| Det-B to access-1 | 10.x.4/30 |
○ เข้าถึง 1 ผู้ใช้ VANDN | 10.x.32. 0/24 |
○ ผู้ใช้ October-2 VANDNAN | 10.x33.0/24 |</p>
<p><strong>ประโยชน์:</strong></p>
<ul>
<li>โดเมนแบบกระจายเสียง ที่แต่ละปุ่มผ่าน</li>
<li>การยิงปัญหาแบบ Sipply (เอกสารบรรจุไปยังเครือข่ายย่อย)</li>
<li>ไม่มีต้นไม้ที่สแปนระหว่างการกระจายตัวกับการเข้าถึง</li>
<li>สัมพัทธ์เป็นไปได้ที่ระดับการกระจายตัว</li>
</ul>
<p><strong>การพิจารณา:</strong></p>
<ul>
<li>ต้องการสวิตช์การเข้าใช้ L3-capable</li>
<li>การปรับแต่ง DHCP Telection ในแต่ละปุ่มผ่าน</li>
<li>การจัดการที่อยู่ IP ที่ซับซ้อนมากขึ้น</li>
</ul>
<hr />
<h3>Variation 2: MCLAG กับ LACP Tranks</h3>
<p>การออกแบบนี้ใช้<strong>เชื่อมโยงแบบหลาย ๆ แบบ</strong>ที่การกระจายตัวด้วย<strong>พันธบัตร LACP</strong>เพื่อเปิดสวิตซ์ที่มีวีเลน.</p>
<blockquote>
<p><strong>จุลชีพ ผู้ ผลิต</strong>2561: ซิสโก้เรียกรายการนี้ว่า VPC (ช่องพอร์ตวิกิตา) อาริสต้าใช้เอ็มแอลเอจี, จูนิเปอร์ใช้เอ็มซี-ลาจี และเอชพี/อารูบาใช้ VSX. พฤติกรรมการทํางานก็คล้ายๆ กันกับผู้ขาย.</p>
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
<p><strong>การวางตําแหน่ง SVI (VRP VIP บนช่องวางจําหน่าย):</strong></p>
<ul>
<li>VANDAN 100: 10.x.32. (1/4)</li>
<li>VAND 110: 10.x.64./24</li>
<li>VAND 120: 10.x.96./24</li>
</ul>
<p><strong>การปรับแต่ง vlan Truk:</strong></p>
<p>○ ท่า เรือ ชาแนล
|---------------------------------
| Po1 (MCLAG) | 100,110,120 | เข้าถึง 1 |
| PO2 (MCLAG) | 100,110,120,130 | เข้าถึง-2 |
| พ.ศ
○ ชน พื้น เมือง VANDN | 999 (ไม่ เคย ใช้) | — |</p>
<p><strong>MALAG ประโยชน์:</strong></p>
<ul>
<li>การส่งต่อแบบแอคทีฟ (ทั้ง 2 ลิงก์ที่ใช้ได้)</li>
<li>การล้มเหลวในวินาทีย่อย</li>
<li>สวิตช์ตรรกะเดียวจากมุมมองการเข้าใช้</li>
<li>ไม่มีต้นไม้ที่ถูกปิดกั้น</li>
</ul>
<p><strong>การพิจารณา:</strong></p>
<ul>
<li>VANDS สแปนสวิตต์เข้าหลายระบบ (โดเมนกระจายเสียงขนาดใหญ่)</li>
<li>เชื่อมต่อ MCLAG สามารถกลายเป็นเทป</li>
<li>ยังต้องใช้ STP เพื่อเป็นการป้องกันห่วง</li>
</ul>
<hr />
<h3>ความเหลื่อมล้ํา 3: พื้นผิวของแผ่นหมุน/ ลาดเอียง</h3>
<p>ในสภาพแวดล้อมที่จุด้วยข้อมูล, ชั้นการกระจายตัวจะกลายเป็น<strong>เส้นขอบ</strong>เชื่อมต่อผ้าสันหลัง/ลาฟ กับส่วนอื่นของเครือข่าย enterprise.</p>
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
<p><strong>รายละเอียด Fabric</strong></p>
<p>| ส่วนประกอบ | ฟังก์ชัน |
|---------------
○<strong>อันเดอร์เลย์</strong>○ เอบีจีพี (ASAN ต่อสวิตช์) หรือ OPF |
○<strong>โอเวอร์เลย์</strong>| VXLAN กับเครื่องควบคุม EVPN |
○<strong>เส้นขอบ</strong>| VXLANN-ถึง VVAND, เส้นทางภายนอก, Inter-VRF routing |
○<strong>Name=ไดเรกทอรีName</strong>สืบค้นเมื่อ:</p>
<p><strong>ประโยชน์:</strong></p>
<ul>
<li>ปรับขนาดใหญ่ทางแนวนอน (ต้องการเพิ่มคู่ใบ)</li>
<li>สถาปัตยกรรมของผ้าที่ไม่บล็อค</li>
<li>ความจุต่าง ๆ ผ่านทาง VRF/ VNI</li>
<li>รูปแบบการจราจรทางตะวันออกเฉียงใต้</li>
</ul>
<p><strong>การพิจารณา:</strong></p>
<ul>
<li>ความซับซ้อนของปฏิบัติการของ VXLAN/ DEPN</li>
<li>ต้องมีทักษะพิเศษ</li>
<li>ราคาอุปกรณ์ที่สูงกว่า</li>
</ul>
<hr />
<h2>โมดูล 5: เลเยอร์</h2>
<p>เลเยอร์ที่อุปกรณ์สิ้นสุดเชื่อมต่ออยู่ ไม่ ว่า จะ มี การ จําหน่าย จ่าย แจก มาก แค่ ไหน ก็ ตาม การ เปลี่ยน แปลง ทาง การ ค้า ก็ ทํา ให้ มี:</p>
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
<p><strong>คุณสมบัติความปลอดภัยระดับการเข้าใช้:</strong></p>
<ul>
<li>802.1X / MAB การตรวจสอบสิทธิ์</li>
<li>ส่งข้อมูลแบบไม่ตายตัว</li>
<li>รักษาความปลอดภัยพอร์ต</li>
<li>ค้นหา DHCP</li>
<li>ตรวจสอบแบบไม่ตายตัว</li>
<li>ป้องกันแหล่ง IP</li>
</ul>
<hr />
<h2>Unknown highlogy</h2>
<p>นี่เป็นวิธีเชื่อมต่อทุกโมดูลกับเครือข่ายของ enterprise ทั้งหมด</p>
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
<h2>การจัดลําดับที่อยู่ IP กับ VRF แบบย่อ</h2>
<h3>ความท้าทายของการแบ่งประเภทหลายประเภท การออกแบบ VRF หลายแบบ</h3>
<p>เมื่อเครือข่ายเติบโตมา รวมถึงพื้นที่รักษาความปลอดภัยหลายแห่ง หน่วยธุรกิจ หรือขอบเขตการปฏิบัติตาม,<strong>VRF (บันทึกและส่งต่อ)</strong>จัดโต๊ะแยกเส้นทาง อย่างไรก็ตาม การขยาย VRFs ผ่าน Times หลายตัว เพิ่มความซับซ้อน</p>
<ul>
<li>แต่ละ L3 กระโดดต้องใช้เรือดําน้ําขนส่ง</li>
<li>พื้นผิวย่อยคูณความซับซ้อนของการปรับแต่ง</li>
<li>การยิงคําหลายตาราง</li>
<li>เอกสารต้องติดตามสมาชิกของ VRF ที่ทุกเสมอ</li>
</ul>
<h3>เกมวางแผนของ Subnet</h3>
<p>Subnet Chema ออกแบบมาอย่างดี ทําให้รูปแบบที่สังเกตได้ ลดการโหลดการคิดและการตั้งค่าผิดพลาด.</p>
<h4>ตัวอย่าง: เครื่องขยายสัญญาณขนาดใหญ่ (10.0.0/13)</h4>
<p><strong>การจัดวางของไซต์:</strong>10.0.0.0/13 (Manuture Sitle Alpha) - 524, 286 โฮสต์ที่ใช้ได้</p>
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
<p><strong>รายละเอียดการส่งถ่ายข้อมูล (10.0.0/23 - 510 IPs ใช้ได้):</strong></p>
<p>| Subnet สืบค้นเมื่อ |
|----------------------
○ 10.0.0/30 | เอฟดับเบิลยู-อินไซด์ → Internal-Edge-A |
| 10.0.4/30 | เอฟดับเบิลยู-อินไซด์ → Internal-Edge-B |
| 10.0.8/30. | Internal-Edge-A → Core-A
| 10.0.12/30. | Internal-Edge-A→ Core-B |
| 10.0.16/30. | Internal-Edge-B→ Core-A |
| 10.0.20/30 | Internal-Edge-B→ Core-B |
| 10.0.24/30. | โคเร-เอ ชวาช-เอ |
○ 10.0.28/30 | Core-A
○ 10.0.32/30 | Core-B
| 10.0.36/30 | Core-B. สืบค้นเมื่อ 12 พฤษภาคม พ.ศ
| 10.0.40/30. |  Distribution access-SW-1 |
| 10.0.44/30. สืบค้นเมื่อ 17 พฤษภาคม พ.ศ
| | (พ.ศ</p>
<blockquote>
<p><strong>หมายเหตุ:</strong>/31 เครือข่ายย่อย (RFC 3021) ยังสามารถใช้สําหรับลิงก์จุดต่อจุด, พื้นที่อนุรักษ์.</p>
</blockquote>
<h3>รูป แบบ ที่ มี ประโยชน์</h3>
<p>เมื่อรูปแบบของเครือข่ายย่อยมีความสอดคล้องกัน ข้าม VRFs:</p>
<p>○ สิ่ง ที่ คุณ รู้
|-------------------------------------
| ส่วน เชื่อม ทรานซิท ใน นิติ บุคคล ใช้ 10.0.40/30 guest เท่ากันคือ 10.1.0.40/30 |
○ ผู้ใช้เข้าใช้ TOP-SW-5 อยู่ที่ 10.0.36.0/24 | กล้องรักษาความปลอดภัยบนสวิตต์เดียวกันคือ 10.2.36.0/24 |
| Site Alpha คือ 10.0.0/13 | Site Beta อาจจะเป็น 10.8.0/13 |</p>
<p>นี่ทําให้วิศวกร:</p>
<ul>
<li>ที่อยู่ IP โดยไม่ต้องปรึกษาเอกสาร</li>
<li>กําหนดเครือข่ายย่อยที่ปรับแต่งไว้แล้วผิดทันที</li>
<li>สร้างแม่แบบอัตโนมัติที่ทํางานร่วมกับทั้ง VRF</li>
<li>ฝึกพนักงานใหม่ในรูปแบบ ไม่จํา</li>
</ul>
<hr />
<h2>ต้นแบบขนาด Site</h2>
<h3>แม่แบบไซต์ขนาดเล็ก (สํานักงานสาขาย่อย)</h3>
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
<p><strong>บันทึกการออกแบบไซต์เล็ก:</strong></p>
<ul>
<li><strong>ออกแบบแบบยุบ</strong>): ทุกฟังก์ชันในฮาร์ดแวร์ขนาดเล็ก</li>
<li><strong>ซับเน็ต</strong>(/24 หรือ /23 ต่อเว็บไซต์)</li>
<li><strong>ตัวอย่าง</strong>10.00.1.0/24 (Site 001)</li>
</ul>
<h3>แม่แบบไซต์ปานกลาง (สํานักงานกลาง)</h3>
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
<p><strong>โน้ต ออก แบบ ปานกลาง:</strong></p>
<ul>
<li><strong>ความแหลมบางส่วน</strong>สืบค้นเมื่อ:</li>
<li><strong>ซับเน็ต</strong>(/21 ต่อเว็บไซต์ (2,046)</li>
<li><strong>ตัวอย่าง</strong>10.50.0.0/21 (Site 050)</li>
</ul>
<h3>แม่แบบไซต์ขนาดใหญ่ (Hadfours/ campus)</h3>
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
<p><strong>บันทึกการออกแบบไซต์ขนาดใหญ่:</strong></p>
<ul>
<li><strong>ความทึบแสงเต็มดวง</strong>(Tailers)</li>
<li><strong>ซับเน็ต</strong>–13 ถึง /15 ต่อเว็บไซต์ (ตามจํานวน VRF)</li>
<li><strong>ตัวอย่าง</strong>03/13 (HQ) - 524, 286 IP</li>
</ul>
<hr />
<h2>VRF และ L3 Secmentation: ผลประโยชน์และความซับซ้อน</h2>
<h3>ผลประโยชน์ของ L3 Secmentments with sub- interfaces</h3>
<ol>
<li><strong>การ ป้องกัน</strong>: การจราจรระหว่าง VRFs ต้องผ่านไฟร์วอลล์หรืออุปกรณ์นโยบาย</li>
<li><strong>ตัวบรรจุรัศมีระเบิด</strong>สืบค้นเมื่อ:</li>
<li><strong>ขอบเขตความซับซ้อน</strong>PCI, HISAA หรือเครือข่าย OT ในการแยกโดเมน</li>
<li><strong>วิศวกรรมจราจร</strong>สืบค้นเมื่อ:</li>
</ol>
<h3>การ ค้า ที่ ซับ ซ้อน</h3>
<p>เมื่อส่วนต้องขยายผ่าน tiers หลาย ๆ ขอบแต่ละ L3 เพิ่มค่าการปรับแต่ง:</p>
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
<p><strong>การปรับแต่งส่วนหัว:</strong></p>
<ul>
<li>ขนาดย่อย 5 ตัวต่อ VRF ต่อพาธ</li>
<li>4 VRFs x 5 ตัวย่อย = 20 ตัวย่อยต่อสวิตช์</li>
<li>การ ละเมิด โพรโทคอล ใน แต่ ละ VRF</li>
<li>เชื่อมต่อเส้นทางหรือระบบไฟร์วอลล์</li>
</ul>
<h3>เครื่อง มือ การ อพยพ</h3>
<ol>
<li><strong>จํากัดจํานวน VRF</strong>สืบค้นเมื่อ:</li>
<li><strong>จัดกึ่งกลางการค้นหาระหว่าง VRF</strong>ไฟร์วอลล์เดียว</li>
<li><strong>ใช้ VXLAN/ DEPN</strong>โอเวอร์เลย์ลดความหนาของพื้นผิว</li>
<li><strong>การจัดเตรียมอัตโนมัติ</strong>แปรงทาสี</li>
<li><strong>เอกสารรูปแบบ</strong>▪ เมื่อ ได้ เรียน รู้ แล้ว รูป แบบ ก็ เร็ว กว่า การ มอง ดู</li>
</ol>
<hr />
<h2>สรุป: สร้าง รูป แบบ เครือ ข่าย เครือ ข่าย ที่ รู้ จัก กัน ดี</h2>
<p>เป้าหมายของการออกแบบเครือข่าย<strong>รูปแบบที่ซ้ําได้</strong>ซึ่งทําให้:</p>
<p>○ สเกล ○ ซิ ตส เตอร์
|------------------------
| ขนาดเล็ก | 10,000+ |  Collapse  Collapse  Collapse  Collapse ยูทีเอ็ม + สวิตช์เดี่ยว, /24 ต่อเว็บไซต์ |
| ปานกลาง | 1,000+ | Edge + MCLAG การกระจายตัว + เข้าถึง, /21 ต่อเว็บไซต์ |
| ขนาด ใหญ่ | 100+ | Full Directer (Edge, Eddge, Internal Edge, Core, distributions, DC Fil), /13-15 ต่อเว็บไซต์ |</p>
<h3>การใช้กุญแจ</h3>
<ol>
<li><strong>มอดูลสร้างขอบเขต</strong>): แต่ละโมดูลมีวัตถุประสงค์และส่วนเชื่อมต่อที่นิยามไว้แล้ว</li>
<li><strong>รูปแบบเปิดใช้งานขนาด</strong>การออกแบบเดียวกันในทุกเว็บไซต์ลดการฝึกและความผิดพลาด</li>
<li><strong>VRFs ให้การแยก</strong>แต่เพิ่มความซับซ้อนของการปรับแต่งที่แต่ละเน็คเตอร์</li>
<li><strong>Subnet Chemas สําคัญ</strong>การ พูด คุย กัน อย่าง เหมาะ สม ช่วย ลด ความ กังวล ใน การ คิด</li>
<li><strong>การกระจายตัวต่าง ๆ โดยต้องการ</strong>L3 ชิด, MCLAG/LACP, หรือกระดูกสันหลัง/เลฟ</li>
<li><strong>ขนาดด้านขวาสําหรับเว็บไซต์</strong>ไซต์เล็กๆ</li>
</ol>
<p>โดยการสร้างรูปแบบเหล่านี้ และนําไปใช้อย่างสม่ําเสมอ องค์กรสามารถสร้างเครือข่ายที่ขยายจากสํานักงานสาขาเดียว.</p>
<hr />
<p><em>มาตราเวอร์ชัน 2. 0 | จัดพิมพ์ 2026-02-02 | ปรับปรุงด้วยแผนภาพ PlanumL nwdiag</em></p>
