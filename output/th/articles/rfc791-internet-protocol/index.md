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

<p>RFC 7491 ได้เขียนขึ้นในปี ค.ศ. เอกสาร นี้ ถูก แบ่ง ออก เป็น สาม ส่วน, การ แนะ นํา, การ ดู ลาด ตระเวน, และ การ ระบุ เฉพาะ. แม้ว่าการแนะนําและโอเวอร์วิว จะมีข้อมูลที่ดีมาก การสรุปนี้จะมุ่งเน้นไปที่ข้อกําหนด แต่จะเน้นส่วนที่ย่อมาจากภาพรวม.</p>
<h4>หัวจดหมาย</h4>
<p>ดังที่เห็นในบทความของเฟรมและแพ็กเกต บนเว็บไซต์นี้ ที่หัวกระดาษ IP เป็นดังนี้:</p>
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
<h4>รายละเอียดหัวจดหมาย</h4>
<p>อย่างที่คุณเห็น การสลับข้อมูล มีองค์ประกอบหลายอย่าง ฟังก์ชันของแต่ละธาตุคือ:</p>
<ul>
<li>รุ่น - RFC 791 เจาะจงอ้างอิงถึงรุ่น 4</li>
<li>ส่วนหัวอินเทอร์เน็ต</li>
<li>ชนิดของบริการ (TOS) - ค่า 8 บิตนี้ถูกใช้สําหรับคุณภาพของบริการ.
<ul>
<li>บิต 0-2 มีไว้ก่อนกําหนด
<ul>
<li>000 - รูทีน</li>
<li>001 - ความสําคัญ</li>
<li>010 - เปิดใช้งาน</li>
<li>011 - แฟลช</li>
<li>100 - แฟลชโอเวอร์ไรด์</li>
<li>101 - CRIST/ECP</li>
<li>110 - การ ควบคุม การ ใช้ อินเทอร์เน็ต</li>
<li>111 - ควบคุมเครือข่าย</li>
</ul>
</li>
<li>บิต 3 สําหรับความล่าช้าปกติ (0) หรือ หน่วงต่ํา (1)</li>
<li>บิต 4 แทนแบบธรรมดา ((0) หรือแบบ High South (1)</li>
<li>บิต 5 สําหรับความเสมอภาคปกติ (0) หรือความเสมอภาคสูง (1)</li>
<li>เมื่อ RFC 791 เขียนบิต 6 และ 7 ที่สงวนไว้สําหรับใช้ในอนาคต</li>
</ul>
</li>
<li>ความยาวรวม - คือความยาวรวมของข้อมูลแกรม ในจํานวน 26535 หน่วย อย่างไรก็ตาม ระบบต้องสามารถยอมรับ มาตรา 567 ได้.</li>
<li>การแสดงตัว - ใช้ในการแยกแผ่นข้อมูลต่าง ๆ</li>
<li>แฟล็ก - ใช้กับการแยกประเภทข้อมูล
<ul>
<li>0 บิต สงวน และต้องเป็น 0</li>
<li>บิต 1 หากตั้งค่าเป็น 0 จะอนุญาตให้สลับข้อมูลได้ หากตั้งค่าเป็น 1 จึงไม่สามารถแยกข้อมูลได้</li>
<li>บิต 2 ถ้าตั้งค่าเป็น 0 จะหมายถึงช่วงพักหลัง ถ้าตั้งค่าเป็น 1 ชิ้นเพิ่มเติมมา</li>
</ul>
</li>
<li>เครื่องหมายวรรคตอน - บอกถึงระบบการทํางานสลับข้อมูล</li>
<li>เวลา ที่ จะ มี ชีวิต อยู่ ถ้ามันไปถึง 0 ไวยากรณ์ต้องถูกยกเลิก</li>
<li>โพรโทคอล - แสดงถึงโพรโทคอลระดับถัดไปที่ใช้ในการแปลงข้อมูล</li>
<li>ส่วนหัวตรวจสอบความถูกต้องของข้อมูล</li>
<li>ที่อยู่ต้นฉบับ - 32 บิต</li>
<li>ที่อยู่ปลายทาง - 32 บิต</li>
<li>ตัวเลือก - ตัวเลือก IPv4 มากมายที่อาจจะถูกนําไปใช้หรือไม่ถูกนําไปใช้ สําหรับ ราย ละเอียด เพิ่ม เติม โปรด อ่าน หน้า 15 - 22 อย่าง ละเอียด</li>
<li>ปลายหัวกระดาษ datagraphy จะวางด้วย 0 จนกระทั่งสิ้นสุดบนกระดาษ 32 บิต</li>
</ul>
<h4>สรุป RFC</h4>
<p>เช่น RFC ของ RFC นี้ต้องการให้ข้อมูลใด ๆ ที่กําหนดข้อมูล IP ที่เรียงตามมาตรฐานที่พรรคใด ๆ อาจทําปฏิกิริยากับข้อมูลในระบบที่แตกต่างกัน ใน มาตรา 3 มี การ พิจารณา เรื่อง การ ติด ต่อ กับ ซี เม มา ด้วย ความ ยาว เท่า กับ การ สรุป ฟังก์ชัน ข้าง บน. เมื่อเทียบกับ IPv4 RFC นี้ กําหนดระดับ A, B และขนาดเครือข่าย C คลาส A วางจําหน่าย 7 บิต สําหรับเครือข่าย และ 24 บิตสําหรับโฮสต์ ห้อง B สํารอง 14 บิต สําหรับเครือข่าย และ 16 บิตสําหรับโฮสต์ คลาส C albooks 21 บิตสําหรับเครือข่าย และ 8 บิตสําหรับโฮสต์ นอกเหนือไปจากการพูดถึงแผนการเฉพาะของฟังก์ชันการสลับข้อมูลและ re-assemibly ถูกอภิปรายในรายละเอียดที่ดีภายใน RFC ระบุว่าบางตัวเลือกอาจจะรวมหรือไม่สามารถรวมได้ เมื่อแพ็กเกจถูกแบ่งออก.</p>
<p>Referenceing to a expression of application the IP Daygram the RFC (in อังกฤษ) ยังให้ตัวอย่างเกี่ยวกับสิ่งที่ควรจะนําเสนอไปยังระบบชั้นบนสําหรับองค์ประกอบในการปรับแต่งเพื่อขยายการสื่อสารและการปรับแต่งที่ง่ายขึ้นระหว่างระบบ  elemeets นี้เป็นองค์ประกอบเดียวกันที่ใช้ในการสร้างข้อมูลแกรม.</p>
