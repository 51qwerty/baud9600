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

<p>RFC 791 was written in 1981 for DARPA (Defense Advanced Research Projects Agency) by the Information Sciences Institute University of Southern California. وتنقسم الوثيقة إلى ثلاثة فروع، مقدمة، لمحة عامة، ومواصفات. وعلى الرغم من أن للمقدمة وللعرض معلومات جيدة جدا، فإن هذا الموجز سيركز على المواصفات ولكنه سيلقي الضوء على عدد قليل من أجزاء الاستعراض العام.</p>
<h4>Header</h4>
<p>كما هو مرئي في مقالة الخرائط والحزم في هذا الموقع، يبدو رئيس IP:</p>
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
<h4>التفاصيل الرئيسية</h4>
<p>كما ترى البيانات تحتوي على عدة عناصر وتتمثل وظيفة كل عنصر فيما يلي:</p>
<ul>
<li>Version - RFC 791 specifically refers to version 4</li>
<li>رئيس شبكة الإنترنت Length (IHL) - يبلغ النظم الترفيهية بطول رئيسها وعندما تبدأ البيانات</li>
<li>نوع الخدمة - تُستخدم هذه القيمة الـ 8 قليلاً لنوعية الخدمة.
<ul>
<li>0-2 قليلاً
<ul>
<li>٠٠٠ - روتين</li>
<li>001 - الأولوية</li>
<li>010- فوراً</li>
<li>011 - فلاش</li>
<li>100 - Flash Override</li>
<li>101- لجنة استعراض تنفيذ الاتفاقية/اللجنة الاقتصادية لأوروبا</li>
<li>110 - مراقبة العمل على الإنترنت</li>
<li>111 - مراقبة الشبكات</li>
</ul>
</li>
<li>الجزئ 3 للتأخر الطبيعي (0) أو التأخير المنخفض (1)</li>
<li>الجزء 4 هو الناتج العادي (0) أو الناتج العالي (1)</li>
<li>المادة 5 هي الموثوقية العادية (0) أو الموثوقية العالية (1)</li>
<li>عندما كُتبت المادة 791 من اتفاقية روتردام 6 و7 حيث احتُفظت للاستخدام في المستقبل</li>
</ul>
</li>
<li>مجموع لينغث هو مجموع طول البيانات في البوابات يصل إلى 65535 نقطة. ومع ذلك، يجب أن يكون النظام قادراً على قبول ما لا يقل عن 567 محتلاً.</li>
<li>التعريف - المستخدم في إعادة تجميع البيانات المجزأة</li>
<li>أعلام - تستخدم بتفتت البيانات
<ul>
<li>لا يُحتفَظ ولا بد أن يكون صفراً</li>
<li>قليلاً 1 إذا حُدّدَ إلى 0 يَتْركُ a برمجة بياناتِ لِكي يَكُونَ مجزأَ. لا يمكن تجزؤ برمجة البيانات</li>
<li>الجزء الثاني إذا جهزت إلى صفر يشير إلى آخر كسر. إذا جهزت لقطعة أخرى قادمة</li>
</ul>
</li>
<li>التجزؤ - يُخبرُ النظمَ تَعْملُ تركيبَ البياناتَ حيث يُمْكِنُ أَنْ يَشتتَ</li>
<li>وقت الحياة - حدد كم من الوقت يمكن أن تستمر البيانات على الشبكة. إذا وصل إلى صفر من البيانات يجب التخلص منها</li>
<li>البروتوكول - يبين بروتوكول المستوى التالي المستخدم في رسم البيانات</li>
<li>شيكوم الرابط - يقيّم البيانات في كل نقطة من خلال الشبكة</li>
<li>المصدر: 32 قطعة</li>
<li>عنوان الوجهة - 32 قطعة</li>
<li>الخيارات - وهناك الكثير من خيارات IPv4 التي يمكن أو لا يمكن تطبيقها. وللاطلاع على مزيد من التفاصيل، يُرجى قراءة الوثيقة الكاملة للجنة حدود الجرف القاري على وجه التحديد، الصفحة 15-22</li>
<li>في نهاية الرّئيس، تمّت برمجة البيانات بـ صفر حتى تنتهي بـ32 مرّة</li>
</ul>
<h4>موجز RFC</h4>
<p>كما هو الحال مع جميع RFC هذا RFC يتطلب أن أي غير متعمد الذي يُنفّذُ برمجة بيانات IP يتوافق مع المعيار بحيث أي طرف قد يتفاعل مع البيانات عن مختلف النظم. وفي الباب 3، يناقش البرنامج الدولي الرابع الذي يتناول الكيمياء مناقشة مطولة وكذلك المهام الموجزة أعلاه. In relation to IPv4 this RFC defines Class A, B, and C network sizes. الفصل ألف يخصص 7 قطع للشبكة و 24 قطعة للمضيفين ويخصص الفصل باء 14 قطعة للشبكة و 16 قطعة للمضيفين. الفصل جيم يخصص 21 قطعة للشبكة و 8 أجزاء للمضيفين وبالإضافة إلى معالجة المخططات، تُناقش المهام المحددة المتمثلة في تجزؤ البيانات وإعادة تجميعها بتفصيل كبير في إطار لجنة مصائد الأسماك. (ج) أن يُبيّن أن بعض الخيارات قد تُدرَج أو لا تُدرج عندما تُجزَّأ عبوة.</p>
<p>كما تقدم لجنة استعراض النتائج، في معرض إحالتها إلى الإحصائيات السابقة بشأن تنفيذ برنامج بيانات شركاء التنفيذ، أمثلة عما ينبغي تقديمه إلى بروتوكولات الطبقات العليا فيما يتعلق بعناصر التشكيل من أجل تيسير الاتصال والتكوين بين النظم. وهذه الألياف هي نفس العناصر المستخدمة في وضع برمجة البيانات.</p>
