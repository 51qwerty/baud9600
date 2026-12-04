<!--
.. title: Frames & Packets
.. slug: frames-and-packetst
.. date: 2025-12-26 15:00:00 UTC
.. tags: networking, calculator, tool
.. category:
.. link:
.. description: Frames & Packets - Networking reference article
.. type: text
-->

<h1>ایتھرنیٹ فریمس</h1>
<p>وائٹ فریمز او ایس آئی 7 آئی کے ڈیٹا لنک کی تہ میں رہتے ہیں۔ وہ جدید آئی پی نیٹ ورک کی بصری نیٹ ورک بلاک ہیں۔ جیسا کہ ایک نظام معلومات پڑھنے سے پہلے موجود ڈیٹا کو جسمانی تار سے ہٹا دیتا ہے وہ پہلی تہہ ہوتی ہے جسے ہٹانے یا خارج کرنے کی ضرورت ہوتی ہے۔.</p>
<h3>ایتھرنیٹ فریم</h3>
<table style="width:100%" border="1px solid black">
    <tr>
        <td class="text-center">8 Bytes</td>
        <td class="text-center">1 Byte</td> 
        <td class="text-center">6 Bytes</td>
        <td class="text-center">6 Bytes</td>
        <td class="text-center">4 Bytes</td>
        <td class="text-center">2 Bytes</td>
        <td class="text-center">9000 Bytes (Jumbo Frames)</td>
        <td class="text-center">4 Bytes</td>
    </tr>
    <tr>
        <td class="text-center">Preamble</td>
        <td class="text-center">SFD (Start Frame Delimeter)</td> 
        <td class="text-center">Destination Address</td>
        <td class="text-center">Source Address</td>
        <td class="text-center">VLAN TAG</td>
        <td class="text-center">Type / Length</td>
        <td class="text-center">DATA</td>
        <td class="text-center">Frame Check Sequence (CRC)</td>
    </tr>
</table>
<hr />
<h1>IPv4 اور IPv6</h1>
<p>او ایس آئی 7 آئی کے نیٹ ورک کی سطح پر دونوں IPv4 اور IPv6 رہتے ہیں۔ وہ مقامی ذیلی ویب سائٹ کے باہر رابطہ کرنے کے لیے نظاموں کا اندراج فراہم کرتے ہیں۔ ایک بار جب کسی نظام نے مائیکروسافٹ فریم سے رابطہ کیا ہے تو وہ آئی پی ایل معلومات کا تجزیہ کرتا ہے۔ IPv4 کو آئی ٹی ایف آر ایف سی 791 کے حصے کے طور پر 1981ء میں بنایا گیا تھا لیکن اس میں پہلی بار نامزد کیا گیا تھا۔<a href="https://www.iana.org/numbers">1983ء۔</a>. تاہم جب انٹرنیٹ میں اضافہ ہوا تو یہ بات سامنے آئی کہ عوامی IPv4 فضاء کو مکمل طور پر کھا لیا جائے جس کی وجہ سے IPv6 کی تخلیق ہوئی۔ IPv4 پتہ کی جگہ سرکاری طور پر منسوخ کر دی گئی تھی۔<a href="https://www.arin.net/resources/request/ipv4_countdown.html">24 ستمبر 2015ء۔.</a>جیسا کہ IPv6 اب وہ سب کچھ ہے جو خریدی جا سکتی ہے۔<a href="https://www.arin.net">آرین</a>جو انٹرنیٹ گنتی کی امریکی رجسٹریشن ہے۔.<a href="https://www.iana.org">آئینہ</a>انٹرنیٹ مووی ڈیٹابیس (IMDb) پر گلوبل آرگنائزر ہے اور دیگر علاقے بھی ہیں۔.</p>
<h3>IPv4 تنصیب کار</h3>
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
<h3>IPv6 ربط</h3>
<table style="width:100%" border="1px solid black">
<tr>
    <td colspan="33" class="text-center">IPv6 Header (128 bits)</td>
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
    <td class="text-center" colspan="8">Traffic Class</td>
    <td class="text-center" colspan="20">Flow Label</td>
</tr>
<tr>
    <td class="text-center">4</td>
    <td class="text-center" colspan="16">Payload Length</td>
    <td class="text-center" colspan="8">Next Header</td>
    <td class="text-center" colspan="8">Hop Limit</td>
</tr>
<tr>
    <td class="text-center">8-20</td>
    <td class="text-center" colspan="32">Source Address</td>
</tr>
<tr>
    <td class="text-center">24 - 36</td>
    <td class="text-center" colspan="32">Destination Address</td>
</tr>
</table>
<h1>ٹی سی پی</h1>
<p>TCP یہ آپریٹنگ سسٹم میں داخل ہونے سے پہلے آخری انچارج میں سے ایک ہے۔ سرور آپریشن کرنے کے لیے پروٹوکول کے لیے مخصوص بندرگاہ کی سماعت کریں گے. مثال کے طور پر ایک غیر مجاز ویب سرور (Noncond web Serves) ٹی سی پی پورٹ 80 پر سنتا ہے۔.</p>
<table style="width:100%" border="1px solid black">
<tr>
    <td colspan="33" class="text-center">TCP Header (60 Bytes)</td>
</tr>
<tr>
    <td class="text-center" colspan="1">Starting Byte</td>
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
    <td class="text-center" colspan="16">Source Port # (16 bits)</td>
    <td class="text-center" colspan="16">Destination Port # (16 bits)</td>
</tr>
<tr>
    <td class="text-center">4/td>
    <td class="text-center" colspan="32">Sequence Number (32 bits)</td>
</tr>
<tr>
    <td class="text-center">8</td>
    <td class="text-center" colspan="32">Acknowledgement Number (32 bits)</td>
</tr>
<tr>
    <td class="text-center">12</td>
    <td class="text-center" colspan="4">Header Length (4)</td>
    <td class="text-center" colspan="6">Reserved (6)</td>
    <td class="text-center" colspan="1">URG</td>
    <td class="text-center" colspan="1">ACK</td>
    <td class="text-center" colspan="1">PSH</td>
    <td class="text-center" colspan="1">RST</td>
    <td class="text-center" colspan="1">SYN</td>
    <td class="text-center" colspan="1">FIN</td>
    <td class="text-center" colspan="16">Window Size (16 bits)</td>
</tr>
<tr>
    <td class="text-center">16</td>
    <td class="text-center" colspan="16">TCP Checksum (16 bits)</td>
    <td class="text-center" colspan="16">Urgent Pointer (16 bit)</td>
</tr>
<tr>
    <td class="text-center">20</td>
    <td class="text-center" colspan="32">Options (if any, variable length, padded with 0's)</td>
</tr>
<tr>
    <td class="text-center">24</td>
    <td class="text-center" colspan="32">Actual Data Payload</td>
</tr>
</table>
<h1>طےشدہ</h1>
<p>یو ڈی پی ایک ہی سطح پر ہے جیسا کہ ٹی سی پی میں ہوتا ہے کہ اس کا ایک حصہ بھی آپریٹنگ سسٹم میں داخل ہونے سے پہلے فائنل انورٹر میں سے ایک ہے۔ سرور آپریشن کرنے کے لیے پروٹوکول کے لیے مخصوص بندرگاہ کی سماعت کریں گے. مثال کے طور پر ایک پی ایچ ڈی سرور یو ڈی پی پورٹ 67 اور 68 پر DHCP درخواست کے لیے درج کرے گا.</p>
<table style="width:100%" border="1px solid black">
<tr>
    <td colspan="33" class="text-center">UDP Header (8 Bytes)</td>
</tr>
<tr>
    <td class="text-center" colspan="1">Starting Byte</td>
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
    <td class="text-center" colspan="16">Source Port # (16 bits)</td>
    <td class="text-center" colspan="16">Destination Port # (16 bits)</td>
</tr>
<tr>
    <td class="text-center">4</td>
    <td class="text-center" colspan="16">Length (16 bits)</td>
    <td class="text-center" colspan="16">Checksum (16 bits)</td>
</tr>
</table>
<h1>آئی سی پی ایم</h1>
<p>آئی سی ایم پی ایک ہی سطح پر TCP اور UCDP ہے لیکن آر پی اور پی کے ساتھ نیٹ ورک کنٹرول کے لیے استعمال کیا جاتا ہے۔.</p>
<table style="width:100%" border="1px solid black">
<tr>
    <td colspan="33" class="text-center">ICMP Header (8 Bytes)</td>
</tr>
<tr>
    <td class="text-center" colspan="1">Starting Byte</td>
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
    <td class="text-center" colspan="8">Type (8 bits)</td>
    <td class="text-center" colspan="8">Code (8 bits)</td>
    <td class="text-center" colspan="16">Checksum (16 bits)</td>
</tr>
<tr>
    <td class="text-center">4</td>
    <td class="text-center" colspan="32">Other Message Specific Information (32 bits)</td>
</tr>
</table>
<h1>طےشدہ</h1>
<p>آئی ایس پی ایک ہی سطح پر TCP اور UCDP اور ICMP کے طور پر موجود ہے لیکن اکثر کاسٹ مواصلات کے لیے استعمال کیا جاتا ہے۔ ذیل میں IGPv1 ہیڈ کوارٹر ہے۔</p>
<h3>پہلا نسخہ</h3>
<table style="width:100%" border="1px solid black">
<tr>
    <td colspan="33" class="text-center">IGMP Header Version1 (8 Bytes)</td>
</tr>
<tr>
    <td class="text-center" colspan="1">Starting Byte</td>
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
    <td class="text-center" colspan="4">Version (4 bits)</td>
    <td class="text-center" colspan="4">Type (4 bits)</td>
    <td class="text-center" colspan="8">Unused (8 bits)</td>
    <td class="text-center" colspan="16">Checksum (16 bits)</td>
</tr>
<tr>
    <td class="text-center">4</td>
    <td class="text-center" colspan="32">Group Address (32 bits)</td>
</tr>
</table>
<h3>آئی ڈی نمبر 2</h3>
<table style="width:100%" border="1px solid black">
<tr>
    <td colspan="33" class="text-center">IGMP Header Version2 (8 Bytes)</td>
</tr>
<tr>
    <td class="text-center" colspan="1">Starting Byte</td>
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
    <td class="text-center" colspan="8">Type (8 bits)</td>
    <td class="text-center" colspan="8">Max Response Time (8 bits)</td>
    <td class="text-center" colspan="16">Checksum (16 bits)</td>
</tr>
<tr>
    <td class="text-center">4</td>
    <td class="text-center" colspan="32">Group Address (32 bits)</td>
</tr>
</table>
<h1>انٹرنیٹ پروٹوکول سیکورٹی (IPSEC)</h1>
<p>آئی پی ایس ایف سی آئی پی ایل ایک سیکورٹی پروٹوکول سوٹ ہے جو آئی پی ایل رابطے کے لیے بنایا گیا ہے۔ نقل‌مکانی کرنے سے پہلے ہر پکوان ایک غیرقانونی اور مُضر ہوتا ہے ۔.</p>
<h3>وائیرڈ کوڈ درکار ہے</h3>
<table style="width:100%" border="1px solid black">
<tr>
    <td colspan="33" class="text-center">IPSEC Authentication Header(12 Bytes)</td>
</tr>
<tr>
    <td class="text-center" colspan="1">Starting Byte</td>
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
    <td class="text-center" colspan="8">Next Header (8 bits)</td>
    <td class="text-center" colspan="8">Payload Length (8 bits)</td>
    <td class="text-center" colspan="16">Reserved (16 bits)</td>
</tr>
<tr>
    <td class="text-center">4</td>
    <td class="text-center" colspan="32">Security Parameters Index (SPI) (32 bits)</td>
</tr>
<tr>
    <td class="text-center">8</td>
    <td class="text-center" colspan="32">Sequence Number (32 bits)</td>
</tr>
<tr>
    <td class="text-center">16</td>
    <td class="text-center" colspan="32">Integrity Check Value (ICV) (32 bits or more as required)</td>
</tr>
</table>
<h3>مَیں نے دیکھا</h3>
<table style="width:100%" border="1px solid black">
<tr>
    <td colspan="33" class="text-center">IPSEC Encapsulating Security Payload (ESP) Header</td>
</tr>
<tr>
    <td class="text-center" colspan="1">Starting Byte</td>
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
    <td class="text-center" colspan="32">Security Parameter Index (SPI) (32 bits)</td>
</tr>
<tr>
    <td class="text-center">4</td>
    <td class="text-center" colspan="32">Sequence Number (32 bits)</td>
</tr>
<tr>
    <td class="text-center">8</td>
    <td class="text-center" colspan="32">Payload Data (32 bits or more)</td>
</tr>
<tr>
    <td class="text-center">...</td>
    <td class="text-center" colspan="32">Padding (0 - 255 Bytes)</td>
</tr>
<tr>
    <td class="text-center">...</td>
    <td class="text-center" colspan="8">Padding Length (8 Bytes)</td>
    <td class="text-center" colspan="8">Next Header (8 Bytes)</td>
    <td class="text-center" colspan="16">Integrity Check Value (ICV) (4 bytes or more)</td>
</tr>
</table>
<h1>جینیریکل روٹنگ انکاپسول (GRE)</h1>
<p>GRE ایک سرنگنگ پروٹوکول ہے جو دوسرے ڈیٹا کو اپلوڈ کرتا ہے۔ ایک بار جب یہ ڈیٹا ٹریفک سے وابستہ ہو جائے گا تو آخر کار صارف کو ایک نقطہ نظر دکھائی دے گا کہ اگرچہ سرنگ کے میدانوں میں کئی شکست خوردہ تعلقات ہو سکتے ہیں۔ مہمان ٹرافی، کسی دوسرے نیٹ ورک جیسے کہ کارپوریٹ نیٹ ورک کو منتقل کرنے کے لیے یہ مفید ہو سکتا ہے، اگر اتصال درکار نہ ہو تو.</p>
<table style="width:100%" border="1px solid black">
    <tr>
        <td colspan="33" class="text-center">Generic Routing Encapsulation Header(16 Bytes)</td>
    </tr>
    <tr>
        <td class="text-center" colspan="1">Starting Byte</td>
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
        <td class="text-center" colspan="1">Checksum Present (1 bits)</td>
        <td class="text-center" colspan="12">Reserved (12 bits)</td>
        <td class="text-center" colspan="3">Version Number (3 bits)</td>
        <td class="text-center" colspan="16">Protocol Type (16 bits)</td>
    </tr>
    <tr>
        <td class="text-center">4</td>
        <td class="text-center" colspan="16">Checksum (optional) (16 bits)</td>
        <td class="text-center" colspan="16">Reserved (optional) (16 bits)</td>
    </tr>
</table>
<h3>Generic Rooking Encasulation (GRE) Esport -</h3>
<p>ستمبر ۲۰۰۰ میں آر ایف سی میں آئی ٹی ایف<a href="http://tools.ietf.org/html/rfc2890">2890</a>گرے سر میں توسیع.</p>
<table style="width:100%" border="1px solid black">
    <tr>
        <td colspan="33" class="text-center">Generic Routing Encapsulation Header(32 Bytes)</td>
    </tr>
    <tr>
        <td class="text-center" colspan="1">Starting Byte</td>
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
        <td class="text-center" colspan="1">Checksum Present (1 bits)</td>
        <td class="text-center" colspan="1">Key Present (1 bits)</td>
        <td class="text-center" colspan="1">Sequence Number Present (1 bits)</td>
        <td class="text-center" colspan="10">Reserved (12 bits)</td>
        <td class="text-center" colspan="3">Version Number (3 bits)</td>
        <td class="text-center" colspan="16">Protocol Type (16 bits)</td>
    </tr>
    <tr>
        <td class="text-center">4</td>
        <td class="text-center" colspan="16">Checksum (optional) (16 bits)</td>
        <td class="text-center" colspan="16">Reserved (optional) (16 bits)</td>
    </tr>
    <tr>
        <td class="text-center">8</td>
        <td class="text-center" colspan="32">Key (optional) (32 bits)</td>
    </tr>
    <tr>
        <td class="text-center">12</td>
        <td class="text-center" colspan="32">Sequence Number (optional) (32 bits)</td>
    </tr>
</table>
<h2>عالمی اُفق</h2>
<h2>جیسا کہ اس مضمون میں OSI 7 Conferal ماڈل کو اتھارٹی اطلاق کے طور پر شامل کیا گیا ہے۔</h2>
<p>جگہ<br />
غیر متصل<br />
ٹرانسپورٹ<br />
نیٹ ورک<br />
ڈیٹا لنک<br />
جسمانی</p>
