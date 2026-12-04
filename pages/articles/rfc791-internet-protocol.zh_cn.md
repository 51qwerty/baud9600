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

<p>RFC 791是南加州大学信息科学研究所为DARPA(国防高级研究项目机构)所写的. 本文件分为导言、概述和规格三个部分。 虽然《导言和概览》有很好的资料,但本摘要将侧重于规格,但将突出概述的各节.</p>
<h4>页眉</h4>
<p>从这个网站的&quot;框架&quot;和&quot;包&quot;文章中可以看出,IP头像:</p>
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
<h4>页眉细节</h4>
<p>可以看到数据格图包含多个元素. 每个要素的功能是:</p>
<ul>
<li>版本 - RFC 791特指版本4</li>
<li>互联网信头长度(IHL) - 将信头长度和数据何时开始告知复读系统</li>
<li>服务类型(TOS) - 此8位值用于服务质量.
<ul>
<li>bit 0-2 为优先级
<ul>
<li>000 - 常规</li>
<li>001 - 优先权</li>
<li>010 - 即时</li>
<li>011 - 闪光</li>
<li>100 - 闪光覆盖</li>
<li>101 - 犯罪/经济犯罪</li>
<li>110 - 互联网工作控制</li>
<li>111 - 网络控制</li>
</ul>
</li>
<li>位 3 用于正常延迟 (0) 或低延迟 (1)</li>
<li>bit 4 表示正常吞吐量( 0) 或高吞吐量(1)</li>
<li>bit 5 用于正常可靠性( 0) 或高可靠性 (1)</li>
<li>当 RFC 791 被写为 第 6 和 第 7 位时, 保留用于将来使用</li>
</ul>
</li>
<li>总长度 - 以字节表示的数据图的总长度可达65535octets. 然而,一个系统必须能够接受至少567克特.</li>
<li>识别 -- -- 用于重新组装零散数据</li>
<li>旗帜 - 用于数据克分解
<ul>
<li>位为 0 , 必须是 0</li>
<li>如果设置为 0, 则比特 1 允许对数据格进行发酵。 如果设置为 1, 数据图不能被分割</li>
<li>设置为 0 的比特 2 表示最后一个发烧。 如果设定为再有1个碎片出现</li>
</ul>
</li>
<li>分解偏移 - 告诉进行数据gram分解的系统在哪里可以分解</li>
<li>活命时间 - 指出数据图表在网络上可以持续多久. 如果达到0, 数据图必须被丢弃</li>
<li>协议 - 表示数据图中使用的下一级协议</li>
<li>标题校验和 - 通过网络验证每个点的数据图</li>
<li>源地址 - 32 位元</li>
<li>目标地址 - 32 位</li>
<li>选项 - 有很多IPv4选项可以应用,也可以不应用. 详情请参见《联邦金融公司条例》第15-22页全文</li>
<li>在页眉后方,数据格被加入了0's,直到结束在32位边框</li>
</ul>
<h4>RFC 概要</h4>
<p>与所有RFC的这种RFC一样,要求任何执行IP数据gram的单行本与标准一致,使任何一方都可以与不同系统的数据gram进行交互. 第3节详细讨论了涉及计划的IPv4以及上文概述的功能。 相对于IPv4,这个RFC定义了A类,B类和C类网络大小. A类为网络分配了7比特,为主机分配了24比特. B类分配14个比特用于网络,16个比特用于主机. C类为网络分配了21位,为主机分配了8位. 除了处理方案外,在区域渔业委员会内还详细讨论了数据图分解和重新组装的具体功能。 指定当一个数据包被打碎时可能包含或不包含一些选项.</p>
<p>参考先前关于实施IP Datagram的统计,RFC还举例说明了应当向上层协议提交哪些配置元素,以方便系统之间的交流和配置。 这些elemenets是用于构建数据克的同一种元素.</p>
