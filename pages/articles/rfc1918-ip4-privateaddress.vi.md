<!--
.. title: RFC 1918 - IPv4 Private Address - Summary
.. slug: rfc1918-ip4-privateaddress
.. date: 2025-12-26 15:00:00 UTC
.. tags: networking, IETF, RFC, article
.. category:
.. link:
.. description: RFC 1918 IPv4 Private Address - Summary - IETF RFC Summary
.. type: text
-->

<p>RFC 1918 được viết vào năm 1996 và phân phát vài địa chỉ để sử dụng trên mạng Internet cá nhân. Tài liệu này được viết khi nó trở thành evidant rằng không gian địa chỉ IPv4 bị giới hạn và cuối cùng sẽ bị tiêu thụ. Bằng cách tổng hợp không gian địa chỉ để sử dụng trước công chúng và sử dụng các quy tắc NT, cả tổ chức gồm hàng ngàn hệ thống máy vi tính có thể tái sử dụng sau một địa chỉ công cộng. Trước đó, RFC này thường được các tổ chức mua những khối lớn không gian địa chỉ để sử dụng riêng. Trong một số trường hợp, những hệ thống này có thể không bao giờ giao tiếp với Internet rộng hơn. Một số ví dụ về định vị được biết đến là Công ty điện tử chung sở hữu 3.0.0.0.8, IBM sở hữu 9.0.0.0.8, và Hewlett-Packert Company sở hữu 15.0.0.0 và 16.0.0.0.8. Để thêm chi tiết về địa chỉ công cộng, thăm<a href="http://www.iana.org/">IANA</a>. RFC này chứa ba đoạn văn của hệ thống máy tính, định vị không gian tư nhân, những ưu điểm để sử dụng không gian địa chỉ cá nhân cũng như một số xem xét hoạt động.</p>
<h4>Comment</h4>
<p>RFC gọi 3 cuộc hội thảo cụ thể của chủ thể trong một doanh nghiệp. Họ là:</p>
<ul>
<li>Các chủ thể trong tổ chức sẽ không giao tiếp với bên ngoài tổ chức</li>
<li>Máy trong tổ chức cần thiết quyền truy cập giới hạn đến hệ thống bên ngoài</li>
<li>Máy chủ cần kết nối mạng bên ngoài tổ chức.</li>
</ul>
<p>Nhóm thứ nhất và nhóm thứ hai được coi là hệ thống &quot; độc lập&quot; ở nhóm thứ ba được coi là &quot;công cộng&quot;. Các hệ thống lý do được nhóm lại thành ba catagories là nó giúp tạo điều kiện cho việc sử dụng địa chỉ trong một tổ chức và là một khuôn khổ để sử dụng không gian địa chỉ công cộng so với không gian riêng.</p>
<h4>Phạm vi địa chỉ riêng</h4>
<p>IA dành cho 10.0.0.0.8, 17.16.0.0.12, và 192.16.0.16 như các khu nhà riêng. Trước khi lớp học Interdomain Routing 10/8 là một hạng A. 17.16/12 là một tập hợp 16 mạng lưới đa dạng, và 192.16/16 là một nhóm mạng lưới hạng C. Vì địa chỉ này đã dành riêng cho các tổ chức dùng riêng, không cần phải tương tác với IANA khi dùng không gian địa chỉ. Một lưu ý quan trọng khác là tất cả các không gian địa chỉ riêng không phải là có thể sử dụng trên internet công cộng.</p>
<h4>Lợi thế và lợi thế</h4>
<p>Lợi thế</p>
<ol>
<li>địa chỉ cá nhân sử dụng không gian riêng sẽ giảm tiêu thụ địa chỉ công cộng</li>
<li>Enterprises có tự do sử dụng một số lớn không gian địa chỉ tư nhân mà không tương tác với IANA</li>
<li>Enterprises có thể sử dụng không gian không thuộc về họ trên một hệ thống mà ban đầu không cần truy cập internet công khai. Sau đó hệ thống đó đến internet công cộng mà kết quả là không thể tiếp cận và không thể đi đến các hệ thống khác nhau.</li>
</ol>
<p>Lợi thế</p>
<ol>
<li>Một công ty nên sử dụng tất cả các bài diễn văn công cộng hoặc tất cả các bài diễn văn cá nhân hoặc định tuyến nội bộ có thể là một vấn đề.</li>
<li>Khi một doanh nghiệp di chuyển về phía giải quyết tư nhân có là một chi phí liên quan đến việc tái lập lại tất cả các chủ thể và tái cấu hình ứng dụng</li>
<li>Khi các công ty hợp nhất một hoặc tất cả các mạng lưới sẽ cần được đánh số lại, tuy nhiên DHCP có thể giúp giảm chi phí số lượng hệ thống phụ thuộc vào việc sử dụng chúng.</li>
</ol>
<h4>Xem xét các hoạt động</h4>
<p>Khi làm việc với không gian địa chỉ cá nhân có một số xem xét được cung cấp trong RFC này liên quan đến thiết kế mạng và thao tác. Ví dụ, khi thiết kế một không gian riêng tư mạng có thể được thiết kế đầu tiên sau đó nơi truy cập internet công cộng được yêu cầu để có thể thiết kế để hỗ trợ doanh nghiệp mở rộng. Ngoài ra, khi tương tác với internet ở mức độ quan trọng để nhớ đặt một bộ lọc tuyến đường trên tuyến đường doanh nghiệp để ngăn không cho người ta thêm địa chỉ riêng vào bảng tuyến và đưa vào internet. Tương tự như vậy khi hai tổ chức cần phải giao tiếp họ có thể phối hợp không gian riêng của họ sử dụng để họ có thể giao tiếp mà không cần qua internet công cộng nhưng thay vào đó được kết nối trực tiếp. Sự cân nhắc cuối cùng liên quan đến việc làm thế nào các dịch vụ DNS có thể trở nên an toàn vì họ không cần liên lạc với các máy chủ DNS bên ngoài ngăn cản người dùng trên internet công cộng truy cập các nguồn tài nguyên kinh doanh.</p>
