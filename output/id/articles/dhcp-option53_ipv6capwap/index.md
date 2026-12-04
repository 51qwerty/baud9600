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

<h3>Konfigurasi Terrinci</h3>
<p>Harap dicatat, konfigurasi berikut mengasumsikan sistem telah dikonfigurasi berikut dokumentasi penyebaran vendor.</p>
<h4>Cisco IOS Switch: DHCP Server</h4>
<pre><code class="language-sh">configure terminal

ipv6 dhcp pool [pool name]

address prefix [IPv6-prefix] lifetime [TTL in seconds 5 to 4294967295 OR infinite]

link-address [IPv6-prefix]

vendor-specific [Vendor ID]

suboption [number 1-65535] [IPv6 Address or ASCII text or HEX string *dependant on option used*]

  * For option 52
  * suboption 52 [array of IPv6 Controller Addresses seperated by , or ; ]

end
</code></pre>
<p>Konfigurasi di atas mengasumsikan antarmuka telah dikonfigurasi untuk menjawab permintaan DHCP.</p>
<h4>Server Windows 2008 - 2012: DHCP Server</h4>
<p>Buka Manajer DHCP</p>
<p>Klik Kanan IPv6</p>
<p>Pilih pilihan &quot;Set Predefined</p>
<p>Dari &quot;Kelas Opsi&quot; pilih &quot;Pilihan Standar DHCP&quot; dan klik &quot;Tambah&quot;</p>
<p>Dalam &quot;Opsi Tipe&quot; jendela</p>
<ul>
<li>Masukkan Nama bagi Opsi baru (ie: capwap- ac- v6)</li>
<li>Tata Tipe Data ke &quot;Alamat IPv6&quot;</li>
<li>Masukkan Kode &quot;52&quot;</li>
<li>klik &quot;OK dan&quot; OK &quot;</li>
</ul>
<p>Untuk menetapkan opsi baru ke suatu scope</p>
<ul>
<li>Scope IPv6 Expand</li>
<li>Klik Kanan &quot;Opsi Scope&quot;</li>
<li>Pilih &quot;Opsi Konfigurasi&quot;
<ul>
<li>Dalam Jendela Opsi Scope</li>
<li>Daftar Opsi tersedia - pilih pilihan &quot;00052 capwap- ac- v6&quot;</li>
<li>Dalam &quot;New IPv6 address&quot; field masukkan MGMT IPv6 Adresses untuk primer, sekunder, tertiary controller.</li>
<li>Klik Tambah</li>
</ul>
</li>
</ul>
<h4>Linux ISC (pembuat BIND) Server DHCP</h4>
<p>Buka &quot;dhcpd6.conf</p>
<p>definisikan pilihan baru</p>
<pre><code class="language-sh">option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
</code></pre>
<p>Located the IPv6 Scope</p>
<pre><code class="language-sh">option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
</code></pre>
<p>Mulai Ulang Layanan DHCPv6</p>
<pre><code class="language-sh">service isc-dhcp-server6 restart
</code></pre>
