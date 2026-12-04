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

### پیکربندی دقیق

لطفاً توجه داشته باشید، پیکربندی زیر فرض می‌کند که سیستم‌ها قبلاً بر اساس مستندات استقرار فروشنده پیکربندی شده‌اند.

#### سوییچ سیسکو IOS: سرور DHCP

```sh
configure terminal

ipv6 dhcp pool [pool name]

address prefix [IPv6-prefix] lifetime [TTL in seconds 5 to 4294967295 OR infinite]

link-address [IPv6-prefix]

vendor-specific [Vendor ID]

suboption [number 1-65535] [IPv6 Address or ASCII text or HEX string *dependant on option used*]

  * برای گزینه 52
  * suboption 52 [array of IPv6 Controller Addresses seperated by , or ; ]

end
```


پیکربندی فوق فرض می‌کند که یک رابط کاربری قبلاً برای پاسخ به درخواست‌های DHCP پیکربندی شده است.

#### ویندوز سرور 2008 - 2012: سرور DHCP

باز کردن DHCP Manager

کلیک راست روی IPv6

انتخاب "Set Predefined Options

در "Options Class" گزینه "DHCP Standard Options" را انتخاب کرده و روی "Add" کلیک کنید

در پنجره "Option Type"

  * یک نام برای گزینه جدید وارد کنید (مثال: capwap-ac-v6)
  * نوع داده را روی "IPv6 Address" تنظیم کنید
  * کد "52" را وارد کنید
  * روی "OK" و سپس "OK" کلیک کنید

برای تخصیص گزینه جدید به یک محدوده (scope)

  * انبساط (Expand) IPv6 Scope
  * کلیک راست روی "Scope Options"
  * انتخاب "Configure Options"
    * در پنجره Scope Options
    * لیست Options موجود - گزینه "00052 capwap-ac-v6" را انتخاب کنید
    * در فیلد "New IPv6 address" آدرس‌های IPv6 مربوط به کنترلرهای اصلی، ثانویه و ثالث را وارد کنید.
    * کلیک Add

#### سرور DHCP لینوکس ISC (سازندگان BIND)

باز کردن "dhcpd6.conf

تعریف گزینه جدید

```sh
option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
```

مکان‌یابی IPv6 Scope

```sh
option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
```

راه‌اندازی مجدد سرویس DHCPv6

```sh
service isc-dhcp-server6 restart