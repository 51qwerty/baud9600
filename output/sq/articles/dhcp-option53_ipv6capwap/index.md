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

Tenga en cuenta que la siguiente configuración asume que los sistemas ya han sido configurados siguiendo la documentación de implementación del proveedor.

#### Conmutador Cisco IOS: Servidor DHCP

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

La configuración anterior asume que una interfaz ya ha sido configurada para responder a solicitudes DHCP.

#### Windows Server 2008 - 2012: Servidor DHCP

Abrir Administrador de DHCP

Clic derecho en IPv6

Seleccionar "Establecer Opciones Predefinidas

Desde "Clase de Opciones" seleccionar "Opciones Estándar DHCP" y hacer clic en "Agregar"

En la ventana "Tipo de Opción"

  * Introducir un Nombre para la nueva Opción (ej: capwap-ac-v6)
  * Establecer el Tipo de Datos en "Dirección IPv6"
  * Introducir el Código "52"
  * hacer clic en "Aceptar" y "Aceptar"

Para asignar la nueva opción a un alcance

  * Expandir Alcance IPv6
  * Clic derecho en "Opciones de Alcance"
  * Seleccionar "Configurar Opciones"
    * En la Ventana de Opciones de Alcance
    * lista de Opciones Disponibles - seleccionar la opción "00052 capwap-ac-v6"
    * En el campo "Dirección IPv6 nueva" introducir las Direcciones IPv6 MGMT para los controladores primario, secundario y terciario.
    * Hacer clic en Agregar

#### Servidor DHCP Linux ISC (fabricantes de BIND)

Abrir "dhcpd6.conf

definir la nueva opción

```sh
option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
```

Ubicar el Alcance IPv6

```sh
option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
```

Reiniciar el Servicio DHCPv6

```sh
service isc-dhcp-server6 restart