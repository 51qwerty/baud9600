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

<p>RFC 791 ditulis pada tahun 1981 untuk DARPA (Defense Advanced Research Projects Agency) oleh Information Sciences University of Southern California. Dokumen ini dibagi menjadi tiga bagian, Pengantar, Pengawasan, dan Spesifikasi. Meskipun Introduction dan Overview memiliki informasi yang sangat baik ringkasan ini akan fokus pada spesifikasi tetapi akan menyoroti beberapa bagian dari overview.</p>
<h4>Tajuk</h4>
<p>Seperti yang terlihat di Frames dan Paket artikel di situs ini header IP tampak seperti:</p>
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
<h4>Rincian Header</h4>
<p>Seperti yang Anda lihat datagram berisi beberapa elemen. Fungsi untuk setiap elemen adalah:</p>
<ul>
<li>Versi - RFC 791 secara khusus mengacu ke versi 4</li>
<li>Panjang Header Internet (IHL) - Menyatakan sistem yang menerima panjang header dan ketika data dimulai</li>
<li>Tipe Layanan (TOS) - Nilai 8 bit ini digunakan untuk layanan kualitas.
<ul>
<li>bit 0-2 adalah untuk Precedence
<ul>
<li>000 - Routine</li>
<li>001 - Prioritas</li>
<li>010 - Segera</li>
<li>011-Flash</li>
<li>100-Flash Override</li>
<li>101 - CRITIC / ECP</li>
<li>110 - Kendali Internetwork</li>
<li>111 - Kendali Jaringan</li>
</ul>
</li>
<li>bit 3 is for Normal delay (0) or low delay (1)</li>
<li>bit 4 adalah untuk Normal through (0) atau High through put (1)</li>
<li>bit 5 adalah untuk ketergantungan Normal (0) atau ketergantungan tinggi (1)</li>
<li>Ketika RFC 791 ditulis bit 6 dan 7 mana reserved untuk penggunaan masa depan</li>
</ul>
</li>
<li>Panjang Total - Apakah panjang total dari datagram dalam bytes hingga 65535 oktet. Namun sistem harus dapat menerima minimal 567 oktet.</li>
<li>Identifikasi - Digunakan dalam re-perakitan terfragmentasi datagram</li>
<li>Flag - digunakan dengan fragmentasi datagram
<ul>
<li>bit 0 direserved dan harus 0</li>
<li>bit 1 jika diset ke 0 memungkinkan sebuah datagram untuk difragementasi. Bila ditata ke 1 datagram tidak dapat dipecah</li>
<li>bit 2 jika diset ke 0 mengindikasikan pecahan terakhir. Jika diatur ke 1 fragmen lebih datang</li>
</ul>
</li>
<li>Fragmen Ofset - Memberitahu sistem melakukan fragmentasi datagram di mana dapat fragmen</li>
<li>Waktu untuk Live - menunjukkan berapa lama datagram dapat bertahan pada jaringan. Jika mencapai 0 datagram harus dibuang</li>
<li>Protokol - Menandakan protokol level berikutnya yang digunakan dalam datagram</li>
<li>Checksum Header - Validasi datagram di setiap titik melalui jaringan</li>
<li>Alamat Sumber - 32 bit</li>
<li>Alamat Tujuan - 32 bit</li>
<li>Opsi Ada banyak pilihan IPv4 yang mungkin atau mungkin tidak diterapkan. Untuk rincian tambahan, baca RFC secara khusus halaman 15 - 22</li>
<li>Pada akhir header datagram diganjal dengan 0 sampai berakhir pada a 32 bit boundry</li>
</ul>
<h4>RFC ringkasan</h4>
<p>Seperti semua RFC ini RFC membutuhkan bahwa setiap indiva yang menerapkan datagram IP align dengan standar sehingga partai apapun dapat berinteraksi dengan datagram pada sistem yang beragam. Dalam seksi 3 Skema pengalamatan IPv4 didiskusikan panjang seperti fungsi dirangkum di atas. Sehubungan dengan IPv4 ini RFC mendefinisikan Kelas A, B, dan C ukuran jaringan. Kelas A dialokasikan 7 bit untuk jaringan dan 24 bit untuk host. Kelas B dialokasikan 14 bit untuk jaringan dan 16 bit untuk host. Kelas C dialokasikan 21 bit untuk jaringan dan 8 bit untuk host. Selain menangani skema fungsi spesifik fragmentasi datagram dan perakitan ulang didiskusikan secara rinci dalam RFC. Menspesifikasikan bahwa beberapa pilihan mungkin atau mungkin tidak disertakan ketika paket terfragmentasi.</p>
<p>Kembali ke status sebelumnya tentang menerapkan Datagram IP RFC juga memberikan contoh tentang apa yang harus disajikan pada protokol lapisan atas untuk elemen konfigurasi untuk memudahkan komunikasi dan konfigurasi antar sistem. Elemen ini adalah elemen yang sama yang digunakan untuk membangun datagram.</p>
