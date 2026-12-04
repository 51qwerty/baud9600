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

### Detalio Konfiguracio

Marku pliku, la seguanta konfiguracio antaŭisas, ke la sistemoj estas jam konfiguritaj sekvante la dokumentadon de fornaroj.

#### Cisco IOS Switch: DHCP Servero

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

La precedenta konfiguracio antaŭisas, ke interfeco jam estis konfigurita por respondi DHCP-demandoj.

#### Windows Server 2008 - 2012: DHCP Servero

Malfermu DHCP Administradon

Klikite Dekstre super IPv6

Aŭvoru "Set Predefined Options

From "Options Class" elektu "DHCP Standard Options" kaj kliku "Add"

En la "Option Type" veneko

  * Enmetu Noman por la nova Option (ie: capwap-ac-v6)
  * Setu la Data Type al "IPv6 Address"
  * Enmetu la Kodon de "52"
  * kliku "OK" kaj "OK"

Por asigni la novan option al skopo

  * Ekspando IPv6 Scope
  * Kliku Dekstre super "Scope Options"
  * Elektu "Configure Options"
    * En la Scope Options veneko
    * Disponible Options list - elektu option "00052 capwap-ac-v6"
    * En la "New IPv6 address" akordo enmetu la MGMT IPv6 Adresojn por la primaraj, sekundaraj, kaj tertiaj kontrolistoj.
    * Kliku Add

#### Linux ISC (makers of BIND) DHCP Servero

Malfermu "dhcpd6.conf

define la novan option

```sh
option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
```

Lokigis la IPv6 Scope

```sh
option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
```

Reŝargu la DHCPv6 Servon

```sh
service isc-dhcp-server6 restart