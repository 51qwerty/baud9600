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

<h3>Configuração Detalhada</h3>
<p>Por favor, note que a seguinte configuração assume que os sistemas já estão configurados após a documentação de implantação do fornecedor.</p>
<h4>Interruptor IOS Cisco: Servidor DHCP</h4>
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
<p>A configuração acima assume que uma interface já foi configurada para responder às solicitações do DHCP.</p>
<h4>Windows Server 2008 - 2012: Servidor DHCP</h4>
<p>Abrir o Gerenciador DHCP</p>
<p>Clique direito em IPv6</p>
<p>Selecione &quot;Definir Opções Predefinidas</p>
<p>De &quot;Classe de Opções&quot; selecione &quot;Opções Padrão DHCP&quot; e clique em &quot;Adicionar&quot;</p>
<p>Na janela &quot;Tipo de opção&quot;</p>
<ul>
<li>Digite um nome para a nova Opção (ie: capwap-ac-v6)</li>
<li>Definir o Tipo de Dados como &quot;Endereço IPv6&quot;</li>
<li>Digite o código de &quot;52&quot;</li>
<li>clique em &quot;OK e &quot;OK&quot;</li>
</ul>
<p>Para atribuir a nova opção a um escopo</p>
<ul>
<li>Expandir o Âmbito do IPv6</li>
<li>Clique com o botão direito &quot;Opções de escopo&quot;</li>
<li>Selecione &quot;Opções de Configuração&quot;
<ul>
<li>Na Janela Opções do Escopo</li>
<li>Lista de opções disponíveis - selecione a opção &quot;00052 capwap-ac-v6&quot;</li>
<li>No campo &quot;Novo endereço IPv6&quot; digite os endereços MGMT IPv6 para os controladores primários, secundários e terciários.</li>
<li>Clique em Adicionar</li>
</ul>
</li>
</ul>
<h4>Linux ISC (makers of BIND) DHCP Server</h4>
<p>Abrir &quot;dhcpd6.conf</p>
<p>definir a nova opção</p>
<pre><code class="language-sh">option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
</code></pre>
<p>Localizado o escopo IPv6</p>
<pre><code class="language-sh">option dhcp6.capwap-ac-v6 code 52 = [Controller IPv6 Addresses in an array seperated by , and line terminated by ; ]
</code></pre>
<p>Reiniciar o Serviço DHCPv6</p>
<pre><code class="language-sh">service isc-dhcp-server6 restart
</code></pre>
