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

### التكوين التفصيلي

يرجى ملاحظة أن التكوين التالي يفترض أن الأنظمة قد تم تكوينها بالفعل وفقًا لوثائق نشر البائع.

#### محول Cisco IOS: خادم DHCP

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

يفترض التكوين أعلاه أنه تم تكوين واجهة بالفعل للإجابة على طلبات DHCP.

#### خادم DHCP لنظام Windows Server 2008 - 2012

فتح مدير DHCP

النقر بزر الماوس الأيمن على IPv6

تحديد "تعيين الخيارات المحددة مسبقًا

من "فئة الخيارات" اختر "خيارات DHCP القياسية" وانقر على "إضافة"

في نافذة "نوع الخيار"

  * إدخال اسم للخيار الجديد (مثل: capwap-ac-v6)
  * تعيين نوع البيانات إلى "عنوان IPv6"
  * إدخال الرمز "52"
  * النقر على "موافق" و "موافق"

لتعيين الخيار الجديد لنطاق

  * توسيع نطاق IPv6
  * النقر بزر الماوس الأيمن على "خيارات النطاق"
  * تحديد "تكوين الخيارات"
    * في نافذة خيارات النطاق
    * قائمة الخيارات المتاحة - اختر الخيار "00052 capwap-ac-v6"
    * في حقل "عنوان IPv6 الجديد" أدخل عناوين IPv6 الخاصة بالوحدات المتحكمة الأساسية والثانوية والثالثية.
    * النقر على إضافة

#### خادم DHCP لنظام Linux ISC (مصنع BIND)

فتح "dhcpd6.conf

تحديد الخيار الجديد

```sh
option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
```

تحديد نطاق IPv6

```sh
option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
```

إعادة تشغيل خدمة DHCPv6

```sh
service isc-dhcp-server6 restart