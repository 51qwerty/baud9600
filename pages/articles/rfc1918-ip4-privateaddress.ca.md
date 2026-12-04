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

<p>El RFC 1918 va ser escrit al 1996 i aporta diversos blocs d'adreça per a utilitzar en empreses privades. El document es va escriure com es va convertir en evidant que l' espai d' adreça IPv4 estava limitat i finalment es consumiria. Tota la localització de l'espai d'adreça per a ús públic i usant les regles NAT tota una organització composada per milers de sistemes informàtics es poden tornar a connectar darrere d'una o més adreces públiques. Abans d'aquest RFC era comú per a organitzacions comprar grans blocs d'espai d'adreça per a ús privat. En alguns casos aquests sistemes poden no comunicar-se amb Internet més àmplia. Alguns exemples d' assignacions conegudes són la Companyia Electric General 0. 0/8, IBM que és propietari de 9. 0. 0/8, i Hewlett-Packert propietari de 15. 0. 0/8 i 16. 0. 0. 0/8. 0. 0/8. Per a detalls addicionals sobre l' assignació d' adreces pública visiteu la<a href="http://www.iana.org/">ANA</a>. Aquest RFC conté tres catagòries del sistema d' ordinadors, assignacions espacials de l' adreça privada, avantatges de i disadvaatges per utilitzar espais d' adreça privada, així com algunes consideracions operatives.</p>
<h4>Catagòries</h4>
<p>El RFC crida a tres catagòries específiques de màquines dins d'una empresa. Són:</p>
<ul>
<li>Ordinadors dins l'organització que no es comunicaran fora de l'organització</li>
<li>Ordinadors dins l'organització que necessiten accés limitat a sistemes externs</li>
<li>Ordinadors que necessiten connectivitat en xarxa fora de l'organització.</li>
</ul>
<p>El primer i segon grup es consideren sistemes privats on el tercer grup es considera &quot;public.&quot; Els sistemes de motius s'agrupen en tres catagòries és que ajuda a facilitar l'ús de l'adreça dins d'una organització i és un marc per a on utilitzar espai d'adreça públic i espai privat.</p>
<h4>Intervals d' adreça privada</h4>
<p>L'NANA reservat 1, 0. 0/8, 172, 172, 0. 0/12, i 255. 0. 0/16 com a blocs d' adreça privada. Abans del domini Interdomini sense classe, Routing 10/8 és una única classe Una xarxa. 172.16/12 és una sèrie de 16 xarxes contigües B, i 192.16/16 és un grup de 256 tipus de classe conigus. Atès que aquest espai d' adreça està reservat per a organitzacions d' ús privats no cal interactuar amb la IANA quan s' usa l' espai d' adreça. Una altra nota important és que tot l'espai d'adreça privat no és perjudicial per Internet pública.</p>
<h4>Avantatges i ampliacions</h4>
<p>Avantatges</p>
<ol>
<li>l' ús d' espai d' adreces privat disminuirà el consum d' adreces públiques</li>
<li>Les empreses tenen llibertat per utilitzar un gran nombre d'espais privats sense interactuar amb l'ANA</li>
<li>Les empreses poden utilitzar espai que no els pertany en un sistema que inicialment no requereixia accés a Internet pública. Més tard, aquest sistema a Internet pública que resulta en el recurs abmigouse adreçant-se i una incapacitat per recórrer als diversos sistemes.</li>
</ol>
<p>Avantatges de diferència</p>
<ol>
<li>Una empresa hauria d'utilitzar tot públic o totes les relacions privades, o l'influència interna pot esdevenir un problema.</li>
<li>Com una empresa mou cap a l' adreça privada hi ha un cost associat a la readreça de totes les màquines i reconfigurar aplicacions</li>
<li>Quan les empreses es fusionaran algunes o totes les dues cadenes hauran de tornar a enumerar-se, però DHCP pot ajudar a reduir el cost dels sistemes de renumeració depenent del seu ús.</li>
</ol>
<h4>Expancions de l'operació</h4>
<p>En treballar amb espais d' adreça privada hi ha algunes consideracions incloses en aquest RFC relacionades amb el disseny de xarxa i les operacions. Per exemple, quan es dissenya una adreça privada de xarxa es pot dissenyar primer on es requereix accés a Internet pública aquest segment per tal de dissenyar una empresa molt àmplia. També quan s'interposen amb Internet en gran mesura la seva importància de recordar posar un filtre de ruta en l' encaminador d'empresa per evitar que s' afegiran adreces privades a la taula de ruta i injectar a Internet en gran mesura. De la mateixa manera, quan dues organitzacions han de comunicar-se poden coordinar el seu ús privat d'adreça per tal que puguin comunicar-se sense traverssar la Internet pública però en comptes d'això estan directament connectats. L'última consideració important relacionada amb com els serveis d'empresa DNS es poden assegurar ja que no necessiten comunicar-se amb servidors DNS externs que impedeixen que els usuaris a Internet pública puguin accedir als recursos empresarials.</p>
