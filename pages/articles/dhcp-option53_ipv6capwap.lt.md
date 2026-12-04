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

### Detali konfigūracija

Prašome atkreipti dėmesį, kad šios konfigūracijos prilausymas yra į seką, kad sistemos jau yra konfigūruotos pagal tiekėjo įdiegimo dokumentaciją.

#### Cisco IOS Switch: DHCP serveriu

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


Vienuoreštės konfigūracija prilausymas yra į seką, kad vartai jau yra konfigūruoti atsakyti į DHCP užklausas.

#### Windows Server 2008 - 2012: DHCP serveriu

Atsidaryti DHCP vadovė

Debesėti (į) IPv6

Pasirinkti „Set Predefined Options

I „Options Class“ pasirinkti „DHCP Standard Options“ ir paspausti „Įdėti“

„Option Type“ langelyje

  * Įvesti pavadinimą naujam parinktyje (pvz.: capwap-ac-v6)
  * Nustatyti duomenų tipą į "IPv6 Address"
  * Įvesti kodą „52“
  * paspausti „OK“ ir „OK“

Kad priskirti naują parinktį paečiai

  * Išplėsti IPv6 Scope
  * Debesėti „Scope Options“
  * Pasirinkti „Configure Options“
    * „Scope Options“ langelyje
    * Teikti parinkčių sąrašas - pasirinkti parinktį "00052 capwap-ac-v6"
    * Į „New IPv6 address“ laukelį įvesti MGMT IPv6 adresus pagrindiniam, antrajiam, trečiam kontroleriams.
    * Paspausti „Įdėti“

#### Linux ISC (BIND kūrėjai) DHCP serveriu

Atsidaryti "dhcpd6.conf

apibrėžti naują parinktį

```sh
option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
```

Ipažįstęs IPv6 paečiai

```sh
option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
```

Restartuoti DHCPv6 paslaugą

```sh
service isc-dhcp-server6 restart