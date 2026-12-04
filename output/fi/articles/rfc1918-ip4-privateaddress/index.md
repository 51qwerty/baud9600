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

<p>RFC 1918 kirjoitettiin vuonna 1996, ja se jakaa useita osoitepalikoita yksityisyritysten internetiin. Asiakirja kirjoitettiin, koska se tuli todiste siitä, että IPv4 osoite tilaa oli rajoitettu ja lopulta kulutettaisiin. Jakamalla osoitetilaa julkiseen käyttöön ja käyttämällä NAT:n sääntöjä kokonainen organisaatio, joka koostui tuhansista tietokonejärjestelmistä, voisi palata yhden tai useamman julkisen osoitteen taakse. Ennen tätä RFC oli yleistä, että organisaatiot ostivat suuria osoitepalikoita yksityiseen käyttöön. Joissakin tapauksissa nämä järjestelmät eivät välttämättä koskaan kommunikoi laajemman internetin kanssa. Jotkut esimerkit tunnetuista jaosta ovat General Electric Company, joka omistaa 3.0.0.0/8, IBM, joka omistaa 9.0.0/8, ja Hewlett-Packert Company, joka omistaa 15.0.0.0/8 ja 16.0.0/8. Lisätietoja osoitteiden jaosta:<a href="http://www.iana.org/">IANA</a>. Tämä RFC sisältää kolme kategorioita tietokonejärjestelmän, Private Address Space allocations, edut ja disadvatages käyttää yksityinen osoitetilaa, sekä joitakin toiminnallisia näkökohtia.</p>
<h4>Katagoriat</h4>
<p>RFC kutsuu esiin kolme erityistä katagoriota isäntien sisällä yritys. Ne ovat:</p>
<ul>
<li>Isännät organisaatiossa, joka ei kommunikoi organisaation ulkopuolella</li>
<li>Isännät organisaatiossa, joka tarvitsee rajoitetun pääsyn ulkopuolisiin järjestelmiin</li>
<li>Isännät, jotka tarvitsevat verkkoyhteyksiä organisaation ulkopuolella.</li>
</ul>
<p>Ensimmäisen ja toisen ryhmän katsotaan olevan &quot;yksityisiä&quot; järjestelmiä, joissa kolmatta ryhmää pidetään &quot;julkisina.&quot; Syy järjestelmät on ryhmitelty kolmeen katagorioihin, koska se auttaa helpottamaan osoitteiden käyttöä organisaatiossa ja on kehys, jossa käytetään julkista osoitetilaa ja yksityistä osoitetilaa.</p>
<h4>Yksityinen osoitealue</h4>
<p>IANA varasi 10,0.0.0/8, 172.16.0.0/12 ja 192.160,0/16 yksityisiksi osoitepalikoiksi. Ennen Classless Interdomain Routing 10/8 on yksi luokan A verkko. 172.16/12 on 16 vierekkäistä B-luokan verkkoja, ja 192.168/16 on 256 C-luokan sarja. Koska tämä osoitetila on varattu yksityiskäyttöön organisaatioille ei tarvitse olla vuorovaikutuksessa IANAn kanssa osoitetilaa käytettäessä. Toinen tärkeä huomautus on, että kaikki yksityinen osoitetila ei ole kierrätettävissä julkisessa internetissä.</p>
<h4>Edut ja haitat</h4>
<p>Edut</p>
<ol>
<li>yksityinen osoitteiden käyttö vähentää julkisten osoitteiden kulutusta</li>
<li>Yrityksillä on vapaus käyttää useita yksityisiä osoitetiloja ilman vuorovaikutusta IANAN kanssa</li>
<li>Yritykset voivat käyttää tilaa, joka ei kuulunut heille järjestelmässä, joka ei alun perin tarvinnut julkista internetyhteyttä. Myöhemmin tämä järjestelmä yleiseen internetiin, joka johtaa abmigouse-osoitteeseen ja kyvyttömyys matkustaa eri järjestelmiin.</li>
</ol>
<p>Haitat</p>
<ol>
<li>Yrityksen olisi käytettävä joko kaikkia julkisia tai yksityisiä osoitteita tai sisäisestä reitityksestä voi tulla ongelma.</li>
<li>Yrityksen siirtyessä kohti yksityistä käsittelyä aiheutuu kustannuksia, jotka liittyvät kaikkien isäntien uudelleenkäsittelyyn ja hakemusten uudelleenmäärittelyyn</li>
<li>Kun yritykset yhdistävät joitakin tai kaikkia verkkoja, ne on numeroitava uudelleen.</li>
</ol>
<h4>Toiminnalliset näkökohdat</h4>
<p>Yksityisen osoitetilan kanssa tehtävän yhteistyön yhteydessä on esitetty joitakin verkon suunnitteluun ja toimintaan liittyviä näkökohtia. Kun esimerkiksi suunnitellaan verkko-yksityistä osoitetilaa, se voidaan suunnitella ensin silloin, kun tarvitaan julkinen internet-yhteys, joka voidaan suunnitella helpottamaan laajaa yritystoimintaa. Myös vuorovaikutuksessa internetin kanssa on tärkeää muistaa sijoittaa reittisuodatin yrityksen reitittimeen, jotta voidaan estää yksityisten osoitteiden lisääminen reittitauluun ja ruiskuttaminen internetiin yleensä. Samoin kun kahden organisaation on kommunikoitava, ne voivat koordinoida henkilökohtaisten osoitteidensa käyttöä siten, että ne voivat kommunikoida ilman, että ne kiertävät julkista internetiä, mutta ovat sen sijaan suoraan yhteydessä toisiinsa. Viimeinen merkittävä näkökohta liittyy siihen, miten yritys DNS palvelut voisivat tulla turvallisia, koska niiden ei tarvitse kommunikoida ulkoisten DNS-palvelimet, jotka estävät käyttäjiä käyttää yrityksen resursseja.</p>
