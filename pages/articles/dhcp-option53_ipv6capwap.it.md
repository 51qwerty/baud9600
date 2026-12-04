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

### Configurazione dettagliata

Si prega di notare che la seguente configurazione presuppone che i sistemi siano già configurati seguendo la documentazione di deployment del fornitore.

#### Cisco IOS Switch: Server DHCP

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

La configurazione precedente presuppone che un'interfaccia sia già stata configurata per rispondere alle richieste DHCP.

#### Windows Server 2008 - 2012: Server DHCP

Apri Gestione DHCP

Clicca col tasto destro su IPv6

Seleziona "Imposta opzioni predefinite

Da "Classe opzioni" seleziona "Opzioni standard DHCP" e fai clic su "Aggiungi"

Nella finestra "Tipo di opzione"

  * Inserisci un Nome per la nuova Opzione (es: capwap-ac-v6)
  * Imposta il Tipo di dati su "Indirizzo IPv6"
  * Inserisci il Codice "52"
  * fai clic su "OK" e "OK"

Per assegnare la nuova opzione a uno ambito

  * Espandi Ambito IPv6
  * Clicca col tasto destro su "Opzioni ambito"
  * Seleziona "Configura opzioni"
    * Nella finestra Opzioni ambito
    * Elenco opzioni disponibili - seleziona l'opzione "00052 capwap-ac-v6"
    * Nel campo "Nuovo indirizzo IPv6" inserisci gli Indirizzi IPv6 MGMT per i controller primario, secondario e terziario.
    * Clicca Aggiungi

#### Server DHCP ISC (creatori di BIND) per Linux

Apri "dhcpd6.conf

defini la nuova opzione

```sh
option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
```

Individuare l'ambito IPv6

```sh
option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
```

Riavviare il servizio DHCPv6

```sh
service isc-dhcp-server6 restart