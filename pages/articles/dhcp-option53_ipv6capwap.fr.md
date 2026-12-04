<!--
.. title: DHCP Option 52
.. slug: dhcp-option53_ipv6capwap
.. date: 2025-12-26 15:00:00 UTC
.. tags: networking, calculator, tool
.. category:
.. link:
.. description: DHCP Option 52 - Networking reference article
.. type: text
-->

<h3>Configuration détaillée</h3>
<p>Veuillez noter que la configuration suivante suppose que les systèmes sont déjà configurés après la documentation de déploiement du fournisseur.</p>
<h4>Cisco IOS Switch: Serveur DHCP</h4>
<pre><code class="language-sh">configure terminal

ipv6 dhcp pool [pool name]

address prefix [IPv6-prefix] lifetime [TTL in seconds 5 to 4294967295 OR infinite]

link-address [IPv6-prefix]

vendor-specific [Vendor ID]

suboption [number 1-65535] [IPv6 Address or ASCII text or HEX string *dependant on option used*]

  * For option 52
  * suboption 52 [array of IPv6 Controller Addresses seperated by , or ; ]

end
</code></pre>
<p>La configuration ci-dessus suppose qu'une interface a déjà été configurée pour répondre aux demandes DHCP.</p>
<h4>Serveur Windows 2008 - 2012: Serveur DHCP</h4>
<p>Ouvrir le gestionnaire DHCP</p>
<p>Cliquez avec le bouton droit IPv6</p>
<p>Sélectionnez &quot;Set Options prédéfinies</p>
<p>Dans &quot;Classe des options&quot;, sélectionnez &quot;DHCP Standard Options&quot; et cliquez sur &quot;Ajouter&quot;</p>
<p>Dans la fenêtre &quot;Type d'option&quot;</p>
<ul>
<li>Saisissez un nom pour la nouvelle option (c'est-à-dire : capwap-ac-v6)</li>
<li>Définir le type de données à &quot;adresse IPv6&quot;</li>
<li>Entrez le code de &quot;52&quot;</li>
<li>cliquez sur &quot;OK et &quot;OK&quot;</li>
</ul>
<p>Attribuer la nouvelle option à une portée</p>
<ul>
<li>Expand IPv6 Portée</li>
<li>Cliquez droit sur &quot;Options d'étendue&quot;</li>
<li>Sélectionnez &quot;Configurer les options&quot;
<ul>
<li>Dans la fenêtre Options de portée</li>
<li>Liste des options disponibles - sélectionnez l'option &quot;00052 capwap-ac-v6&quot;</li>
<li>Dans le champ &quot;Nouvelle adresse IPv6&quot;, entrez les adresses MGMT IPv6 pour les contrôleurs primaires, secondaires et tertiaires.</li>
<li>Cliquez sur Ajouter</li>
</ul>
</li>
</ul>
<h4>Linux ISC (décideurs de BIND) Serveur DHCP</h4>
<p>Ouvrir &quot;dhcpd6.conf</p>
<p>définir la nouvelle option</p>
<pre><code class="language-sh">option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
</code></pre>
<p>Localisation de la portée IPv6</p>
<pre><code class="language-sh">option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
</code></pre>
<p>Redémarrer le service DHCPv6</p>
<pre><code class="language-sh">service isc-dhcp-server6 restart
</code></pre>
