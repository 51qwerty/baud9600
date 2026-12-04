<!--
.. title: Modular Network Design: A Scalable Architecture Framework
.. slug: modular-network-design
.. date: 2026-02-02 12:00:00 UTC
.. tags: networking, design, architecture, enterprise
.. category: articles
.. link:
.. description: A comprehensive guide to designing modular, scalable network architectures for organizations of all sizes
.. type: text
-->

# Moduliarinis tinklo dizainavimas: skaluojamas architektūros įranga

## Įvadas į moduliarinį tinklo dizainavimą

Tinklo moduliarinumas yra tinklo dizaino praktika, kurioje tinklai yra saugomi kaip susiję, skirti segmentai, o ne monolitinis struktūra. Kinas modulis atlieka konkrečią funkciją, turi apibrėžtas ribas ir prijungia prie kaimynų modulių per gerai supramus sąsajas. Šis požiūris paverčia tinklo dizainavimą iš meno į panaudojamą inžinerijos disciplinę.

Moduliarinumo galingumas slypi jo galimybe sukurti **pažįstančius modelius**, kuriuos galima tvirtai panaudoti visoje įstaigos infrastruktūros flotėje—neskaičiai tūkstančių mažų vietovių, tūkstančių vidutinių vietovių ar šimtų didelių verslo kampuos.

## Kodėl moduliarinumas yra svarbus

### Išvesties iš visų tinklo skalės

| Išvestis | Mažos vietovės | Vidutinės vietovės | Didelės vietovės |
|---|---|---|---|
| **Paprastas išsaugoti problemą** | Vienas inžinierius gali suprasti visą topologiją | Komandos gali specializuotis pagal modulių | Aiškūs eskalacijos keliai tarp modulių savininkų |
| **Pažįstančio skalavimas** | Pildyti modulis, kai reikia | Klonuoti išbandytus modelius | Ireikti be perprojektavimas |
| **Tvienodas saugus protokolas** | Ti pati politikos visur | Vienojotas atitikties statusis | Audituojamos ribos |
| **Operacinė efektyvumas** | Pavadinimas pagrįstas įdiegimas | Automatinis išteklių suteiktuvimas | Standartizuotas pokyčių valdymas |
| **Kaštų kontrolė** | Pagaljungti kiekvieną modulį | Masinis pirkimas pagal modulis tipą | Gyvenimo ciklo valdymas pagal lygį |

### Skalavimo iššūkis

Įstaigos retai išlieka statinės. Moduliarini medžiaga turi patikti:

- **Daugiau nei 10 000 mažų vietovių**: Šalies filialai, parduotuvių vietovės, nuotolinių įrenginiai
- **Daugiau nei 1 000 vidutinių vietovių**: Regioniniai biukai, tiekimas vietovės, gamybos įrenginiai
- **Daugiau nei 100 didelių vietovių**: Šiuvalgiai, duomenų centrai, pagrindiniai kampuos

Be moduliarinumo, kiekviena vietovė tampa unikalus kristalas, reikalaujantis pritaikytos dokumentacijos, specializuotos apmokyrimo ir vienkartinio išsaugoti problemą. Su moduliarinumiu, inžinierius, kuris supranta modelį, gali efficacement dirbti bet kokioje vietovėje.

---

## Pagrindiniai tinklo moduliai

### Modulis 1: Internet Edge Segmentas

Internet Edge yra vieta, kur jūsų įstaiga susitinka su išorės pasauliu. Šis modulis turime:

- **WAN/Internet jungtys** (MPLS, DIA, juosta, LTE/5G)
- **Edge routeriai** (BGP peering, WAN terminavimas)
- **Firewallai** (būklės apžiūra, NAT, VPN terminavimas)
- **VLAN segmentavimas** funkcionalios aíškumo namų

```plantuml
@startuml Internet Edge Module
!define ICONURL https://raw.githubusercontent.com/Roemer/plantuml-office/master/office2014
skinparam backgroundColor #FEFEFE
skinparam handwritten false

nwdiag {
    internet [shape = cloud, description = "Internet"];

    network ISP_Transit {
        address = "VLAN 10-12"
        color = "#FFE4E1"
        description = "ISP/MPLS Transit"

        internet;
        ISP_A [description = "ISP-A\nCircuit"];
        ISP_B [description = "ISP-B\nCircuit"];
        MPLS [description = "MPLS\nCircuit"];
    }

    network Edge_Router_Segment {
        address = "VLAN 10,11,12"
        color = "#E6E6FA"
        description = "Edge Router Agregacija"

        ISP_A;
        ISP_B;
        MPLS;
        Edge_Router [description = "Edge Router\n(BGP Peering)"];
    }

    network FW_Outside {
        address = "VLAN 100"
        color = "#FFFACD"
        description = "Firewall Išorė"

        Edge_Router;
        FW_Primary [description = "Firewall\nPagrindinis"];
        FW_Secondary [description = "Firewall\nAntraštinis"];
    }

    network FW_HA_Sync {
        address = "VLAN 101"
        color = "#F0FFF0"
        description = "HA Sink jungtis"

        FW_Primary;
        FW_Secondary;
    }

    network FW_Inside {
        address = "VLAN 102"
        color = "#E0FFFF"
        description = "Į vidinį Edge"

        FW_Primary;
        FW_Secondary;
    }
}
@enduml
```

**Pagrindiniai dizaino principai:**
- Redundančių jungčių iš įvairių paslaugų teiktuvų
- Firewall pagrindinės pajėgos porai
- Aiškios VLAN ribos tarp pasitikėjimo zonų
- L3 taškai-yra jungtys tarp routerio ir firewallo

---

### Modulis 2: Internal Edge / DMZ Lygis

Vidutiniams ir dideliems vietovių atvejais, Internal Edge suteikia agregacijos sluoksnį paslaugoms, kurios reikalauja saugizuotų ekspozicijų arba tarnauja kaip pereinamie punktai tarp saugumo zonų.

```plantuml
@startuml Internal Edge Module
skinparam backgroundColor #FEFEFE

nwdiag {
    network From_Internet_Edge {
        address = "VLAN 102"
        color = "#E0FFFF"
        description = "Iš Firewall Išorės"

        IntEdge_A [description = "Internal Edge\nJungiklis A"];
        IntEdge_B [description = "Internal Edge\nJungiklis B"];
    }

    network MCLAG_Peer {
        address = "Peer-Link"
        color = "#DDA0DD"
        description = "MCLAG/vPC Partneris"

        IntEdge_A;
        IntEdge_B;
    }

    network WLC_Mgmt {
        address = "VLAN 200 - 10.x.200.0/24"
        color = "#FFE4B5"
        description = "WLC Administravimas"

        IntEdge_A;
        IntEdge_B;
        WLC [description = "WiFi LAN\nKontroleris"];
    }

    network Proxy_Farm {
        address = "VLAN 201 - 10.x.201.0/24"
        color = "#FFDAB9"
        description = "Proxy Paslaugos"

        IntEdge_A;
        IntEdge_B;
        Proxy [description = "Web Proxy\nServeriai"];
    }

    network VPN_Services {
        address = "VLAN 202 - 10.x.202.0/24"
        color = "#E6E6FA"
        description = "VPN Terminavimas"

        IntEdge_A;
        IntEdge_B;
        VPN [description = "VPN\nKoncentratorius"];
    }

    network Infrastructure {
        address = "VLAN 204 - 10.x.204.0/24"
        color = "#F0FFF0"
        description = "Infrastruktūros Paslaugos"

        IntEdge_A;
        IntEdge_B;
        DNS_DHCP [description = "DNS/DHCP\nServeriai"];
    }

    network To_Core {
        address = "VLAN 205"
        color = "#B0E0E6"
        description = "Į pagrindinį tinklą"

        IntEdge_A;
        IntEdge_B;
    }
}
@enduml
```

**Paslaugos, paprastai esančios į Internal Edge:**
- Wireless LAN Kontroleriai (WLC)
- Web proxy ir turinio filtratoriai
- VPN koncentratoriai
- DNS/DHCP infrastruktūra
- Svorciaus balanceriai
- Plyškų serveriai / bastion serveriai

---

### Modulis 3: Core Sluoksnis

Core yra greičio pagrindinis sluoksnis, kuris prijungia visas kitus modulius. Jis turi būti optimizuotas pagal:
- Maksimalį pertekimą
- Minimalią laimą
- Didelę prieinamumą
- Papilų, greitą pertekimą

```plantuml
@startuml Core Module
skinparam backgroundColor #FEFEFE

nwdiag {
    network From_Internal_Edge {
        address = "L3 Routed"
        color = "#B0E0E6"
        description = "Iš Internal Edge"

        Core_A [description = "Core Jungiklis A\n100G Pagrindinė linija"];
        Core_B [description = "Core Jungiklis B\n100G Pagrindinė linija"];
    }

    network Core_Interconnect {
        address = "100G+ ISL"
        color = "#FFB6C1"
        description = "Greitas prijungimas\nOSPF/IS-IS/BGP"

        Core_A;
        Core_B;
    }

    network To_Distribution_1 {
        address = "L3 P2P"
        color = "#98FB98"
        description = "Statyba A"

        Core_A;
        Core_B;
        Dist_1 [description = "Didelė jungtis 1\n(L3 kaimynas)"];
    }

    network To_Distribution_2 {
        address = "L3 P2P"
        color = "#DDA0DD"
        description = "Statyba B"

        Core_A;
        Core_B;
        Dist_2 [description = "Didelė jungtis 2\n(MCLAG)"];
    }

    network To_Distribution_3 {
        address = "L3 P2P"
        color = "#FFDAB9"
        description = "Statyba C"

        Core_A;
        Core_B;
        Dist_3 [description = "Didelė jungtis 3\n(MCLAG)"];
    }

    network To_DC_Border {
        address = "L3 Routed"
        color = "#87CEEB"
        description = "Duomenų centras"

        Core_A;
        Core_B;
        Border_Leaf [description = "Border Leaf\n(DC Pagrindinė linija)"];
    }
}
@enduml
```

**Pagrindiniai Core dizaino principai:**
- Jokiom tiesiogiai prijungtum end-user įrenginiais
- L3 maršrutizavimas tarp core jungiklių (ne pagrindinė medžio struktūra)
- Equal-cost multipath (ECMP) kraštų padalijimui
- Greitos konvergencijos protokolių

---

### Modulis 4: Distribution Sluoksnis

Distribution sluoksnis agreguoja Access jungiklius ir įgauna politikas. Tai yra vieta, kur tinklo dizaino pasirinkimai turi daugiausiai įvairovės priklausomai nuo vietovės reikalavimų.

---

## Distribution sluoksnio įvairovės

### Variacija 1: L3 Kaimynas (Maršrutizuojamas Access)

Šiame dizaine distribution ir access sluoksniai yra **L3 kaimynūs**—kiekvienas access jungiklis turi savo IP podti ir tiesiogiai maršrutizuoja į distribution.

```plantuml
@startuml Distribution Variation 1 - L3 Adjacent
skinparam backgroundColor #FEFEFE

nwdiag {
    network From_Core {
        address = "L3 ECMP"
        color = "#B0E0E6"
        description = "Iš Core sluoksnio"

        Dist_A [description = "Distribution A\n(L3 Routeris)"];
        Dist_B [description = "Distribution B\n(L3 Routeris)"];
    }

    network Dist_iBGP {
        address = "iBGP Peering"
        color = "#DDA0DD"
        description = "ECMP/iBGP"

        Dist_A;
        Dist_B;
    }

    network P2P_Access_1 {
        address = "10.x.2.0/30"
        color = "#98FB98"
        description = "L3 Taškai-yra"

        Dist_A;
        Dist_B;
        Access_1 [description = "Access SW-1\n(L3 Gateway)"];
    }

    network P2P_Access_2 {
        address = "10.x.2.8/30"
        color = "#FFE4B5"
        description = "L3 Taškai-yra"

        Dist_A;
        Dist_B;
        Access_2 [description = "Access SW-2\n(L3 Gateway)"];
    }

    network P2P_Access_3 {
        address = "10.x.2.16/30"
        color = "#FFDAB9"
        description = "L3 Taškai-yra"

        Dist_A;
        Dist_B;
        Access_3 [description = "Access SW-3\n(L3 Gateway)"];
    }

    network User_VLAN_1 {
        address = "10.x.32.0/24"
        color = "#F0FFF0"
        description = "Vaivyjai - SW1"

        Access_1;
        Laptop_1 [description = "Nešiojami kompiuteriai"];
        Phone_1 [description = "Telefonai"];
    }

    network User_VLAN_2 {
        address = "10.x.33.0/24"
        color = "#FFF0F5"
        description = "Vaivyjai - SW2"

        Access_2;
        Laptop_2 [description = "Nešiojami kompiuteriai"];
        Camera_2 [description = "Kameros"];
    }

    network User_VLAN_3 {
        address = "10.x.34.0/24"
        color = "#F5FFFA"
        description = "Vaivyjai - SW3"

        Access_3;
        Laptop_3 [description = "Darba stalai"];
        Camera_3 [description = "Kameros"];
    }
}
@enduml
```

**Pasidalijuvimo skiltių paskirstymas:**

| Jungtis | Subnetas |
|---|---|
| Distribution į Core | 10.x.1.0/30, 10.x.1.4/30 |
| Dist-A į Access-1 | 10.x.2.0/30 |
| Dist-B į Access-1 | 10.x.2.4/30 |
| Access-1 User VLAN | 10.x.32.0/24 |
| Access-2 User VLAN | 10.x.33.0/24 |
| Access-3 User VLAN | 10.x.34.0/24 |

**Išvestys:**
- Broadkastu domenų aíškumas kiekviename access jungikliuje
- Paprastas išsaugoti problemą (problemos yra saugodos iki podti)
- Ne reikia pagrindinės medžio struktūros tarp distribution ir access
- Sumėgimas įmanomas Distribution sluoksnioje

**Svarūs dalykai:**
- Reikalauja L3 papildomos jungiklių
- DHCP relay konfigūracija kiekviename access jungikliuje
- Sudėgingesnis IP adresų valdymo procesas

---

### Variacija 2: MCLAG su LACP Trunk Jungtis

Šis dizainas naudoja **Multi-Chassis Link Aggregation (MCLAG)** Distribution sluoksnioje su **LACP jungtimis** į access jungiklius, nešiančius trunked VLAN.

> **Gamintojo terminologija**: Cisco tai vadina vPC (Virtual Port Channel), Arista naudoja MLAG, Juniper naudoja MC-LAG, o HPE/Aruba naudoja VSX. Funkcinė elgesys panašus tarp gamintojų.

```plantuml
@startuml Distribution Variation 2 - MCLAG
skinparam backgroundColor #FEFEFE

nwdiag {
    network From_Core {
        address = "L3 Routed Uplinks"
        color = "#B0E0E6"
        description = "Iš Core sluoksnio"

        Dist_A [description = "Distribution A\n(MCLAG Sarys)"];
        Dist_B [description = "Distribution B\n(MCLAG Sarys)"];
    }

    network MCLAG_Peer_Link {
        address = "Peer-Link"
        color = "#FFB6C1"
        description = "MCLAG/vPC Partneris-Jungtis"

        Dist_A;
        Dist_B;
    }

    network LACP_To_Access {
        address = "Po1 - LACP Trunk"
        color = "#DDA0DD"
        description = "VLANs 100,110,120 Trunked"

        Dist_A;
        Dist_B;
        Access_1 [description = "Access SW-1\n(L2 Jungiklis)"];
    }

    network Data_VLAN {
        address = "VLAN 100 - 10.x.32.0/24"
        color = "#98FB98"
        description = "Data VLAN"

        Access_1;
        Laptops [description = "Nešiojami kompiuteriai\nDarba stalai"];
    }

    network Voice_VLAN {
        address = "VLAN 110 - 10.x.64.0/24"
        color = "#FFE4B5"
        description = "Galingo plėšio VLAN"

        Access_1;
        Phones [description = "IP Telefonai"];
    }

    network Security_VLAN {
        address = "VLAN 120 - 10.x.96.0/24"
        color = "#FFDAB9"
        description = "Saugumo VLAN"

        Access_1;
        Cameras [description = "Kameros\nĮznakų skaitykliai"];
    }
}
@enduml
```

**SVI įdėgavimas (VRRP VIP ant Distribution porų):**
- VLAN 100: 10.x.32.1/24
- VLAN 110: 10.x.64.1/24
- VLAN 120: 10.x.96.1/24

**VLAN Trunk konfigūracija:**

| Port-Channel | VLANai | Kaunas |
|---|---|---|
| Po1 (MCLAG) | 100,110,120 | Access-1 |
| Po2 (MCLAG) | 100,110,120,130 | Access-2 |
| Po3 (MCLAG) | 100,110 | Access-3 |
| Native VLAN | 999 (naudojamas) | — |

**MCLAG išvestys:**
- Aktyvus-aktyvus pertekimas (naudojami abiejų uplinkai)
- Antrasiai sekantis failover
- Vienas loginis jungiklis iš access perspektivos
- Ne blokuojama pagrindinė medžio struktūra

**Svarūs dalykai:**
- VLANs apima kelis access jungiklius (didesni broadkastu domenai)
- MCLAG partnerio jungtis gali tapti darbo tikslu
- STP vis tiek reikalingas kaip likimas užtikrinimas prieš ciklus

---

### Variacija 3: Border Leaf duomenų centro Spine/Leaf

Duomenų centro aplinkotinis sluoksnis tampa **Border Leaf** prijungiant pagrindinę spine/leaf pagrindinę liniją prie išsisiunčiančio verslo tinklo.

```plantuml
@startuml Distribution Variation 3 - Border Leaf Datacenter
skinparam backgroundColor #FEFEFE

nwdiag {
    network Enterprise_Core {
        address = "L3 Routed (eBGP/OSPF)"
        color = "#B0E0E6"
        description = "Iš Verslo pagrindinės linijos"

        Border_A [description = "Border Leaf A\nVXLAN Gateway"];
        Border_B [description = "Border Leaf B\nVXLAN Gateway"];
    }

    network Border_EVPN {
        address = "VXLAN EVPN"
        color = "#DDA0DD"
        description = "EVPN Type-5 Maršrutai"

        Border_A;
        Border_B;
        Spine_1 [description = "Spine 1"];
        Spine_2 [description = "Spine 2"];
    }

    network Spine_Fabric {
        address = "eBGP Underlay"
        color = "#FFB6C1"
        description = "Spine sluoksnis"

        Spine_1;
        Spine_2;
    }

    network Leaf_Tier_1 {
        address = "VTEP"
        color = "#98FB98"
        description = "Kompiuterio stalas 1"

        Spine_1;
        Spine_2;
        Leaf_1 [description = "Leaf 1"];
        Leaf_2 [description = "Leaf 2"];
    }

    network Leaf_Tier_2 {
        address = "VTEP"
        color = "#FFE4B5"
        description = "Saugumo/Paslaugų"

        Spine_1;
        Spine_2;
        Leaf_3 [description = "Leaf 3"];
        Leaf_4 [description = "Leaf 4"];
    }

    network Server_Rack_1 {
        address = "VNI 10001"
        color = "#F0FFF0"
        description = "Kompiuteriniai serveriai"

        Leaf_1;
        Leaf_2;
        Servers_1 [description = "Stalies serveriai\nVMs/Kontejneriai"];
    }

    network Storage_Network {
        address = "VNI 10002"
        color = "#FFDAB9"
        description = "Saugos namučiai"

        Leaf_3;
        Storage [description = "SAN/NAS\nSaugos"];
    }

    network Voice_Services {
        address = "VNI 10003"
        color = "#E6E6FA"
        description = "UC Sistemos"

        Leaf_4;
        PBX [description = "PBX/UC\nSistemos"];
    }
}
@enduml
```

**Duomenų centro pagrindinės linijos išvestys:**

| Komponentas | Funkcija |
|---|---|
| **Underlay** | eBGP (ASN per Jungiklį) arba OSPF |
| **Overlay** | VXLAN su EVPN valdymo lygčiu |
| **Border Leaf** | VXLAN-yra įvorų gateway, Išoriniai maršrutai, Tarp-VRF maršrutizavimas |
| **Leaf Workloads** | Kompiuterija, Saugos, Galingo plėšio/UC, Infrastruktūra |

**Išvestys:**
- Didelis horizontalus skalavimas (pridėti leaf poras, kai reikia)
- Neblokuojanti pagrindinė linija architektūra
- Multi-tenancy per VRF/VNI
- Optimalūs užtikrinimo-yra kelio protokoliai

**Svarūs dalykai:**
- Grandinė VXLAN/EVPN operacinė sudėtingumas
- Reikalaujama specializuotos įgūdžiai
- Didesni įranga išlaikomi kaštas

---

## Modulis 5: Access Sluoksnis

Access sluoksnis yra vieta, kur prijungiami galutiniams įrenginiams. Nepriklausomai nuo Distribution topologijos, access jungikliai suteikia:

```plantuml
@startuml Access Layer Module
skinparam backgroundColor #FEFEFE

nwdiag {
    network Distribution_Uplink {
        address = "L3 arba LACP Trunk"
        color = "#B0E0E6"
        description = "Uplink į Distribution"

        Access_SW [description = "48-Port Access Jungiklis\nPoE+ Įmanomas"];
    }

    network Data_VLAN {
        address = "VLAN 100 - Portai 1-8, 25-32"
        color = "#98FB98"
        description = "Data VLAN"

        Access_SW;
        Laptops [description = "Nešiojami kompiuteriai\nDarba stalai"];
    }

    network Voice_VLAN {
        address = "VLAN 110 - Portai 9-16"
        color = "#FFE4B5"
        description = "Galingo plėšio VLAN"

        Access_SW;
        Phones [description = "IP Telefonai"];
    }

    network Camera_VLAN {
        address = "VLAN 120 - Portai 17-24"
        color = "#FFDAB9"
        description = "Saugumo VLAN"

        Access_SW;
        Cameras [description = "IP Kameros"];
    }

    network Wireless_VLAN {
        address = "VLAN 130 - Portai 33-40"
        color = "#DDA0DD"
        description = "Bedailinis AP VLAN"

        Access_SW;
        APs [description = "Bedailiniai AP"];
    }

    network Mgmt_VLAN {
        address = "VLAN 999 - Portai 41-44"
        color = "#F0FFF0"
        description = "Administravimo VLAN"

        Access_SW;
    }
}
@enduml
```

**Access sluoksnio saugumo išvestys:**
- 802.1X / MAB autentifikacija
- Dynaminis VLAN paskirstymas
- Portų sauga
- DHCP snooping
- Dinaminis ARP inspekcijos
- IP Source Guard

---

## Pilnas moduliarinis topologija

Štai kaip visi moduliai prijungia, kad sudarytų pilną verslo tinklą:

```plantuml
@startuml Complete Modular Network Topology
skinparam backgroundColor #FEFEFE
title Pilnas Verslo Moduliarinis Tinklo Topologija

nwdiag {
    internet [shape = cloud, description = "Internet/WAN"];

    network Internet_Edge {
        address = "Modulis 1"
        color = "#FFE4E1"
        description = "INTERNET EDGE MODULIS"

        internet;
        ISP_A [description = "ISP-A"];
        ISP_B [description = "ISP-B"];
        MPLS [description = "MPLS"];
        Edge_RTR [description = "Edge Router"];
        FW_A [description = "FW-A"];
        FW_B [description = "FW-B"];
    }

    network Internal_Edge {
        address = "Modulis 2"
        color = "#E6E6FA"
        description = "INTERNAL EDGE / DMZ MODULIS"

        FW_A;
        FW_B;
        IntEdge_A [description = "IntEdge-A"];
        IntEdge_B [description = "IntEdge-B"];
        WLC [description = "WLC"];
        Proxy [description = "Proxy"];
        VPN [description = "VPN"];
        DNS [description = "DNS/DHCP"];
    }

    network Core {
        address = "Modulis 3"
        color = "#B0E0E6"
        description = "CORE MODULIS"

        IntEdge_A;
        IntEdge_B;
        Core_A [description = "Core-A"];
        Core_B [description = "Core-B"];
    }

    network Distribution_L3 {
        address = "Variacija 1"
        color = "#98FB98"
        description = "DIST - L3 Kaimynas\n(Statyba A)"

        Core_A;
        Core_B;
        Dist_1A [description = "Dist-1A"];
        Dist_1B [description = "Dist-1B"];
        Access_L3 [description = "Access\n(L3)"];
    }

    network Distribution_MCLAG {
        address = "Variacija 2"
        color = "#DDA0DD"
        description = "DIST - MCLAG\n(Statyba B)"

        Core_A;
        Core_B;
        Dist_2A [description = "Dist-2A"];
        Dist_2B [description = "Dist-2B"];
        Access_L2 [description = "Access\n(L2)"];
    }

    network Datacenter {
        address = "Variacija 3"
        color = "#FFE4B5"
        description = "DUOMENŲ CENTRAS\n(Spine/Leaf)"

        Core_A;
        Core_B;
        Border_Leaf [description = "Border\nLeaf"];
        Spine [description = "Spine"];
        Leaf [description = "Leaf"];
        Servers [description = "Serveriai\nSaugos\nPBX"];
    }

    network Campus_Users {
        address = "Galutini įrenginiai"
        color = "#F0FFF0"
        description = "Kampuso vaivyjai"

        Access_L3;
        Access_L2;
        Users [description = "Nešiojami kompiuteriai\nTelefonai\nKameros"];
    }
}
@enduml
```

---

## IP Adresų valdymo strategija su VRF aíškumu

### Problema multi-segmentų, multi-VRF dizaineriuje

Kai tinklai auga, įtraukiant kelis saugumo zonoms, verslo vienetėms arba atitikties sienoms, **VRF (Virtual Routing and Forwarding)** suteikia maršrutų lentelės aíškumą. Tačiau VRF išplėtimas per kelis sluoksnius pridiega sudėtingumą:

- Kiekvienas L3 žumpas reikalauja tranzitinio podti
- Sub-sąsajos padidina konfigūracijos sudėtingumą
- Išsaugoti problemą apima kelis maršrutų lenteles
- Dokumentacija turi sekti VRF priklausymą kiekviename sluoksnį

### Subnetų schema strategija

Gerai suprojektuota subnetų schema daro modelius įpažįstamais, sumažindamas kognityvų įkrovę ir konfigūracijos klaidas.

#### Pavyzdys: Didelis gamybos vietas (10.0.0.0/13)

**Vietovės paskirstymas:** 10.0.0.0/13 (Gamybos vieta Alfa) - 524 286 naudojami namučiai

```plantuml
@startuml VRF Subnet Schema
skinparam backgroundColor #FEFEFE
title Didelės vietovės VRF paskirstymo schema (10.0.0.0/13)

nwdiag {
    network Corporate_VRF {
        address = "VRF: KORPORATIVAS\n10.0.0.0/17"
        color = "#98FB98"
        description = "Gamybos vaivyjai"

        Corp_Transit [description = "Tranzitinis\n10.0.0.0/23"];
        Corp_Users [description = "Vaivyjai\n10.0.32.0/19"];
        Corp_Voice [description = "Galingo plėšio\n10.0.64.0/19"];
        Corp_Wireless [description = "Bedailinis\n10.0.96.0/19"];
        Corp_Server [description = "Serveriai\n10.0.112.0/20"];
    }

    network Guest_VRF {
        address = "VRF: VISITORIUS\n10.1.0.0/17"
        color = "#FFE4B5"
        description = "Vikitorių tinklas"

        Guest_Transit [description = "Tranzitinis\n10.1.0.0/23"];
        Guest_Users [description = "Vaivyjai\n10.1.32.0/19"];
    }

    network Security_VRF {
        address = "VRF: SICURIUMAS\n10.2.0.0/17"
        color = "#FFDAB9"
        description = "Fizinis saugumas"

        Sec_Transit [description = "Tranzitinis\n10.2.0.0/23"];
        Sec_Camera [description = "Kameros\n10.2.32.0/19"];
        Sec_Badge [description = "Įznakų skaitykliai\n10.2.64.0/19"];
        Sec_NVR [description = "NVR/VMS\n10.2.96.0/20"];
    }

    network IOT_VRF {
        address = "VRF: IOT\n10.3.0.0/17"
        color = "#E6E6FA"
        description = "Gamybos OT"

        IOT_Transit [description = "Tranzitinis\n10.3.0.0/23"];
        IOT_PLC [description = "PLC\n10.3.32.0/19"];
        IOT_HMI [description = "HMI\n10.3.64.0/19"];
        IOT_SCADA [description = "SCADA\n10.3.96.0/20"];
    }
}
@enduml
```

**Tranzitinis segmentas išsamiai (10.0.0.0/23 - 510 naudojami IP):**

| Subnetas | Jungties aprašymas |
|---|---|
| 10.0.0.0/30 | FW-Inside → Internal-Edge-A |
| 10.0.0.4/30 | FW-Inside → Internal-Edge-B |
| 10.0.0.8/30 | Internal-Edge-A → Core-A |
| 10.0.0.12/30 | Internal-Edge-A → Core-B |
| 10.0.0.16/30 | Internal-Edge-B → Core-A |
| 10.0.0.20/30 | Internal-Edge-B → Core-B |
| 10.0.0.24/30 | Core-A → Distribution-A |
| 10.0.0.28/30 | Core-A → Distribution-B |
| 10.0.0.32/30 | Core-B → Distribution-A |
| 10.0.0.36/30 | Core-B → Distribution-B |
| 10.0.0.40/30 | Distribution-A → Access-SW-1 |
| 10.0.0.44/30 | Distribution-B → Access-SW-1 |
| ... | (Modelis tęsiasi) |

> **Pastaba:** /31 subnetai (RFC 3021) taip pat gali būti naudojami taškai-yra jungties statyingai, išsaugojant adresų flotilę.

### Modelio įpažinimas išvestys

Kai subnetų modeliai yra vientisūs VRF:

| Kas žinote | Kas galite išvesti |
|---|---|
| Tranzitinis jungtis Corporate naudoja 10.0.0.40/30 | Visitorių ekvivalentas yra 10.1.0.40/30 |
| Access-SW-5 vaivyjai yra 10.0.36.0/24 | Saugumo kameros tame jungiklyje yra 10.2.36.0/24 |
| Site Alpha yra 10.0.0.0/13 | Site Beta gali būti 10.8.0.0/13 |

Tai leidžia inžinerijoms:
- Predictuoti IP adresus be vartoti dokumentacijos
- Išvestinti neteisingai konfigūruotas subnetai iš karto
- Sukurti automatinio pagrindimo modelius, kurie veikia visuose VRF
- Apmokyti naujus darbuotojus paganiu, o ne užmintį

---

## Vietovės dydžio modeliai

### Mažos vietovė (Šalies filialas)

```plantuml
@startuml Small Site Template
skinparam backgroundColor #FEFEFE
title Mažos vietovės modelis (< 50 vaivyjai)

nwdiag {
    internet [shape = cloud];

    network WAN {
        color = "#FFE4E1"
        description = "ISP/MPLS Jungtis"

        internet;
        UTM [description = "UTM/SD-WAN\nAppliance\n(Router+FW+VPN+WLC)"];
    }

    network LAN {
        address = "10.100.x.0/24"
        color = "#98FB98"
        description = "Vienas Subnetas"

        UTM;
        Access [description = "Access Jungiklis\n(ar UTM portai)"];
    }

    network Endpoints {
        color = "#F0FFF0"
        description = "Galutini įrenginiai"

        Access;
        AP [description = "WiFi AP"];
        Users [description = "Vaivyjai"];
        Phones [description = "Telefonai"];
    }
}
@enduml
```

**Mažos vietovės dizaino pastabos:**
- **Sutrumpintas dizainas**: Visos funkcijos minimalioje įranga
- **Subnetas**: /24 arba /23 per vietovė
- **Pavyzdys**: 10.100.1.0/24 (Vietovė 001)

### Vidutinė vietovė (Regioninis biukas)

```plantuml
@startuml Medium Site Template
skinparam backgroundColor #FEFEFE
title Vidutinės vietovės modelis (50-500 vaivyjai)

nwdiag {
    internet [shape = cloud];

    network WAN_Edge {
        color = "#FFE4E1"
        description = "Internet Edge"

        internet;
        ISP_A [description = "ISP-A"];
        ISP_B [description = "ISP-B/MPLS"];
        Edge_RTR [description = "Edge Router"];
    }

    network Firewall_Tier {
        color = "#FFDAB9"
        description = "Firewall HA Porai"

        Edge_RTR;
        FW_A [description = "FW-A"];
        FW_B [description = "FW-B"];
    }

    network Distribution {
        address = "10.50.x.0/21"
        color = "#DDA0DD"
        description = "MCLAG Distribution\n(Distribution/Core Jungtinys)"

        FW_A;
        FW_B;
        Dist_A [description = "Dist-A"];
        Dist_B [description = "Dist-B"];
    }

    network Access_Tier {
        color = "#98FB98"
        description = "Access Jungikliai (LACP)"

        Dist_A;
        Dist_B;
        Acc1 [description = "Acc1"];
        Acc2 [description = "Acc2"];
        Acc3 [description = "Acc3"];
        Acc4 [description = "Acc4"];
        Acc5 [description = "Acc5"];
    }

    network Users {
        color = "#F0FFF0"
        description = "Galutini įrenginiai"

        Acc1;
        Acc2;
        Acc3;
        Acc4;
        Acc5;
        Endpoints [description = "Nešiojami kompiuteriai/Telefonai\nKameros/APs"];
    }
}
@enduml
```

**Vidutinės vietovės dizaino pastabos:**
- **Dalinis moduliarinumas**: Skirtūs Edge ir Access sluoksniai
- **Subnetas**: /21 per vietovė (2 046 IP)
- **Pavyzdys**: 10.50.0.0/21 (Vietovė 050)

### Didelė vietovė (Šiuvalgis/Kampus)

```plantuml
@startuml Large Site Template
skinparam backgroundColor #FEFEFE
title Didelės vietovės modelis (500+ vaivyjai)

nwdiag {
    internet [shape = cloud];

    network Internet_Edge {
        color = "#FFE4E1"
        description = "INTERNET EDGE MODULIS"

        internet;
        ISP_A [description = "ISP-A"];
        ISP_B [description = "ISP-B"];
        MPLS [description = "MPLS"];
        Edge_RTR [description = "Edge-RTR"];
        FW_A [description = "FW-A"];
        FW_B [description = "FW-B"];
    }

    network Internal_Edge {
        color = "#E6E6FA"
        description = "INTERNAL EDGE MODULIS"

        FW_A;
        FW_B;
        IntEdge_A [description = "IntEdge-A"];
        IntEdge_B [description = "IntEdge-B"];
        WLC [description = "WLC"];
        Proxy [description = "Proxy"];
        VPN [description = "VPN"];
        DNS [description = "DNS"];
    }

    network Core {
        color = "#B0E0E6"
        description = "CORE MODULIS"

        IntEdge_A;
        IntEdge_B;
        Core_A [description = "Core-A"];
        Core_B [description = "Core-B"];
    }

    network Dist_Var1 {
        color = "#98FB98"
        description = "L3 Kaimynas"

        Core_A;
        Core_B;
        Dist_1 [description = "Dist-1"];
        Access_1 [description = "Access"];
    }

    network Dist_Var2 {
        color = "#DDA0DD"
        description = "MCLAG Trunk"

        Core_A;
        Core_B;
        Dist_2 [description = "Dist-2"];
        Access_2 [description = "Access"];
    }

    network Dist_Var3 {
        color = "#FFE4B5"
        description = "MCLAG Trunk"

        Core_A;
        Core_B;
        Dist_3 [description = "Dist-3"];
        Access_3 [description = "Access"];
    }

    network Datacenter {
        color = "#87CEEB"
        description = "SPINE/LEAF DC"

        Core_A;
        Core_B;
        Border [description = "Border-Leaf"];
        Spine [description = "Spine"];
        Leaf [description = "Leaf"];
        Servers [description = "Serveriai"];
    }
}
@enduml
```

**Didelės vietovės dizaino pastabos:**
- **Pilnas moduliarinumas**: Visai sluoksniai fiziniu atskirti
- **Subnetas**: /13 iki /15 per vietovė (priklausomai nuo VRF skaičiaus)
- **Pavyzdys**: 10.0.0.0/13 (Šiuvalgis) - 524 286 IP

---

## VRF ir L3 segmentacija: išvestys ir sudėtingumas

### L3 segmentacijos išvestys su sub-sąsajomis

1. **Saugumo aíškumas**: Keitarimas tarp VRF turi praeiti per firewallą arba politikos įrenginį
2. **Išsaugoti įvesties saugumas**: Įžeistas segmentas negali tiesiogiai pasiekti kitų VRF
3. **Atitikties sienos**: PCI, HIPAA ar OT tinklai atskiriu maršrutizavimo domenu
4. **Keitarimas tinklas**: Skirtingos maršrutizavimo politikos per VRF

### Sudėtingumo kompromisas

Kai segmentai turi išplėtisi per kelis sluoksnius, kiekviena L3 granica pridiega konfigūracijos didžiuvojumą:

```plantuml
@startuml Multi-VRF Path Through Tiers
skinparam backgroundColor #FEFEFE
title Multi-VRF Keitarimas kelias: Kamera į NVR

nwdiag {
    network Camera_Segment {
        address = "VLAN 120\n10.2.36.0/24"
        color = "#FFDAB9"
        description = "VRF: SICURIUMAS"

        Camera [description = "Kamera"];
        Access_SW [description = "Access-SW\nSub-int: 10.2.0.40/30"];
    }

    network Access_to_Dist {
        address = "10.2.0.40/30"
        color = "#DDA0DD"
        description = "VRF: SICURIUMAS"

        Access_SW;
        Distribution [description = "Distribution\nSub-int: 10.2.0.24/30"];
    }

    network Dist_to_Core {
        address = "10.2.0.24/30"
        color = "#B0E0E6"
        description = "VRF: SICURIUMAS"

        Distribution;
        Core [description = "Core\nSub-int: 10.2.0.8/30"];
    }

    network Core_to_IntEdge {
        address = "10.2.0.8/30"
        color = "#E6E6FA"
        description = "VRF: SICURIUMAS"

        Core;
        Internal_Edge [description = "Internal-Edge\nSub-int: 10.2.0.0/30"];
    }

    network IntEdge_to_FW {
        address = "10.2.0.0/30"
        color = "#FFE4E1"
        description = "VRF: SICURIUMAS"

        Internal_Edge;
        Firewall [description = "Firewall\nTarp-VRF Politika"];
    }

    network DC_Path {
        address = "VXLAN/EVPN"
        color = "#87CEEB"
        description = "Duomenų centro pagrindinė linija"

        Firewall;
        Border_Leaf [description = "Border-Leaf"];
        Spine [description = "Spine"];
        Leaf [description = "Leaf"];
        NVR [description = "NVR"];
    }
}
@enduml
```

**Konfigūracijos didžiuvojumas:**
- 5 sub-sąsajos per VRF per kelio
- 4 VRF × 5 sub-sąsajos = 20 sub-sąsajos jungikliuje
- Maršrutizavimo protokolo kaimynystės kiekviename VRF
- Route-leaking ar firewall paaiškos dla įtausias kraštų vaivylai

### Mitigavimo strategijos

1. **Išsirąsyti VRF skaičius**: Sukurti VRF tik genuose aíškumų reikalavimėse
2. **Centralizuoti tarp-VRF maršrutizavimą**: Vienas firewall politikos punktas prieš išvaizdinto
3. **Naudoti VXLAN/EVPN**: Overlay sumažina fizinį sub-sąsajos išplėtimą
4. **Automatiškai pagrįsti**: Modeliai užtikrina vientisą konfigūraciją
5. **Dokumentuoti modelį**: Po išmokimo, modeliai yra greičesni nei paieška

---

## Santrauka: Skaluojamas tinklo modelio kūrimas

Moduliarijo tinklo dizaino tikslas yra sukurti **pažįstančius modelius**, kurie leidžia:

| Skalė | Vietovės | Modelis |
|---|---|---|
| Mažoji | 10 000+ | Sutrumpintas UTM + vienas jungiklis, /24 per vietovė |
| Vidutinė | 1 000+ | Edge + MCLAG distribution + access, /21 per vietovė |
| Didelė | 100+ | Pilnas moduliaris (Edge, Internal Edge, Core, Distribution variacijos, DC pagrindinė linija), /13-/15 per vietovė |

### Pagrindiniai išvados

1. **Moduliai kuria ribas**: Kiekvienas modulis turi apibrėžtą tikslą ir sąsają
2. **Modeliai leidžia skalauti**: Tas pats dizainas kiekvienoje vietovėje sumažina apmokymą ir klaidas
3. **VRF suteikia aíškumą**: Bet pridiega konfigūracijos sudėtingumą kiekviename sluoksnį
4. **Subnetų schemos yra svarbios**: Predictuojamas adresavimas sumažina kognityvų įkrovę
5. **Distribution varía pagal poreikį**: L3 kaimynas, MCLAG/LACP ar spine/leaf
6. **Pagrįsti pagal vietovę**: Neperdidink mažų vietovių

Įstabindami šiuos modelius ir panaudojant juos vientisai, įstaigos gali įkurti tinklus, kurie skaluoja nuo vieno filialo iki globalios verslo įstaigos—išlaus išlaikant operacinę paprastumą ir saugumą statusį.

---

*Straičiaus versija 2.0 | Pagalinta 2026-02-02 | Atnaujinta su PlantUML nwdiag diagramomis*