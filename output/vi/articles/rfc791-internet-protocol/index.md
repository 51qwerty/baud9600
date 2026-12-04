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

<p>RFC 791 được viết vào năm 1981 cho dự án Nghiên cứu Cấp cao DARPA (Defense Research Office) của Viện Khoa học Thông tin ở Nam California. Tài liệu này được chia thành ba phần, giới thiệu, giám sát và cụ thể. Mặc dù phần giới thiệu và Overview có những thông tin rất tốt về bản tóm tắt này sẽ tập trung vào các chi tiết đặc trưng nhưng sẽ làm nổi bật các phần bổ sung từ tổng quát.</p>
<h4>Đầu trang</h4>
<p>Như được thấy trong bài báo về các khung và Packets trên trang web này, tiêu đề IP trông giống như:</p>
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
<h4>Chi tiết đầu trang</h4>
<p>Như bạn có thể thấy, các cột dữ liệu chứa nhiều yếu tố. Các chức năng cho mỗi yếu tố là:</p>
<ul>
<li>Phiên bản - RFC 791 đặc biệt đề cập đến phiên bản 4</li>
<li>Chiều dài đầu trang Mạng (IHL) - Thông báo hệ thống tạo lại chiều dài của đầu trang và khi dữ liệu bắt đầu</li>
<li>Kiểu dịch vụ (TOS) - Giá trị 8 bit này được dùng cho chất lượng dịch vụ.
<ul>
<li>0-2 là tiền đề
<ul>
<li>000 - Routine</li>
<li>001 - Ưu tiênStencils</li>
<li>010 - ngay lập tức</li>
<li>011 - Flash</li>
<li>100 - Ghi đè</li>
<li>101 - CRIT/ECP</li>
<li>110 - Điều khiển làm việc trên mạng</li>
<li>111 - Điều khiển mạngStencils</li>
</ul>
</li>
<li>bit 3 là cho sự trễ chuẩn (0) hoặc chậm trễ thấp (1)</li>
<li>bit 4 là cho đầu thông thường (0) hoặc cao thông qua (1)</li>
<li>bit 5 là cho sự đáng tin cậy chuẩn ( 1) hoặc cao đáng tin cậy (1)</li>
<li>Khi RFC 791 được viết bit 6 và 7 nơi dự trữ cho sử dụng trong tương lai</li>
</ul>
</li>
<li>Tổng chiều dài Là tổng chiều dài của các dòng dữ liệu theo byte lên đến 65535 quãng tám. Tuy nhiên, một hệ thống phải chấp nhận tối thiểu 567 quãng tám.</li>
<li>Nhận diện - dùng trong phân đoạn phân mảnh</li>
<li>Cờ - được dùng với phân mảnh chữ số dữ liệu
<ul>
<li>bit 0 là dành riêng và phải là 0</li>
<li>1 bit nếu thiết lập 0 cho phép một số điện thoại dữ liệu để được frageed. Nếu thiết lập thành 1 cột dữ liệu, không thể phân chia</li>
<li>bit 2 nếu đặt đến 0 chỉ ra sự hỗn loạn cuối cùng. Nếu thiết lập thành 1 mảnh nữa đang đến</li>
</ul>
</li>
<li>Hiệu số mảnh - Nói hệ thống thực hiện rối loạn sóng dữ liệu nơi nó có thể phân mảnh</li>
<li>Thời gian để trực tiếp nhận dạng thời gian mà máy điện toán có thể kéo dài bao lâu trên mạng. Nếu nó đạt 0</li>
<li>Giao thức - Chỉ ra giao thức cấp tiếp theo được dùng trong mạng dữ liệu</li>
<li>Bộ kiểm tra đầu - Kiểm tra mỗi điểm qua mạng</li>
<li>Địa chỉ nguồn - 32 bit</li>
<li>Địa chỉ - 32 bit</li>
<li>Tùy chọn Có rất nhiều lựa chọn IPv4 có thể được áp dụng hoặc không. Muốn biết thêm chi tiết, xin đọc cụ thể trang 15 - 22</li>
<li>Ở cuối của đầu trang các điện thoại dữ liệu là paped với 0 cho đến khi nó kết thúc trên một ràng buộc 32 bit</li>
</ul>
<h4>Tóm tắt RFC</h4>
<p>Như với tất cả RFC này của RFC yêu cầu bất kỳ bất kỳ ẩn ý nào mà thực hiện các IPgram thẳng hàng với tiêu chuẩn để bất kỳ bên nào có thể tương tác với các trò chơi điện tử trên các hệ thống đa dạng. Trong mục 3, các chức năng được tóm tắt ở trên được thảo luận một cách lâu dài. Trong mối quan hệ với IPv4 này RFC định nghĩa lớp A, B, và C kích thước mạng lưới. Lớp A phân phát 7 bit cho mạng lưới và 24 bit cho chủ thể. Lớp B phân phát 14 bit cho mạng lưới và 16 bit cho chủ thể. Lớp C phân phát 21 bit cho mạng lưới và 8 bit cho chủ thể. Ngoài việc giải quyết các kế hoạch cụ thể của phân mảnh dữ liệu và lắp ráp lại được thảo luận chi tiết trong RFC. Chỉ định rằng một số tùy chọn có thể hoặc không bao gồm cả khi một gói được chia ra.</p>
<p>Từ chối trở lại một thống kê trước về việc thực hiện IP Datagram RFC cũng cung cấp ví dụ về những gì nên được trình bày cho các giao thức lớp trên để cấu hình yếu tố để hỗ trợ một giao tiếp dễ dàng hơn và cấu hình giữa các hệ thống. Những elemenets này là cùng những yếu tố được sử dụng để xây dựng các cột dữ liệu.</p>
