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

<p>RFC 791 a été écrit en 1981 pour DARPA (Defense Advanced Research Projects Agency) par l'Institut des sciences de l'information de l'Université de Californie du Sud. Le document est divisé en trois sections, Introduction, Aperçu et Spécifications. Bien que l'introduction et l'aperçu contiennent de très bonnes informations, ce résumé sera axé sur les spécifications, mais il mettra en évidence quelques sections de l'aperçu.</p>
<h4>En-tête</h4>
<p>Comme le montre l'article Frames and Packets sur ce site, l'en-tête IP ressemble à:</p>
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
<h4>Détails de l'en-tête</h4>
<p>Comme vous pouvez le voir, le datagramme contient plusieurs éléments. La fonction de chaque élément est :</p>
<ul>
<li>Version - RFC 791 se réfère spécifiquement à la version 4</li>
<li>En-tête Internet (IHL) - Informe les systèmes de réception de la longueur de l'en-tête et du moment où les données commencent</li>
<li>Type de service (TOS) - Cette valeur de 8 bits est utilisée pour la qualité du service.
<ul>
<li>bit 0-2 sont pour la priorité
<ul>
<li>En milliers - Routine</li>
<li>001 - Priorité</li>
<li>010 - Immédiatement</li>
<li>011 - Flash</li>
<li>100 - Dépassement éclair</li>
<li>101 - CRITIC/ECP</li>
<li>110 - Contrôle du travail sur Internet</li>
<li>111 - Contrôle du réseau</li>
</ul>
</li>
<li>bit 3 est pour le délai normal (0) ou le délai faible (1)</li>
<li>bit 4 est pour un débit normal (0) ou un débit élevé (1)</li>
<li>bit 5 est pour la fiabilité normale (0) ou haute fiabilité (1)</li>
<li>Lorsque RFC 791 a été écrit bits 6 et 7 où réservé pour une utilisation future</li>
</ul>
</li>
<li>Durée totale Est la longueur totale du datagramme en octets jusqu'à 65535 octets. Toutefois, un système doit pouvoir accepter un minimum de 567 octets.</li>
<li>Identification - Utilisée pour réassembler des datagrammes fragmentés</li>
<li>Drapeaux - utilisés avec fragmentation datagramme
<ul>
<li>bit 0 est réservé et doit être 0</li>
<li>bit 1 si défini à 0 permet de fragmenter un datagramme. Si défini à 1 le datagramme ne peut pas être fragmenté</li>
<li>bit 2 si défini à 0 indique la dernière frange. Si on met 1 fragments de plus arrive</li>
</ul>
</li>
<li>Fragment Offset - Indique aux systèmes effectuant la fragmentation datagramme où il peut fragmenter</li>
<li>Temps de vie - Indiqué combien de temps le datagramme peut persister sur le réseau. Si elle atteint 0, le datagramme doit être éliminé</li>
<li>Protocole - Indique le protocole de niveau suivant utilisé dans le datagramme</li>
<li>En-tête Sommes de contrôle - Valide le datagramme à chaque point du réseau</li>
<li>Adresse source - 32 bits</li>
<li>Adresse de destination - 32 bits</li>
<li>Options Il y a beaucoup d'options IPv4 qui peuvent ou non être appliquées. Pour plus de détails, veuillez consulter le RFC complet, en particulier page 15 - 22</li>
<li>À la fin de l'en-tête, le datagramme est rembourré avec 0's jusqu'à ce qu'il se termine sur une limite de 32 bits</li>
</ul>
<h4>Résumé de la RFC</h4>
<p>Comme pour tous les RFC, cette RFC exige que tout individu qui implémente le datagramme IP s'harmonise avec la norme de sorte que toute partie puisse interagir avec le datagramme sur divers systèmes. Dans la section 3, le schéma d'adressage IPv4 est discuté en longueur, de même que les fonctions résumées ci-dessus. Par rapport à IPv4, ce RFC définit les tailles de réseau des classes A, B et C. La classe A alloue 7 bits pour le réseau et 24 bits pour les hôtes. La classe B alloue 14 bits pour le réseau et 16 bits pour les hôtes. La classe C alloue 21 bits pour le réseau et 8 bits pour les hôtes. En plus de traiter les schémas, les fonctions spécifiques de fragmentation et de réassemblage des datagrammes sont discutées en détail au sein de la RFC. Préciser que certaines options peuvent ou non être incluses lorsqu'un paquet est fragmenté.</p>
<p>Se référant à un état antérieur concernant la mise en œuvre du Datagramme IP, le RFC donne également des exemples de ce qui devrait être présenté aux protocoles de couche supérieure pour les éléments de configuration afin de faciliter la communication et la configuration entre les systèmes. Ces élemenets sont les mêmes éléments utilisés pour construire le datagramme.</p>
