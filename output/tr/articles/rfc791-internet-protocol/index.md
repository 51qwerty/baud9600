<!--
.. title: RFC 791 - Internet Protocol - Summary
.. slug: rfc791-internet-protocol
.. date: 2025-12-26 15:00:00 UTC
.. tags: networking, IETF, RFC, article
.. category:
.. link:
.. description: RFC 791-Internet Protocol - Summary - IETF RFC Summary
.. type: text
-->

<p>RFC 791 1981'de DARPA (Defense Advanced Research Projects Agency Agency) Güney Kaliforniya Bilgi Bilimleri Enstitüsü tarafından yazılmıştır. Belge üç bölüm, Giriş, Genel bakış ve Özellikler olarak kırılır. Giriş ve Genel Bakış bu özetin özelliklere odaklanacağı çok iyi bilgilere sahip olsa da, genel bakıştan afew bölümlerini vurgulayacaktır.</p>
<h4>Header</h4>
<p>Frames ve Packets makalesinde IP başlığı gibi görünüyor:</p>
<table style="width:100%" border="1px solid black">
  <tr>
    <td colspan="33" class="text-center">IPv4 Header (32 bits)</td>
  </tr>
  <tr><td class="text-center" colspan="1">Starting Byte</td>
    <td class="text-center" colspan="8">Byte</td>
    <td class="text-center" colspan="8">Byte</td>
    <td class="text-center" colspan="8">Byte</td>
    <td class="text-center" colspan="8">Byte</td>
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
    <td class="text-center" colspan="4">Version</td>
    <td class="text-center" colspan="4">IHL (header Len)</td>
    <td class="text-center" colspan="8">Type Of Server (TOS)</td>
    <td class="text-center" colspan="16">Total Length</td>
  </tr>
  <tr>
    <td class="text-center">4</td>
    <td class="text-center" colspan="16">Identification</td>
    <td class="text-center" colspan="3">IP Flag</td>
    <td class="text-center" colspan="13">Fragment Offset</td>
  </tr>
  <tr>
    <td class="text-center">8</td>
    <td class="text-center" colspan="8">Time To Line (TTL)</td>
    <td class="text-center" colspan="8">Protocol</td>
    <td class="text-center" colspan="16">Header Checksum</td>
  </tr>
  <tr>
    <td class="text-center">12</td>
    <td class="text-center" colspan="32">Source Address</td>
  </tr>
  <tr>
    <td class="text-center">16</td>
    <td class="text-center" colspan="32">Destination Address</td>
  </tr>
  <tr>
    <td class="text-center">20</td>
    <td class="text-center" colspan="32">IP Option (Variable Length, Optional, not common)</td>
  </tr>
</table>
<h4>Header Details</h4>
<p>Datagram'ın birkaç element içerdiğini gördüğünüz gibi. Her element için işlev:</p>
<ul>
<li>Version - RFC 791 özellikle 4 versiyonu ifade eder</li>
<li>Internet Header Length (IHL) - Recieving sistemleri kafanın uzunluğu ve veriler başladığında</li>
<li>Hizmet türü (TOS) - Bu 8 miktar değeri hizmet kalitesi için kullanılır.
<ul>
<li>biraz 0-2 Precedence için
<ul>
<li>000 - Routine</li>
<li>001 - Öncelik</li>
<li>010 - Immediate</li>
<li>011 - Flash</li>
<li>100 - Flash Override</li>
<li>101 - CRITIC/ECP</li>
<li>110 - Internetwork Control</li>
<li>111 - Ağ Kontrolü</li>
</ul>
</li>
<li>biraz 3 Normal gecikme (0) veya düşük gecikme (1)</li>
<li>biraz 4 normal throughput (0) veya High throughput (1)</li>
<li>biraz 5 Normal güvenilirlik (0) veya yüksek güvenilirlik (1)</li>
<li>RFC 791 biraz 6 ve 7, gelecekteki kullanım için rezerve edildiği zaman</li>
</ul>
</li>
<li>Toplam uzunluğu - 65535 octets'e kadar verigramının toplam uzunluğu. Ancak bir sistem minimum 567 octets kabul edebilmelidir.</li>
<li>Tanımlama - Tekrar parçalanmış verigramları yeniden şekillendirmede kullanılır</li>
<li>Bayraklar - verigram parçalama ile kullanılır
<ul>
<li>biraz 0 rezerve edilir ve 0 olmalıdır</li>
<li>0'a ayarlandığında biraz 1, bir verigramının kırılgan olmasını sağlar. 1'e ayarlandığında verigram parçalanamaz</li>
<li>0'a ayarlandığında biraz 2, son fragement'i belirtti. 1 tane daha parçaya ayarlandığında geliyor</li>
</ul>
</li>
<li>Fragment Offset - Verigram fragementasyonunu gerçekleştiren sistemlere söyleyin</li>
<li>Hayata Zaman - Verigramının ağda ne kadar süre devam edebileceğini belirtti. 0'a ulaşırsa, verigramı iptal edilmelidir</li>
<li>Protokol - Verigramında kullanılan bir sonraki seviye protokolü belirtir</li>
<li>Header Checksum - Her noktada ağ üzerinden verigramlarını geçerlidir</li>
<li>Kaynak Adresi - 32 bit</li>
<li>Hedef Adres - 32 bit</li>
<li>Seçenekler - Uygulanamaz veya uygulanmayabilecek birçok IPv4 seçeneği var. Ek ayrıntılar için lütfen tam Connect'i özellikle 15 sayfayı okuyun - 22</li>
<li>Ana başlığın sonunda verigramı 0'ın üzerinde bitinceye kadar, 32 bit sınırları içinde sona erinceye kadar</li>
</ul>
<h4>RFC Özeti</h4>
<p>Tüm RFC'nin bu RFC ile olduğu gibi, IP verigramını farklı sistemlerde verigram ile etkileşime girebilecek herhangi bir indivdual gerektirir. Bölüm 3'te IPv4 adresi şema, yukarıda özetlenen fonksiyonlar olduğu sürece tartışılmaktadır. IPv4 ile ilgili olarak bu RFC Sınıf A, B ve C ağ boyutları tanımlar. Sınıf A allocates 7 bits for network and 24 bits for host. Sınıf B ağ için 14 bit ve ev sahipleri için 16 bit. Sınıf Ağ için 21 bit ve ev sahipliği için 8 bit. Verigram parçalanmasının özel işlevlerini ve re-assembly'yi ele almak için ek olarak, RFC'de harika ayrıntılı olarak tartışılmaktadır. Bazı seçeneklerin bir paket parçalandığında dahil edilemeyebilir veya olmayabilir.</p>
<p>IP Datagram'ı uygulamakla ilgili önceki bir istatistike geri dönmek, aynı zamanda yapılandırma elemanlarının sistemler arasında daha kolay bir iletişim ve konfigürasyona sunulması için üst katman protokollerine ne sunulacağı hakkında örnekler verir. Bu seçmenler verigramı inşa etmek için kullanılan aynı elementlerdir.</p>
