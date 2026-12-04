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

<p>RFC 1918 1996an idatzi zen eta hainbat helbide-bloke esleitu ditu enpresa pribatuetan erabiltzeko. Dokumentua idatzi zen, IPv4 helbide-espazioa mugatua zela eta, azkenean, kontsumitu egingo zela. Erabilera publikorako helbide-espazioa esleituz eta NAT arauak erabiliz, milaka ordenagailu-sistemaz osatutako erakunde oso bat helbide publiko baten edo gehiagoren atzean atzera bota daiteke. RFC honen aurretik, ohikoa zen erakundeek helbide-bloke handiak erostea erabilera pribaturako. Kasu batzuetan, sistema hauek ez dira inoiz Internet zabalarekin komunikatuko. Ezagutzen diren esleipenen adibide batzuk General Electric Company dira, 3.0.0.0/8 jabea, IBM 9.0.0.0/8koa eta Hewlett-Packert konpainiarena, 15.0.0.0/8 eta 16.0.0.0/8 dituena. Helbide publikoen esleipenari buruzko xehetasun gehiago lortzeko, bisitatu helbide publikoak<a href="http://www.iana.org/">IANA</a>. RFC honek ordenagailu-sistemaren hiru kategori ditu, Helbide Pribatuaren kokalekuak, helbide-espazio pribatua erabiltzeko abantailak eta desabantailak, baita eragiketa-neurri batzuk ere.</p>
<h4>Catagories</h4>
<p>RFC-ek hiru ostalari-kategoria zehatz eskatzen ditu enpresa batean. Hauek dira:</p>
<ul>
<li>Erakundetik kanpo komunikatzen ez den erakundeko ostalariak</li>
<li>Kanpoko sistemara sarbide mugatua behar duten erakundeko ostalariak</li>
<li>Erakundetik kanpo sareko konexioa behar duten ostalariak.</li>
</ul>
<p>Lehen eta bigarren taldea sistema pribatutzat hartzen da, non hirugarren taldea publikoa den. Hiru kategorietan biltzen dira sistemak: helbideen erabilera errazten du erakunde batean, eta esparru bat da helbide publikoa eta helbide pribatua erabiltzeko.</p>
<h4>Helbide-barruti pribatuak</h4>
<p>IANAk 10.0.0.0/8, 172.16.0.0/12 eta 192.168.0.0/16 helbide-bloke pribatu gisa gorde zituen. Klaserik gabeko Interdomain Routing 10/8 baino lehen A klase bakarreko sarea da. 172.16/12 16 klasetako B sare multzoa da, eta 192.168/16 256 klase kontigosoko C sare multzoa. Helbide-espazio hau erabilera pribatuko erakundeentzat gorde denez gero, ez da beharrezkoa IANArekin elkarreragitea helbide-espazioa erabiltzean. Beste ohar garrantzitsu bat da helbide-espazio pribatu oro ez dela Internet publikoan itzulgarria.</p>
<h4>Abantailak eta desabantailak</h4>
<p>Abantailak</p>
<ol>
<li>helbide pribatuen erabilerak helbide publikoen kontsumoa gutxituko du</li>
<li>Enpresek askatasun handia dute helbide pribatu ugari erabiltzeko, IANArekin elkarreragin gabe</li>
<li>Hasiera batean Interneteko sarbide publikoa behar ez zuen sistema bateko espazioa erabil dezakete enpresek. Gero, Internet publikora doan sistema, abmigouse helbideak ematen dituena eta sistema ezberdinetara joateko ezintasuna.</li>
</ol>
<p>Desabantailak</p>
<ol>
<li>Enpresa batek edozein helbide publiko edo pribatu erabili beharko luke, edo barneko bideraketa arazo bihur daiteke.</li>
<li>Enpresa bat helbide pribaturantz mugitzen den heinean, kostu bat dago ostalari guztiak berriro zuzentzeko eta aplikazioak berriro konfiguratzeko</li>
<li>Enpresek bat egiten dutenean bi sareetako batzuk edo guztiak berriro zenbatu beharko dira, baina DHCP-ak lagundu egin dezake sistema kopurua txikiagotzen, haien erabileraren arabera.</li>
</ol>
<h4>Kontu operatiboak</h4>
<p>Helbide-espazio pribatuarekin lan egitean, sareko diseinuari eta eragiketei buruzko RFC honen barruan zenbait kontsiderazio ematen dira. Adibidez, sareko helbide-espazio pribatu bat diseinatzean, lehenik eta behin, interneteko sarbide publikoa behar denean, segmentu hori diseinatu daiteke enpresa azeleratua izateko. Era berean, Internetekin elkarreragitean, garrantzitsua da gogoan hartzea ibilbide-iragazki bat jartzea enpresa-bideratzailean, helbide pribatuak bide-mahaian gehitzea eta Interneten sartzea saihesteko. Era berean, bi erakundek komunikatu behar dutenean, haien helbide pribatuaren erabilera koordinatu dezakete, hala nola komunikatu ahal izango dira internet publikoa zeharkatu gabe, baina zuzenean konektatuko dira. Enpresa DNS zerbitzuak nola seguruak izan daitezkeen buruzko azken gogoeta nagusia, ez baitute kanpoko DNS zerbitzariekin komunikatu beharrik, eta horrek eragozten die erabiltzaileei enpresa-baliabideak atzitzea.</p>
