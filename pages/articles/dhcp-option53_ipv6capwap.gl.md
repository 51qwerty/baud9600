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

### Configuración Detallada

Por favor, note que a seguinte configuración assume que os sistemas están ya configurados seguinte a documentación de implementación do fornecedor.

#### Switch Cisco IOS: Servidor DHCP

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


A configuración anterior assume que unha interface já foi configurada para responder a solicitudeiros DHCP.

#### Windows Server 2008 - 2012: Servidor DHCP

Abrir o Administrador de DHCP

Clicar co botón dereito en IPv6

Seleccionar "Set Predefined Options

De "Options Class" seleccionar "DHCP Standard Options" e clicar en "Adicionar"

Na ventalle "Option Type"

  * Introducir un Nome para a nova Opción (ex: capwap-ac-v6)
  * Establecer o Tipo de Datos en "IPv6 Address"
  * Introducir o Código de "52"
  * clicar en "OK" e "OK"

Para asignar a nova opción a un ámbito

  * Expandir o Ámbito IPv6
  * Clicar co botón dereito en "Scope Options"
  * Seleccionar "Configure Options"
    * Na Ventalle Opcións de Ámbito
    * Lista de Opcións Disponibles - seleccionar opción "00052 capwap-ac-v6"
    * No campo "New IPv6 address" introducir as Directivas IPv6 MGMT para os controladores primario, secundario e terciario.
    * Clicar en Adicionar

#### Servidor DHCP ISC Linux (fabricantes de BIND)

Abrir "dhcpd6.conf

definir a nova opción

```sh
option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
```

Localizar o Ámbito IPv6

```sh
option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
```

Reiniciar o Servizo DHCPv6

```sh
service isc-dhcp-server6 restart