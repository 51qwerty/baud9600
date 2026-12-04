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

<p>RFC 791 در سال 1981 برای DARPA (اداره پروژه های تحقیقاتی پیشرفته) توسط دانشگاه علوم اطلاعات کالیفرنیای جنوبی نوشته شده است. این سند به سه بخش، مقدمه، بررسی و مشخصات تقسیم می شود. اگرچه مقدمه و بررسی اطلاعات بسیار خوبی دارند، این خلاصه بر مشخصات تمرکز می کند اما بخش های afew را از مرور کلی برجسته می کند.</p>
<h4>Header</h4>
<p>همانطور که در مقاله فریم ها و بسته ها در این سایت دیده می شود، هدر IP به نظر می رسد:</p>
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
<h4>جزئیات Header</h4>
<p>همانطور که می توانید ببینید، Datagram شامل چندین عنصر است. عملکرد هر عنصر:</p>
<ul>
<li>نسخه RFC 791 به طور خاص به نسخه 4 اشاره دارد</li>
<li>طول سرسر اینترنت (IHL) - سیستم های بازیابی طول هدر و زمانی که داده ها شروع می شود</li>
<li>نوع خدمات (TOS) - این مقدار 8 بیتی برای کیفیت خدمات استفاده می شود.
<ul>
<li>0-2 مخفف Precedence
<ul>
<li>000 - Routine</li>
<li>001 - اولویت</li>
<li>010 فوری -</li>
<li>011 - Flash</li>
<li>100 - فلش Override</li>
<li>101 - CRITIC/ECP</li>
<li>110 - کنترل اینترنت</li>
<li>۱۱- کنترل شبکه</li>
</ul>
</li>
<li>کمی 3 برای تاخیر طبیعی (0) یا تاخیر پایین (1)</li>
<li>کمی 4 برای خروجی طبیعی (0) یا High Byput (1)</li>
<li>کمی 5 برای قابلیت اطمینان طبیعی (0) یا قابلیت اطمینان بالا (1)</li>
<li>هنگامی که RFC 791 نوشته شد، حدود 6 و 7 که در آن ذخیره شده برای استفاده در آینده</li>
</ul>
</li>
<li>مجموع طول - آیا کل طول Datagram در بایت ها تا 6535 octets است. با این حال، یک سیستم باید بتواند حداقل 567 octets را بپذیرد.</li>
<li>شناسایی - استفاده در re-assembling داده های تقسیم شده</li>
<li>پرچم ها - استفاده شده با قطعه داده
<ul>
<li>0 کمی رزرو شده و باید 0</li>
<li>کمی 1 اگر تنظیم به 0 اجازه می دهد تا یک Datagram به حاشیه رانده شود. اگر تا 1 تنظیم شده باشد، نمی تواند تقسیم شود</li>
<li>2 اگر تنظیم به 0 نشان دهنده آخرین حاشیه است. اگر به 1 قطعه دیگر برسد</li>
</ul>
</li>
<li>بخش قطعه – افست به سیستم هایی که حاشیه داده را اجرا می کنند، می گوید که در آن می تواند تقسیم شود</li>
<li>زمان برای زنده ماندن – مشخص کرد که چه مدت می تواند در شبکه باقی بماند. اگر آن را به 0 صفحه داده باید دور انداخته شود</li>
<li>پروتکل - پروتکل سطح بعدی مورد استفاده در Datagram</li>
<li>Header Checksum - اعتبار داده ها را در هر نقطه از طریق شبکه</li>
<li>آدرس منبع - 32 بیت</li>
<li>آدرس مقصد - 32 بیت</li>
<li>گزینه ها - بسیاری از گزینه های IPv4 وجود دارد که ممکن است یا ممکن است اعمال نشود. برای جزئیات اضافی لطفاً تمام RFC را به طور خاص صفحه 15 - 22 بخوانید</li>
<li>در پایان هدر، نمودار داده ها با 0 به پایان می رسد تا زمانی که آن را در 32 کمی محدود به پایان می رسد</li>
</ul>
<h4>RFC خلاصه</h4>
<p>همانطور که با تمام RFC این RFC نیاز دارد که هر گونه indivdual که IPdatagram را پیاده سازی می کند، با استاندارد سازگار است، به طوری که هر حزب ممکن است با داده های سیستم های مختلف ارتباط برقرار کند. در بخش 3، طرح آدرس IPv4 به طور طولانی مورد بحث قرار می گیرد زیرا توابع خلاصه شده در بالا هستند. در ارتباط با IPv4 این RFC کلاس A، B و اندازه شبکه C را تعریف می کند. کلاس A 7 بیت را برای شبکه و 24 بیت برای میزبان اختصاص می دهد. کلاس B 14 بیت را برای شبکه و 16 بیت برای میزبان اختصاص می دهد. کلاس C 21 بیت را برای شبکه و 8 بیت برای میزبان اختصاص می دهد. علاوه بر پرداختن به طرح ها، توابع خاص تقسیم بندی داده ها و جمع آوری مجدد در جزئیات عالی در RFC مورد بحث قرار می گیرد. مشخص کنید که برخی از گزینه ها ممکن است یا ممکن است زمانی که یک بسته تقسیم می شود، گنجانده نشود.</p>
<p>ارجاع به یک ارزیابی قبلی در مورد پیاده سازی IP Datagram RFC همچنین مثال هایی در مورد آنچه که باید به پروتکل های لایه بالا برای عناصر پیکربندی ارائه شود ارائه می دهد تا ارتباط و پیکربندی آسان تر بین سیستم ها را تقویت کند. این elemenets همان عناصری هستند که برای ساخت Datagram استفاده می شوند.</p>
