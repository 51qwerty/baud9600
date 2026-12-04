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

<p>RFC 791은 1981년 DARPA(Defense Advanced Research Projects Agency)에서 Southern California의 정보 과학 연구소 대학에 의해 작성되었습니다. 문서는 3개의 단면도, 소개, 개요 및 명세로 부서집니다. 소개 및 개요는 매우 좋은 정보가 있지만이 요약은 사양에 중점을두고 있지만 개요에서 afew 섹션을 강조합니다.</p>
<h4>기타 제품</h4>
<p>이 사이트에서 프레임 및 패킷 기사에서 본 것처럼 IP 헤더는 다음과 같습니다</p>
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
<h4>Header 세부사항</h4>
<p>Datagram을 볼 수 있듯이 여러 요소가 포함되어 있습니다. 각 성분을 위한 기능은:</p>
<ul>
<li>버전 - RFC 791 특히 버전 4를 참조</li>
<li>Internet Header length (IHL) - 데이터가 시작될 때 수신 시스템의 길이를 입력합니다</li>
<li>서비스 유형 (TOS) - 이 8 비트 값은 서비스의 품질에 사용됩니다.
<ul>
<li>조금 0-2는 임신을 위해 입니다
<ul>
<li>000 - 루틴</li>
<li>001 - 우선 순위</li>
<li>010 - 즉시</li>
<li>011 - 플래시</li>
<li>100 - 플래시 오버라이드</li>
<li>101 - 바이러스 / ECP</li>
<li>110 - Internetwork 통제</li>
<li>111 - 네트워크 제어</li>
</ul>
</li>
<li>비트 3 정상 지연에 대 한 이다 (0) 또는 낮은 지연 (1)</li>
<li>비트 4 정상적인 처리량 (0) 또는 높은 처리량 (1)에 대 한</li>
<li>조금 5는 정상적인 신뢰성 (0) 또는 높은 신뢰성 (1)를 위해 입니다</li>
<li>RFC 791은 비트 6 및 7을 기록했을 때 미래 사용에 대한 예비</li>
</ul>
</li>
<li>총 길이 - 65535 octets까지 바이트의 데이터그램의 총 길이입니다. 그러나 시스템은 최소 567 octets를 수용 할 수 있어야합니다.</li>
<li>ID - 재 조립 파편 데이터그램에 사용</li>
<li>Flags - datagram 파편 사용
<ul>
<li>비트 0은 예약하고 0이어야한다</li>
<li>bit 1 if set to 0 데이터그램을 fragemented 할 수 있습니다. 1로 설정하면 datagram을 파편할 수 없습니다</li>
<li>비트 2 만약 설정 0 마지막 fragement 표시. 1 개 이상의 파편을 설정하면</li>
</ul>
</li>
<li>Fragment offset - 파편 할 수있는 datagram fragementation을 수행하는 시스템을 알려줍니다</li>
<li>실시간 - 긴 데이터그램이 네트워크에 지속될 수 있는지 나타냅니다. 0에 도달하면 datagram가 discarded되어야 합니다</li>
<li>Protocol - datagram에 사용되는 다음 수준의 프로토콜을 나타냅니다</li>
<li>Header Checksum - 네트워크를 통해 각 지점에서 데이터그램을 검증합니다</li>
<li>소스 주소 - 32 비트</li>
<li>대상 주소 - 32 비트</li>
<li>옵션 - 할 수 있거나 적용 할 수없는 IPv4 옵션이 많이 있습니다. 자세한 내용은 전체 RFC 특히 페이지를 읽으십시오 15 - 22</li>
<li>헤더의 끝에서 데이터그램은 32 비트 경계에 종료 될 때까지 0's로 패딩됩니다</li>
</ul>
<h4>RFC 요약</h4>
<p>모든 RFC의이 RFC는 모든 당사자가 다양한 시스템의 데이터그램과 상호 작용할 수 있는 IP 데이터그램을 구현하는 모든 Indivdual을 요구합니다. 섹션 3에서 IPv4 주소 스키마는 위에서 요약 된 기능으로 길이에 논의됩니다. IPv4와 관련하여이 RFC는 Class A, B 및 C 네트워크 크기를 정의합니다. Class A는 네트워크 및 24 비트에 대한 7 비트를 할당합니다. Class B는 네트워크 및 16 비트를 할당합니다. Class C는 네트워크 및 8 비트에 대한 21 비트를 할당합니다. datagram 파편 및 재 조립의 특정 함수는 RFC 내의 큰 세부 사항에서 논의됩니다. 일부 옵션을 지정하거나 패킷이 파편 될 때 포함 될 수 없습니다.</p>
<p>IP Datagram을 구현하는 이전 통계에 대한 백업을 참조하십시오. RFC는 구성 요소에 대한 위층 프로토콜에 제시해야 할 일뿐만 아니라 시스템간에 쉽게 통신 및 구성을 촉진하는 방법에 대한 예제를 제공합니다. 이 elemenets는 datagram를 구성하는 데 사용되는 동일한 요소입니다.</p>
