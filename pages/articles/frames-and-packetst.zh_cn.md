<!--
.. title: 帧和数据包
.. slug: frames-and-packetst
.. date: 2025-12-26 15:00:00 UTC
.. tags: networking, calculator, tool
.. category:
.. link:
.. description: 帧和数据包 - 网络参考文章
.. type: text
-->

# 以太网帧

以太网帧驻留在 OSI 7 层模型的数据链路层。  它们是现代 IP 网络的基础网络块。  当系统从物理线路上拉出数据时，以太网帧是在读取信息之前必须删除或解封装的第一层。

### 以太网帧

<table style="width:100%" border="1pxsolid black">
<tr>
<td class="text-center">8 字节</td>
<td class="text-center">1 字节</td>
<td class="text-center">6 字节</td>
<td class="text-center">6 字节</td>
<td class="text-center">4 字节</td>
<td class="text-center">2 字节</td>
<td class="text-center">9000 字节（巨型帧）</td>
<td class="text-center">4 字节</td>
</tr>
<tr>
<td class="text-center">序言</td>
<td class="text-center">SFD（起始帧分隔符）</td>
<td class="text-center">目标地址</td>
<td class="text-center">源地址</td>
<td class="text-center">VLAN 标记</td>
<td class="text-center">类型/长度</td>
<td class="text-center">数据</td>
<td class="text-center">帧校验序列 (CRC)</td>
</tr>
</表>



---

# IPv4 和 IPv6

IPv4 和 IPv6 都位于 OSI 7 层模型的网络层。它们为系统在本地子网之外进行通信提供寻址。一旦系统解封以太网帧，系统就会评估所提供的 IP 信息。 IPv4 作为 IETF RFC 791 的一部分于 1981 年创建，但首次部署于 [1983](<https://www.iana.org/numbers>)。然而，随着互联网的发展，公共 IPv4 空间将被完全消耗，这促使 IPv6 的创建。 IPv4 地址空间已于 [2015 年 9 月 24 日]正式耗尽。](<https://www.arin.net/resources/request/ipv4_countdown.html>) 因此，IPv6 现在是可以从美国互联网号码注册机构 [ARIN](<https://www.arin.net>) 购买的所有地址。 [IANA](<https://www.iana.org>) 是互联网地址空间的全球组织者，还有其他地区。


### IPv4 标头

<table style="width:100%" border="1pxsolid black">
<tr>
<td colspan="33" class="text-center">IPv4 标头（32 位）</td>
</tr>
<tr><td class="text-center" colspan="1">起始字节</td>
<td class="text-center" colspan="8">字节</td>
<td class="text-center" colspan="8">字节</td>
<td class="text-center" colspan="8">字节</td>
<td class="text-center" colspan="8">字节</td>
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
<td class="text-center" colspan="4">版本</td>
<td class="text-center" colspan="4">IHL（标题长度）</td>
<td class="text-center" colspan="8">服务器类型 (TOS)</td>
<td class="text-center" colspan="16">总长度</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="16">标识</td>
<td class="text-center" colspan="3">IP 标志</td>
<td class="text-center" colspan="13">片段偏移</td>
</tr>
<tr>
<td class="text-center">8</td>
<td class="text-center" colspan="8">到达时间 (TTL)</td>
<td class="text-center" colspan="8">协议</td>
<td class="text-center" colspan="16">标头校验和</td>
</tr>
<tr>
<td class="text-center">12</td>
<td class="text-center" colspan="32">源地址</td>
</tr>
<tr>
<td class="text-center">16</td>
<td class="text-center" colspan="32">目标地址</td>
</tr>
<tr>
<td class="text-center">20</td>
<td class="text-center" colspan="32">IP选项（可变长度，可选，不常见）</td>
</tr>
</表>

### IPv6 标头

<table style="width:100%" border="1pxsolid black">
<tr>
<td colspan="33" class="text-center">IPv6 标头（128 位）</td>
</tr>
<tr><td class="text-center" colspan="1">起始字节</td>
<td class="text-center" colspan="8">字节</td>
<td class="text-center" colspan="8">字节</td>
<td class="text-center" colspan="8">字节</td>
<td class="text-center" colspan="8">字节</td>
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
<td class="text-center" colspan="4">版本</td>
<td class="text-center" colspan="8">流量类别</td>
<td class="text-center" colspan="20">流标签</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="16">有效负载长度</td>
<td class="text-center" colspan="8">下一个标题</td>
<td class="text-center" colspan="8">跳数限制</td>
</tr>
<tr>
<td class="text-center">8-20</td>
<td class="text-center" colspan="32">源地址</td>
</tr>
<tr>
<td class="text-center">24 - 36</td>
<td class="text-center" colspan="32">目标地址</td>
</tr>
</表>


# TCP 标头

TCP是进入操作系统之前的最后的封装层之一。服务器通常会侦听特定端口以确保协议正常运行。例如，未加密的 Web 服务器通常侦听 TCP 端口 80。

<table style="width:100%" border="1pxsolid black">
<tr>
<td colspan="33" class="text-center">TCP 标头（60 字节）</td>
</tr>
<tr>
<td class="text-center" colspan="1">起始字节</td>
<td class="text-center" colspan="8">字节</td>
<td class="text-center" colspan="8">字节</td>
<td class="text-center" colspan="8">字节</td>
<td class="text-center" colspan="8">字节</td>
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
<td class="text-center" colspan="16">源端口号（16 位）</td>
<td class="text-center" colspan="16">目标端口号（16 位）</td>
</tr>
<tr>
<td 类 =“text-center”>4/td>
<td class="text-center" colspan="32">序列号（32 位）</td>
</tr>
<tr>
<td class="text-center">8</td>
<td class="text-center" colspan="32">确认号（32 位）</td>
</tr>
<tr>
<td class="text-center">12</td>
<td class="text-center" colspan="4">标头长度 (4)</td>
<td class="text-center" colspan="6">保留 (6)</td>
<td class="text-center" colspan="1">URG</td>
<td class="text-center" colspan="1">ACK</td>
<td class="text-center" colspan="1">PSH</td>
<td class="text-center" colspan="1">RST</td>
<td class="text-center" colspan="1">SYN</td>
<td class="text-center" colspan="1">FIN</td>
<td class="text-center" colspan="16">窗口大小（16 位）</td>
</tr>
<tr>
<td class="text-center">16</td>
<td class="text-center" colspan="16">TCP 校验和（16 位）</td>
<td class="text-center" colspan="16">紧急指针（16位）</td>
</tr>
<tr>
<td class="text-center">20</td>
<td class="text-center" colspan="32">选项（如果有，可变长度，用 0 填充）</td>
</tr>
<tr>
<td class="text-center">24</td>
<td class="text-center" colspan="32">实际数据负载</td>
</tr>
</表>
  
# UDP 标头

UDP 与 TCP 处于同一级别，也是进入操作系统之前的最后封装层之一。服务器通常会侦听特定端口以确保协议正常运行。例如，对于 DHCP 请求，DHCP 服务器将在 UDP 端口 67 和 68 上列出。

<table style="width:100%" border="1pxsolid black">
<tr>
<td colspan="33" class="text-center">UDP 标头（8 字节）</td>
</tr>
<tr>
<td class="text-center" colspan="1">起始字节</td>
<td class="text-center" colspan="8">字节</td>
<td class="text-center" colspan="8">字节</td>
<td class="text-center" colspan="8">字节</td>
<td class="text-center" colspan="8">字节</td>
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
<td class="text-center" colspan="16">源端口号（16 位）</td>
<td class="text-center" colspan="16">目标端口号（16 位）</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="16">长度（16 位）</td>
<td class="text-center" colspan="16">校验和（16 位）</td>
</tr>
</表>
  
# ICMP 标头

ICMP 与 TCP 和 UDP 处于同一级别，但用于通过 ARP 和 ping 进行网络控制。

<table style="width:100%" border="1pxsolid black">
<tr>
<td colspan="33" class="text-center">ICMP 标头（8 字节）</td>
</tr>
<tr>
<td class="text-center" colspan="1">起始字节</td>
<td class="text-center" colspan="8">字节</td>
<td class="text-center" colspan="8">字节</td>
<td class="text-center" colspan="8">字节</td>
<td class="text-center" colspan="8">字节</td>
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
<td class="text-center" colspan="8">类型（8 位）</td>
<td class="text-center" colspan="8">代码（8 位）</td>
<td class="text-center" colspan="16">校验和（16 位）</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="32">其他消息特定信息（32 位）</td>
</tr>
</表>
  
# IGMP 标头

IGMP 与 TCP、UDP 和 ICMP 处于同一级别，但用于多播通信。以下是IGMPv1标头

### IGMP 标头版本 1

<table style="width:100%" border="1pxsolid black">
<tr>
<td colspan="33" class="text-center">IGMP 标头版本 1（8 字节）</td>
</tr>
<tr>
<td class="text-center" colspan="1">起始字节</td>
<td class="text-center" colspan="8">字节</td>
<td class="text-center" colspan="8">字节</td>
<td class="text-center" colspan="8">字节</td>
<td class="text-center" colspan="8">字节</td>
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
<td class="text-center" colspan="4">版本（4 位）</td>
<td class="text-center" colspan="4">类型（4 位）</td>
<td class="text-center" colspan="8">未使用（8 位）</td>
<td class="text-center" colspan="16">校验和（16 位）</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="32">组地址（32 位）</td>
</tr>
</表>
  
### IGMP 标头版本 2

<table style="width:100%" border="1pxsolid black">
<tr>
<td colspan="33" class="text-center">IGMP 标头版本 2（8 字节）</td>
</tr>
<tr>
<td class="text-center" colspan="1">起始字节</td>
<td class="text-center" colspan="8">字节</td>
<td class="text-center" colspan="8">字节</td>
<td class="text-center" colspan="8">字节</td>
<td class="text-center" colspan="8">字节</td>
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
<td class="text-center" colspan="8">类型（8 位）</td>
<td class="text-center" colspan="8">最大响应时间（8 位）</td>
<td class="text-center" colspan="16">校验和（16 位）</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="32">组地址（32 位）</td>
</tr>
</表>
  
# 互联网协议安全 (IPSEC) 标头

IPSEC 是专为 IP 通信而构建的安全协议套件。每个数据包在传输之前都经过身份验证和加密。

### IPSEC 身份验证标头

<table style="width:100%" border="1pxsolid black">
<tr>
<td colspan="33" class="text-center">IPSEC 身份验证标头（12 字节）</td>
</tr>
<tr>
<td class="text-center" colspan="1">起始字节</td>
<td class="text-center" colspan="8">字节</td>
<td class="text-center" colspan="8">字节</td>
<td class="text-center" colspan="8">字节</td>
<td class="text-center" colspan="8">字节</td>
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
<td class="text-center" colspan="8">下一个标头（8 位）</td>
<td class="text-center" colspan="8">有效负载长度（8 位）</td>
<td class="text-center" colspan="16">保留（16 位）</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="32">安全参数索引 (SPI)（32 位）</td>
</tr>
<tr>
<td class="text-center">8</td>
<td class="text-center" colspan="32">序列号（32 位）</td>
</tr>
<tr>
<td class="text-center">16</td>
<td class="text-center" colspan="32">完整性检查值 (ICV)（根据需要为 32 位或更多）</td>
</tr>
</表>
  
### IPSEC ESP 标头

<table style="width:100%" border="1pxsolid black">
<tr>
<td colspan="33" class="text-center">IPSEC 封装安全负载 (ESP) 标头</td>
</tr>
<tr>
<td class="text-center" colspan="1">起始字节</td>
<td class="text-center" colspan="8">字节</td>
<td class="text-center" colspan="8">字节</td>
<td class="text-center" colspan="8">字节</td>
<td class="text-center" colspan="8">字节</td>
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
<td class="text-center" colspan="32">安全参数索引 (SPI)（32 位）</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="32">序列号（32 位）</td>
</tr>
<tr>
<td class="text-center">8</td>
<td class="text-center" colspan="32">有效负载数据（32 位或更多）</td>
</tr>
<tr>
<td class="text-center">...</td>
<td class="text-center" colspan="32">填充（0 - 255 字节）</td>
</tr>
<tr>
<td class="text-center">...</td>
<td class="text-center" colspan="8">填充长度（8字节）</td>
<td class="text-center" colspan="8">下一个标头（8 字节）</td>
<td class="text-center" colspan="16">完整性检查值 (ICV)（4 字节或更多）</td>
</tr>
</表>
  
# 通用路由封装 (GRE) 标头

GRE 是一种封装其他数据的隧道协议。一旦数据被封装，即使隧道可能经过多个路由连接，流量在最终用户看来将是点对点链路。如果不需要加密，那么通过另一种网络（例如公司网络）传输一种类型的网络（例如访客流量）可能很有用。

<table style="width:100%" border="1pxsolid black">
<tr>
<td colspan="33" class="text-center">通用路由封装头（16字节）</td>
</tr>
<tr>
<td class="text-center" colspan="1">起始字节</td>
<td class="text-center" colspan="8">字节</td>
<td class="text-center" colspan="8">字节</td>
<td class="text-center" colspan="8">字节</td>
<td class="text-center" colspan="8">字节</td>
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
<td class="text-center" colspan="1">存在校验和（1 位）</td>
<td class="text-center" colspan="12">保留（12 位）</td>
<td class="text-center" colspan="3">版本号（3 位）</td>
<td class="text-center" colspan="16">协议类​​型（16 位）</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="16">校验和（可选）（16 位）</td>
<td class="text-center" colspan="16">保留（可选）（16 位）</td>
</tr>
</表>
  
### 通用路由封装 (GRE) 标头 - 扩展

2000 年 9 月，IETF 在 RFC [2890](<http://tools.ietf.org/html/rfc2890>) 中添加了 GRE 标头的扩展。

<table style="width:100%" border="1pxsolid black">
<tr>
<td colspan="33" class="text-center">通用路由封装头（32字节）</td>
</tr>
<tr>
<td class="text-center" colspan="1">起始字节</td>
<td class="text-center" colspan="8">字节</td>
<td class="text-center" colspan="8">字节</td>
<td class="text-center" colspan="8">字节</td>
<td class="text-center" colspan="8">字节</td>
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
<td class="text-center" colspan="1">存在校验和（1 位）</td>
<td class="text-center" colspan="1">密钥存在（1 位）</td>
<td class="text-center" colspan="1">存在序列号（1 位）</td>
<td class="text-center" colspan="10">保留（12 位）</td>
<td class="text-center" colspan="3">版本号（3 位）</td>
<td class="text-center" colspan="16">协议类​​型（16 位）</td>
</tr>
<tr>
<td class="text-center">4</td>
<td class="text-center" colspan="16">校验和（可选）（16 位）</td>
<td class="text-center" colspan="16">保留（可选）（16 位）</td>
</tr>
<tr>
<td class="text-center">8</td>
<td class="text-center" colspan="32">密钥（可选）（32 位）</td>
</tr>
<tr>
<td class="text-center">12</td>
<td class="text-center" colspan="32">序列号（可选）（32 位）</td>
</tr>
</表>
  
## OSI 7 层模型

由于本文引用了 OSI 7 层模型，因此将其作为参考应用程序包含在内
---  
推介会
会议
运输
网络
数据链
身体的