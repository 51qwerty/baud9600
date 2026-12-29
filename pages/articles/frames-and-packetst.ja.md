<!--
.. title: フレームとパケット
.. slug: frames-and-packetst
.. date: 2025-12-26 15:00:00 UTC
.. tags: networking, calculator, tool
.. category:
.. link:
.. description: フレームとパケット - ネットワーキングの参考記事
.. type: text
-->

イーサネットフレーム数

イーサネット フレームは、OSI 7 層モデルのデータ リンク層に存在します。  これらは、最新の IP ネットワークの基本ネットワーク ブロックです。  システムが物理ワイヤからデータを取り出すとき、イーサネット フレームは、情報を読み取る前に削除またはカプセル化を解除する必要がある最初の層です。

### イーサネットフレーム

<table style="width:100%" border="1px ソリッドブラック">
<tr>
<td class="text-center">8 バイト</td>
<td class="text-center">1 バイト</td>
<td class="text-center">6 バイト</td>
<td class="text-center">6 バイト</td>
<td class="text-center">4 バイト</td>
<td class="text-center">2 バイト</td>
<td class="text-center">9000 バイト (ジャンボ フレーム)</td>
<td class="text-center">4 バイト</td>
</tr>
<tr>
<td class="text-center">前文</td>
<td class="text-center">SFD (開始フレーム区切り)</td>
<td class="text-center">宛先住所</td>
<td class="text-center">送信元アドレス</td>
<td class="text-center">VLAN タグ</td>
<td class="text-center">タイプ / 長さ</td>
<td class="text-center">データ</td>
<td class="text-center">フレーム チェック シーケンス (CRC)</td>
</tr>
</テーブル>



---

# IPv4 と IPv6

IPv4 と IPv6 は両方とも、OSI 7 層モデルのネットワーク層に存在します。これらは、システムがローカル サブネットの外部と通信するためのアドレス指定を提供します。システムがイーサネット フレームのカプセル化を解除すると、システムは提示された IP 情報を評価します。 IPv4 は 1981 年に IETF RFC 791 の一部として作成されましたが、最初に導入されたのは [1983](<https://www.iana.org/numbers>) でした。しかし、インターネットが成長するにつれて、パブリック IPv4 スペースが完全に消費されてしまうことが明らかになり、IPv6 の作成が促されました。 IPv4 アドレス空間は [2015 年 9 月 24 日](<https://www.arin.net/resources/request/ipv4_countdown.html>) に正式に枯渇したため、現在、米国インターネット番号登録機関である [ARIN](<https://www.arin.net>) から購入できるのは IPv6 だけです。 [IANA](<https://www.iana.org>) はインターネット アドレス空間の世界的な主催者であり、他の地域もあります。


### IPv4 ヘッダー

<table style="width:100%" border="1px ソリッドブラック">
<tr>
<td colspan="33" class="text-center">IPv4 ヘッダー (32 ビット)</td>
</tr>
<tr><td class="text-center"colspan="1">開始バイト</td>
<td class="text-center"colspan="8">バイト</td>
<td class="text-center"colspan="8">バイト</td>
<td class="text-center"colspan="8">バイト</td>
<td class="text-center"colspan="8">バイト</td>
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
<td class="text-center"colspan="4">バージョン</td>
<td class="text-center"colspan="4">IHL (ヘッダー Len)</td>
<td class="text-center"colspan="8">サーバーの種類 (TOS)</td>
<td class="text-center"colspan="16">全長</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center"colspan="16">身分証明書</td>
<td class="text-center"colspan="3">IP フラグ</td>
<td class="text-center"colspan="13">フラグメント オフセット</td>
</tr>
<tr>
<td class="text-center">8</td>
<td class="text-center"colspan="8">Time To Line (TTL)</td>
<td class="text-center"colspan="8">プロトコル</td>
<td class="text-center"colspan="16">ヘッダー チェックサム</td>
</tr>
<tr>
<td class="text-center">12</td>
<td class="text-center"colspan="32">送信元アドレス</td>
</tr>
<tr>
<td class="text-center">16</td>
<td class="text-center"colspan="32">宛先アドレス</td>
</tr>
<tr>
<td class="text-center">20</td>
<td class="text-center"colspan="32">IP オプション (可変長、オプション、一般的ではありません)</td>
</tr>
</テーブル>

### IPv6 ヘッダー

<table style="width:100%" border="1px ソリッドブラック">
<tr>
<td colspan="33" class="text-center">IPv6 ヘッダー (128 ビット)</td>
</tr>
<tr><td class="text-center"colspan="1">開始バイト</td>
<td class="text-center"colspan="8">バイト</td>
<td class="text-center"colspan="8">バイト</td>
<td class="text-center"colspan="8">バイト</td>
<td class="text-center"colspan="8">バイト</td>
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
<td class="text-center"colspan="4">バージョン</td>
<td class="text-center"colspan="8">トラフィック クラス</td>
<td class="text-center"colspan="20">フローラベル</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center"colspan="16">ペイロードの長さ</td>
<td class="text-center"colspan="8">次のヘッダー</td>
<td class="text-center"colspan="8">ホップ制限</td>
</tr>
<tr>
<td class="text-center">8 ～ 20</td>
<td class="text-center"colspan="32">送信元アドレス</td>
</tr>
<tr>
<td class="text-center">24 ～ 36</td>
<td class="text-center"colspan="32">宛先アドレス</td>
</tr>
</テーブル>


# TCPヘッダー

TCP は、オペレーティング システムに入る前の最後のカプセル化層の 1 つです。通常、サーバーはプロトコルが機能するために特定のポートをリッスンします。たとえば、暗号化されていない Web サーバーは通常、TCP ポート 80 をリッスンします。

<table style="width:100%" border="1px ソリッドブラック">
<tr>
<td colspan="33" class="text-center">TCP ヘッダー (60 バイト)</td>
</tr>
<tr>
<td class="text-center"colspan="1">開始バイト</td>
<td class="text-center"colspan="8">バイト</td>
<td class="text-center"colspan="8">バイト</td>
<td class="text-center"colspan="8">バイト</td>
<td class="text-center"colspan="8">バイト</td>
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
<td class="text-center"colspan="16">送信元ポート番号 (16 ビット)</td>
<td class="text-center"colspan="16">宛先ポート番号 (16 ビット)</td>
</tr>
<tr>
<td class="text-center">4/td>
<td class="text-center"colspan="32">シーケンス番号 (32 ビット)</td>
</tr>
<tr>
<td class="text-center">8</td>
<td class="text-center"colspan="32">確認応答番号 (32 ビット)</td>
</tr>
<tr>
<td class="text-center">12</td>
<td class="text-center"colspan="4">ヘッダー長 (4)</td>
<td class="text-center"colspan="6">予約済み (6)</td>
<td class="text-center"colspan="1">URG</td>
<td class="text-center"colspan="1">ACK</td>
<td class="text-center"colspan="1">PSH</td>
<td class="text-center"colspan="1">RST</td>
<td class="text-center"colspan="1">SYN</td>
<td class="text-center"colspan="1">FIN</td>
<td class="text-center"colspan="16">ウィンドウ サイズ (16 ビット)</td>
</tr>
<tr>
<td class="text-center">16</td>
<td class="text-center"colspan="16">TCP チェックサム (16 ビット)</td>
<td class="text-center"colspan="16">緊急ポインタ (16 ビット)</td>
</tr>
<tr>
<td class="text-center">20</td>
<td class="text-center"colspan="32">オプション (存在する場合は、0 が埋め込まれた可変長)</td>
</tr>
<tr>
<td class="text-center">24</td>
<td class="text-center"colspan="32">実際のデータ ペイロード</td>
</tr>
</テーブル>
  
# UDPヘッダー

UDP は、オペレーティング システムに入る前の最後のカプセル化層の 1 つでもあるという点で、TCP と同じレベルにあります。通常、サーバーはプロトコルが機能するために特定のポートをリッスンします。たとえば、DHCP サーバーは、DHCP 要求に対して UDP ポート 67 および 68 にリストされます。

<table style="width:100%" border="1px ソリッドブラック">
<tr>
<td colspan="33" class="text-center">UDP ヘッダー (8 バイト)</td>
</tr>
<tr>
<td class="text-center"colspan="1">開始バイト</td>
<td class="text-center"colspan="8">バイト</td>
<td class="text-center"colspan="8">バイト</td>
<td class="text-center"colspan="8">バイト</td>
<td class="text-center"colspan="8">バイト</td>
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
<td class="text-center"colspan="16">送信元ポート番号 (16 ビット)</td>
<td class="text-center"colspan="16">宛先ポート番号 (16 ビット)</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center"colspan="16">長さ (16 ビット)</td>
<td class="text-center"colspan="16">チェックサム (16 ビット)</td>
</tr>
</テーブル>
  
# ICMPヘッダー

ICMP は TCP や UDP と同じレベルですが、ARP や ping によるネットワーク制御に使用されます。

<table style="width:100%" border="1px ソリッドブラック">
<tr>
<td colspan="33" class="text-center">ICMP ヘッダー (8 バイト)</td>
</tr>
<tr>
<td class="text-center"colspan="1">開始バイト</td>
<td class="text-center"colspan="8">バイト</td>
<td class="text-center"colspan="8">バイト</td>
<td class="text-center"colspan="8">バイト</td>
<td class="text-center"colspan="8">バイト</td>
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
<td class="text-center"colspan="8">タイプ (8 ビット)</td>
<td class="text-center"colspan="8">コード (8 ビット)</td>
<td class="text-center"colspan="16">チェックサム (16 ビット)</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center"colspan="32">その他のメッセージ固有の情報 (32 ビット)</td>
</tr>
</テーブル>
  
# IGMP ヘッダー

IGMP は TCP、UDP、ICMP と同じレベルですが、マルチキャスト通信に使用されます。以下は IGMPv1 ヘッダーです

### IGMP ヘッダー バージョン 1

<table style="width:100%" border="1px ソリッドブラック">
<tr>
<td colspan="33" class="text-center">IGMP ヘッダー バージョン 1 (8 バイト)</td>
</tr>
<tr>
<td class="text-center"colspan="1">開始バイト</td>
<td class="text-center"colspan="8">バイト</td>
<td class="text-center"colspan="8">バイト</td>
<td class="text-center"colspan="8">バイト</td>
<td class="text-center"colspan="8">バイト</td>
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
<td class="text-center"colspan="4">バージョン (4 ビット)</td>
<td class="text-center"colspan="4">タイプ (4 ビット)</td>
<td class="text-center"colspan="8">未使用 (8 ビット)</td>
<td class="text-center"colspan="16">チェックサム (16 ビット)</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center"colspan="32">グループアドレス (32 ビット)</td>
</tr>
</テーブル>
  
### IGMP ヘッダー バージョン 2

<table style="width:100%" border="1px ソリッドブラック">
<tr>
<td colspan="33" class="text-center">IGMP ヘッダー バージョン 2 (8 バイト)</td>
</tr>
<tr>
<td class="text-center"colspan="1">開始バイト</td>
<td class="text-center"colspan="8">バイト</td>
<td class="text-center"colspan="8">バイト</td>
<td class="text-center"colspan="8">バイト</td>
<td class="text-center"colspan="8">バイト</td>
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
<td class="text-center"colspan="8">タイプ (8 ビット)</td>
<td class="text-center"colspan="8">最大応答時間 (8 ビット)</td>
<td class="text-center"colspan="16">チェックサム (16 ビット)</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center"colspan="32">グループアドレス (32 ビット)</td>
</tr>
</テーブル>
  
# インターネット プロトコル セキュリティ (IPSEC) ヘッダー

IPSEC は、IP 通信用に構築されたセキュリティ プロトコル スイートです。各パケットは送信前に認証され、暗号化されます。

### IPSEC 認証ヘッダー

<table style="width:100%" border="1px ソリッドブラック">
<tr>
<td colspan="33" class="text-center">IPSEC 認証ヘッダー (12 バイト)</td>
</tr>
<tr>
<td class="text-center"colspan="1">開始バイト</td>
<td class="text-center"colspan="8">バイト</td>
<td class="text-center"colspan="8">バイト</td>
<td class="text-center"colspan="8">バイト</td>
<td class="text-center"colspan="8">バイト</td>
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
<td class="text-center"colspan="8">次のヘッダー (8 ビット)</td>
<td class="text-center"colspan="8">ペイロード長 (8 ビット)</td>
<td class="text-center"colspan="16">予約済み (16 ビット)</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center"colspan="32">セキュリティ パラメータ インデックス (SPI) (32 ビット)</td>
</tr>
<tr>
<td class="text-center">8</td>
<td class="text-center"colspan="32">シーケンス番号 (32 ビット)</td>
</tr>
<tr>
<td class="text-center">16</td>
<td class="text-center"colspan="32">整合性チェック値 (ICV) (必要に応じて 32 ビット以上)</td>
</tr>
</テーブル>
  
### IPSEC ESP ヘッダー

<table style="width:100%" border="1px ソリッドブラック">
<tr>
<td colspan="33" class="text-center">IPSEC カプセル化セキュリティ ペイロード (ESP) ヘッダー</td>
</tr>
<tr>
<td class="text-center"colspan="1">開始バイト</td>
<td class="text-center"colspan="8">バイト</td>
<td class="text-center"colspan="8">バイト</td>
<td class="text-center"colspan="8">バイト</td>
<td class="text-center"colspan="8">バイト</td>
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
<td class="text-center"colspan="32">セキュリティ パラメータ インデックス (SPI) (32 ビット)</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center"colspan="32">シーケンス番号 (32 ビット)</td>
</tr>
<tr>
<td class="text-center">8</td>
<td class="text-center"colspan="32">ペイロード データ (32 ビット以上)</td>
</tr>
<tr>
<td class="text-center">...</td>
<td class="text-center"colspan="32">パディング (0 ～ 255 バイト)</td>
</tr>
<tr>
<td class="text-center">...</td>
<td class="text-center"colspan="8">パディング長 (8 バイト)</td>
<td class="text-center"colspan="8">次のヘッダー (8 バイト)</td>
<td class="text-center"colspan="16">整合性チェック値 (ICV) (4 バイト以上)</td>
</tr>
</テーブル>
  
# Generic Routing Encapsulation (GRE) ヘッダー

GRE は、他のデータをカプセル化するトンネリング プロトコルです。データがカプセル化されると、トンネルが通過するルーティングされた接続がいくつかある場合でも、トラフィックはエンド ユーザーにはポイントツーポイント リンクのように見えます。暗号化が必要ない場合、ゲスト トラフィックなどの 1 つのタイプのネットワークを、企業ネットワークなどの別のネットワーク経由で転送すると便利な場合があります。

<table style="width:100%" border="1px ソリッドブラック">
<tr>
<td colspan="33" class="text-center">汎用ルーティング カプセル化ヘッダー (16 バイト)</td>
</tr>
<tr>
<td class="text-center"colspan="1">開始バイト</td>
<td class="text-center"colspan="8">バイト</td>
<td class="text-center"colspan="8">バイト</td>
<td class="text-center"colspan="8">バイト</td>
<td class="text-center"colspan="8">バイト</td>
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
<td class="text-center"colspan="1">チェックサムが存在します (1 ビット)</td>
<td class="text-center"colspan="12">予約済み (12 ビット)</td>
<td class="text-center"colspan="3">バージョン番号 (3 ビット)</td>
<td class="text-center"colspan="16">プロトコル タイプ (16 ビット)</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center"colspan="16">チェックサム (オプション) (16 ビット)</td>
<td class="text-center"colspan="16">予約済み (オプション) (16 ビット)</td>
</tr>
</テーブル>
  
### Generic Routing Encapsulation (GRE) ヘッダー - 拡張

2000 年 9 月、IETF は RFC [2890](<http://tools.ietf.org/html/rfc2890>) で GRE ヘッダーに拡張機能を追加しました。

<table style="width:100%" border="1px ソリッドブラック">
<tr>
<td colspan="33" class="text-center">汎用ルーティング カプセル化ヘッダー (32 バイト)</td>
</tr>
<tr>
<td class="text-center"colspan="1">開始バイト</td>
<td class="text-center"colspan="8">バイト</td>
<td class="text-center"colspan="8">バイト</td>
<td class="text-center"colspan="8">バイト</td>
<td class="text-center"colspan="8">バイト</td>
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
<td class="text-center"colspan="1">チェックサムが存在します (1 ビット)</td>
<td class="text-center"colspan="1">キーの存在 (1 ビット)</td>
<td class="text-center"colspan="1">シーケンス番号が存在します (1 ビット)</td>
<td class="text-center"colspan="10">予約済み (12 ビット)</td>
<td class="text-center"colspan="3">バージョン番号 (3 ビット)</td>
<td class="text-center"colspan="16">プロトコル タイプ (16 ビット)</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center"colspan="16">チェックサム (オプション) (16 ビット)</td>
<td class="text-center"colspan="16">予約済み (オプション) (16 ビット)</td>
</tr>
<tr>
<td class="text-center">8</td>
<td class="text-center"colspan="32">キー (オプション) (32 ビット)</td>
</tr>
<tr>
<td class="text-center">12</td>
<td class="text-center"colspan="32">シーケンス番号 (オプション) (32 ビット)</td>
</tr>
</テーブル>
  
## OSI 7 層モデル

この記事では OSI 7 レイヤー モデルを参照しているため、参照アプリケーションとして含まれています。
---  
プレゼンテーション
セッション
輸送
ネットワーク
データリンク
物理的な