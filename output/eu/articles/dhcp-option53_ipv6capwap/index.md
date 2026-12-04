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

### Detailleată Configurare

Vă rugăm să rețineți că următoarea configurare presupune că sistemele sunt deja configurate conform documentației de implementare a furnizorului.

#### Cisco IOS Switch: Server DHCP

```sh
configure terminal

ipv6 dhcp pool [pool name]

address prefix [IPv6-prefix] lifetime [TTL in seconds 5 to 4294967295 OR infinite]

link-address [IPv6-prefix]

vendor-specific [Vendor ID]

suboption [number 1-65535] [IPv6 Address sau text ASCII sau șir HEX *depinde de opțiunea utilizată*]

  * Pentru opțiunea 52
  * suboption 52 [array de adrese IPv6 Controller separate prin , sau ; ]

end
```

Configurarea de mai sus presupune că o interfață a fost deja configurată pentru a răspunde la cererile DHCP.

#### Windows Server 2008 - 2012: Server DHCP

Deschideți DHCP Manager

Clicdreți dreapta pe IPv6

Selectați „Set Predefined Options

În „Options Class” selectați „DHCP Standard Options” și apăsați „Add”

În fereastra „Option Type”

  * Introduceți un Nume pentru Opțiunea nouă (ex: capwap-ac-v6)
  * Setați Tipul de Date pe „IPv6 Address”
  * Introduceți Codul „52”
  * apăsați „OK” și „OK”

Pentru a atribui opțiunea nouă unui scope

  * Extindeți IPv6 Scope
  * Clicdreți dreapta pe „Scope Options”
  * Selectați „Configure Options”
    * În fereastra Scope Options
    * Lista Opțiuni Disponibile - selectați opțiunea „00052 capwap-ac-v6”
    * În câmpul „New IPv6 address” introduceți adresele IPv6 MGMT pentru controllerii primar, secundar și terțiar.
    * Apăsați Add

#### Linux ISC (producătorii BIND) Server DHCP

Deschideți „dhcpd6.conf

defineți opțiunea nouă

```sh
option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses în array separate prin , și terminat prin ; ]
```

Localizați IPv6 Scope

```sh
option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses în array separate prin , și terminat prin ; ]
```

Reporniți Serviciul DHCPv6

```sh
service isc-dhcp-server6 restart