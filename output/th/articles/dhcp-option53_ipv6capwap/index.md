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

### การกำหนดค่าโดยละเอียด

โปรดทราบว่าการกำหนดค่าต่อไปนี้ตั้งอยู่บนสมมติฐานที่ว่าระบบได้รับการกำหนดค่าแล้วตามเอกสารการติดตั้งของผู้จำหน่าย

#### Cisco IOS Switch: DHCP Server

```sh
configure terminal

ipv6 dhcp pool [pool name]

address prefix [IPv6-prefix] lifetime [TTL in seconds 5 to 4294967295 OR infinite]

link-address [IPv6-prefix]

vendor-specific [Vendor ID]

suboption [number 1-65535] [IPv6 Address or ASCII text or HEX string *dependant on option used*]

  * For option 52
  * suboption 52 [array of IPv6 Controller Addresses seperated by , or ; ]

end
```

การกำหนดค่าข้างต้นสมมติว่ามีการกำหนดค่าอินเทอร์เฟซเพื่อตอบสนองคำขอ DHCP แล้ว

#### Windows Server 2008 - 2012: DHCP Server

เปิด DHCP Manager

คลิกขวาที่ IPv6

เลือก "กำหนดตัวเลือกที่กำหนดไว้ล่วงหน้า

จาก "Options Class" ให้เลือก "DHCP Standard Options" แล้วคลิก "Add"

ในหน้าต่าง "Option Type"

  * ป้อนชื่อสำหรับ Option ใหม่ (เช่น: capwap-ac-v6)
  * ตั้งค่า Data Type เป็น "IPv6 Address"
  * ป้อน Code เป็น "52"
  * คลิก "OK" และ "OK"

ในการกำหนดตัวเลือกใหม่ให้กับขอบเขต (scope)

  * ขยาย IPv6 Scope
  * คลิกขวาที่ "Scope Options"
  * เลือก "Configure Options"
    * ในหน้าต่าง Scope Options
    * รายการตัวเลือกที่มีอยู่ - เลือกตัวเลือก "00052 capwap-ac-v6"
    * ในช่อง "New IPv6 address" ให้ป้อนที่อยู่ IPv6 สำหรับตัวควบคุมหลัก ตัวรอง และตัวควบคุมเสริม
    * คลิก Add

#### Linux ISC (ผู้ผลิต BIND) DHCP Server

เปิด "dhcpd6.conf

กำหนดตัวเลือกใหม่

```sh
option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
```

ที่ตำแหน่ง IPv6 Scope

```sh
option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
```

รีสตาร์ทบริการ DHCPv6

```sh
service isc-dhcp-server6 restart