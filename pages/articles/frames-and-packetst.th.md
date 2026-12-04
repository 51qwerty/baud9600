

<!--
.. หัวเรื่อง: เฟรมและแพ็คเก็ต
.. slug: เฟรมและแพ็กเก็ต
.. วันที่: 26-12-2025 15:00:00 UTC
.. tags: ระบบเครือข่าย, เครื่องคิดเลข, เครื่องมือ
.. หมวดหมู่:
.. ลิงค์:
.. คำอธิบาย: Frames & Packets - บทความอ้างอิงระบบเครือข่าย
.. ประเภท: ข้อความ
-->

# อีเธอร์เน็ตเฟรม

Ethernet Frames อยู่ที่ชั้น Data Link ของรุ่น OSI 7 Layer  เป็นบล็อกเครือข่ายพื้นฐานของเครือข่าย IP สมัยใหม่  เนื่องจากระบบดึงข้อมูลออกจากสายทางกายภาพ Ethernet Frame จึงเป็นเลเยอร์แรกที่ต้องถอดออกหรือแยกส่วนก่อนที่จะอ่านข้อมูล

### อีเธอร์เน็ตเฟรม

<table style="width:100%" border="1px สีดำทึบ">
<tr>
<td class="text-center">8 ไบต์</td>
<td class="text-center">1 ไบต์</td>
<td class="text-center">6 ไบต์</td>
<td class="text-center">6 ไบต์</td>
<td class="text-center">4 ไบต์</td>
<td class="text-center">2 ไบต์</td>
<td class="text-center">9000 ไบต์ (จัมโบ้เฟรม)</td>
<td class="text-center">4 ไบต์</td>
</tr>
<tr>
<td class="text-center">คำนำ</td>
<td class="text-center">SFD (เริ่มขอบเขตเฟรม)</td>
<td class="text-center">ที่อยู่ปลายทาง</td>
<td class="text-center">ที่อยู่แหล่งที่มา</td>
<td class="text-center">แท็ก VLAN</td>
<td class="text-center">ประเภท / ความยาว</td>
<td class="text-center">ข้อมูล</td>
<td class="text-center">ลำดับการตรวจสอบเฟรม (CRC)</td>
</tr>
</ตาราง>



---

# IPv4 และ IPv6

ทั้ง IPv4 และ IPv6 อยู่ที่เลเยอร์เครือข่ายของโมเดล OSI 7 Layer พวกเขาจัดเตรียมที่อยู่สำหรับระบบในการสื่อสารภายนอกซับเน็ตท้องถิ่น เมื่อระบบแยกส่วน Ethernet Frame แล้ว ระบบจะประเมินข้อมูล IP ที่นำเสนอ IPv4 ถูกสร้างขึ้นในปี 1981 โดยเป็นส่วนหนึ่งของ IETF RFC 791 แต่ถูกนำไปใช้ครั้งแรกในปี [1983](<https://www.iana.org/numbers>) อย่างไรก็ตาม เมื่ออินเทอร์เน็ตเติบโตขึ้น ก็เห็นได้ชัดว่าพื้นที่ IPv4 สาธารณะจะถูกใช้จนหมด ซึ่งนำไปสู่การสร้าง IPv6 พื้นที่ที่อยู่ IPv4 หมดลงอย่างเป็นทางการเมื่อวันที่ [24 กันยายน 2558](<https://www.arin.net/resources/request/ipv4_countdown.html>) เนื่องจากขณะนี้ IPv6 จึงเป็นสิ่งเดียวที่สามารถซื้อได้จาก [ARIN](<https://www.arin.net>) ซึ่งเป็น American Registry of Internet Numbers [IANA](<https://www.iana.org>) เป็นผู้จัดงานระดับโลกของพื้นที่ที่อยู่อินเทอร์เน็ตและยังมีภูมิภาคอื่นๆ


### ส่วนหัว IPv4

<table style="width:100%" border="1px สีดำทึบ">
<tr>
<td colspan="33" class="text-center">ส่วนหัว IPv4 (32 บิต)</td>
</tr>
<tr><td class="text-center" colspan="1">ไบต์เริ่มต้น</td>
<td class="text-center" colspan="8">ไบต์</td>
<td class="text-center" colspan="8">ไบต์</td>
<td class="text-center" colspan="8">ไบต์</td>
<td class="text-center" colspan="8">ไบต์</td>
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
<td class="text-center" colspan="4">เวอร์ชัน</td>
<td class="text-center" colspan="4">IHL (เลนส่วนหัว)</td>
<td class="text-center" colspan="8">ประเภทของเซิร์ฟเวอร์ (TOS)</td>
<td class="text-center" colspan="16">ความยาวรวม</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="16">การระบุตัวตน</td>
<td class="text-center" colspan="3">ค่าสถานะ IP</td>
<td class="text-center" colspan="13">ออฟเซ็ตแฟรกเมนต์</td>
</tr>
<tr>
<td class="text-center">8</td>
<td class="text-center" colspan="8">เวลาต่อบรรทัด (TTL)</td>
<td class="text-center" colspan="8">โปรโตคอล</td>
<td class="text-center" colspan="16">การตรวจสอบส่วนหัว</td>
</tr>
<tr>
<td class="text-center">12</td>
<td class="text-center" colspan="32">ที่อยู่แหล่งที่มา</td>
</tr>
<tr>
<td class="text-center">16</td>
<td class="text-center" colspan="32">ที่อยู่ปลายทาง</td>
</tr>
<tr>
<td class="text-center">20</td>
<td class="text-center" colspan="32">ตัวเลือก IP (ความยาวผันแปร ไม่บังคับ ไม่ธรรมดา)</td>
</tr>
</ตาราง>

### ส่วนหัว IPv6

<table style="width:100%" border="1px สีดำทึบ">
<tr>
<td colspan="33" class="text-center">ส่วนหัว IPv6 (128 บิต)</td>
</tr>
<tr><td class="text-center" colspan="1">ไบต์เริ่มต้น</td>
<td class="text-center" colspan="8">ไบต์</td>
<td class="text-center" colspan="8">ไบต์</td>
<td class="text-center" colspan="8">ไบต์</td>
<td class="text-center" colspan="8">ไบต์</td>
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
<td class="text-center" colspan="4">เวอร์ชัน</td>
<td class="text-center" colspan="8">ชั้นการจราจร</td>
<td class="text-center" colspan="20">ป้ายกำกับการไหล</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="16">ความยาวของเพย์โหลด</td>
<td class="text-center" colspan="8">ส่วนหัวถัดไป</td>
<td class="text-center" colspan="8">ขีดจำกัดฮอป</td>
</tr>
<tr>
<td class="text-center">8-20</td>
<td class="text-center" colspan="32">ที่อยู่แหล่งที่มา</td>
</tr>
<tr>
<td class="text-center">24 - 36</td>
<td class="text-center" colspan="32">ที่อยู่ปลายทาง</td>
</tr>
</ตาราง>


#ส่วนหัว TCP

TCP เป็นหนึ่งในเลเยอร์การห่อหุ้มสุดท้ายก่อนที่จะเข้าสู่ระบบปฏิบัติการ โดยทั่วไปเซิร์ฟเวอร์จะรับฟังพอร์ตเฉพาะเพื่อให้โปรโตคอลทำงานได้ ตัวอย่างเช่น เว็บเซิร์ฟเวอร์ที่ไม่ได้เข้ารหัสมักจะฟังบนพอร์ต TCP 80

<table style="width:100%" border="1px สีดำทึบ">
<tr>
<td colspan="33" class="text-center">ส่วนหัว TCP (60 ไบต์)</td>
</tr>
<tr>
<td class="text-center" colspan="1">ไบต์เริ่มต้น</td>
<td class="text-center" colspan="8">ไบต์</td>
<td class="text-center" colspan="8">ไบต์</td>
<td class="text-center" colspan="8">ไบต์</td>
<td class="text-center" colspan="8">ไบต์</td>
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
<td class="text-center" colspan="16">พอร์ตต้นทาง # (16 บิต)</td>
<td class="text-center" colspan="16">พอร์ตปลายทาง # (16 บิต)</td>
</tr>
<tr>
<td class="text-center">4/td>
<td class="text-center" colspan="32">หมายเลขลำดับ (32 บิต)</td>
</tr>
<tr>
<td class="text-center">8</td>
<td class="text-center" colspan="32">หมายเลขการตอบรับ (32 บิต)</td>
</tr>
<tr>
<td class="text-center">12</td>
<td class="text-center" colspan="4">ความยาวส่วนหัว (4)</td>
<td class="text-center" colspan="6">สงวนไว้ (6)</td>
<td class="text-center" colspan="1">URG</td>
<td class="text-center" colspan="1">ระดาษ</td>
<td class="text-center" colspan="1">PSH</td>
<td class="text-center" colspan="1">RST</td>
<td class="text-center" colspan="1">SYN</td>
<td class="text-center" colspan="1">FIN</td>
<td class="text-center" colspan="16">ขนาดหน้าต่าง (16 บิต)</td>
</tr>
<tr>
<td class="text-center">16</td>
<td class="text-center" colspan="16">การตรวจสอบ TCP (16 บิต)</td>
<td class="text-center" colspan="16">ตัวชี้ด่วน (16 บิต)</td>
</tr>
<tr>
<td class="text-center">20</td>
<td class="text-center" colspan="32">ตัวเลือก (ถ้ามี ความยาวผันแปรได้ เสริมด้วย 0)</td>
</tr>
<tr>
<td class="text-center">24</td>
<td class="text-center" colspan="32">เพย์โหลดข้อมูลจริง</td>
</tr>
</ตาราง>
  
# ส่วนหัว UDP

UDP อยู่ในระดับเดียวกับ TCP ซึ่งเป็นหนึ่งในเลเยอร์การห่อหุ้มสุดท้ายก่อนที่จะเข้าสู่ระบบปฏิบัติการ โดยทั่วไปเซิร์ฟเวอร์จะรับฟังพอร์ตเฉพาะเพื่อให้โปรโตคอลทำงานได้ ตัวอย่างเช่น เซิร์ฟเวอร์ DHCP จะแสดงรายการบนพอร์ต UDP 67 และ 68 สำหรับคำขอ DHCP

<table style="width:100%" border="1px สีดำทึบ">
<tr>
<td colspan="33" class="text-center">ส่วนหัว UDP (8 ไบต์)</td>
</tr>
<tr>
<td class="text-center" colspan="1">ไบต์เริ่มต้น</td>
<td class="text-center" colspan="8">ไบต์</td>
<td class="text-center" colspan="8">ไบต์</td>
<td class="text-center" colspan="8">ไบต์</td>
<td class="text-center" colspan="8">ไบต์</td>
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
<td class="text-center" colspan="16">พอร์ตต้นทาง # (16 บิต)</td>
<td class="text-center" colspan="16">พอร์ตปลายทาง # (16 บิต)</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="16">ความยาว (16 บิต)</td>
<td class="text-center" colspan="16">เช็คซัม (16 บิต)</td>
</tr>
</ตาราง>
  
# ส่วนหัว ICMP

ICMP อยู่ในระดับเดียวกับ TCP และ UDP แต่ใช้สำหรับการควบคุมเครือข่ายด้วย ARP และ ping

<table style="width:100%" border="1px สีดำทึบ">
<tr>
<td colspan="33" class="text-center">ส่วนหัว ICMP (8 ไบต์)</td>
</tr>
<tr>
<td class="text-center" colspan="1">ไบต์เริ่มต้น</td>
<td class="text-center" colspan="8">ไบต์</td>
<td class="text-center" colspan="8">ไบต์</td>
<td class="text-center" colspan="8">ไบต์</td>
<td class="text-center" colspan="8">ไบต์</td>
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
<td class="text-center" colspan="8">ประเภท (8 บิต)</td>
<td class="text-center" colspan="8">รหัส (8 บิต)</td>
<td class="text-center" colspan="16">เช็คซัม (16 บิต)</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="32">ข้อมูลเฉพาะข้อความอื่น ๆ (32 บิต)</td>
</tr>
</ตาราง>
  
# ส่วนหัว IGMP

IGMP อยู่ในระดับเดียวกับ TCP และ UDP และ ICMP แต่ใช้สำหรับการสื่อสารแบบหลายผู้รับ ต่อไปนี้คือส่วนหัว IGMPv1

### ส่วนหัว IGMP เวอร์ชัน 1

<table style="width:100%" border="1px สีดำทึบ">
<tr>
<td colspan="33" class="text-center">ส่วนหัว IGMP เวอร์ชัน 1 (8 ไบต์)</td>
</tr>
<tr>
<td class="text-center" colspan="1">ไบต์เริ่มต้น</td>
<td class="text-center" colspan="8">ไบต์</td>
<td class="text-center" colspan="8">ไบต์</td>
<td class="text-center" colspan="8">ไบต์</td>
<td class="text-center" colspan="8">ไบต์</td>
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
<td class="text-center" colspan="4">เวอร์ชัน (4 บิต)</td>
<td class="text-center" colspan="4">ประเภท (4 บิต)</td>
<td class="text-center" colspan="8">ไม่ได้ใช้ (8 บิต)</td>
<td class="text-center" colspan="16">เช็คซัม (16 บิต)</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="32">ที่อยู่กลุ่ม (32 บิต)</td>
</tr>
</ตาราง>
  
### ส่วนหัว IGMP เวอร์ชัน 2

<table style="width:100%" border="1px สีดำทึบ">
<tr>
<td colspan="33" class="text-center">ส่วนหัว IGMP เวอร์ชัน 2 (8 ไบต์)</td>
</tr>
<tr>
<td class="text-center" colspan="1">ไบต์เริ่มต้น</td>
<td class="text-center" colspan="8">ไบต์</td>
<td class="text-center" colspan="8">ไบต์</td>
<td class="text-center" colspan="8">ไบต์</td>
<td class="text-center" colspan="8">ไบต์</td>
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
<td class="text-center" colspan="8">ประเภท (8 บิต)</td>
<td class="text-center" colspan="8">เวลาตอบสนองสูงสุด (8 บิต)</td>
<td class="text-center" colspan="16">เช็คซัม (16 บิต)</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="32">ที่อยู่กลุ่ม (32 บิต)</td>
</tr>
</ตาราง>
  
# ส่วนหัวความปลอดภัยอินเทอร์เน็ตโปรโตคอล (IPSEC)

IPSEC คือชุดโปรโตคอลความปลอดภัยที่สร้างขึ้นสำหรับการสื่อสาร IP แต่ละแพ็กเก็ตได้รับการรับรองความถูกต้องและเข้ารหัสก่อนการส่งข้อมูล

### ส่วนหัวการรับรองความถูกต้อง IPSEC

<table style="width:100%" border="1px สีดำทึบ">
<tr>
<td colspan="33" class="text-center">ส่วนหัวการรับรองความถูกต้อง IPSEC (12 ไบต์)</td>
</tr>
<tr>
<td class="text-center" colspan="1">ไบต์เริ่มต้น</td>
<td class="text-center" colspan="8">ไบต์</td>
<td class="text-center" colspan="8">ไบต์</td>
<td class="text-center" colspan="8">ไบต์</td>
<td class="text-center" colspan="8">ไบต์</td>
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
<td class="text-center" colspan="8">ส่วนหัวถัดไป (8 บิต)</td>
<td class="text-center" colspan="8">ความยาวของเพย์โหลด (8 บิต)</td>
<td class="text-center" colspan="16">สงวนไว้ (16 บิต)</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="32">ดัชนีพารามิเตอร์ความปลอดภัย (SPI) (32 บิต)</td>
</tr>
<tr>
<td class="text-center">8</td>
<td class="text-center" colspan="32">หมายเลขลำดับ (32 บิต)</td>
</tr>
<tr>
<td class="text-center">16</td>
<td class="text-center" colspan="32">ค่าตรวจสอบความสมบูรณ์ (ICV) (32 บิตขึ้นไปตามต้องการ)</td>
</tr>
</ตาราง>
  
### ส่วนหัว IPSEC ESP

<table style="width:100%" border="1px สีดำทึบ">
<tr>
<td colspan="33" class="text-center">ส่วนหัว IPSEC แบบห่อหุ้มความปลอดภัย (ESP)</td>
</tr>
<tr>
<td class="text-center" colspan="1">ไบต์เริ่มต้น</td>
<td class="text-center" colspan="8">ไบต์</td>
<td class="text-center" colspan="8">ไบต์</td>
<td class="text-center" colspan="8">ไบต์</td>
<td class="text-center" colspan="8">ไบต์</td>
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
<td class="text-center" colspan="32">ดัชนีพารามิเตอร์ความปลอดภัย (SPI) (32 บิต)</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="32">หมายเลขลำดับ (32 บิต)</td>
</tr>
<tr>
<td class="text-center">8</td>
<td class="text-center" colspan="32">ข้อมูลเพย์โหลด (32 บิตขึ้นไป)</td>
</tr>
<tr>
<td class="text-center">...</td>
<td class="text-center" colspan="32">การขยาย (0 - 255 ไบต์)</td>
</tr>
<tr>
<td class="text-center">...</td>
<td class="text-center" colspan="8">ความยาวภายใน (8 ไบต์)</td>
<td class="text-center" colspan="8">ส่วนหัวถัดไป (8 ไบต์)</td>
<td class="text-center" colspan="16">ค่าตรวจสอบความสมบูรณ์ (ICV) (4 ไบต์ขึ้นไป)</td>
</tr>
</ตาราง>
  
# ส่วนหัว Encapsulation เส้นทางทั่วไป (GRE)

GRE เป็นโปรโตคอลทันเนลที่ห่อหุ้มข้อมูลอื่นๆ เมื่อข้อมูลถูกห่อหุ้มแล้ว การรับส่งข้อมูลจะปรากฏต่อผู้ใช้ปลายทางว่าเป็นลิงก์แบบจุดต่อจุด แม้ว่าอาจมีการเชื่อมต่อหลายเส้นทางในอุโมงค์ที่ลัดเลาะก็ตาม อาจมีประโยชน์ในการถ่ายโอนเครือข่ายประเภทหนึ่ง เช่น การรับส่งข้อมูลของแขก ผ่านเครือข่ายอื่น เช่น เครือข่ายองค์กร หากไม่จำเป็นต้องเข้ารหัส

<table style="width:100%" border="1px สีดำทึบ">
<tr>
<td colspan="33" class="text-center">ส่วนหัวการห่อหุ้มการกำหนดเส้นทางทั่วไป (16 ไบต์)</td>
</tr>
<tr>
<td class="text-center" colspan="1">ไบต์เริ่มต้น</td>
<td class="text-center" colspan="8">ไบต์</td>
<td class="text-center" colspan="8">ไบต์</td>
<td class="text-center" colspan="8">ไบต์</td>
<td class="text-center" colspan="8">ไบต์</td>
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
<td class="text-center" colspan="1">เช็คซัมปัจจุบัน (1 บิต)</td>
<td class="text-center" colspan="12">สงวนไว้ (12 บิต)</td>
<td class="text-center" colspan="3">หมายเลขเวอร์ชัน (3 บิต)</td>
<td class="text-center" colspan="16">ประเภทโปรโตคอล (16 บิต)</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="16">เช็คซัม (เป็นทางเลือก) (16 บิต)</td>
<td class="text-center" colspan="16">สงวนไว้ (เป็นทางเลือก) (16 บิต)</td>
</tr>
</ตาราง>
  
### ส่วนหัวการห่อหุ้มการกำหนดเส้นทางทั่วไป (GRE) - ขยาย

ในเดือนกันยายนปี 2000 IETF ใน RFC [2890](<http://tools.ietf.org/html/rfc2890>) ได้เพิ่มส่วนขยายให้กับส่วนหัวของ GRE

<table style="width:100%" border="1px สีดำทึบ">
<tr>
<td colspan="33" class="text-center">ส่วนหัวการห่อหุ้มการกำหนดเส้นทางทั่วไป (32 ไบต์)</td>
</tr>
<tr>
<td class="text-center" colspan="1">ไบต์เริ่มต้น</td>
<td class="text-center" colspan="8">ไบต์</td>
<td class="text-center" colspan="8">ไบต์</td>
<td class="text-center" colspan="8">ไบต์</td>
<td class="text-center" colspan="8">ไบต์</td>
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
<td class="text-center" colspan="1">เช็คซัมปัจจุบัน (1 บิต)</td>
<td class="text-center" colspan="1">แสดงคีย์ (1 บิต)</td>
<td class="text-center" colspan="1">ปัจจุบันมีหมายเลขลำดับ (1 บิต)</td>
<td class="text-center" colspan="10">สงวนไว้ (12 บิต)</td>
<td class="text-center" colspan="3">หมายเลขเวอร์ชัน (3 บิต)</td>
<td class="text-center" colspan="16">ประเภทโปรโตคอล (16 บิต)</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="16">เช็คซัม (เป็นทางเลือก) (16 บิต)</td>
<td class="text-center" colspan="16">สงวนไว้ (เป็นทางเลือก) (16 บิต)</td>
</tr>
<tr>
<td class="text-center">8</td>
<td class="text-center" colspan="32">คีย์ (เป็นทางเลือก) (32 บิต)</td>
</tr>
<tr>
<td class="text-center">12</td>
<td class="text-center" colspan="32">หมายเลขลำดับ (เป็นทางเลือก) (32 บิต)</td>
</tr>
</ตาราง>
  
## รุ่น OSI 7 Layer

เนื่องจากบทความนี้อ้างอิงถึงโมเดล OSI 7 Layer จึงถูกรวมไว้เป็นแอปพลิเคชันอ้างอิง
---  
การนำเสนอ
การประชุม
ขนส่ง
เครือข่าย
ลิงค์ข้อมูล
ทางกายภาพ