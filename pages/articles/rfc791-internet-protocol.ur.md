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

<p>آر ایف سی 791 میں انفارمیشن سائنسز انسٹی ٹیوٹ آف جنوبی کیلیفورنیا کی جانب سے ڈی آر پی اے (DARPA) کے لیے 1981 میں لکھا گیا تھا۔ اس دستاویز کو تین حصوں، داخلی، اقتصادیات اور رسمیات میں توڑ دیا جاتا ہے۔ اگرچہ انٹرٹینمنٹ اینڈ پروین کے پاس اس خلاصہ کی بہت اچھی معلومات موجود ہیں لیکن پھر بھی اس میں معلومات دی گئی ہیں۔.</p>
<h4>طےشدہ</h4>
<p>جیسا کہ اس سائٹ پر فریمز اور پیکس مضمون میں دیکھا گیا ہے:</p>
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
<h4>طےشدہ</h4>
<p>جیسا کہ ڈیٹاگرام دیکھا جاسکتا ہے اس میں کئی عناصر پائے جاتے ہیں۔ ہر عنصر کے لیے مستعمل ہے:</p>
<ul>
<li>نسخہ - RFC 791 خاص طور پر نسخہ 4 کی طرف اشارہ کرتا ہے۔</li>
<li>انٹرنیٹ مووی ڈیٹابیس (IML) پر ریکینگ سسٹمز کی اطلاع دیتا ہے اور جب ڈیٹا شروع ہوتا ہے۔</li>
<li>درجہ بندی (TOS) - یہ 8 ذرات درجہ بندی کے لیے استعمال ہوتا ہے۔.
<ul>
<li>0-2 پریزیڈنسی کے لیے ہیں۔
<ul>
<li>000 - روراتین</li>
<li>001 -</li>
<li>010 -</li>
<li>011 - فلیش -</li>
<li>۱۰۰ - خلیج</li>
<li>101 - ریاضی/ECP</li>
<li>110 - انٹرنیٹ پر نگرانی</li>
<li>111 نیٹ ورک کنٹرول</li>
</ul>
</li>
<li>3 عام تاخیر (0) یا کم تاخیر (1) کے لیے ہے۔</li>
<li>تھوڑا 4 عام ذریعے (0) یا اعلیٰ ( (1) کے ذریعے معمول کے لیے ہے۔</li>
<li>کم 5 عام طور پر قابل اعتماد (0) یا بلند ترین (1) کے لیے ہے۔</li>
<li>جبکہ آر ایف سی 791 کو کچھ 6 اور 7 لکھا گیا جہاں مستقبل کے استعمال کے لیے سانچہ جات بنائے گئے تھے۔</li>
</ul>
</li>
<li>مکمل گرہن - یہ ڈیٹاگرام کی کل لمبائی 65535 اوکٹوں تک ہوتی ہے۔ تاہم ایک نظام کو کم از کم 567 اوکٹ قبول کرنے کے قابل ہونا چاہیے۔.</li>
<li>Identation - دوبارہ بٹے ہوئے ڈیٹاگرام جمع کرنے میں استعمال ہوتا ہے۔</li>
<li>Flags - ڈیٹاگرام کے ساتھ استعمال ہوتا ہے۔
<ul>
<li>0 محفوظ ہے اور 0 ہونا چاہیے۔</li>
<li>تھوڑا 1 اگر 0 تک سیٹ کر کے کسی ڈیٹاگرام کو فریکشن کرنے کی اجازت دیتا ہے۔ اگر 1 ڈاٹ گرام تک سیٹ کیا جائے تو ٹکڑے نہیں کیا جا سکتا۔</li>
<li>تھوڑا 2 اگر 0 تک طے کیا گیا تو آخری فرج کی نشان دہی کی۔ اگر 1 مزید ٹکڑوں تک سیٹ کیا جائے تو</li>
</ul>
</li>
<li>Fragment Offet - بتاتے ہیں نظامات ڈیٹاگرام فریکشن جہاں وہ ٹکڑے کر سکتا ہے۔</li>
<li>اِس سلسلے میں ایک مثال پر غور کریں ۔ اگر یہ 0 ڈاٹ گرام تک پہنچ جائے تو اسے دوبارہ حل کرنا پڑے گا۔</li>
<li>پروٹوکول - ڈیٹاگرام میں استعمال ہونے والی اگلی سطح پروٹوکول -</li>
<li>Gmail Cresum - Valley ہر نقطے پر ڈیٹاگرام کو نیٹ ورک کے ذریعے حل کرتا ہے۔</li>
<li>ماخذ Address - 32 پٹ</li>
<li>سمت پتہ - 32 پٹ</li>
<li>اختیارات - بہت سے ایسے اختیارات ہیں جن پر عمل کیا جا سکتا ہے یا نہیں ۔ مزید تفصیلات کے لئے براہِ‌مہربانی پی </li>
<li>سری نگر کے آخر میں 0 کے ساتھ پیڈ کیا جاتا ہے یہاں تک کہ یہ 32 بٹے پر ختم ہوتا ہے۔</li>
</ul>
<h4>RFC خلاصہ</h4>
<p>جیسا کہ تمام آر ایف سی کی اس آر ایف سی کے لیے ضروری ہے کہ کوئی بھی انڈیشن جو آئی پی ڈیٹاگرام کو معیار کے ساتھ عمل میں لاتا ہے اس طرح کے معیار پر عمل کرتا ہے کہ کوئی بھی فریق مختلف نظاموں پر ڈیٹاگرام سے رابطہ کر سکے۔ اِس شمارے میں سے . . . اس RFC کے حوالے سے کلاس اے، بی، اور سی نیٹ ورک سائز کا تعین کرتا ہے۔ کلاس 7 بٹے ہوئے نیٹ ورک کے لیے اور 24 گروپ کے لیے کلاس بِل 14 روپے نیٹ ورک کے لیے اور فوجیوں کے لیے 16 بٹے. کلاس کارڈ کے لیے 21 روپے اور 8 ارکان کے لیے مختص کیے گئے ہیں۔ علاوہ ازیں ڈیٹاگرام پھٹنے اور دوبارہ داخلے کے مخصوص کام کرنے کی اسکیموں پر بڑی تفصیل سے بحث کی جاتی ہے۔ اگر آپ کو لگتا ہے کہ آپ کو کسی معاملے کے بارے میں فیصلہ کرنا مشکل لگتا ہے تو اِس میں یہ بھی شامل نہیں ہو سکتا کہ آپ اُس وقت کیا کریں گے جب آپ کو کسی چیز کی ضرورت ہے ۔.</p>
<p>آئی پی ایل ڈاٹ گرام پر عمل کرنے کے بارے میں سابقہ اسٹیج پر دوبارہ بات چیت کرنے سے یہ بھی مثالیں ملتی ہیں کہ کوائل کے عناصر کے لیے اوپری سطح کے پروٹوکولز کو کیا پیش کیا جانا چاہیے تاکہ نظاموں کے درمیان آسانی رابطہ اور وضع کیا جاسکے۔ یہ سالمات وہی عناصر ہوتے ہیں جو ڈیٹاگرام کی تعمیر کے لیے استعمال کیے جاتے ہیں۔.</p>
