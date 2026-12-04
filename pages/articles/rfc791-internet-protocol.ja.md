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

<p>RFC 791は、南カリフォルニア大学情報科学研究所のDARPA(Defense Advanced Research Projects Agency)の1981年に設立されました。 ドキュメントは3つのセクション、紹介、概要、および仕様に分割されます。 導入と概要は非常に良い情報を持っていますが、この要約は仕様に焦点を当てますが、概要から補助セクションを強調します.</p>
<h4>ヘッダー</h4>
<p>このサイト上のフレームとパケットの記事で見られるように、IP ヘッダーは次のようになります</p>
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
<h4>ヘッダーの細部</h4>
<p>データグラムには複数の要素が含まれているように見えます。 各要素の機能は次のとおりです</p>
<ul>
<li>バージョン - RFC 791 は特にバージョン 4 を参照します</li>
<li>インターネットヘッダの長さ(IHL) - ヘッダーの長さとデータが始まるときの緩和システムに情報を入れます</li>
<li>サービスの種類(TOS) - この8ビット値は、サービスの品質に使用されます.
<ul>
<li>ビット 0-2 は優先順位のためにあります
<ul>
<li>000 - ルーチン</li>
<li>001 - 優先順位</li>
<li>010 - 即時</li>
<li>011 - フラッシュ</li>
<li>100 - フラッシュオーバーライド</li>
<li>101 - クリスティック/ECP</li>
<li>110 - インターネット接続制御</li>
<li>111 - ネットワーク制御</li>
</ul>
</li>
<li>ビット3は、通常の遅延(0)または低遅延(1)</li>
<li>ビット4はノーマルスループット(0)またはハイスループット(1)</li>
<li>ビット5は正常な信頼性(0)または高い信頼性のためにあります (1)</li>
<li>RFC 791 がビット 6 と 7 を記述すると、将来の使用を予約した</li>
</ul>
</li>
<li>全長 - 最大65535オクテットまでのデータグラムの合計の長さです。 ただし、567 個のオクテットを最低でも受け入れる必要があります.</li>
<li>識別 - フラグメントされたデータグラムを再組み立てで使用される</li>
<li>フラグ - データグラムのフラグメントで使用されます
<ul>
<li>ビット 0 は予約され、 0 でなければなりません</li>
<li>0 に設定すると、データグラムがフラグメントされるようになります。 1 に設定すると、データグラムはフラグメントできません</li>
<li>ビット2 0に設定すると、最後のフラグメントが表示されます。 1つに複数の断片が来る場合</li>
</ul>
</li>
<li>フラグメントオフセット - フラグメントできるデータグラムのフラグメントを実行するシステムに伝えます</li>
<li>ライブ時間 - データグラムがネットワーク上で持続できる時間を示す。 0に達すると、データグラムは破棄されなければならない</li>
<li>プロトコル - データグラムで使用される次のレベルのプロトコルを示す</li>
<li>Header Checksum - ネットワークを通じて各ポイントでデータグラムを検証</li>
<li>ソースアドレス - 32ビット</li>
<li>宛先アドレス - 32ビット</li>
<li>オプション - IPv4のオプションは多くあります。 詳細については、完全なRFCを具体的にページ15 - 22を読んで下さい</li>
<li>ヘッダーの最後に、データグラムは32ビット境界で終わるまで0'sでパッドを入れられます</li>
</ul>
<h4>RFCの概要</h4>
<p>すべての RFC のこの RFC と同様に、IP のデータグラムの整列を実装する任意の非divdual は、任意のパーティーは、多様なシステム上のデータグラムと相互作用する可能性があるという標準で必要です。 セクション3では、IPv4アドレススキーマは、上記の関数がまとめられているように長さで議論されます。 IPv4 に関連して、この RFC はクラス A、B、C のネットワーク サイズを定義します。 クラス A は、ホストのネットワークと 24 ビットの 7 ビットを割り当てます。 クラスBは、ホストのネットワークと16ビットの14ビットを割り当てます。 C クラスは、ホストのネットワークと8ビットの21ビットを割り当てます。 スキームに対処することに加えて、データグラムのフラグメンテーションと再アセンブリの特定の機能がRFC内の素晴らしい詳細で議論されています。 パケットがフラグメントされると、いくつかのオプションが含まれているか、または含まれない場合があります.</p>
<p>以前の statment を参照して、IP Datagram を RFC で実装することも、設定要素がより簡単な通信とシステム間の構成を容易にするために、上層プロトコルに提示すべきことについての例を示します。 これらのelemenetsは、データグラムを構築するために使用される同じ要素です.</p>
