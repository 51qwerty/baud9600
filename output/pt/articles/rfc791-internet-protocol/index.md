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

<p>RFC 791 foi escrito em 1981 para DARPA (Defense Advanced Research Projects Agency) pela Information Sciences Institute University of Southern California. O documento é quebrado em três seções, Introdução, Visão geral e especificações. Embora a Introdução e Visão Geral tenham informações muito boas, este resumo se concentrará nas especificações, mas destacará algumas seções da visão geral.</p>
<h4>Cabeçalho</h4>
<p>Como visto no artigo Frames and Packets neste site o cabeçalho IP se parece com:</p>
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
<h4>Detalhes do Cabeçalho</h4>
<p>Como você pode ver o datagram contém vários elementos. A função para cada elemento é:</p>
<ul>
<li>Versão - RFC 791 refere-se especificamente à versão 4</li>
<li>Internet Header Length (IHL) - Informa os sistemas de recepção do comprimento do cabeçalho e quando os dados começam</li>
<li>Tipo de Serviço (TOS) - Este valor de 8 bits é usado para a qualidade do serviço.
<ul>
<li>bit 0-2 são para Precedência
<ul>
<li>000 - Rotina</li>
<li>001 - Prioridade</li>
<li>010 - Imediato</li>
<li>011 - Flash</li>
<li>100 - Substituição por Flash</li>
<li>101 - CRITÉRIO/PCE</li>
<li>110 - Controle de Internetwork</li>
<li>111 - Controle de Rede</li>
</ul>
</li>
<li>bit 3 é para atraso normal (0) ou atraso baixo (1)</li>
<li>bit 4 é para rendimento normal (0) ou alto rendimento (1)</li>
<li>bit 5 é para confiabilidade normal (0) ou alta confiabilidade (1)</li>
<li>Quando RFC 791 foi escrito bits 6 e 7 onde reservado para uso futuro</li>
</ul>
</li>
<li>Comprimento total - É o comprimento total do datagram em bytes até 65535 octets. No entanto, um sistema deve ser capaz de aceitar um mínimo de 567 octets.</li>
<li>Identificação - Usado para remontar os gráficos de dados fragmentados</li>
<li>Bandeiras - usadas com fragmentação de datagram
<ul>
<li>bit 0 é reservado e deve ser 0</li>
<li>bit 1 se definido como 0 permite que um datagram seja fragmentado. Se configurado para 1 o datagram não pode ser fragmentado</li>
<li>bit 2 se ajustado para 0 indicou o último fragement. Se definido para 1 mais fragmentos estão chegando</li>
</ul>
</li>
<li>Fragmento Offset - Diz aos sistemas que realizam a fragmentação de datagram onde pode fragmentar</li>
<li>Time to Live - Indicado quanto tempo o datagram pode persistir na rede. Se atingir 0 o datagram deve ser eliminado</li>
<li>Protocolo - Indica o próximo nível de protocolo utilizado no datagram</li>
<li>Header Checksum - Valida o datagram em cada ponto através da rede</li>
<li>Endereço de origem - 32 bits</li>
<li>Endereço de destino - 32 bits</li>
<li>Opções - Existem muitas opções IPv4 que podem ou não ser aplicadas. Para mais detalhes, leia o RFC completo especificamente páginas 15 - 22</li>
<li>No final do cabeçalho, o datagram é acolchoado com 0's até terminar com um limite de 32 bits</li>
</ul>
<h4>Resumo da RFC</h4>
<p>Como com todos os RFC's este RFC requer que qualquer indivdual que implementa o IP datagram alinha-se com o padrão de tal forma que qualquer parte pode interagir com o datagram em diversos sistemas. Na Secção 3, o esquema de tratamento IPv4 é discutido em comprimento como são as funções resumidas acima. Em relação ao IPv4 este RFC define tamanhos de rede Classe A, B e C. Classe A aloca 7 bits para rede e 24 bits para hosts. Classe B aloca 14 bits para rede e 16 bits para hosts. Classe C aloca 21 bits para rede e 8 bits para hosts. Além de abordar os esquemas, as funções específicas de fragmentação e reassemblagem de dados são discutidas em grande detalhe no âmbito da RFC. Especificando que algumas opções podem ou não ser incluídas quando um pacote está fragmentado.</p>
<p>Referendo-se a um statment anterior sobre a implementação do IP Datagram, o RFC também dá exemplos sobre o que deve ser apresentado aos protocolos de camada superior para elementos de configuração para facilitar uma comunicação e configuração mais fácil entre sistemas. Estes elemenets são os mesmos elementos usados para construir o datagram.</p>
