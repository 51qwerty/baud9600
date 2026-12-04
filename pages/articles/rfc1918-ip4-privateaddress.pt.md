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

<p>RFC 1918 foi escrito em 1996 e aloca vários blocos de endereços para uso em empresas privadas internet. O documento foi escrito à medida que se tornou evidente que o espaço de endereço IPv4 era limitado e que eventualmente seria consumido. Ao alocar espaço de endereço para uso público e usando as regras NAT, uma organização inteira composta por milhares de sistemas de computador poderia relocar atrás de um ou mais endereços públicos. Antes desta RFC era comum para as organizações comprar grandes blocos de espaço de endereço para uso privado. Em alguns casos, esses sistemas podem nunca se comunicar com a internet mais ampla. Alguns exemplos de alocações bem conhecidas são a General Electric Company que possui 3.0.0.0/8, a IBM que possui 9.0.0.0/8, e a Hewlett-Packert Company que possui 15.0.0.0/8 e 16.0.0.0/8. Para mais informações sobre a atribuição de endereços públicos, visite o<a href="http://www.iana.org/">IANA</a>Este RFC contém três catagorias de sistema de computador, alocações de Espaço de Endereço Privado, as vantagens e desavantagens ao uso de espaço de endereço privado, bem como algumas considerações operacionais.</p>
<h4>Catagorias</h4>
<p>A RFC chama três catagorias específicas de hospedeiros dentro de uma empresa. São eles:</p>
<ul>
<li>Hosts dentro da organização que não se comunica fora da organização</li>
<li>Hosts dentro da organização que precisam de acesso limitado a sistemas externos</li>
<li>Hosts que precisam de conectividade de rede fora da organização.</li>
</ul>
<p>O primeiro e o segundo grupo são considerados sistemas &quot;privados&quot; onde como terceiro grupo são considerados &quot;públicos&quot;. A razão pela qual os sistemas são agrupados em três catagorias é que ajuda a facilitar o uso do endereço dentro de uma organização e é uma estrutura para onde usar o espaço de endereço público versus espaço de endereço privado.</p>
<h4>Intervalos de endereços privados</h4>
<p>A IANA reservou 10.0.0.0/8, 172.16.0.0/12 e 192.168.0.0/16 como blocos de endereços privados. Antes de Classless Interdomain Routing 10/8 é uma única rede classe A. 172.166/12 é um conjunto de 16 redes de classe B contíguas, e 192.168/16 é um grupo de 256 redes de classe C contíguas. Uma vez que este espaço de endereço foi reservado para organizações de uso privado não precisa interagir com o IANA ao usar o espaço de endereço. Outra nota importante é que todo o espaço de endereço privado não é routable na internet pública.</p>
<h4>Vantagens e Desvantagens</h4>
<p>Vantagens</p>
<ol>
<li>uso de espaço de endereço privado irá diminuir o consumo de endereços públicos</li>
<li>As empresas têm liberdade para usar um grande número de espaços de endereços privados sem interagir com a IANA</li>
<li>As empresas podem usar espaço que não lhes pertencia em um sistema que inicialmente não exigia acesso público à internet. Em seguida, mais tarde, esse sistema para a internet pública, que resulta em abmigouse endereçamento e uma incapacidade de dirigir para os vários sistemas.</li>
</ol>
<p>Desvantagens</p>
<ol>
<li>Uma empresa deve utilizar todos os endereços públicos ou privados ou roteamento interno pode tornar-se um problema.</li>
<li>Como uma empresa se move para o endereçamento privado, há um custo associado a re-endereçar todos os hosts e reconfigurar aplicativos</li>
<li>Quando as empresas fundem algumas ou todas as duas redes terão de ser renumeradas, no entanto o DHCP pode ajudar a reduzir o custo de sistemas de renumeração, dependendo do seu uso.</li>
</ol>
<h4>Considerações operacionais</h4>
<p>Ao trabalhar com espaço de endereço privado há algumas considerações fornecidas dentro deste RFC relacionadas com o projeto e operações de rede. Por exemplo, ao projetar uma rede de espaço de endereço privado pode ser projetado primeiro, em seguida, onde o acesso à internet pública é necessário que o segmento pode ser projetado para facilitar a adesão da empresa ampla. Também quando interage com a internet em geral, é importante lembrar de colocar um filtro de rota no roteador empresarial para evitar que endereços privados sejam adicionados à tabela de rota e injetados na internet em geral. Da mesma forma, quando duas organizações precisam se comunicar, elas podem coordenar seu uso de espaço de endereço privado, de modo que elas possam se comunicar sem atravessar a internet pública, mas em vez disso serem diretamente conectadas. A última grande consideração relacionada com como os serviços DNS corporativos podem se tornar seguros, pois eles não precisam se comunicar com servidores DNS externos, o que impede os usuários na internet pública de acessar recursos empresariais.</p>
