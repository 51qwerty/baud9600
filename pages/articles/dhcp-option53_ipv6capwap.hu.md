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

### Részletes konfiguráció

Kérjük, vegye figyelembe, hogy az alábbi konfiguráció feltételezi, hogy a rendszerek már megfelelően vannak beállítva a gyártó kiépítési dokumentációja szerint.

#### Cisco IOS Switch: DHCP Szerver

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

Az fent leírt konfiguráció feltételezi, hogy az alaplap már beállítva lett DHCP kérésekre válaszolni.

#### Windows Server 2008 - 2012: DHCP Szerver

Nyissa meg a DHCP menedzsort

Jobbklikkeljen az IPv6-en

Válassza ki „Előre definiált opciók beállítása

Az „Opciók osztálya” menüből válassza ki az „DHCP Standard Options”-t, és kattintson az „Hozzáadás” gombra

Az „Opció típusa” ablakban

  * Adjon nevet az új opcióhoz (pl.: capwap-ac-v6)
  * Állítsa az Adat típust „IPv6 Address”-re
  * Adja meg a „52” kódot
  * kattintson az „OK” és „OK” gombokra

Az új opció hozzárendeléséhez egy tartományhoz

  * Kibontás az IPv6 Tartományon
  * Jobbklikkeljen az „Tartomány opciók”-ra
  * Válassza ki „Opciók konfigurálása”
    * A Tartomány opciók ablakában
    * Az „Elérhető opciók” listájából válassza ki az „00052 capwap-ac-v6” opciót
    * Az „Új IPv6 címe” mezőbe írja a fő-, más-, harmadok vezérlők MGMT IPv6 címét.
    * Kattintson a Hozzáadás gombra

#### Linux ISC (BIND gyártói) DHCP Szerver

Nyissa meg a „dhcpd6.conf

fogalja meg az új opciót

```sh
option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
```

Helyezze meg az IPv6 Tartományt

```sh
option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
```

Újíthassa újra a DHCPv6 szolgáltatást

```sh
service isc-dhcp-server6 restart