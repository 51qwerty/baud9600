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

<p>RFC 791由南加州大學資訊科學所於1981年为DARPA (防衛先進研究計畫機構)作成. 文件分三部分:导言、概述和规格。 有相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相當相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相.</p>
<h4>信頭</h4>
<p>在這個站點上所看到的相關相關相關相關相關文章中</p>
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
<h4>信頭細節</h4>
<p>如您所見地圖包含多個元素 。 每个元素的功能是:</p>
<ul>
<li>版本 - RFC 791特指版本4</li>
<li>網路信頭長度 (IHL) -- -- 向回報系統提供信頭長度和相關相關資料</li>
<li>服務型態 (TOS) - 此 8 位值被用於服務的質量 .
<ul>
<li>位取 0 2. 为先入为主
<ul>
<li>000 -- -- 例行</li>
<li>001 - 优先</li>
<li>010-即刻</li>
<li>011 - 闪光</li>
<li>100 - 閃光覆寫</li>
<li>101 -- -- 犯罪/ECP</li>
<li>110 -- -- 因特网工作控制</li>
<li>111 - 網路控制</li>
</ul>
</li>
<li>位 3 为正常延后 (0) 或低延后 (1)</li>
<li>bit 4 为正常通量 (0) 或高通量 (1)</li>
<li>bit 5 为正常可靠性 (0) 或高可靠性 (1)</li>
<li>RFC 791 被寫入 第 6 和 第 7 位后被保留到未來使用</li>
</ul>
</li>
<li>總長度 -- 以字節表示的相關相關相關相關相關相關相關相關相關相關相關相關相 但是一個系統必須能接受至少567克特.</li>
<li>辨識 - 在重新組裝被分解的資料克上用到</li>
<li>有相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相相相相相關相相相相相相相相相相相相相關相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相
<ul>
<li>位 0 有保留并必須是 0</li>
<li>如果設定为 0, 第 1 位可以使相關相關相關相關相關相關相關相關相 。 如果設定到 1 就無法分解數據克</li>
<li>如果設定为 0, 第 2 位已指示了最後的燒烤 。 如果被放入一塊地上 就再有一塊地了</li>
</ul>
</li>
<li>有相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相</li>
<li>在網路上能持續多久。 如果已到 0 就必須被丟棄</li>
<li>協定 -- 指數克中使用的下一個等級協定</li>
<li>信頭檢查和 -- -- 在網路上驗證相關相關資料</li>
<li>出處地址 - 32 位元</li>
<li>目的地地址 - 32 位元</li>
<li>選項 -- 有許多 IPv4 選項可以被使用或不能被使用 。 第15-22页</li>
<li>在信頭的一端, 有 0's相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相接相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相相</li>
</ul>
<h4>RFC 摘要</h4>
<p>就同所有 RFC 相關 RFC 相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相相關相關相相關相關相關相相相相相關相相相相相相關相相相相相相關相關相相相相相相關相相相相相相相相相相相相相相相相相相 第3相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相關相 在相關IPv4上, RFC 定義了A, B和 C等相關的網路大小 。 Class A 为網路分配了7比特, 为主機分配了24比特. B 等級為網路分配了 14 比特, 为主機分配了 16 比特. C等級為網路分配了21比特,为主機分配了8比特. 相當相當相當相當相當相當相當相當相關, 指定一包被打碎后可能包含或可能不包含一些選項 .</p>
<p>RFC 在回應上一個關于實行 IP Datagram 的相關條件時, 也提供一些例子, 這些elemenets同樣是建構數據克的元素.</p>
