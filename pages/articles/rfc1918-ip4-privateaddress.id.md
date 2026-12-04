<!--
.. title: RFC 1918 - IPv4 Private Address - Summary
.. slug: rfc1918-ip4-privateaddress
.. date: 2025-12-26 15:00:00 UTC
.. tags: networking, IETF, RFC, article
.. category:
.. link:
.. description: RFC 1918 IPv4 Private Address - Summary - IETF RFC Summary
.. type: text
-->

<p>RFC 1918 ditulis pada tahun 1996 dan dialokasikan beberapa blok alamat untuk digunakan pada internets perusahaan swasta. Dokumen ini ditulis karena itu menjadi rumit bahwa ruang alamat IPv4 terbatas dan akhirnya akan dikonsumsi. Dengan mengalokasikan ruang alamat untuk penggunaan publik dan menggunakan aturan NAT seluruh organisasi terdiri dari ribuan sistem komputer bisa tinggal di belakang satu atau lebih alamat publik. Sebelum RFC ini itu umum bagi organisasi untuk membeli blok besar ruang alamat untuk penggunaan pribadi. Dalam beberapa kasus sistem ini mungkin tidak pernah berkomunikasi dengan internet yang lebih luas. Beberapa contoh alokasi yang diketahui baik adalah General Electric Company yang memiliki 3.0.0 / 8, IBM yang memiliki 9.0.0 / 8, dan Hewlett-Packert Company yang memiliki 15.0.0.0 / 8 dan 16.0.0.0 / 8. Untuk rincian tambahan pada alokasi alamat publik yang dikunjungi<a href="http://www.iana.org/">IANA</a>RFC ini berisi tiga katagori dari sistem komputer, alokasi Ruang Alamat Pribadi, keuntungan bagi dan kerugian untuk menggunakan ruang alamat pribadi, serta beberapa pertimbangan operasional.</p>
<h4>Katagori</h4>
<p>RFC memanggil tiga kelompok host tertentu dalam sebuah perusahaan. Mereka adalah:</p>
<ul>
<li>Host dalam organisasi yang tidak berkomunikasi di luar organisasi</li>
<li>Host dalam organisasi yang membutuhkan akses terbatas ke sistem luar</li>
<li>Host yang membutuhkan koneksi jaringan di luar organisasi.</li>
</ul>
<p>Kelompok pertama dan kedua dianggap sebagai sistem &quot;private&quot; dimana sebagai kelompok ketiga dianggap &quot;public&quot;. Alasan sistem dikelompokkan menjadi tiga katagori adalah hal ini membantu memfasilitasi penggunaan alamat dalam sebuah organisasi dan kerangka kerja untuk tempat menggunakan ruang alamat publik dibandingkan ruang alamat pribadi.</p>
<h4>Jangkauan Alamat Pribadi</h4>
<p>IANA memesan 10,0.0 / 8, 172.16.0.0 / 12, dan 192.168.0.0 / 16 sebagai blok alamat pribadi. Sebelum Classsless Interdomain Routing 10 / 8 adalah kelas tunggal Jaringan A. 172.16 / 12 adalah satu set dari 16 jaringan B kelas contiguous, dan 192.168 / 16 adalah kelompok 256 kontigus C kelas. Karena ruang alamat ini telah disediakan untuk organisasi penggunaan pribadi tidak perlu berinteraksi dengan IANA ketika menggunakan ruang alamat. Catatan penting lainnya adalah bahwa semua ruang alamat pribadi tidak dapat rutin di internet umum.</p>
<h4>Kelebihan dan Kesedihan</h4>
<p>Kemajuan</p>
<ol>
<li>penggunaan ruang alamat pribadi akan mengurangi konsumsi alamat publik</li>
<li>Perusahaan memiliki kebebasan untuk menggunakan sejumlah besar alamat pribadi ruang tanpa berinteraksi dengan IANA</li>
<li>Perusahaan mungkin menggunakan ruang yang bukan milik mereka pada sistem yang awalnya tidak memerlukan akses internet publik. Kemudian sistem itu ke internet umum yang menghasilkan pengalamatan abmigouse dan ketidakmampuan untuk rute ke berbagai sistem.</li>
</ol>
<p>Kerugian</p>
<ol>
<li>Sebuah perusahaan harus menggunakan baik semua publik atau semua pribadi pengalamatan atau routing internal dapat menjadi masalah.</li>
<li>Sebagai perusahaan bergerak menuju pengalamatan pribadi ada biaya terkait untuk menangani kembali semua host dan konfigurasi ulang aplikasi</li>
<li>Ketika perusahaan menggabungkan beberapa atau semua salah satu dari dua jaringan tersebut perlu memiliki nomor ulang, namun DHCP dapat membantu mengurangi biaya sistem renumbering tergantung pada penggunaan mereka.</li>
</ol>
<h4>Konsistensi Operasional</h4>
<p>Ketika bekerja dengan ruang alamat pribadi ada beberapa pertimbangan yang diberikan dalam RFC ini berhubungan dengan desain dan operasi jaringan. Sebagai contoh, ketika merancang ruang alamat pribadi jaringan dapat dirancang terlebih dahulu maka di mana akses internet publik diperlukan segmen yang dapat dirancang untuk perusahaan berteknologi luas accedd. Juga ketika berinteraksi dengan internet pada umumnya sangat penting untuk diingat untuk menempatkan filter rute pada router perusahaan untuk mencegah alamat pribadi dari ditambahkan ke tabel rute dan disuntikkan ke dalam internet pada umumnya. Demikian juga ketika dua organisasi perlu berkomunikasi mereka dapat mengkoordinasikan penggunaan ruang alamat pribadi mereka sehingga mereka dapat berkomunikasi tanpa traversing internet publik tetapi malah terhubung secara langsung. Pertimbangan utama yang berkaitan dengan bagaimana layanan DNS perusahaan bisa menjadi aman karena mereka tidak perlu berkomunikasi dengan server DNS eksternal yang mencegah pengguna di internet publik dari mengakses sumber daya perusahaan.</p>
