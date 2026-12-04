

<!--
.. title: Çerçeveler ve Paketler
.. bilgi: çerçeveler ve paketler
.. tarih: 2025-12-26 15:00:00 UTC
.. Etiketler: ağ oluşturma, hesap makinesi, araç
.. kategori:
.. bağlantı:
.. açıklama: Çerçeveler ve Paketler - Ağ oluşturma referans makalesi
.. yazın: metin
-->

# Ethernet Çerçeveleri

Ethernet Çerçeveleri, OSI 7 Katman modelinin Veri Bağlantısı katmanında bulunur.  Bunlar modern IP ağlarının temel ağ bloğudur.  Bir sistem verileri fiziksel kablodan çekerken, Ethernet Çerçevesi, bilgilerin okunmasından önce çıkarılması veya kapsüllenmesi gereken ilk katmandır.

### Ethernet Çerçevesi

<table style = "genişlik: 100%" border = "1 piksel düz siyah">
<tr>
<td class="text-center">8 Bayt</td>
<td class="text-center">1 Bayt</td>
<td class="text-center">6 Bayt</td>
<td class="text-center">6 Bayt</td>
<td class="text-center">4 Bayt</td>
<td class="text-center">2 Bayt</td>
<td class="text-center">9000 Bayt (Jumbo Çerçeveler)</td>
<td class="text-center">4 Bayt</td>
</tr>
<tr>
<td class="text-center">Giriş</td>
<td class="text-center">SFD (Başlangıç ​​Çerçeve Sınırlayıcısı)</td>
<td class="text-center">Hedef Adres</td>
<td class="text-center">Kaynak Adresi</td>
<td class="text-center">VLAN ETİKETİ</td>
<td class="text-center">Tür / Uzunluk</td>
<td class="text-center">VERİ</td>
<td class="text-center">Çerçeve Kontrol Sırası (CRC)</td>
</tr>
</table>



---

# IPv4 ve IPv6

Hem IPv4 hem de IPv6, OSI 7 Katman modelinin Ağ katmanında bulunur. Sistemlerin yerel alt ağ dışında iletişim kurması için adresleme sağlarlar. Bir sistem Ethernet Çerçevesini ayrıştırdıktan sonra sistem sunulan IP bilgisini değerlendirir. IPv4, 1981 yılında IETF RFC 791'in bir parçası olarak oluşturuldu ancak ilk olarak [1983](<https://www.iana.org/numbers>) yılında konuşlandırıldı. Ancak internet büyüdükçe halka açık IPv4 alanının tamamen tüketileceği ortaya çıktı ve bu da IPv6'nın yaratılmasına yol açtı. IPv4 adres alanı resmi olarak [24 Eylül 2015](<https://www.arin.net/resources/request/ipv4_countdown.html>) tarihinde tükenmiştir. Bu nedenle artık Amerika İnternet Numaraları Kaydı olan [ARIN](<https://www.arin.net>) adresinden satın alınabilecek tek şey IPv6'dır. [IANA](<https://www.iana.org>) İnternet Adresi alanının Küresel düzenleyicisidir ve başka bölgeler de vardır.


### IPv4 Başlığı

<table style = "genişlik: 100%" border = "1 piksel düz siyah">
<tr>
<td colspan="33" class="text-center">IPv4 Başlığı (32 bit)</td>
</tr>
<tr><td class="text-center" colspan="1">Başlangıç ​​Baytı</td>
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
<td class="text-center" colspan="4">Sürüm</td>
<td class="text-center" colspan="4">IHL (Uzun başlık)</td>
<td class="text-center" colspan="8">Sunucu Türü (TOS)</td>
<td class="text-center" colspan="16">Toplam Uzunluk</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="16">Kimlikleme</td>
<td class="text-center" colspan="3">IP İşareti</td>
<td class="text-center" colspan="13">Parça Uzaklığı</td>
</tr>
<tr>
<td class="text-center">8</td>
<td class="text-center" colspan="8">Satıra Giden Süre (TTL)</td>
<td class="text-center" colspan="8">Protokol</td>
<td class="text-center" colspan="16">Başlık Sağlama Toplamı</td>
</tr>
<tr>
<td class="text-center">12</td>
<td class="text-center" colspan="32">Kaynak Adresi</td>
</tr>
<tr>
<td class="text-center">16</td>
<td class="text-center" colspan="32">Hedef Adres</td>
</tr>
<tr>
<td class="text-center">20</td>
<td class="text-center" colspan="32">IP Seçeneği (Değişken Uzunluk, İsteğe Bağlı, yaygın değil)</td>
</tr>
</table>

### IPv6 Başlığı

<table style = "genişlik: 100%" border = "1 piksel düz siyah">
<tr>
<td colspan="33" class="text-center">IPv6 Başlığı (128 bit)</td>
</tr>
<tr><td class="text-center" colspan="1">Başlangıç ​​Baytı</td>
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
<td class="text-center" colspan="4">Sürüm</td>
<td class="text-center" colspan="8">Trafik Sınıfı</td>
<td class="text-center" colspan="20">Akış Etiketi</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="16">Yük Uzunluğu</td>
<td class="text-center" colspan="8">Sonraki Başlık</td>
<td class="text-center" colspan="8">Atlama Limiti</td>
</tr>
<tr>
<td class="text-center">8-20</td>
<td class="text-center" colspan="32">Kaynak Adresi</td>
</tr>
<tr>
<td class="text-center">24 - 36</td>
<td class="text-center" colspan="32">Hedef Adres</td>
</tr>
</table>


# TCP Başlığı

TCP, işletim sistemine girmeden önceki son kapsülleme katmanlarından biridir. Sunucular genellikle bir protokolün çalışması için belirli bir bağlantı noktasını dinler. Örneğin, şifrelenmemiş bir web sunucusu genellikle TCP bağlantı noktası 80'i dinler.

<table style = "genişlik: 100%" border = "1 piksel düz siyah">
<tr>
<td colspan="33" class="text-center">TCP Başlığı (60 Bayt)</td>
</tr>
<tr>
<td class="text-center" colspan="1">Başlangıç ​​Baytı</td>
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
<td class="text-center" colspan="16">Kaynak Bağlantı Noktası # (16 bit)</td>
<td class="text-center" colspan="16">Hedef Bağlantı Noktası No. (16 bit)</td>
</tr>
<tr>
<td class="text-center">4/td>
<td class="text-center" colspan="32">Sıra Numarası (32 bit)</td>
</tr>
<tr>
<td class="text-center">8</td>
<td class="text-center" colspan="32">Onay Numarası (32 bit)</td>
</tr>
<tr>
<td class="text-center">12</td>
<td class="text-center" colspan="4">Başlık Uzunluğu (4)</td>
<td class="text-center" colspan="6">Ayrılmış (6)</td>
<td class="text-center" colspan="1">URG</td>
<td class = "text-center" colspan = "1">ACK</td>
<td class="text-center" colspan="1">PSH</td>
<td class="text-center" colspan="1">RST</td>
<td class="text-center" colspan="1">SYN</td>
<td class="text-center" colspan="1">FIN</td>
<td class="text-center" colspan="16">Pencere Boyutu (16 bit)</td>
</tr>
<tr>
<td class="text-center">16</td>
<td class="text-center" colspan="16">TCP Sağlama Toplamı (16 bit)</td>
<td class="text-center" colspan="16">Acil İşaretçi (16 bit)</td>
</tr>
<tr>
<td class="text-center">20</td>
<td class="text-center" colspan="32">Seçenekler (varsa, değişken uzunluk, 0'larla doldurulmuş)</td>
</tr>
<tr>
<td class="text-center">24</td>
<td class="text-center" colspan="32">Gerçek Veri Yükü</td>
</tr>
</table>
  
# UDP Başlığı

UDP, işletim sistemine girmeden önceki son kapsülleme katmanı olması açısından TCP ile aynı seviyededir. Sunucular genellikle bir protokolün çalışması için belirli bir bağlantı noktasını dinler. Örneğin bir DHCP sunucusu, bir DHCP isteği için UDP bağlantı noktası 67 ve 68'de listelenecektir.

<table style = "genişlik: 100%" border = "1 piksel düz siyah">
<tr>
<td colspan="33" class="text-center">UDP Başlığı (8 Bayt)</td>
</tr>
<tr>
<td class="text-center" colspan="1">Başlangıç ​​Baytı</td>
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
<td class="text-center" colspan="16">Kaynak Bağlantı Noktası # (16 bit)</td>
<td class="text-center" colspan="16">Hedef Bağlantı Noktası No. (16 bit)</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="16">Uzunluk (16 bit)</td>
<td class="text-center" colspan="16">Sağlama toplamı (16 bit)</td>
</tr>
</table>
  
# ICMP Başlığı

ICMP, TCP ve UDP ile aynı seviyededir ancak ARP ve ping ile ağ kontrolü için kullanılır.

<table style = "genişlik: 100%" border = "1 piksel düz siyah">
<tr>
<td colspan="33" class="text-center">ICMP Başlığı (8 Bayt)</td>
</tr>
<tr>
<td class="text-center" colspan="1">Başlangıç ​​Baytı</td>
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
<td class="text-center" colspan="8">Tür (8 bit)</td>
<td class="text-center" colspan="8">Kod (8 bit)</td>
<td class="text-center" colspan="16">Sağlama toplamı (16 bit)</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="32">Mesajlara Özel Diğer Bilgiler (32 bit)</td>
</tr>
</table>
  
# IGMP Başlığı

IGMP, TCP ve UDP ve ICMP ile aynı seviyededir ancak çok noktaya yayın iletişimleri için kullanılır. Aşağıdaki IGMPv1 başlığıdır

### IGMP Başlığı Sürüm 1

<table style = "genişlik: 100%" border = "1 piksel düz siyah">
<tr>
<td colspan="33" class="text-center">IGMP Üstbilgi Sürümü1 (8 Bayt)</td>
</tr>
<tr>
<td class="text-center" colspan="1">Başlangıç ​​Baytı</td>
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
<td class="text-center" colspan="4">Sürüm (4 bit)</td>
<td class="text-center" colspan="4">Tür (4 bit)</td>
<td class="text-center" colspan="8">Kullanılmıyor (8 bit)</td>
<td class="text-center" colspan="16">Sağlama toplamı (16 bit)</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="32">Grup Adresi (32 bit)</td>
</tr>
</table>
  
### IGMP Başlığı Sürüm 2

<table style = "genişlik: 100%" border = "1 piksel düz siyah">
<tr>
<td colspan="33" class="text-center">IGMP Üst Bilgisi Sürüm2 (8 Bayt)</td>
</tr>
<tr>
<td class="text-center" colspan="1">Başlangıç ​​Baytı</td>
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
<td class="text-center" colspan="8">Tür (8 bit)</td>
<td class="text-center" colspan="8">Maksimum Yanıt Süresi (8 bit)</td>
<td class="text-center" colspan="16">Sağlama toplamı (16 bit)</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="32">Grup Adresi (32 bit)</td>
</tr>
</table>
  
# İnternet Protokolü Güvenliği (IPSEC) Başlığı

IPSEC, IP iletişimleri için oluşturulmuş bir güvenlik protokolü paketidir. Her paket iletimden önce doğrulanır ve şifrelenir.

### IPSEC Kimlik Doğrulama Başlığı

<table style = "genişlik: 100%" border = "1 piksel düz siyah">
<tr>
<td colspan="33" class="text-center">IPSEC Kimlik Doğrulama Başlığı (12 Bayt)</td>
</tr>
<tr>
<td class="text-center" colspan="1">Başlangıç ​​Baytı</td>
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
<td class="text-center" colspan="8">Sonraki Başlık (8 bit)</td>
<td class="text-center" colspan="8">Yük Yükü Uzunluğu (8 bit)</td>
<td class="text-center" colspan="16">Ayrılmış (16 bit)</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="32">Güvenlik Parametreleri Dizini (SPI) (32 bit)</td>
</tr>
<tr>
<td class="text-center">8</td>
<td class="text-center" colspan="32">Sıra Numarası (32 bit)</td>
</tr>
<tr>
<td class="text-center">16</td>
<td class="text-center" colspan="32">Bütünlük Denetim Değeri (ICV) (gerektiğinde 32 bit veya daha fazlası)</td>
</tr>
</table>
  
### IPSEC ESP Başlığı

<table style = "genişlik: 100%" border = "1 piksel düz siyah">
<tr>
<td colspan="33" class="text-center">IPSEC Kapsüllenen Güvenlik Yükü (ESP) Başlığı</td>
</tr>
<tr>
<td class="text-center" colspan="1">Başlangıç ​​Baytı</td>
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
<td class="text-center" colspan="32">Güvenlik Parametre Dizini (SPI) (32 bit)</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="32">Sıra Numarası (32 bit)</td>
</tr>
<tr>
<td class="text-center">8</td>
<td class="text-center" colspan="32">Yük Verileri (32 bit veya daha fazla)</td>
</tr>
<tr>
<td class="text-center">...</td>
<td class="text-center" colspan="32">Dolgu (0 - 255 Bayt)</td>
</tr>
<tr>
<td class="text-center">...</td>
<td class="text-center" colspan="8">Dolgu Uzunluğu (8 Bayt)</td>
<td class="text-center" colspan="8">Sonraki Başlık (8 Bayt)</td>
<td class="text-center" colspan="16">Bütünlük Denetimi Değeri (ICV) (4 bayt veya daha fazla)</td>
</tr>
</table>
  
# Genel Yönlendirme Kapsülleme (GRE) Başlığı

GRE, diğer verileri kapsayan bir tünel protokolüdür. Veriler kapsüllendikten sonra, tünelin içinden geçtiği birkaç yönlendirilmiş bağlantı olsa bile, trafik son kullanıcıya bir noktadan noktaya bağlantı olarak görünecektir. Şifreleme gerekmiyorsa, konuk trafiği gibi bir ağ türünün kurumsal ağ gibi başka bir ağ üzerinden aktarılması faydalı olabilir.

<table style = "genişlik: 100%" border = "1 piksel düz siyah">
<tr>
<td colspan="33" class="text-center">Genel Yönlendirme Kapsülleme Başlığı (16 Bayt)</td>
</tr>
<tr>
<td class="text-center" colspan="1">Başlangıç ​​Baytı</td>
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
<td class="text-center" colspan="1">Sağlama Toplamı Mevcut (1 bit)</td>
<td class="text-center" colspan="12">Ayrılmış (12 bit)</td>
<td class="text-center" colspan="3">Sürüm Numarası (3 bit)</td>
<td class="text-center" colspan="16">Protokol Türü (16 bit)</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="16">Sağlama toplamı (isteğe bağlı) (16 bit)</td>
<td class="text-center" colspan="16">Ayrılmış (isteğe bağlı) (16 bit)</td>
</tr>
</table>
  
### Genel Yönlendirme Kapsülleme (GRE) Başlığı - Genişletilmiş

Eylül 2000'de RFC'deki IETF [2890](<http://tools.ietf.org/html/rfc2890>) GRE başlığına uzantılar ekledi.

<table style = "genişlik: 100%" border = "1 piksel düz siyah">
<tr>
<td colspan="33" class="text-center">Genel Yönlendirme Kapsülleme Başlığı (32 Bayt)</td>
</tr>
<tr>
<td class="text-center" colspan="1">Başlangıç ​​Baytı</td>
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
<td class="text-center" colspan="1">Sağlama Toplamı Mevcut (1 bit)</td>
<td class="text-center" colspan="1">Anahtar Sunumu (1 bit)</td>
<td class="text-center" colspan="1">Sıra Numarası Mevcut (1 bit)</td>
<td class="text-center" colspan="10">Ayrılmış (12 bit)</td>
<td class="text-center" colspan="3">Sürüm Numarası (3 bit)</td>
<td class="text-center" colspan="16">Protokol Türü (16 bit)</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="16">Sağlama toplamı (isteğe bağlı) (16 bit)</td>
<td class="text-center" colspan="16">Ayrılmış (isteğe bağlı) (16 bit)</td>
</tr>
<tr>
<td class="text-center">8</td>
<td class="text-center" colspan="32">Anahtar (isteğe bağlı) (32 bit)</td>
</tr>
<tr>
<td class="text-center">12</td>
<td class="text-center" colspan="32">Sıra Numarası (isteğe bağlı) (32 bit)</td>
</tr>
</table>
  
## OSI 7 Katman Modeli

Bu makale OSI 7 Katman modeline atıfta bulunduğundan, referans Uygulama olarak dahil edilmiştir.
---  
Sunum
Oturum
Taşıma
Ağ
Veri Bağlantısı
Fiziksel