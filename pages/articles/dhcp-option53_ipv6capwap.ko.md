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

<h3>상세 구성</h3>
<p>다음 구성은 시스템의 구성을 이미 구성했습니다.</p>
<h4>Cisco IOS 스위치: DHCP 서버</h4>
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
<p>위의 구성은 이미 DHCP 요청에 응답하도록 구성되었습니다.</p>
<h4>Windows 서버 2008 - 2012년: DHCP 서버</h4>
<p>DHCP 관리자</p>
<p>오른쪽 클릭 IPv6</p>
<p>&quot;Set Predefined 선택하기</p>
<p>&quot;Options Class&quot;에서 &quot;DHCP 표준 옵션&quot;을 선택하고 &quot;Add&quot;를 클릭하십시오</p>
<p>&quot;Option Type&quot; 창에서</p>
<ul>
<li>새로운 옵션의 이름을 입력 (즉: capwap-ac-v6)</li>
<li>&quot;IPv6 주소&quot;로 데이터 유형 설정</li>
<li>&quot;52&quot;의 코드를 입력하십시오</li>
<li>클릭 &quot;OK 및 &quot;OK&quot;</li>
</ul>
<p>새로운 옵션을 범위를 할당하려면</p>
<ul>
<li>IPv6 범위 확장</li>
<li>오른쪽 클릭 &quot;Scope Options&quot;</li>
<li>&quot;Configure Options&quot; 선택
<ul>
<li>범위 옵션 창에서</li>
<li>사용 가능한 옵션 목록 - 옵션 선택 &quot;00052 capwap-ac-v6&quot;</li>
<li>&quot;새로운 IPv6 주소&quot;필드에 입력 MGMT IPv6 주소는 1 차, 이차, tertiary 컨트롤러.</li>
<li>자주 묻는 질문</li>
</ul>
</li>
</ul>
<h4>Linux ISC (BIND의 제작자) DHCP 서버</h4>
<p>&quot;dhcpd6.conf 열기</p>
<p>새로운 옵션을 정의</p>
<pre><code class="language-sh">option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
</code></pre>
<p>IPv6 범위에 위치</p>
<pre><code class="language-sh">option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
</code></pre>
<p>DHCPv6 서비스 재시작</p>
<pre><code class="language-sh">service isc-dhcp-server6 restart
</code></pre>
