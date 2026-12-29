<!--
.. title: Bingkai & Paket
.. slug: frames-and-packetst
.. date: 2025-12-26 15:00:00 UTC
.. tags: networking, calculator, tool
.. category:
.. link:
.. description: Frame & Paket - Artikel referensi jaringan
.. type: text
-->

# Bingkai Ethernet

Ethernet Frames berada di lapisan Data Link model OSI 7 Layer.  Mereka adalah blok jaringan dasar dari jaringan IP modern.  Saat sistem menarik data dari kabel fisik, Ethernet Frame adalah lapisan pertama yang harus dihapus atau didekapsulasi sebelum membaca informasi.

### Bingkai Ethernet

<tabel style="width:100%" border="1px hitam pekat">
<tr>
<td class="text-center">8 Byte</td>
<td class="text-center">1 Byte</td>
<td class="text-center">6 Byte</td>
<td class="text-center">6 Byte</td>
<td class="text-center">4 Byte</td>
<td class="text-center">2 Byte</td>
<td class="text-center">9000 Byte (Frame Jumbo)</td>
<td class="text-center">4 Byte</td>
</tr>
<tr>
<td class="text-center">Pembukaan</td>
<td class="text-center">SFD (Pembatas Bingkai Awal)</td>
<td class="text-center">Alamat Tujuan</td>
<td class="text-center">Alamat Sumber</td>
<td class="text-center">TAG VLAN</td>
<td class="text-center">Jenis / Panjang</td>
<td class="text-center">DATA</td>
<td class="text-center">Urutan Pemeriksaan Bingkai (CRC)</td>
</tr>
</tabel>



---

# IPv4 dan IPv6

Baik IPv4 dan IPv6 berada di lapisan Jaringan model OSI 7 Layer. Mereka menyediakan pengalamatan bagi sistem untuk berkomunikasi di luar subnet lokal. Setelah sistem mendekapsulasi Frame Ethernet, sistem mengevaluasi informasi IP yang disajikan. IPv4 dibuat pada tahun 1981 sebagai bagian dari IETF RFC 791 namun pertama kali diterapkan pada tahun 1983(<https://www.iana.org/numbers>). Namun seiring berkembangnya internet, menjadi jelas bahwa ruang IPv4 publik akan dikonsumsi sepenuhnya sehingga mendorong terciptanya IPv6. Ruang alamat IPv4 secara resmi telah habis pada [24 September 2015.](<https://www.arin.net/resources/request/ipv4_countdown.html>) Oleh karena itu, sekarang hanya IPv6 yang dapat dibeli dari [ARIN](<https://www.arin.net>) yang merupakan American Registry of Internet Numbers. [IANA](<https://www.iana.org>) adalah penyelenggara global ruang Alamat Internet dan ada wilayah lainnya.


### Tajuk IPv4

<tabel style="width:100%" border="1px hitam pekat">
<tr>
<td colspan="33" class="text-center">Tajuk IPv4 (32 bit)</td>
</tr>
<tr><td class="text-center" colspan="1">Byte Awal</td>
<td class="text-center" colspan="8">Bita</td>
<td class="text-center" colspan="8">Bita</td>
<td class="text-center" colspan="8">Bita</td>
<td class="text-center" colspan="8">Bita</td>
</tr>
<tr>
<td kelas="pusat teks"></td>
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
<td class="text-center" colspan="4">Versi</td>
<td class="text-center" colspan="4">IHL (tajuk Len)</td>
<td class="text-center" colspan="8">Jenis Server (TOS)</td>
<td class="text-center" colspan="16">Panjang Total</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="16">Identifikasi</td>
<td class="text-center" colspan="3">Bendera IP</td>
<td class="text-center" colspan="13">Pengimbangan Fragmen</td>
</tr>
<tr>
<td class="text-center">8</td>
<td class="text-center" colspan="8">Waktunya Mengantre (TTL)</td>
<td class="text-center" colspan="8">Protokol</td>
<td class="text-center" colspan="16">Pemeriksaan Tajuk</td>
</tr>
<tr>
<td class="text-center">12</td>
<td class="text-center" colspan="32">Alamat Sumber</td>
</tr>
<tr>
<td class="text-center">16</td>
<td class="text-center" colspan="32">Alamat Tujuan</td>
</tr>
<tr>
<td class="text-center">20</td>
<td class="text-center" colspan="32">Opsi IP (Panjang Variabel, Opsional, tidak umum)</td>
</tr>
</tabel>

### Tajuk IPv6

<tabel style="width:100%" border="1px hitam pekat">
<tr>
<td colspan="33" class="text-center">Header IPv6 (128 bit)</td>
</tr>
<tr><td class="text-center" colspan="1">Byte Awal</td>
<td class="text-center" colspan="8">Bita</td>
<td class="text-center" colspan="8">Bita</td>
<td class="text-center" colspan="8">Bita</td>
<td class="text-center" colspan="8">Bita</td>
</tr>
<tr>
<td kelas="pusat teks"></td>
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
<td class="text-center" colspan="4">Versi</td>
<td class="text-center" colspan="8">Kelas Lalu Lintas</td>
<td class="text-center" colspan="20">Label Aliran</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="16">Panjang Muatan</td>
<td class="text-center" colspan="8">Tajuk Berikutnya</td>
<td class="text-center" colspan="8">Batas Hop</td>
</tr>
<tr>
<td class="text-center">8-20</td>
<td class="text-center" colspan="32">Alamat Sumber</td>
</tr>
<tr>
<td class="text-center">24 - 36</td>
<td class="text-center" colspan="32">Alamat Tujuan</td>
</tr>
</tabel>


# Tajuk TCP

TCP merupakan salah satu lapisan enkapsulasi terakhir sebelum memasuki sistem operasi. Server biasanya akan mendengarkan port tertentu agar protokol dapat berfungsi. Misalnya server web yang tidak terenkripsi biasanya mendengarkan pada port TCP 80.

<tabel style="width:100%" border="1px hitam pekat">
<tr>
<td colspan="33" class="text-center">Header TCP (60 Byte)</td>
</tr>
<tr>
<td class="text-center" colspan="1">Byte Awal</td>
<td class="text-center" colspan="8">Bita</td>
<td class="text-center" colspan="8">Bita</td>
<td class="text-center" colspan="8">Bita</td>
<td class="text-center" colspan="8">Bita</td>
</tr>
<tr>
<td kelas="pusat teks"></td>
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
<td class="text-center" colspan="16">Port Sumber # (16 bit)</td>
<td class="text-center" colspan="16">Port Tujuan # (16 bit)</td>
</tr>
<tr>
<td class="text-center">4/td>
<td class="text-center" colspan="32">Nomor Urutan (32 bit)</td>
</tr>
<tr>
<td class="text-center">8</td>
<td class="text-center" colspan="32">Nomor Pengakuan (32 bit)</td>
</tr>
<tr>
<td class="text-center">12</td>
<td class="text-center" colspan="4">Panjang Tajuk (4)</td>
<td class="text-center" colspan="6">Dipesan (6)</td>
<td class="text-center" colspan="1">URG</td>
<td class="text-center" colspan="1">ACK</td>
<td class="text-center" colspan="1">PSH</td>
<td class="text-center" colspan="1">Pertama</td>
<td class="text-center" colspan="1">SYN</td>
<td class="text-center" colspan="1">SIFIN</td>
<td class="text-center" colspan="16">Ukuran Jendela (16 bit)</td>
</tr>
<tr>
<td class="text-center">16</td>
<td class="text-center" colspan="16">Checksum TCP (16 bit)</td>
<td class="text-center" colspan="16">Penunjuk Penting (16 bit)</td>
</tr>
<tr>
<td class="text-center">20</td>
<td class="text-center" colspan="32">Opsi (jika ada, panjang variabel, diisi dengan 0)</td>
</tr>
<tr>
<td class="text-center">24</td>
<td class="text-center" colspan="32">Muatan Data Aktual</td>
</tr>
</tabel>
  
# Tajuk UDP

UDP berada pada level yang sama dengan TCP karena juga merupakan salah satu lapisan enkapsulasi terakhir sebelum memasuki sistem operasi. Server biasanya akan mendengarkan pada port tertentu agar suatu protokol dapat berfungsi. Misalnya server DHCP akan terdaftar pada port UDP 67 dan 68 untuk permintaan DHCP.

<tabel style="width:100%" border="1px hitam pekat">
<tr>
<td colspan="33" class="text-center">Tajuk UDP (8 Byte)</td>
</tr>
<tr>
<td class="text-center" colspan="1">Byte Awal</td>
<td class="text-center" colspan="8">Bita</td>
<td class="text-center" colspan="8">Bita</td>
<td class="text-center" colspan="8">Bita</td>
<td class="text-center" colspan="8">Bita</td>
</tr>
<tr>
<td kelas="pusat teks"></td>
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
<td class="text-center" colspan="16">Port Sumber # (16 bit)</td>
<td class="text-center" colspan="16">Port Tujuan # (16 bit)</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="16">Panjang (16 bit)</td>
<td class="text-center" colspan="16">Checksum (16 bit)</td>
</tr>
</tabel>
  
# Tajuk ICMP

ICMP berada pada level yang sama dengan TCP dan UDP tetapi digunakan untuk kontrol jaringan dengan ARP dan ping.

<tabel style="width:100%" border="1px hitam pekat">
<tr>
<td colspan="33" class="text-center">Header ICMP (8 Byte)</td>
</tr>
<tr>
<td class="text-center" colspan="1">Byte Awal</td>
<td class="text-center" colspan="8">Bita</td>
<td class="text-center" colspan="8">Bita</td>
<td class="text-center" colspan="8">Bita</td>
<td class="text-center" colspan="8">Bita</td>
</tr>
<tr>
<td kelas="pusat teks"></td>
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
<td class="text-center" colspan="8">Ketik (8 bit)</td>
<td class="text-center" colspan="8">Kode (8 bit)</td>
<td class="text-center" colspan="16">Checksum (16 bit)</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="32">Informasi Khusus Pesan Lainnya (32 bit)</td>
</tr>
</tabel>
  
#Tajuk IGMP

IGMP berada pada level yang sama dengan TCP dan UDP dan ICMP tetapi digunakan untuk komunikasi multicast. Berikut ini adalah header IGMPv1

### Tajuk IGMP Versi 1

<tabel style="width:100%" border="1px hitam pekat">
<tr>
<td colspan="33" class="text-center">IGMP Header Versi1 (8 Byte)</td>
</tr>
<tr>
<td class="text-center" colspan="1">Byte Awal</td>
<td class="text-center" colspan="8">Bita</td>
<td class="text-center" colspan="8">Bita</td>
<td class="text-center" colspan="8">Bita</td>
<td class="text-center" colspan="8">Bita</td>
</tr>
<tr>
<td kelas="pusat teks"></td>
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
<td class="text-center" colspan="4">Versi (4 bit)</td>
<td class="text-center" colspan="4">Ketik (4 bit)</td>
<td class="text-center" colspan="8">Tidak digunakan (8 bit)</td>
<td class="text-center" colspan="16">Checksum (16 bit)</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="32">Alamat Grup (32 bit)</td>
</tr>
</tabel>
  
### Tajuk IGMP Versi 2

<tabel style="width:100%" border="1px hitam pekat">
<tr>
<td colspan="33" class="text-center">IGMP Header Versi2 (8 Byte)</td>
</tr>
<tr>
<td class="text-center" colspan="1">Byte Awal</td>
<td class="text-center" colspan="8">Bita</td>
<td class="text-center" colspan="8">Bita</td>
<td class="text-center" colspan="8">Bita</td>
<td class="text-center" colspan="8">Bita</td>
</tr>
<tr>
<td kelas="pusat teks"></td>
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
<td class="text-center" colspan="8">Ketik (8 bit)</td>
<td class="text-center" colspan="8">Waktu Respons Maks (8 bit)</td>
<td class="text-center" colspan="16">Checksum (16 bit)</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="32">Alamat Grup (32 bit)</td>
</tr>
</tabel>
  
# Tajuk Keamanan Protokol Internet (IPSEC).

IPSEC adalah rangkaian protokol keamanan yang dibuat untuk komunikasi IP. Setiap paket diautentikasi dan dienkripsi sebelum transmisi.

### Tajuk Otentikasi IPSEC

<tabel style="width:100%" border="1px hitam pekat">
<tr>
<td colspan="33" class="text-center">Header Otentikasi IPSEC (12 Byte)</td>
</tr>
<tr>
<td class="text-center" colspan="1">Byte Awal</td>
<td class="text-center" colspan="8">Bita</td>
<td class="text-center" colspan="8">Bita</td>
<td class="text-center" colspan="8">Bita</td>
<td class="text-center" colspan="8">Bita</td>
</tr>
<tr>
<td kelas="pusat teks"></td>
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
<td class="text-center" colspan="8">Header Berikutnya (8 bit)</td>
<td class="text-center" colspan="8">Panjang Muatan (8 bit)</td>
<td class="text-center" colspan="16">Dicadangkan (16 bit)</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="32">Indeks Parameter Keamanan (SPI) (32 bit)</td>
</tr>
<tr>
<td class="text-center">8</td>
<td class="text-center" colspan="32">Nomor Urutan (32 bit)</td>
</tr>
<tr>
<td class="text-center">16</td>
<td class="text-center" colspan="32">Nilai Pemeriksaan Integritas (ICV) (32 bit atau lebih sesuai kebutuhan)</td>
</tr>
</tabel>
  
### Tajuk IPSEC ESP

<tabel style="width:100%" border="1px hitam pekat">
<tr>
<td colspan="33" class="text-center">Header Enkapsulasi Payload Keamanan (ESP) IPSEC</td>
</tr>
<tr>
<td class="text-center" colspan="1">Byte Awal</td>
<td class="text-center" colspan="8">Bita</td>
<td class="text-center" colspan="8">Bita</td>
<td class="text-center" colspan="8">Bita</td>
<td class="text-center" colspan="8">Bita</td>
</tr>
<tr>
<td kelas="pusat teks"></td>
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
<td class="text-center" colspan="32">Indeks Parameter Keamanan (SPI) (32 bit)</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="32">Nomor Urutan (32 bit)</td>
</tr>
<tr>
<td class="text-center">8</td>
<td class="text-center" colspan="32">Data Muatan (32 bit atau lebih)</td>
</tr>
<tr>
<td class="text-center">...</td>
<td class="text-center" colspan="32">Pengisian (0 - 255 Byte)</td>
</tr>
<tr>
<td class="text-center">...</td>
<td class="text-center" colspan="8">Panjang Padding (8 Byte)</td>
<td class="text-center" colspan="8">Header Berikutnya (8 Byte)</td>
<td class="text-center" colspan="16">Nilai Pemeriksaan Integritas (ICV) (4 byte atau lebih)</td>
</tr>
</tabel>
  
# Header Enkapsulasi Perutean Generik (GRE).

GRE adalah protokol tunneling yang merangkum data lain. Setelah Data dienkapsulasi, lalu lintas akan tampak bagi pengguna akhir sebagai tautan titik ke titik meskipun mungkin ada beberapa koneksi yang dirutekan yang dilalui terowongan. Akan berguna untuk mentransfer satu jenis jaringan, seperti lalu lintas tamu, melalui jaringan lain, seperti jaringan perusahaan, jika enkripsi tidak diperlukan.

<tabel style="width:100%" border="1px hitam pekat">
<tr>
<td colspan="33" class="text-center">Header Enkapsulasi Perutean Umum (16 Byte)</td>
</tr>
<tr>
<td class="text-center" colspan="1">Byte Awal</td>
<td class="text-center" colspan="8">Bita</td>
<td class="text-center" colspan="8">Bita</td>
<td class="text-center" colspan="8">Bita</td>
<td class="text-center" colspan="8">Bita</td>
</tr>
<tr>
<td kelas="pusat teks"></td>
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
<td class="text-center" colspan="1">Checksum Ada (1 bit)</td>
<td class="text-center" colspan="12">Dicadangkan (12 bit)</td>
<td class="text-center" colspan="3">Nomor Versi (3 bit)</td>
<td class="text-center" colspan="16">Jenis Protokol (16 bit)</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="16">Checksum (opsional) (16 bit)</td>
<td class="text-center" colspan="16">Dicadangkan (opsional) (16 bit)</td>
</tr>
</tabel>
  
### Header Enkapsulasi Perutean Generik (GRE) - Diperluas

Pada bulan September 2000 IETF di RFC [2890](<http://tools.ietf.org/html/rfc2890>) menambahkan ekstensi ke header GRE.

<tabel style="width:100%" border="1px hitam pekat">
<tr>
<td colspan="33" class="text-center">Header Enkapsulasi Perutean Umum (32 Byte)</td>
</tr>
<tr>
<td class="text-center" colspan="1">Byte Awal</td>
<td class="text-center" colspan="8">Bita</td>
<td class="text-center" colspan="8">Bita</td>
<td class="text-center" colspan="8">Bita</td>
<td class="text-center" colspan="8">Bita</td>
</tr>
<tr>
<td kelas="pusat teks"></td>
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
<td class="text-center" colspan="1">Checksum Ada (1 bit)</td>
<td class="text-center" colspan="1">Key Present (1 bit)</td>
<td class="text-center" colspan="1">Nomor Urutan Ada (1 bit)</td>
<td class="text-center" colspan="10">Dicadangkan (12 bit)</td>
<td class="text-center" colspan="3">Nomor Versi (3 bit)</td>
<td class="text-center" colspan="16">Jenis Protokol (16 bit)</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="16">Checksum (opsional) (16 bit)</td>
<td class="text-center" colspan="16">Dicadangkan (opsional) (16 bit)</td>
</tr>
<tr>
<td class="text-center">8</td>
<td class="text-center" colspan="32">Kunci (opsional) (32 bit)</td>
</tr>
<tr>
<td class="text-center">12</td>
<td class="text-center" colspan="32">Nomor Urutan (opsional) (32 bit)</td>
</tr>
</tabel>
  
## Model Lapisan OSI 7

Karena artikel ini merujuk pada model OSI 7 Layer, maka artikel ini disertakan sebagai Aplikasi referensi
---  
Presentasi
Sidang
Mengangkut
Jaringan
Tautan Data
Fisik