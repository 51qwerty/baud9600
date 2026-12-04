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

<h3>詳細な構成</h3>
<p>以下の設定は、既にベンダーのデプロイドキュメントにしたがってシステムが構成されていると仮定しています.</p>
<h4>Cisco IOS スイッチ: DHCP サーバー</h4>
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
<p>上記の設定では、DHCP リクエストに応答するためにインターフェイスが既に設定されていると仮定しています.</p>
<h4>Windowsサーバー2008 - 2012年:DHCPサーバー</h4>
<p>DHCP マネージャーを開く</p>
<p>右クリックIPv6</p>
<p>「定義済みのオプションを設定する」を選択</p>
<p>「オプションクラス」から「DHCP標準オプション」を選択し、「追加」をクリックします</p>
<p>「オプションタイプ」ウィンドウで</p>
<ul>
<li>新規オプションの名前を入力してください(例:capwap-ac-v6)</li>
<li>「IPv6アドレス」にデータタイプを設定する</li>
<li>「52」のコードを入力してください</li>
<li>「OK」と「OK」をクリック</li>
</ul>
<p>新しいオプションをスコープに割り当てる</p>
<ul>
<li>IPv6スコープを拡大</li>
<li>「スコープオプション」右クリック</li>
<li>「設定オプション」を選択します
<ul>
<li>スコープオプションウィンドウで</li>
<li>利用可能なオプションリスト - オプションを選択 &quot;00052 capwap-ac-v6&quot;</li>
<li>「新しいIPv6アドレス」フィールドに、プライマリ、セカンダリ、tertiaryコントローラーのMGMT IPv6アドレスを入力します.</li>
<li>[追加] をクリックします</li>
</ul>
</li>
</ul>
<h4>Linux ISC (BIND のメーカー) DHCP サーバー</h4>
<p>&quot;dhcpd6.conf&quot; を開く</p>
<p>新しいオプションを定義する</p>
<pre><code class="language-sh">option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
</code></pre>
<p>IPv6スコープ</p>
<pre><code class="language-sh">option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
</code></pre>
<p>DHCPv6サービスの再起動</p>
<pre><code class="language-sh">service isc-dhcp-server6 restart
</code></pre>
