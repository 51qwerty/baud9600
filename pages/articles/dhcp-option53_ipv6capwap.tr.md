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

### Ayrıntılı Yapılandırma

Lütfen aşağıdaki yapılandırmanın, sistemlerin zaten satıcı dağıtım belgelerine göre yapılandırıldığını varsaydığını unutmayın.

#### Cisco IOS Switch: DHCP Sunucusu

```sh
configure terminal

ipv6 dhcp pool [pool name]

address prefix [IPv6-prefix] lifetime [TTL in seconds 5 to 4294967295 OR infinite]

link-address [IPv6-prefix]

vendor-specific [Vendor ID]

suboption [number 1-65535] [IPv6 Adresi veya ASCII metin veya HEX dizesi *kullanılan seçeneğe bağlı*]

  * Seçenek 52 için
  * suboption 52 [virgül veya ; ile ayrılmış IPv6 Denetleyici Adresleri dizisi]

end
```


Yukarıdaki yapılandırma, bir arayüzün zaten DHCP isteklerine yanıt vermek üzere yapılandırıldığını varsaymaktadır.

#### Windows Server 2008 - 2012: DHCP Sunucusu

DHCP Yöneticisini Açın

IPv6'ya Sağ Tıklayın

"Ön Tanımlı Seçenekleri Ayarla"yı Seçin

"Seçenek Sınıfından" "DHCP Standart Seçenekleri"ni seçin ve "Ekle"ye tıklayın

"Seçenek Türü" penceresinde

  * Yeni Bir Seçenek İçin Bir Ad Girin (örn: capwap-ac-v6)
  * Veri Türünü "IPv6 Adresi" olarak ayarlayın
  * Kod olarak "52"yi girin
  * "Tamam" ve "Tamam"a tıklayın

Yeni seçeneği bir kapsam (scope) için atamak amacıyla

  * IPv6 Kapsamını genişletin
  * "Kapsam Seçenekleri"ne Sağ Tıklayın
  * "Seçenekleri Yapılandır"ı Seçin
    * Kapsam Seçenekleri Penceresinde
    * Mevcut Seçenekler listesinden "00052 capwap-ac-v6" seçeneğini seçin
    * "Yeni IPv6 adresi" alanına birincil, ikincil, üçüncül denetleyiciler için MGMT IPv6 Adreslerini girin.
    * Ekle'ye tıklayın

#### Linux ISC (BIND üreticisi) DHCP Sunucusu

"dhcpd6.conf" dosyasını Açın

Yeni seçeneği tanımlayın

```sh
option dhcp6.capwap-ac-v6 code 52 = [Virgül ile ayrılmış ve ; ile satır sonlandırılmış bir dizi Denetleyici IPv6 Adresi]
```

IPv6 Kapsamını Bulun

```sh
option dhcp6.capwap-ac-v6 code 52 = [Virgül ile ayrılmış ve ; ile satır sonlandırılmış bir dizi Denetleyici IPv6 Adresi]
```

DHCPv6 Servisini Yeniden Başlatın

```sh
service isc-dhcp-server6 restart