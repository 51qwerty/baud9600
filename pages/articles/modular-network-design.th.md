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

<p><strong>บันทึกการออกแบบไซต์เล็ก:</strong></p>
<ul>
<li><strong>ออกแบบแบบยุบ</strong>): ทุกฟังก์ชันในฮาร์ดแวร์ขนาดเล็ก</li>
<li><strong>ซับเน็ต</strong>(/24 หรือ /23 ต่อเว็บไซต์)</li>
<li><strong>ตัวอย่าง</strong>10.00.1.0/24 (Site 001)</li>
</ul>
<h3>แม่แบบไซต์ปานกลาง (สํานักงานกลาง)</h3>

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

<p><strong>โน้ต ออก แบบ ปานกลาง:</strong></p>
<ul>
<li><strong>ความแหลมบางส่วน</strong>สืบค้นเมื่อ:</li>
<li><strong>ซับเน็ต</strong>(/21 ต่อเว็บไซต์ (2,046)</li>
<li><strong>ตัวอย่าง</strong>10.50.0.0/21 (Site 050)</li>
</ul>
<h3>แม่แบบไซต์ขนาดใหญ่ (Hadfours/ campus)</h3>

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
