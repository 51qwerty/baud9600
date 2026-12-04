

<!--
.. العنوان: الإطارات والحزم
.. سبيكة: الإطارات والحزم
.. التاريخ: 26-12-2025 15:00:00 بالتوقيت العالمي
.. العلامات: الشبكات، آلة حاسبة، أداة
.. فئة:
.. وصلة:
.. الوصف: الإطارات والحزم - مقال مرجعي للشبكات
.. النوع: نص
-->

# إطارات إيثرنت

توجد إطارات Ethernet في طبقة Data Link لنموذج OSI 7 Layer.  إنها كتلة الشبكة الأساسية لشبكات IP الحديثة.  عندما يقوم النظام بسحب البيانات من السلك المادي، فإن إطار Ethernet هو الطبقة الأولى التي يجب إزالتها أو فك تغليفها قبل قراءة المعلومات.

### إطار إيثرنت

<نمط الجدول = "العرض: 100٪" الحدود = "1 بكسل أسود خالص">
<تر>
<td class="text-center">8 بايت</td>
<td class="text-center">1 بايت</td>
<td class="text-center">6 بايت</td>
<td class="text-center">6 بايت</td>
<td class="text-center">4 بايت</td>
<td class="text-center">2 بايت</td>
<td class="text-center">9000 بايت (إطارات ضخمة)</td>
<td class="text-center">4 بايت</td>
</tr>
<تر>
<td class="text-center">الديباجة</td>
<td class="text-center">SFD (محدد إطار البداية)</td>
<td class="text-center">عنوان الوجهة</td>
<td class="text-center">عنوان المصدر</td>
<td class="text-center">علامة VLAN</td>
<td class="text-center">النوع / الطول</td>
<td class="text-center">البيانات</td>
<td class="text-center">تسلسل فحص الإطار (CRC)</td>
</tr>
</الجدول>



---

# IPv4 و IPv6

يوجد كل من IPv4 وIPv6 في طبقة الشبكة لنموذج OSI 7 Layer. أنها توفر العنونة للأنظمة للاتصال خارج الشبكة الفرعية المحلية. بمجرد قيام النظام بإلغاء تغليف إطار Ethernet، يقوم النظام بتقييم معلومات IP المقدمة. تم إنشاء IPv4 في عام 1981 كجزء من IETF RFC 791 ولكن تم نشره لأول مرة في [1983](<https://www.iana.org/numbers>). ومع ذلك، مع نمو الإنترنت، أصبح من الواضح أن مساحة IPv4 العامة سيتم استهلاكها بالكامل مما دفع إلى إنشاء IPv6. تم استنفاد مساحة عنوان IPv4 رسميًا في [24 سبتمبر 2015.](<https://www.arin.net/resources/request/ipv4_countdown.html>) وبالتالي فإن IPv6 هو الآن كل ما يمكن شراؤه من [ARIN](<https://www.arin.net>) وهو السجل الأمريكي لأرقام الإنترنت. [IANA](<https://www.iana.org>) هي المنظم العالمي لمساحة عنوان الإنترنت وهناك مناطق أخرى.


### رأس IPv4

<نمط الجدول = "العرض: 100٪" الحدود = "1 بكسل أسود خالص">
<تر>
<td colspan="33" class="text-center">رأس IPv4 (32 بت)</td>
</tr>
<tr><td class="text-center" colspan="1">بايت البداية</td>
<td class="text-center" colspan="8">بايت</td>
<td class="text-center" colspan="8">بايت</td>
<td class="text-center" colspan="8">بايت</td>
<td class="text-center" colspan="8">بايت</td>
</tr>
<تر>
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
<تر>
<td class="text-center">0</td>
<td class="text-center" colspan="4">الإصدار</td>
<td class="text-center" colspan="4">القانون الدولي الإنساني (رأس لين)</td>
<td class="text-center" colspan="8">نوع الخادم (TOS)</td>
<td class="text-center" colspan="16">الطول الإجمالي</td>
</tr>
<تر>
<td class="text-center">4</td>
<td class="text-center" colspan="16">التعريف</td>
<td class="text-center" colspan="3">علامة IP</td>
<td class="text-center" colspan="13">إزاحة الجزء</td>
</tr>
<تر>
<td class="text-center">8</td>
<td class="text-center" colspan="8">وقت الاتصال (TTL)</td>
<td class="text-center" colspan="8">البروتوكول</td>
<td class="text-center" colspan="16">المجموع الاختباري للرأس</td>
</tr>
<تر>
<td class="text-center">12</td>
<td class="text-center" colspan="32">عنوان المصدر</td>
</tr>
<تر>
<td class="text-center">16</td>
<td class="text-center" colspan="32">عنوان الوجهة</td>
</tr>
<تر>
<td class="text-center">20</td>
<td class="text-center" colspan="32">خيار IP (طول متغير، اختياري، غير شائع)</td>
</tr>
</الجدول>

### رأس IPv6

<نمط الجدول = "العرض: 100٪" الحدود = "1 بكسل أسود خالص">
<تر>
<td colspan="33" class="text-center">رأس IPv6 (128 بت)</td>
</tr>
<tr><td class="text-center" colspan="1">بايت البداية</td>
<td class="text-center" colspan="8">بايت</td>
<td class="text-center" colspan="8">بايت</td>
<td class="text-center" colspan="8">بايت</td>
<td class="text-center" colspan="8">بايت</td>
</tr>
<تر>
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
<تر>
<td class="text-center">0</td>
<td class="text-center" colspan="4">الإصدار</td>
<td class="text-center" colspan="8">فئة المرور</td>
<td class="text-center" colspan="20">تسمية التدفق</td>
</tr>
<تر>
<td class="text-center">4</td>
<td class="text-center" colspan="16">طول الحمولة</td>
<td class="text-center" colspan="8">الرأس التالي</td>
<td class="text-center" colspan="8">حد القفزات</td>
</tr>
<تر>
<td class="text-center">8-20</td>
<td class="text-center" colspan="32">عنوان المصدر</td>
</tr>
<تر>
<td class="text-center">24 - 36</td>
<td class="text-center" colspan="32">عنوان الوجهة</td>
</tr>
</الجدول>


# رأس TCP

يعد TCP أحد طبقات التغليف النهائية قبل دخوله إلى نظام التشغيل. عادةً ما تستمع الخوادم إلى منفذ معين حتى يعمل البروتوكول. على سبيل المثال، يستمع خادم الويب غير المشفر عادةً إلى منفذ TCP رقم 80.

<نمط الجدول = "العرض: 100٪" الحدود = "1 بكسل أسود خالص">
<تر>
<td colspan="33" class="text-center">رأس TCP (60 بايت)</td>
</tr>
<تر>
<td class="text-center" colspan="1">بايت البداية</td>
<td class="text-center" colspan="8">بايت</td>
<td class="text-center" colspan="8">بايت</td>
<td class="text-center" colspan="8">بايت</td>
<td class="text-center" colspan="8">بايت</td>
</tr>
<تر>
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
<تر>
<td class="text-center">0</td>
<td class="text-center" colspan="16">رقم منفذ المصدر (16 بت)</td>
<td class="text-center" colspan="16">رقم منفذ الوجهة (16 بت)</td>
</tr>
<تر>
<td class="text-center">4/td>
<td class="text-center" colspan="32">رقم التسلسل (32 بت)</td>
</tr>
<تر>
<td class="text-center">8</td>
<td class="text-center" colspan="32">رقم الإقرار (32 بت)</td>
</tr>
<تر>
<td class="text-center">12</td>
<td class="text-center" colspan="4">طول الرأس (4)</td>
<td class="text-center" colspan="6">محجوز (6)</td>
<td class="text-center" colspan="1">URG</td>
<td class="text-center" colspan="1">ACK</td>
<td class="text-center" colspan="1">PSH</td>
<td class="text-center" colspan="1">RST</td>
<td class="text-center" colspan="1">SYN</td>
<td class="text-center" colspan="1">FIN</td>
<td class="text-center" colspan="16">حجم النافذة (16 بت)</td>
</tr>
<تر>
<td class="text-center">16</td>
<td class="text-center" colspan="16">المجموع الاختباري لـ TCP (16 بت)</td>
<td class="text-center" colspan="16">مؤشر عاجل (16 بت)</td>
</tr>
<تر>
<td class="text-center">20</td>
<td class="text-center" colspan="32">الخيارات (إن وجدت، متغيرة الطول، مبطنة بالصفر)</td>
</tr>
<تر>
<td class="text-center">24</td>
<td class="text-center" colspan="32">حمولة البيانات الفعلية</td>
</tr>
</الجدول>
  
# رأس UDP

UDP هو على نفس مستوى TCP حيث أنه أيضًا أحد طبقات التغليف النهائية قبل دخوله إلى نظام التشغيل. عادةً ما تستمع الخوادم إلى منفذ معين حتى يعمل البروتوكول. على سبيل المثال، سيتم إدراج خادم DHCP على منفذ UDP رقم 67 و68 لطلب DHCP.

<نمط الجدول = "العرض: 100٪" الحدود = "1 بكسل أسود خالص">
<تر>
<td colspan="33" class="text-center">رأس UDP (8 بايت)</td>
</tr>
<تر>
<td class="text-center" colspan="1">بايت البداية</td>
<td class="text-center" colspan="8">بايت</td>
<td class="text-center" colspan="8">بايت</td>
<td class="text-center" colspan="8">بايت</td>
<td class="text-center" colspan="8">بايت</td>
</tr>
<تر>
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
<تر>
<td class="text-center">0</td>
<td class="text-center" colspan="16">رقم منفذ المصدر (16 بت)</td>
<td class="text-center" colspan="16">رقم منفذ الوجهة (16 بت)</td>
</tr>
<تر>
<td class="text-center">4</td>
<td class="text-center" colspan="16">الطول (16 بت)</td>
<td class="text-center" colspan="16">المجموع الاختباري (16 بت)</td>
</tr>
</الجدول>
  
# رأس ICMP

ICMP على نفس مستوى TCP وUDP ولكنه يُستخدم للتحكم في الشبكة باستخدام ARP وping.

<نمط الجدول = "العرض: 100٪" الحدود = "1 بكسل أسود خالص">
<تر>
<td colspan="33" class="text-center">رأس ICMP (8 بايت)</td>
</tr>
<تر>
<td class="text-center" colspan="1">بايت البداية</td>
<td class="text-center" colspan="8">بايت</td>
<td class="text-center" colspan="8">بايت</td>
<td class="text-center" colspan="8">بايت</td>
<td class="text-center" colspan="8">بايت</td>
</tr>
<تر>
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
<تر>
<td class="text-center">0</td>
<td class="text-center" colspan="8">النوع (8 بت)</td>
<td class="text-center" colspan="8">الكود (8 بت)</td>
<td class="text-center" colspan="16">المجموع الاختباري (16 بت)</td>
</tr>
<تر>
<td class="text-center">4</td>
<td class="text-center" colspan="32">معلومات أخرى خاصة بالرسالة (32 بت)</td>
</tr>
</الجدول>
  
# رأس IGMP

IGMP هو على نفس مستوى TCP وUDP وICMP ولكنه يستخدم للاتصالات متعددة البث. ما يلي هو رأس IGMPv1

### إصدار رأس IGMP 1

<نمط الجدول = "العرض: 100٪" الحدود = "1 بكسل أسود خالص">
<تر>
<td colspan="33" class="text-center">إصدار رأس IGMP1 (8 بايت)</td>
</tr>
<تر>
<td class="text-center" colspan="1">بايت البداية</td>
<td class="text-center" colspan="8">بايت</td>
<td class="text-center" colspan="8">بايت</td>
<td class="text-center" colspan="8">بايت</td>
<td class="text-center" colspan="8">بايت</td>
</tr>
<تر>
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
<تر>
<td class="text-center">0</td>
<td class="text-center" colspan="4">الإصدار (4 بت)</td>
<td class="text-center" colspan="4">النوع (4 بت)</td>
<td class="text-center" colspan="8">غير مستخدم (8 بت)</td>
<td class="text-center" colspan="16">المجموع الاختباري (16 بت)</td>
</tr>
<تر>
<td class="text-center">4</td>
<td class="text-center" colspan="32">عنوان المجموعة (32 بت)</td>
</tr>
</الجدول>
  
### إصدار رأس IGMP 2

<نمط الجدول = "العرض: 100٪" الحدود = "1 بكسل أسود خالص">
<تر>
<td colspan="33" class="text-center">إصدار رأس IGMP2 (8 بايت)</td>
</tr>
<تر>
<td class="text-center" colspan="1">بايت البداية</td>
<td class="text-center" colspan="8">بايت</td>
<td class="text-center" colspan="8">بايت</td>
<td class="text-center" colspan="8">بايت</td>
<td class="text-center" colspan="8">بايت</td>
</tr>
<تر>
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
<تر>
<td class="text-center">0</td>
<td class="text-center" colspan="8">النوع (8 بت)</td>
<td class="text-center" colspan="8">الحد الأقصى لوقت الاستجابة (8 بت)</td>
<td class="text-center" colspan="16">المجموع الاختباري (16 بت)</td>
</tr>
<تر>
<td class="text-center">4</td>
<td class="text-center" colspan="32">عنوان المجموعة (32 بت)</td>
</tr>
</الجدول>
  
# رأس أمان بروتوكول الإنترنت (IPSEC).

IPSEC عبارة عن مجموعة بروتوكولات أمان مصممة لاتصالات IP. تتم مصادقة كل حزمة وتشفيرها قبل إرسالها.

### رأس مصادقة IPSEC

<نمط الجدول = "العرض: 100٪" الحدود = "1 بكسل أسود خالص">
<تر>
<td colspan="33" class="text-center">رأس مصادقة IPSEC (12 بايت)</td>
</tr>
<تر>
<td class="text-center" colspan="1">بايت البداية</td>
<td class="text-center" colspan="8">بايت</td>
<td class="text-center" colspan="8">بايت</td>
<td class="text-center" colspan="8">بايت</td>
<td class="text-center" colspan="8">بايت</td>
</tr>
<تر>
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
<تر>
<td class="text-center">0</td>
<td class="text-center" colspan="8">الرأس التالي (8 بت)</td>
<td class="text-center" colspan="8">طول الحمولة (8 بت)</td>
<td class="text-center" colspan="16">محجوز (16 بت)</td>
</tr>
<تر>
<td class="text-center">4</td>
<td class="text-center" colspan="32">مؤشر معلمات الأمان (SPI) (32 بت)</td>
</tr>
<تر>
<td class="text-center">8</td>
<td class="text-center" colspan="32">رقم التسلسل (32 بت)</td>
</tr>
<تر>
<td class="text-center">16</td>
<td class="text-center" colspan="32">قيمة التحقق من التكامل (ICV) (32 بت أو أكثر حسب الحاجة)</td>
</tr>
</الجدول>
  
### رأس IPSEC ESP

<نمط الجدول = "العرض: 100٪" الحدود = "1 بكسل أسود خالص">
<تر>
<td colspan="33" class="text-center">IPSEC تغليف رأس حمولة الأمان (ESP)</td>
</tr>
<تر>
<td class="text-center" colspan="1">بايت البداية</td>
<td class="text-center" colspan="8">بايت</td>
<td class="text-center" colspan="8">بايت</td>
<td class="text-center" colspan="8">بايت</td>
<td class="text-center" colspan="8">بايت</td>
</tr>
<تر>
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
<تر>
<td class="text-center">0</td>
<td class="text-center" colspan="32">مؤشر معلمات الأمان (SPI) (32 بت)</td>
</tr>
<تر>
<td class="text-center">4</td>
<td class="text-center" colspan="32">رقم التسلسل (32 بت)</td>
</tr>
<تر>
<td class="text-center">8</td>
<td class="text-center" colspan="32">بيانات الحمولة (32 بت أو أكثر)</td>
</tr>
<تر>
<td class="text-center">...</td>
<td class="text-center" colspan="32">المساحة المتروكة (0 - 255 بايت)</td>
</tr>
<تر>
<td class="text-center">...</td>
<td class="text-center" colspan="8">طول المساحة المتروكة (8 بايت)</td>
<td class="text-center" colspan="8">الرأس التالي (8 بايت)</td>
<td class="text-center" colspan="16">قيمة التحقق من التكامل (ICV) (4 بايت أو أكثر)</td>
</tr>
</الجدول>
  
# رأس تغليف التوجيه العام (GRE).

GRE هو بروتوكول نفق يقوم بتغليف البيانات الأخرى. بمجرد تغليف البيانات، ستظهر حركة المرور للمستخدم النهائي على أنها رابط من نقطة إلى نقطة على الرغم من أنه قد يكون هناك العديد من الاتصالات الموجهة التي يجتازها النفق. قد يكون من المفيد نقل نوع واحد من الشبكات، مثل حركة مرور الضيوف، عبر شبكة أخرى، مثل شبكة الشركة، إذا لم يكن التشفير مطلوبًا.

<نمط الجدول = "العرض: 100٪" الحدود = "1 بكسل أسود خالص">
<تر>
<td colspan="33" class="text-center">رأس تغليف التوجيه العام (16 بايت)</td>
</tr>
<تر>
<td class="text-center" colspan="1">بايت البداية</td>
<td class="text-center" colspan="8">بايت</td>
<td class="text-center" colspan="8">بايت</td>
<td class="text-center" colspan="8">بايت</td>
<td class="text-center" colspan="8">بايت</td>
</tr>
<تر>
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
<تر>
<td class="text-center">0</td>
<td class="text-center" colspan="1">المجموع الاختباري الحالي (1 بت)</td>
<td class="text-center" colspan="12">محجوز (12 بت)</td>
<td class="text-center" colspan="3">رقم الإصدار (3 بت)</td>
<td class="text-center" colspan="16">نوع البروتوكول (16 بت)</td>
</tr>
<تر>
<td class="text-center">4</td>
<td class="text-center" colspan="16">المجموع الاختباري (اختياري) (16 بت)</td>
<td class="text-center" colspan="16">محجوز (اختياري) (16 بت)</td>
</tr>
</الجدول>
  
### رأس تغليف التوجيه العام (GRE) - ممتد

في سبتمبر من عام 2000، قامت IETF في RFC [2890](<http://tools.ietf.org/html/rfc2890>) بإضافة امتدادات إلى رأس GRE.

<نمط الجدول = "العرض: 100٪" الحدود = "1 بكسل أسود خالص">
<تر>
<td colspan="33" class="text-center">رأس تغليف التوجيه العام (32 بايت)</td>
</tr>
<تر>
<td class="text-center" colspan="1">بايت البداية</td>
<td class="text-center" colspan="8">بايت</td>
<td class="text-center" colspan="8">بايت</td>
<td class="text-center" colspan="8">بايت</td>
<td class="text-center" colspan="8">بايت</td>
</tr>
<تر>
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
<تر>
<td class="text-center">0</td>
<td class="text-center" colspan="1">المجموع الاختباري الحالي (1 بت)</td>
<td class="text-center" colspan="1">العرض الرئيسي (1 بت)</td>
<td class="text-center" colspan="1">الرقم التسلسلي موجود (1 بت)</td>
<td class="text-center" colspan="10">محجوز (12 بت)</td>
<td class="text-center" colspan="3">رقم الإصدار (3 بت)</td>
<td class="text-center" colspan="16">نوع البروتوكول (16 بت)</td>
</tr>
<تر>
<td class="text-center">4</td>
<td class="text-center" colspan="16">المجموع الاختباري (اختياري) (16 بت)</td>
<td class="text-center" colspan="16">محجوز (اختياري) (16 بت)</td>
</tr>
<تر>
<td class="text-center">8</td>
<td class="text-center" colspan="32">المفتاح (اختياري) (32 بت)</td>
</tr>
<تر>
<td class="text-center">12</td>
<td class="text-center" colspan="32">رقم التسلسل (اختياري) (32 بت)</td>
</tr>
</الجدول>
  
## نموذج OSI 7 طبقة

نظرًا لأن هذه المقالة تشير إلى نموذج OSI 7 Layer، فقد تم تضمينه كتطبيق مرجعي
---  
عرض تقديمي
حصة
ينقل
شبكة
رابط البيانات
بدني