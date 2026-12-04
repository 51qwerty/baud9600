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

### Detailní konfigurace

Zbodyňte, že následující konfigurace předpokládá, že systémy jsou již nakonfigurovány podle dokumentace implementace od dodavatele.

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

Výše uvedená konfigurace předpokládá, že je rozhraní již nakonfigurováno tak, aby odpovídalo na požadavky DHCP.

#### Windows Server 2008 - 2012: DHCP Server

Otevřete DHCP Manager

Klikněte pravým tlačítkem na IPv6

Vyberte "Nastavit předdefinované možnosti"

Z "Třídy možností" vyberte "Standardní možnosti DHCP" a klikněte na "Přidat"

V okně "Typ možnosti"

  * Zadejte Název pro novou Možnost (např.: capwap-ac-v6)
  * Nastavte Typ dat na "IPv6 Adresa"
  * Zadejte Kód "52"
  * klikněte na "OK" a "OK"

Pro přiřazení nové možnosti k rozsahu

  * Rozbalte rozsah IPv6
  * Klikněte pravým tlačítkem na "Možnosti rozsahu"
  * Vyberte "Konfigurace možností"
    * V okně možností rozsahu
    * Seznam dostupných možností - vyberte možnost "00052 capwap-ac-v6"
    * Do pole "Nový IPv6 adres" zadejte MGMT IPv6 adresy pro primární, sekundární a tertiární kontrolery.
    * Klikněte na Přidat

#### Linux ISC (výrobci BIND) DHCP Server

Otevřete "dhcpd6.conf

definujte novou možnost

```sh
option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
```

Lokalizujte rozsah IPv6

```sh
option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
```

Restartujte službu DHCPv6

```sh
service isc-dhcp-server6 restart