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

### Cấu hình chi tiết

Xin lưu ý, cấu hình sau giả định rằng các hệ thống đã được cấu hình theo tài liệu triển khai của nhà cung cấp.

#### Cisco IOS Switch: Máy chủ DHCP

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

Cấu hình trên giả định rằng một giao diện đã được cấu hình để trả lời các yêu cầu DHCP.

#### Windows Server 2008 - 2012: Máy chủ DHCP

Mở DHCP Manager

Nhấp chuột phải vào IPv6

Chọn "Set Predefined Options"

Trong "Options Class" chọn "DHCP Standard Options" và nhấp vào "Add"

Trong cửa sổ "Option Type"

  * Nhập Tên cho Option mới (ví dụ: capwap-ac-v6)
  * Đặt Kiểu Dữ liệu thành "IPv6 Address"
  * Nhập Mã "52"
  * nhấp vào "OK" và "OK"

Để gán option mới cho một phạm vi (scope)

  * Mở rộng IPv6 Scope
  * Nhấp chuột phải vào "Scope Options"
  * Chọn "Configure Options"
    * Trong cửa sổ Scope Options
    * Danh sách Tùy chọn có sẵn - chọn tùy chọn "00052 capwap-ac-v6"
    * Trong trường "New IPv6 address" nhập các Địa chỉ IPv6 MGMT cho các bộ điều khiển chính, phụ, thứ ba.
    * Nhấp vào Add

#### Linux ISC (nhà sản xuất BIND) Máy chủ DHCP

Mở "dhcpd6.conf

định nghĩa option mới

```sh
option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
```

Xác định Scope IPv6

```sh
option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
```

Khởi động lại Dịch vụ DHCPv6

```sh
service isc-dhcp-server6 restart