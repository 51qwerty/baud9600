

<!--
.. başlıq: Çərçivələr və Paketlər
.. şlak: çərçivələr və paketlər
.. tarix: 2025-12-26 15:00:00 UTC
.. teqlər: şəbəkə, kalkulyator, alət
.. kateqoriya:
.. keçid:
.. təsviri: Çərçivələr və Paketlər - Şəbəkə üçün istinad məqaləsi
.. növü: mətn
-->

# Ethernet Çərçivələri

Ethernet Çərçivələri OSI 7 Layer modelinin Data Link qatında yerləşir.  Onlar müasir IP şəbəkələrinin əsas şəbəkə blokudur.  Sistem məlumatları fiziki naqildən çıxararkən, Ethernet Çərçivəsi məlumatı oxumazdan əvvəl çıxarılmalı və ya dekapsulyasiya edilməli olan ilk təbəqədir.

### Ethernet Çərçivəsi

<table style="width:100%" border="1px bərk qara">
<tr>
<td class="text-center">8 Bayt</td>
<td class="text-center">1 Bayt</td>
<td class="text-center">6 Bayt</td>
<td class="text-center">6 Bayt</td>
<td class="text-center">4 Bayt</td>
<td class="text-center">2 Bayt</td>
<td class="text-center">9000 Bayt (Jumbo Çərçivələr)</td>
<td class="text-center">4 Bayt</td>
</tr>
<tr>
<td class="text-center">Preambula</td>
<td class="text-center">SFD (Start Frame Delimeter)</td>
<td class="text-center">Təyinat Ünvanı</td>
<td class="text-center">Mənbə Ünvanı</td>
<td class="text-center">VLAN TAG</td>
<td class="text-center">Növ / Uzunluq</td>
<td class="text-center">MƏLUMAT</td>
<td class="text-center">Çərçivə Yoxlama Ardıcıllığı (CRC)</td>
</tr>
</table>



---

# IPv4 və IPv6

Həm IPv4, həm də IPv6 OSI 7 Layer modelinin Şəbəkə qatında yerləşir. Onlar sistemlərin yerli alt şəbəkədən kənarda əlaqə saxlaması üçün ünvanları təmin edirlər. Sistem Ethernet Çərçivəsini dekapsulyasiya etdikdən sonra sistem təqdim olunan İP məlumatını qiymətləndirir. IPv4 1981-ci ildə IETF RFC 791-in bir hissəsi kimi yaradılıb, lakin ilk dəfə [1983]-də yerləşdirilib (<https://www.iana.org/numbers>). Bununla belə, internet böyüdükcə ictimai IPv4 məkanının tam istehlak ediləcəyi məlum oldu və bu, IPv6-nın yaradılmasına təkan verdi. IPv4 ünvan sahəsi rəsmi olaraq [24 sentyabr 2015-ci il tarixində tükəndi.](<https://www.arin.net/resources/request/ipv4_countdown.html>) Belə ki, IPv6 indi Amerika İnternet Nömrələri Reyestrindən olan [ARIN](<https://www.arin.net>) saytından əldə edilə bilən hər şeydir. [IANA](<https://www.iana.org>) İnternet Ünvan məkanının Qlobal təşkilatçısıdır və başqa regionlar da var.


### IPv4 Başlığı

<table style="width:100%" border="1px bərk qara">
<tr>
<td colspan="33" class="text-center">IPv4 Başlığı (32 bit)</td>
</tr>
<tr><td class="text-center" colspan="1">Başlanğıc baytı</td>
<td class="text-center" colspan="8">Bayt</td>
<td class="text-center" colspan="8">Bayt</td>
<td class="text-center" colspan="8">Bayt</td>
<td class="text-center" colspan="8">Bayt</td>
</tr>
<tr>
<td class="text-center"></td>
<td class="text-center">0</td>
<td class="text-center">1</td>
<td class="text-center">2</td>
<td class="text-center">3</td>
<td class="text-center">4</td>
<td class="text-center">5</td>
<td class="text-center">6</td>
<td class="text-center">7</td>
<td class="text-center">8</td>
<td class="text-center">9</td>
<td class="text-center">10</td>
<td class="text-center">11</td>
<td class="text-center">12</td>
<td class="text-center">13</td>
<td class="text-center">14</td>
<td class="text-center">15</td>
<td class="text-center">16</td>
<td class="text-center">17</td>
<td class="text-center">18</td>
<td class="text-center">19</td>
<td class="text-center">20</td>
<td class="text-center">21</td>
<td class="text-center">22</td>
<td class="text-center">23</td>
<td class="text-center">24</td>
<td class="text-center">25</td>
<td class="text-center">26</td>
<td class="text-center">27</td>
<td class="text-center">28</td>
<td class="text-center">29</td>
<td class="text-center">30</td>
<td class="text-center">31</td>
</tr>
<tr>
<td class="text-center">0</td>
<td class="text-center" colspan="4">Versiya</td>
<td class="text-center" colspan="4">IHL (başlıq Len)</td>
<td class="text-center" colspan="8">Server Növü (TOS)</td>
<td class="text-center" colspan="16">Ümumi uzunluq</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="16">İdentifikasiya</td>
<td class="text-center" colspan="3">IP Bayrağı</td>
<td class="text-center" colspan="13">Fraqment Ofseti</td>
</tr>
<tr>
<td class="text-center">8</td>
<td class="text-center" colspan="8">Xətt vaxtı (TTL)</td>
<td class="text-center" colspan="8">Protokol</td>
<td class="text-center" colspan="16">Başlıq Yoxlama Cəmi</td>
</tr>
<tr>
<td class="text-center">12</td>
<td class="text-center" colspan="32">Mənbə Ünvanı</td>
</tr>
<tr>
<td class="text-center">16</td>
<td class="text-center" colspan="32">Təyinat ünvanı</td>
</tr>
<tr>
<td class="text-center">20</td>
<td class="text-center" colspan="32">IP Seçim (Dəyişən Uzunluq, Könüllü, ümumi deyil)</td>
</tr>
</table>

### IPv6 Başlığı

<table style="width:100%" border="1px bərk qara">
<tr>
<td colspan="33" class="text-center">IPv6 Başlığı (128 bit)</td>
</tr>
<tr><td class="text-center" colspan="1">Başlanğıc baytı</td>
<td class="text-center" colspan="8">Bayt</td>
<td class="text-center" colspan="8">Bayt</td>
<td class="text-center" colspan="8">Bayt</td>
<td class="text-center" colspan="8">Bayt</td>
</tr>
<tr>
<td class="text-center"></td>
<td class="text-center">0</td>
<td class="text-center">1</td>
<td class="text-center">2</td>
<td class="text-center">3</td>
<td class="text-center">4</td>
<td class="text-center">5</td>
<td class="text-center">6</td>
<td class="text-center">7</td>
<td class="text-center">8</td>
<td class="text-center">9</td>
<td class="text-center">10</td>
<td class="text-center">11</td>
<td class="text-center">12</td>
<td class="text-center">13</td>
<td class="text-center">14</td>
<td class="text-center">15</td>
<td class="text-center">16</td>
<td class="text-center">17</td>
<td class="text-center">18</td>
<td class="text-center">19</td>
<td class="text-center">20</td>
<td class="text-center">21</td>
<td class="text-center">22</td>
<td class="text-center">23</td>
<td class="text-center">24</td>
<td class="text-center">25</td>
<td class="text-center">26</td>
<td class="text-center">27</td>
<td class="text-center">28</td>
<td class="text-center">29</td>
<td class="text-center">30</td>
<td class="text-center">31</td>
</tr>
<tr>
<td class="text-center">0</td>
<td class="text-center" colspan="4">Versiya</td>
<td class="text-center" colspan="8">Traffic Class</td>
<td class="text-center" colspan="20">Axın Etiketi</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="16">Yükləmə Uzunluğu</td>
<td class="text-center" colspan="8">Növbəti Başlıq</td>
<td class="text-center" colspan="8">Hop Limiti</td>
</tr>
<tr>
<td class="text-center">8-20</td>
<td class="text-center" colspan="32">Mənbə Ünvanı</td>
</tr>
<tr>
<td class="text-center">24 - 36</td>
<td class="text-center" colspan="32">Təyinat ünvanı</td>
</tr>
</table>


# TCP Başlığı

TCP əməliyyat sisteminə daxil olmazdan əvvəl son inkapsulyasiya təbəqəsindən biridir. Protokolun işləməsi üçün serverlər adətən xüsusi portu dinləyirlər. Məsələn, şifrələnməmiş veb server adətən TCP 80 portunu dinləyir.

<table style="width:100%" border="1px bərk qara">
<tr>
<td colspan="33" class="text-center">TCP Başlığı (60 Bayt)</td>
</tr>
<tr>
<td class="text-center" colspan="1">Başlanğıc Baytı</td>
<td class="text-center" colspan="8">Bayt</td>
<td class="text-center" colspan="8">Bayt</td>
<td class="text-center" colspan="8">Bayt</td>
<td class="text-center" colspan="8">Bayt</td>
</tr>
<tr>
<td class="text-center"></td>
<td class="text-center">0</td>
<td class="text-center">1</td>
<td class="text-center">2</td>
<td class="text-center">3</td>
<td class="text-center">4</td>
<td class="text-center">5</td>
<td class="text-center">6</td>
<td class="text-center">7</td>
<td class="text-center">8</td>
<td class="text-center">9</td>
<td class="text-center">10</td>
<td class="text-center">11</td>
<td class="text-center">12</td>
<td class="text-center">13</td>
<td class="text-center">14</td>
<td class="text-center">15</td>
<td class="text-center">16</td>
<td class="text-center">17</td>
<td class="text-center">18</td>
<td class="text-center">19</td>
<td class="text-center">20</td>
<td class="text-center">21</td>
<td class="text-center">22</td>
<td class="text-center">23</td>
<td class="text-center">24</td>
<td class="text-center">25</td>
<td class="text-center">26</td>
<td class="text-center">27</td>
<td class="text-center">28</td>
<td class="text-center">29</td>
<td class="text-center">30</td>
<td class="text-center">31</td>
</tr>
<tr>
<td class="text-center">0</td>
<td class="text-center" colspan="16">Mənbə Port # (16 bit)</td>
<td class="text-center" colspan="16">Təyinat Port # (16 bit)</td>
</tr>
<tr>
<td class="text-center">4/td>
<td class="text-center" colspan="32">Ardıcıllıq Nömrəsi (32 bit)</td>
</tr>
<tr>
<td class="text-center">8</td>
<td class="text-center" colspan="32">Təsdiq nömrəsi (32 bit)</td>
</tr>
<tr>
<td class="text-center">12</td>
<td class="text-center" colspan="4">Başlıq Uzunluğu (4)</td>
<td class="text-center" colspan="6">Rezerv edilib (6)</td>
<td class="text-center" colspan="1">URG</td>
<td class="text-center" colspan="1">ACK</td>
<td class="text-center" colspan="1">PSH</td>
<td class="text-center" colspan="1">RST</td>
<td class="text-center" colspan="1">SYN</td>
<td class="text-center" colspan="1">FIN</td>
<td class="text-center" colspan="16">Pəncərə Ölçüsü (16 bit)</td>
</tr>
<tr>
<td class="text-center">16</td>
<td class="text-center" colspan="16">TCP yoxlama məbləği (16 bit)</td>
<td class="text-center" colspan="16">Təcili Göstərici (16 bit)</td>
</tr>
<tr>
<td class="text-center">20</td>
<td class="text-center" colspan="32">Seçimlər (əgər varsa, dəyişən uzunluq, 0 ilə doldurulmuş)</td>
</tr>
<tr>
<td class="text-center">24</td>
<td class="text-center" colspan="32">Həqiqi Məlumat Yükü</td>
</tr>
</table>
  
# UDP Başlığı

UDP, TCP ilə eyni səviyyədədir, çünki o, həm də əməliyyat sisteminə daxil olmamışdan əvvəl son inkapsulyasiya qatından biridir. Protokolun işləməsi üçün serverlər adətən xüsusi portu dinləyirlər. Məsələn, bir DHCP serveri DHCP sorğusu üçün UDP port 67 və 68-də qeyd olunacaq.

<table style="width:100%" border="1px bərk qara">
<tr>
<td colspan="33" class="text-center">UDP Başlığı (8 Bayt)</td>
</tr>
<tr>
<td class="text-center" colspan="1">Başlanğıc Baytı</td>
<td class="text-center" colspan="8">Bayt</td>
<td class="text-center" colspan="8">Bayt</td>
<td class="text-center" colspan="8">Bayt</td>
<td class="text-center" colspan="8">Bayt</td>
</tr>
<tr>
<td class="text-center"></td>
<td class="text-center">0</td>
<td class="text-center">1</td>
<td class="text-center">2</td>
<td class="text-center">3</td>
<td class="text-center">4</td>
<td class="text-center">5</td>
<td class="text-center">6</td>
<td class="text-center">7</td>
<td class="text-center">8</td>
<td class="text-center">9</td>
<td class="text-center">10</td>
<td class="text-center">11</td>
<td class="text-center">12</td>
<td class="text-center">13</td>
<td class="text-center">14</td>
<td class="text-center">15</td>
<td class="text-center">16</td>
<td class="text-center">17</td>
<td class="text-center">18</td>
<td class="text-center">19</td>
<td class="text-center">20</td>
<td class="text-center">21</td>
<td class="text-center">22</td>
<td class="text-center">23</td>
<td class="text-center">24</td>
<td class="text-center">25</td>
<td class="text-center">26</td>
<td class="text-center">27</td>
<td class="text-center">28</td>
<td class="text-center">29</td>
<td class="text-center">30</td>
<td class="text-center">31</td>
</tr>
<tr>
<td class="text-center">0</td>
<td class="text-center" colspan="16">Mənbə Port # (16 bit)</td>
<td class="text-center" colspan="16">Təyinat Port # (16 bit)</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="16">Uzunluq (16 bit)</td>
<td class="text-center" colspan="16">Yoxlama məbləği (16 bit)</td>
</tr>
</table>
  
# ICMP Başlığı

ICMP TCP və UDP ilə eyni səviyyədədir, lakin ARP və ping ilə şəbəkə nəzarəti üçün istifadə olunur.

<table style="width:100%" border="1px bərk qara">
<tr>
<td colspan="33" class="text-center">ICMP Başlığı (8 Bayt)</td>
</tr>
<tr>
<td class="text-center" colspan="1">Başlanğıc Baytı</td>
<td class="text-center" colspan="8">Bayt</td>
<td class="text-center" colspan="8">Bayt</td>
<td class="text-center" colspan="8">Bayt</td>
<td class="text-center" colspan="8">Bayt</td>
</tr>
<tr>
<td class="text-center"></td>
<td class="text-center">0</td>
<td class="text-center">1</td>
<td class="text-center">2</td>
<td class="text-center">3</td>
<td class="text-center">4</td>
<td class="text-center">5</td>
<td class="text-center">6</td>
<td class="text-center">7</td>
<td class="text-center">8</td>
<td class="text-center">9</td>
<td class="text-center">10</td>
<td class="text-center">11</td>
<td class="text-center">12</td>
<td class="text-center">13</td>
<td class="text-center">14</td>
<td class="text-center">15</td>
<td class="text-center">16</td>
<td class="text-center">17</td>
<td class="text-center">18</td>
<td class="text-center">19</td>
<td class="text-center">20</td>
<td class="text-center">21</td>
<td class="text-center">22</td>
<td class="text-center">23</td>
<td class="text-center">24</td>
<td class="text-center">25</td>
<td class="text-center">26</td>
<td class="text-center">27</td>
<td class="text-center">28</td>
<td class="text-center">29</td>
<td class="text-center">30</td>
<td class="text-center">31</td>
</tr>
<tr>
<td class="text-center">0</td>
<td class="text-center" colspan="8">Növ (8 bit)</td>
<td class="text-center" colspan="8">Kod (8 bit)</td>
<td class="text-center" colspan="16">Yoxlama məbləği (16 bit)</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="32">Digər Mesaj Xüsusi Məlumatı (32 bit)</td>
</tr>
</table>
  
# IGMP Başlığı

IGMP TCP və UDP və ICMP ilə eyni səviyyədədir, lakin multicast rabitə üçün istifadə olunur. Aşağıdakı IGMPv1 başlığıdır

### IGMP Başlıq Versiya 1

<table style="width:100%" border="1px bərk qara">
<tr>
<td colspan="33" class="text-center">IGMP Başlıq Versiya 1 (8 Bayt)</td>
</tr>
<tr>
<td class="text-center" colspan="1">Başlanğıc Baytı</td>
<td class="text-center" colspan="8">Bayt</td>
<td class="text-center" colspan="8">Bayt</td>
<td class="text-center" colspan="8">Bayt</td>
<td class="text-center" colspan="8">Bayt</td>
</tr>
<tr>
<td class="text-center"></td>
<td class="text-center">0</td>
<td class="text-center">1</td>
<td class="text-center">2</td>
<td class="text-center">3</td>
<td class="text-center">4</td>
<td class="text-center">5</td>
<td class="text-center">6</td>
<td class="text-center">7</td>
<td class="text-center">8</td>
<td class="text-center">9</td>
<td class="text-center">10</td>
<td class="text-center">11</td>
<td class="text-center">12</td>
<td class="text-center">13</td>
<td class="text-center">14</td>
<td class="text-center">15</td>
<td class="text-center">16</td>
<td class="text-center">17</td>
<td class="text-center">18</td>
<td class="text-center">19</td>
<td class="text-center">20</td>
<td class="text-center">21</td>
<td class="text-center">22</td>
<td class="text-center">23</td>
<td class="text-center">24</td>
<td class="text-center">25</td>
<td class="text-center">26</td>
<td class="text-center">27</td>
<td class="text-center">28</td>
<td class="text-center">29</td>
<td class="text-center">30</td>
<td class="text-center">31</td>
</tr>
<tr>
<td class="text-center">0</td>
<td class="text-center" colspan="4">Versiya (4 bit)</td>
<td class="text-center" colspan="4">Növ (4 bit)</td>
<td class="text-center" colspan="8">İstifadə olunmamış (8 bit)</td>
<td class="text-center" colspan="16">Yoxlama məbləği (16 bit)</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="32">Qrup ünvanı (32 bit)</td>
</tr>
</table>
  
### IGMP Başlıq Versiya 2

<table style="width:100%" border="1px bərk qara">
<tr>
<td colspan="33" class="text-center">IGMP Başlıq Versiya 2 (8 Bayt)</td>
</tr>
<tr>
<td class="text-center" colspan="1">Başlanğıc Baytı</td>
<td class="text-center" colspan="8">Bayt</td>
<td class="text-center" colspan="8">Bayt</td>
<td class="text-center" colspan="8">Bayt</td>
<td class="text-center" colspan="8">Bayt</td>
</tr>
<tr>
<td class="text-center"></td>
<td class="text-center">0</td>
<td class="text-center">1</td>
<td class="text-center">2</td>
<td class="text-center">3</td>
<td class="text-center">4</td>
<td class="text-center">5</td>
<td class="text-center">6</td>
<td class="text-center">7</td>
<td class="text-center">8</td>
<td class="text-center">9</td>
<td class="text-center">10</td>
<td class="text-center">11</td>
<td class="text-center">12</td>
<td class="text-center">13</td>
<td class="text-center">14</td>
<td class="text-center">15</td>
<td class="text-center">16</td>
<td class="text-center">17</td>
<td class="text-center">18</td>
<td class="text-center">19</td>
<td class="text-center">20</td>
<td class="text-center">21</td>
<td class="text-center">22</td>
<td class="text-center">23</td>
<td class="text-center">24</td>
<td class="text-center">25</td>
<td class="text-center">26</td>
<td class="text-center">27</td>
<td class="text-center">28</td>
<td class="text-center">29</td>
<td class="text-center">30</td>
<td class="text-center">31</td>
</tr>
<tr>
<td class="text-center">0</td>
<td class="text-center" colspan="8">Növ (8 bit)</td>
<td class="text-center" colspan="8">Maksimum Cavab Vaxtı (8 bit)</td>
<td class="text-center" colspan="16">Yoxlama məbləği (16 bit)</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="32">Qrup ünvanı (32 bit)</td>
</tr>
</table>
  
# Internet Protocol Security (IPSEC) Başlığı

IPSEC IP rabitəsi üçün qurulmuş təhlükəsizlik protokol paketidir. Hər bir paket ötürülmədən əvvəl autentifikasiya olunur və şifrələnir.

### IPSEC Doğrulama Başlığı

<table style="width:100%" border="1px bərk qara">
<tr>
<td colspan="33" class="text-center">IPSEC Doğrulama Başlığı(12 Bayt)</td>
</tr>
<tr>
<td class="text-center" colspan="1">Başlanğıc Baytı</td>
<td class="text-center" colspan="8">Bayt</td>
<td class="text-center" colspan="8">Bayt</td>
<td class="text-center" colspan="8">Bayt</td>
<td class="text-center" colspan="8">Bayt</td>
</tr>
<tr>
<td class="text-center"></td>
<td class="text-center">0</td>
<td class="text-center">1</td>
<td class="text-center">2</td>
<td class="text-center">3</td>
<td class="text-center">4</td>
<td class="text-center">5</td>
<td class="text-center">6</td>
<td class="text-center">7</td>
<td class="text-center">8</td>
<td class="text-center">9</td>
<td class="text-center">10</td>
<td class="text-center">11</td>
<td class="text-center">12</td>
<td class="text-center">13</td>
<td class="text-center">14</td>
<td class="text-center">15</td>
<td class="text-center">16</td>
<td class="text-center">17</td>
<td class="text-center">18</td>
<td class="text-center">19</td>
<td class="text-center">20</td>
<td class="text-center">21</td>
<td class="text-center">22</td>
<td class="text-center">23</td>
<td class="text-center">24</td>
<td class="text-center">25</td>
<td class="text-center">26</td>
<td class="text-center">27</td>
<td class="text-center">28</td>
<td class="text-center">29</td>
<td class="text-center">30</td>
<td class="text-center">31</td>
</tr>
<tr>
<td class="text-center">0</td>
<td class="text-center" colspan="8">Növbəti Başlıq (8 bit)</td>
<td class="text-center" colspan="8">Yükləmə Uzunluğu (8 bit)</td>
<td class="text-center" colspan="16">Rezerv edilib (16 bit)</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="32">Təhlükəsizlik Parametrləri İndeksi (SPI) (32 bit)</td>
</tr>
<tr>
<td class="text-center">8</td>
<td class="text-center" colspan="32">Ardıcıllıq Nömrəsi (32 bit)</td>
</tr>
<tr>
<td class="text-center">16</td>
<td class="text-center" colspan="32">Dürüstlük Yoxlama Dəyəri (ICV) (tələb olunduqda 32 bit və ya daha çox)</td>
</tr>
</table>
  
### IPSEC ESP Başlığı

<table style="width:100%" border="1px bərk qara">
<tr>
<td colspan="33" class="text-center">IPSEC Incapsulating Security Fayload (ESP) Başlığı</td>
</tr>
<tr>
<td class="text-center" colspan="1">Başlanğıc Baytı</td>
<td class="text-center" colspan="8">Bayt</td>
<td class="text-center" colspan="8">Bayt</td>
<td class="text-center" colspan="8">Bayt</td>
<td class="text-center" colspan="8">Bayt</td>
</tr>
<tr>
<td class="text-center"></td>
<td class="text-center">0</td>
<td class="text-center">1</td>
<td class="text-center">2</td>
<td class="text-center">3</td>
<td class="text-center">4</td>
<td class="text-center">5</td>
<td class="text-center">6</td>
<td class="text-center">7</td>
<td class="text-center">8</td>
<td class="text-center">9</td>
<td class="text-center">10</td>
<td class="text-center">11</td>
<td class="text-center">12</td>
<td class="text-center">13</td>
<td class="text-center">14</td>
<td class="text-center">15</td>
<td class="text-center">16</td>
<td class="text-center">17</td>
<td class="text-center">18</td>
<td class="text-center">19</td>
<td class="text-center">20</td>
<td class="text-center">21</td>
<td class="text-center">22</td>
<td class="text-center">23</td>
<td class="text-center">24</td>
<td class="text-center">25</td>
<td class="text-center">26</td>
<td class="text-center">27</td>
<td class="text-center">28</td>
<td class="text-center">29</td>
<td class="text-center">30</td>
<td class="text-center">31</td>
</tr>
<tr>
<td class="text-center">0</td>
<td class="text-center" colspan="32">Təhlükəsizlik Parametri İndeksi (SPI) (32 bit)</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="32">Ardıcıllıq Nömrəsi (32 bit)</td>
</tr>
<tr>
<td class="text-center">8</td>
<td class="text-center" colspan="32">Yük Datası (32 bit və ya daha çox)</td>
</tr>
<tr>
<td class="text-center">...</td>
<td class="text-center" colspan="32">Doldurma (0 - 255 Bayt)</td>
</tr>
<tr>
<td class="text-center">...</td>
<td class="text-center" colspan="8">Doldurma Uzunluğu (8 Bayt)</td>
<td class="text-center" colspan="8">Növbəti Başlıq (8 Bayt)</td>
<td class="text-center" colspan="16">Dürüstlük Yoxlama Dəyəri (ICV) (4 bayt və ya daha çox)</td>
</tr>
</table>
  
# Ümumi Yönləndirmə Encapsulation (GRE) Başlığı

GRE digər məlumatları əhatə edən tunel protokoludur. Məlumatlar inkapsulyasiya edildikdən sonra, tunelin keçdiyi bir neçə marşrutlaşdırılmış əlaqə ola bilsə də, trafik son istifadəçiyə nöqtədən-nöqtəyə keçid kimi görünəcək. Şifrələmə tələb olunmursa, qonaq trafiki kimi bir növ şəbəkəni digər şəbəkə, məsələn, korporativ şəbəkə üzərindən ötürmək faydalı ola bilər.

<table style="width:100%" border="1px bərk qara">
<tr>
<td colspan="33" class="text-center">Ümumi Marşrutlaşdırma İnkapsulyasiya Başlığı(16 Bayt)</td>
</tr>
<tr>
<td class="text-center" colspan="1">Başlanğıc Baytı</td>
<td class="text-center" colspan="8">Bayt</td>
<td class="text-center" colspan="8">Bayt</td>
<td class="text-center" colspan="8">Bayt</td>
<td class="text-center" colspan="8">Bayt</td>
</tr>
<tr>
<td class="text-center"></td>
<td class="text-center">0</td>
<td class="text-center">1</td>
<td class="text-center">2</td>
<td class="text-center">3</td>
<td class="text-center">4</td>
<td class="text-center">5</td>
<td class="text-center">6</td>
<td class="text-center">7</td>
<td class="text-center">8</td>
<td class="text-center">9</td>
<td class="text-center">10</td>
<td class="text-center">11</td>
<td class="text-center">12</td>
<td class="text-center">13</td>
<td class="text-center">14</td>
<td class="text-center">15</td>
<td class="text-center">16</td>
<td class="text-center">17</td>
<td class="text-center">18</td>
<td class="text-center">19</td>
<td class="text-center">20</td>
<td class="text-center">21</td>
<td class="text-center">22</td>
<td class="text-center">23</td>
<td class="text-center">24</td>
<td class="text-center">25</td>
<td class="text-center">26</td>
<td class="text-center">27</td>
<td class="text-center">28</td>
<td class="text-center">29</td>
<td class="text-center">30</td>
<td class="text-center">31</td>
</tr>
<tr>
<td class="text-center">0</td>
<td class="text-center" colspan="1">Yoxlama cəmi (1 bit)</td>
<td class="text-center" colspan="12">Rezerv edilib (12 bit)</td>
<td class="text-center" colspan="3">Versiya nömrəsi (3 bit)</td>
<td class="text-center" colspan="16">Protokol Növü (16 bit)</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="16">Yoxlama məbləği (isteğe bağlı) (16 bit)</td>
<td class="text-center" colspan="16">Ehtiyatda (isteğe bağlı) (16 bit)</td>
</tr>
</table>
  
### Ümumi Yönləndirmə Encapsulation (GRE) Başlığı - Genişləndirilmiş

2000-ci ilin sentyabrında RFC-də [2890](<http://tools.ietf.org/html/rfc2890>) IETF GRE başlığına genişlənmələr əlavə etdi.

<table style="width:100%" border="1px bərk qara">
<tr>
<td colspan="33" class="text-center">Ümumi Marşrutlaşdırma İnkapsulyasiya Başlığı(32 Bayt)</td>
</tr>
<tr>
<td class="text-center" colspan="1">Başlanğıc Baytı</td>
<td class="text-center" colspan="8">Bayt</td>
<td class="text-center" colspan="8">Bayt</td>
<td class="text-center" colspan="8">Bayt</td>
<td class="text-center" colspan="8">Bayt</td>
</tr>
<tr>
<td class="text-center"></td>
<td class="text-center">0</td>
<td class="text-center">1</td>
<td class="text-center">2</td>
<td class="text-center">3</td>
<td class="text-center">4</td>
<td class="text-center">5</td>
<td class="text-center">6</td>
<td class="text-center">7</td>
<td class="text-center">8</td>
<td class="text-center">9</td>
<td class="text-center">10</td>
<td class="text-center">11</td>
<td class="text-center">12</td>
<td class="text-center">13</td>
<td class="text-center">14</td>
<td class="text-center">15</td>
<td class="text-center">16</td>
<td class="text-center">17</td>
<td class="text-center">18</td>
<td class="text-center">19</td>
<td class="text-center">20</td>
<td class="text-center">21</td>
<td class="text-center">22</td>
<td class="text-center">23</td>
<td class="text-center">24</td>
<td class="text-center">25</td>
<td class="text-center">26</td>
<td class="text-center">27</td>
<td class="text-center">28</td>
<td class="text-center">29</td>
<td class="text-center">30</td>
<td class="text-center">31</td>
</tr>
<tr>
<td class="text-center">0</td>
<td class="text-center" colspan="1">Yoxlama cəmi (1 bit)</td>
<td class="text-center" colspan="1">Açar Təqdimat (1 bit)</td>
<td class="text-center" colspan="1">Mövcud Sıra Nömrəsi (1 bit)</td>
<td class="text-center" colspan="10">Rezerv edilib (12 bit)</td>
<td class="text-center" colspan="3">Versiya nömrəsi (3 bit)</td>
<td class="text-center" colspan="16">Protokol Növü (16 bit)</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="16">Yoxlama məbləği (isteğe bağlı) (16 bit)</td>
<td class="text-center" colspan="16">Ehtiyatda (isteğe bağlı) (16 bit)</td>
</tr>
<tr>
<td class="text-center">8</td>
<td class="text-center" colspan="32">Açar (isteğe bağlı) (32 bit)</td>
</tr>
<tr>
<td class="text-center">12</td>
<td class="text-center" colspan="32">Ardıcıllıq Nömrəsi (isteğe bağlı) (32 bit)</td>
</tr>
</table>
  
## OSI 7 Layer Modeli

Bu məqalə OSI 7 Layer modelinə istinad etdiyi üçün o, istinad tətbiqi kimi daxil edilmişdir
---  
Təqdimat
Sessiya
Nəqliyyat
Şəbəkə
Data Link
Fiziki