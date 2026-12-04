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

<h3>详细配置</h3>
<p>请注意,以下配置假设这些系统已经按照供应商部署文件进行配置.</p>
<h4>Cisco IOS 开关: DHCP 服务器</h4>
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
<p>上述配置假设已经配置了一个接口,以响应 DHCP 请求.</p>
<h4>Windows 服务器 2008 - 2012: DHCP 服务器</h4>
<p>打开 DHCP 管理器</p>
<p>右键点击 IPv6</p>
<p>选择“ 设置预定义选项”</p>
<p>从&quot;选项类&quot;中选择&quot;DHCP标准选项&quot;并点击&quot;Add&quot;</p>
<p>在“可选类型”窗口中</p>
<ul>
<li>输入新选项的名称( 即: capwap- ac- v6)</li>
<li>将数据类型设定为“ IPv6 地址 ”</li>
<li>输入52的代码</li>
<li>点击&quot;OK和&quot;</li>
</ul>
<p>将新选项指定为范围</p>
<ul>
<li>扩展 IPv6 范围</li>
<li>右键点击“ 选项”</li>
<li>选择“ 配置选项”
<ul>
<li>在范围选项窗口中</li>
<li>可用选项列表 - 选择“ 00052 capwap- ac-v6”选项</li>
<li>在&quot;新IPv6地址&quot;字段中,输入初级,二级,三级控制器的MGMT IPv6地址.</li>
<li>点击添加</li>
</ul>
</li>
</ul>
<h4>Linux ISC( BIND 的制造商) DHCP 服务器</h4>
<p>打开&quot;dhcpd6.conf&quot;</p>
<p>定义新选项</p>
<pre><code class="language-sh">option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
</code></pre>
<p>定位IPv6范围</p>
<pre><code class="language-sh">option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
</code></pre>
<p>重新启动 DHCPv6 服务</p>
<pre><code class="language-sh">service isc-dhcp-server6 restart
</code></pre>
