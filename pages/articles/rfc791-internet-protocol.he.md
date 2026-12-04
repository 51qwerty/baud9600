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

<p>RFC 791 נכתב בשנת 1981 עבור DARPA (Defense Advanced Research Projects Agency) על ידי אוניברסיטת מדעי המידע של דרום קליפורניה. המסמך מחולק לשלושה חלקים, מבוא, סקירה ופרטים. למרות המבוא והסקירה יש מידע טוב מאוד סיכום זה יתמקד מפרטים אבל ידגיש קטעים afew מן הסקירה.</p>
<h4>Header</h4>
<p>כפי שנראה במאמר מסגרות וחבילות באתר זה, נראה ראש ה-IP:</p>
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
<h4>פרטי Header</h4>
<p>כפי שאתה יכול לראות את ה- datagram מכיל מספר אלמנטים. התפקיד של כל אלמנט הוא:</p>
<ul>
<li>RFC 791 מתייחס באופן ספציפי לגרסה 4</li>
<li>אורך האינטרנט (IHL) - Informs the recieving Systems את אורך הראש וכאשר הנתונים מתחילים</li>
<li>סוג השירות (TOS) - ערך 8 סיביות זה משמש לאיכות השירות.
<ul>
<li>0-2 הם בעד זהירות
<ul>
<li>000 - Routine</li>
<li>001 - עדיפות</li>
<li>010 - Immediate</li>
<li>011 - פלאש</li>
<li>100 - פלאש Override</li>
<li>101 - CRITIC/ECP</li>
<li>110 - בקרת עבודה</li>
<li>111 - בקרת רשת</li>
</ul>
</li>
<li>3 הוא עבור עיכוב רגיל (0) או עיכוב נמוך (1)</li>
<li>מעט 4 הוא עבור רגיל באמצעותput (0) או High throughput (1)</li>
<li>קצת 5 עבור אמינות נורמלית (0) או אמינות גבוהה (1)</li>
<li>כאשר RFC 791 נכתב מעט 6 ו -7, שם מילואים לשימוש עתידי</li>
</ul>
</li>
<li>אורך מוחלט - הוא אורך הנתונים הכולל של עד 65535 octets. עם זאת, מערכת חייבת להיות מסוגלת לקבל מינימום של 567 נקודות.</li>
<li>Identification - בשימוש ב- re-assembling datagrams</li>
<li>דגלים - בשימוש עם פירוק נתונים
<ul>
<li>מעט 0 שמור וחייב להיות 0</li>
<li>קצת 1 אם להגדיר 0 מאפשר ל- Datagram להיות מכוונן. אם נקבע ל 1 לא ניתן לחלק את הנתונים</li>
<li>קצת 2 אם להגדיר 0 מציין את ההקפאה האחרונה. אם הם מגיעים ל-1 קטעים נוספים</li>
</ul>
</li>
<li>Fragment Offset - Tells the Systems Performance the Datagram fragementation שבו הוא יכול להחליק</li>
<li>זמן לחיות - מציין כמה זמן ה-Datagram יכול להימשך ברשת. אם הוא מגיע ל-0, יש למחוק את הנתונים</li>
<li>פרוטוקול - מציין את פרוטוקול הרמה הבא המשמש ב-Datagram</li>
<li>Header Checksum - אימות הנתונים בכל נקודה דרך הרשת</li>
<li>כתובת: 32 bits</li>
<li>כתובת יעד - 32 ביטים</li>
<li>אפשרויות - יש הרבה אפשרויות IPv4 שעשויות או לא ניתן ליישם. לפרטים נוספים אנא קרא את הדף הרשמי של RFC 15-22</li>
<li>בסוף ראש ה-Datagram מוצמד ל- 0 עד שהוא מסתיים ב-32 סיביות</li>
</ul>
<h4>סיכום RFC</h4>
<p>כמו עם כל RFC של RFC זה RFC דורש כי כל פרט אשר מיישמת את נתוני ה- IP תואמים עם הסטנדרט, כך שכל צד יכול אינטראקציה עם ה-Datagram במערכות מגוונות. בסעיף 3 ה- IPv4 לטיפול ב-schema נדונה לאורך זמן, שכן הפונקציות מסכמות לעיל. ביחס ל- IPv4 זה RFC מגדיר Class A, B ו- C רשת גדלים. Class A מקצה 7 ביטים לרשת ו-24 ביטים למארחים. Class B מקצה 14 ביטים לרשת ו-16 סיביות למארחים. Class C מקצה 21 ביטים לרשת ו-8 ביטים למארחים. בנוסף לתכניות הפונקציות הספציפיות של פירוק נתונים והערכה מחדש נדונות בפירוט רב בתוך RFC. מפרט כי כמה אפשרויות יכול או לא יכול להיות כלול כאשר החבילה מפורצת.</p>
<p>סירוב חזרה סטטימנט הקודם על יישום ה- IP Datagram ה- RFC נותן גם דוגמאות לגבי מה יש להציג לפרוטוקולים העליונים עבור רכיבי תצורה כדי להחליש תקשורת קלה יותר ותצורה בין מערכות. אלה שלדים הם אותם אלמנטים המשמשים לבניית הנתונים.</p>
