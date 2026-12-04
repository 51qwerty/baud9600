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

<p>RFC 1918 buvo sukurtas 1996 metais ir paskirsto kelis adresų blokus, skirtus naudoti privačių įmonių tinkluose. Dokumentas buvo parengtas, nes jis tapo įrodymu, kad IPv4 adresų erdvė buvo ribota ir galiausiai bus suvartojama. Visą organizaciją, kurią sudaro tūkstančiai kompiuterinių sistemų, paskirstant adresų erdvę viešam naudojimui ir naudojant NAT taisykles, galėjo gyventi už vieno ar kelių viešų adresų. RFC buvo įprasta organizacijoms pirkti didelius langelius adresų vietos asmeniniam naudojimui. Kartais šios sistemos negali kada nors bendrauti su platesniu internetu. Geri pavyzdžiai: General Electric Company, kuriai priklauso 3.0.0.0 / 8, IBM, kuriai priklauso 9.0.0 / 8, ir Hewlett- Packert Company, kuriai priklauso 15.0.0 / 8 ir 16.0.0 / 8. Papildoma informacija apie viešą adreso skirstymą<a href="http://www.iana.org/">IANA</a>. RFC yra trys katalorijos kompiuterinės sistemos, privačių adresų erdvės paskirstymo, privalumus ir nesėkmės naudojant privačius adresų erdvę, taip pat kai kurių veiklos aspektus.</p>
<h4>Kaštainiai</h4>
<p>RFC skelbia tris konkrečias šeimininkų katagijas įmonėje. Jas sudaro:</p>
<ul>
<li>Vadovai organizacijoje, kuri nori bendrauti už organizacijos ribų</li>
<li>Organizacijos vadovai, kuriems reikia ribotos prieigos prie išorės sistemų</li>
<li>Vadovai, kuriems reikia tinklo ryšio už organizacijos ribų.</li>
</ul>
<p>Pirmoji ir antroji grupės laikomos &quot;privačiomis&quot; sistemomis, kai trečioji grupė - &quot;viešomis&quot;. Priežastis sistemos yra sugrupuotos į tris katagorijų tai padeda palengvinti adresų naudojimą organizacijos viduje ir yra pagrindas, kur naudoti viešo adreso erdvę, palyginti su privataus adreso erdvę.</p>
<h4>NAME OF TRANSLATORS</h4>
<p>IANA kaip privačius adresų blokus rezervavo 10.0.0 / 8, 172.16.0.0 / 12 ir 192.168.0.0 / 16. Rulting 10 / 8 yra vienos klasės A tinklas. 172.16 / 12 yra 16 gretimų B klasės tinklų rinkinys, ir 192.168 / 16 yra 256 contigous C klasės tinklų grupė. Nes ši adresų erdvė yra skirta privačioms organizacijoms, todėl naudojant adresų erdvę nebūtina bendrauti su IANA. Dar viena svarbi pastaba yra tai, kad bet kokia privati adreso erdvė nėra rizikinga viešajame internete.</p>
<h4>Pranašumai ir trūkumai</h4>
<p>Pranašumai</p>
<ol>
<li>asmeninių adresų naudojimas kosmose sumažins viešųjų adresų naudojimą</li>
<li>Įmonės gali laisvai naudotis daugeliu asmeninių adresų, nesąveikaudamos su IANA</li>
<li>Tose sistemose, kurios iš pradžių nereikalavo viešos interneto prieigos, įmonės gali naudoti joms nepriklausančią erdvę. Vėlgi, ši sistema tampa viešuoju internetu, dėl kurio slapstosi ir nepavyksta nuvažiuoti į įvairias sistemas.</li>
</ol>
<p>Trūkumai</p>
<ol>
<li>Miškininkystės ministro reglamentas P12 / 2014.</li>
<li>Kylant į privatų kreipimąsi, įmonė patiria išlaidų, susijusių su visų programėlių šeimininkų ir programų pertvarkymu</li>
<li>Sujungiant kai kuriuos arba visus iš dviejų tinklų, DHCP, priklausomai nuo jų naudojimo, gali padėti sumažinti numeracijos keitimo išlaidas.</li>
</ol>
<h4>Darbiniai aspektai</h4>
<p>RFC, dirbdamas su privačia adreso vieta, turi tam tikrų su tinklo projektavimu ir eksploatavimu susijusių aspektų. Taipogi, kuriant tinklo privatų adresų erdvę, pirmiausia galima sukurti ten, kur reikia viešos interneto prieigos, kad segmentas galėtų būti pritaikytas prie įmonių masto. Taipogi, bendraujant su internetu apskritai, svarbu prisiminti, kad maršrutizatorius turi būti prijungtas prie maršruto filtro, kad asmeniniai adresai nebūtų įtraukti į maršruto lentelę ir patekti į internetą. Taipogi, kai dvi organizacijos turi bendrauti, jos gali koordinuoti savo asmeninio adreso kosmoso naudojimą, kad jos galėtų bendrauti nekeliaudamos viešuoju internetu, bet vietoj to būtų tiesiogiai sujungtos. Paskutinis svarbus argumentas susijęs su tuo, kaip įmonės DNS paslaugos galėtų tapti saugios, nes joms nereikia bendrauti su išoriniais DNS serveriais, dėl kurių viešojo interneto naudotojai negali naudotis įmonės ištekliais.</p>
