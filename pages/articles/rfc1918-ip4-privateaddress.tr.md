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

<p>RFC 1918 1996 yılında yazılmıştır ve özel işletmeler internetlerinde kullanılmak üzere birkaç adres bloğu tahsis edildi. Belge, IPv4 adresi alanının sınırlı olduğu ve sonunda tüketilmesi gerektiği gibi yazılmıştır. Kamu kullanımı için adres alanına ve NAT kurallarını kullanarak, binlerce bilgisayar sistemi bir veya daha genel adreslerin arkasında yeniden yorumlanabilir. Bu RFC öncesinde, özel kullanım için büyük adres alanı satın almak için organizasyonlar için yaygındı. Bazı durumlarda bu sistemler daha geniş internetle iletişim kuramaz. Bazı iyi bilinen tahsis örnekleri, 3.0.0.0/8'e sahip olan General Electric Company ve Hewlett-Packert Company'dir 15.0.0.0/8 ve 16.0.0.0/8. Kamu adresi tahsisi ile ilgili ek ayrıntılar için ziyaret edin<a href="http://www.iana.org/">IANA</a>Bu RFC, bilgisayar sisteminin üç katagojisini içerir, Özel Adres Uzay tahsisleri, özel adres uzayını kullanmak için avantaj ve kesintiler ve bazı operasyonel düşünceler.</p>
<h4>Catagories</h4>
<p>RFC, bir işletme içinde ev sahipliğinin üç özel kategorikünü çağırır. Onlar:</p>
<ul>
<li>Organizasyon içindeki ev sahibiler organizasyon dışında iletişim kurmayacak</li>
<li>Dış sistemlere sınırlı erişime ihtiyaç duyan organizasyon içinde ev sahibiler</li>
<li>Organizasyon dışındaki ağ bağlantılarına ihtiyaç duyan ev sahipleri.</li>
</ul>
<p>İlk ve ikinci grup, üçüncü grubun &quot;halk&quot; olarak kabul edildiği &quot;özel&quot; sistemler olarak kabul edilir. Sebep sistemleri üç katagojiye gruplanıyor, bir organizasyon içinde adres kullanımını kolaylaştırmaya yardımcı oluyor ve özel adres alanına karşı kamusal adres alanı nerede kullanacakları bir çerçevedir.</p>
<h4>Private Address Ranges</h4>
<p>IANA 10.0.0.0/8, 172.16.0.0/12 ve 192.168.0.0/16 özel adres blokları olarak ayrılmıştır. Sınıfsız Interdomain Routing 10/8 önce tek bir sınıf A network. 172.16/12, 16 yoğun sınıf B ağı ve 192.168/16 bir grup 256 contigous sınıf C ağları. Bu adres alanı özel kullanım örgütleri için ayrılmış olduğundan, adres alanını kullanırken IANA ile etkileşime girmeleri gerekmez. Başka bir önemli not, tüm özel adres uzayının halka açık internete engel olmadığıdır.</p>
<h4>Avantajları ve Dezavantajları</h4>
<p>Avantajları</p>
<ol>
<li>özel adres alanı kullanımı, kamu adreslerinin tüketimini azaltacaktır</li>
<li>Enterprises, IANA ile etkileşime girmeden çok sayıda özel adres alanı kullanma özgürlüğüne sahiptir</li>
<li>Enterprises, başlangıçta internet erişimi gerektirmez bir sistem üzerinde ait olmayan bir alana ait olmayan alanı kullanabilir. Daha sonra bu sistem, abmigouse adresindeki sonuçları ve çeşitli sistemlere yol açabilecek bir iç internete.</li>
</ol>
<p>Disadvantages</p>
<ol>
<li>Bir işletme ya tüm kamu veya tüm özel adresleme veya iç routing bir problem haline gelmelidir.</li>
<li>Bir işletme özel adrese doğru hareket ettiği gibi, tüm ev sahibileri yeniden tanımlamak ve yeniden yapılandırma uygulamaları ile ilgili bir maliyet vardır</li>
<li>Şirketler bazı veya her iki ağdan birini bir araya getirdiğinde, DHCP, kullanımlarına bağlı olarak yeniden sayılama sistemlerinin maliyetini azaltmaya yardımcı olabilir.</li>
</ol>
<h4>Operasyonel Tahminler</h4>
<p>Özel adres alanı ile çalışırken, ağ tasarımı ve operasyonları ile ilgili bu RFC içinde sağlanan bazı hususlar vardır. Örneğin, bir ağ özel adresi alanı tasarlarken öncelikle kamu internet erişiminin bu segmentin faciliate işletmesi için çok başarılı bir şekilde tasarlanabilir olması gerekir. Ayrıca, internetle büyük bir şekilde etkileşime girdiğinde, kurumsal yönlendiricide özel adreslerin rota masasına eklenmesini ve internete büyük ölçüde enjekte edilmesini engellemek için bir rota filtre filtresi koymayı hatırlamak önemlidir. Aynı şekilde, iki organizasyonun iletişim kurması gerektiğinde, özel adres uzay kullanımını bu şekilde koordine edebilir, böylece halka açık internete geçiş olmadan iletişim kurabilirler, ancak bunun yerine doğrudan bağlantılı olabilirler. İşletme DNS hizmetlerinin kurumsal DNS servislerinin erişim kaynaklarına erişmesini engelleyen dış DNS sunucuları ile iletişim kurmaları gerektiği ile ilgili son büyük husus.</p>
