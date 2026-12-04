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

### 詳細設定

請注意，以下配置假設系統已根據廠商部署文件進行了配置。

#### Cisco IOS 交換器：DHCP 伺服器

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

上述配置假設介面已配置為響應 DHCP 請求。

#### Windows Server 2008 - 2012：DHCP 伺服器

開啟 DHCP 管理員

在 IPv6 上按右鍵點擊

選擇「設定預定義選項

在「選項類別」中選擇「DHCP 標準選項」然後點擊「新增」

在「選項類型」視窗中

  * 輸入新選項的名稱（例如：capwap-ac-v6）
  * 將資料類型設定為「IPv6 位址」
  * 輸入代碼「52」
  * 點擊「確定」和「確定」

將新選項指派給範圍

  * 展開 IPv6 範圍
  * 在「範圍選項」上按右鍵點擊
  * 選擇「設定選項」
    * 在範圍選項視窗中
    * 可用選項清單 - 選擇選項「00052 capwap-ac-v6」
    * 在「新 IPv6 位址」欄位中輸入主要、次要、第三個控制器的 MGMT IPv6 位址。
    * 點擊新增

#### Linux ISC (BIND 製造商) DHCP 伺服器

開啟「dhcpd6.conf

定義新選項

```sh
option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
```

定位 IPv6 範圍

```sh
option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
```

重新啟動 DHCPv6 服務

```sh
service isc-dhcp-server6 restart