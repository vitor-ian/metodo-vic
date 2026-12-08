import { p, h, lista, dica, atencao, tabela, pergunta, cap } from '../blocos.js'

export default {
  capitulos: [
    cap('base', 'Para que serve este formulário', [
      p(
        'O formulário de vestimenta reúne medidas, preferência de caimento e o guarda-roupa atual, mais duas fotos de corpo inteiro (de frente e de lado). Com isso você monta orientações de caimento, uma lista de peças prioritárias e combinações para as ocasiões em que ele trava.'
      ),
      p(
        'Se o cliente também respondeu a coloração e o diagnóstico, use os três juntos: **a coloração define as cores, o diagnóstico define a mensagem e a vestimenta define formas e peças.**'
      ),
      atencao(
        'Peso, medidas e partes do corpo que a pessoa quer disfarçar são assuntos sensíveis. Fale do caimento da roupa, nunca do corpo: "esta modelagem cai melhor em você", não "isto esconde a barriga".',
        'Cuidado com a conversa'
      )
    ]),

    cap('corpo', 'Etapa 1: Seu corpo', [
      pergunta(
        'vestimenta.medidas',
        'Altura e peso dão a escala. Abaixo de 1,70 m, proporções contínuas (cores parecidas em cima e embaixo) alongam. Acima de 1,85 m, quebras horizontais equilibram.'
      ),
      pergunta(
        'vestimenta.tamanhos',
        'Ajuda a indicar lojas e modelagens. Tamanhos muito diferentes entre camisa e calça mostram uma proporção diferente entre tronco e pernas.'
      ),
      pergunta(
        'vestimenta.valorizar',
        'O que destacar. Ombros e peito: peças ajustadas no tronco, gola V ou polo. Braços: manga curta terminando no meio do bíceps. Pernas: calça ajustada sem apertar. Altura: monocromia e linhas verticais.'
      ),
      pergunta(
        'vestimenta.disfarcar',
        'O que suavizar. A tabela abaixo resume o que funciona para cada caso.'
      ),
      tabela(
        ['Para suavizar', 'Funciona', 'Evite'],
        [
          [
            'Barriga',
            'Camisa por fora com barra reta, tecido com estrutura, blazer aberto, cor escura no tronco.',
            'Camiseta colada, tecido fino que marca, cinto chamativo.'
          ],
          [
            'Quadril',
            'Ombros estruturados, calça de corte reto, cor escura embaixo.',
            'Bolsos volumosos, calça muito justa.'
          ],
          [
            'Braços finos',
            'Barra da manga dobrada, tecido encorpado, manga longa dobrada até o antebraço.',
            'Mangas largas e compridas.'
          ],
          [
            'Pernas finas',
            'Calça reta ou levemente afunilada, tecido encorpado, barra sem sobra.',
            'Skinny muito justa, bermuda larga.'
          ],
          [
            'Baixa estatura',
            'Monocromia, cós no lugar, barra sem sobra, sapato da cor da calça, blazer curto.',
            'Cortes horizontais fortes, barra longa, peças compridas demais.'
          ],
          [
            'Alta estatura',
            'Quebra de cor entre tronco e pernas, camadas, barra com leve dobra.',
            'Peças curtas demais, listras verticais finas.'
          ]
        ]
      ),
      pergunta(
        'vestimenta.caimento',
        'Preferência pessoal: respeite. Mas corrija o tamanho, porque "solto" não é dois números acima.'
      ),
      h('As fotos de corpo'),
      p(
        'Na foto de frente, observe a largura dos ombros em relação ao quadril e onde fica a cintura. Na de lado, a postura e o comprimento das peças que ele já veste. Repare no caimento atual: ombro da camisa caindo no braço e barra embolando no sapato são os erros mais comuns, e os mais fáceis de corrigir.'
      ),
      tabela(
        ['Peça', 'Caimento certo'],
        [
          [
            'Camisa',
            'Costura do ombro no osso do ombro; manga até o pulso; abotoada sem repuxar em X no peito.'
          ],
          [
            'Camiseta',
            'Manga no meio do bíceps; barra cobrindo o cós sem passar do meio do bolso da calça.'
          ],
          [
            'Calça',
            'Cós firme na cintura sem o cinto apertar; barra tocando de leve o sapato, sem sobra.'
          ],
          [
            'Blazer',
            'Ombro no lugar; manga mostrando cerca de 1 cm do punho da camisa; comprimento cobrindo o bumbum.'
          ]
        ]
      )
    ]),

    cap('guarda-roupa', 'Etapa 2: Seu guarda-roupa', [
      pergunta(
        'vestimenta.pecas',
        'O inventário. Monte a proposta a partir do que ele já usa: quem vive de camiseta e jeans começa melhorando a camiseta e o jeans, não comprando um terno.'
      ),
      pergunta(
        'vestimenta.ocasiao_dificil',
        'É a dor mais concreta do formulário. Resolva essa ocasião com uma combinação completa e ele vai sentir o valor da consultoria na primeira vez que usar.'
      ),
      pergunta(
        'vestimenta.investimento',
        'Define a lista de compras. Básico: poucas peças versáteis. Moderado: inclua alfaiataria e um bom calçado. Alto: invista em tecido e em ajuste com costureiro.'
      ),
      pergunta(
        'vestimenta.compras',
        'Quem compra online precisa de medidas e de lojas com tabela confiável. Quem compra em loja precisa saber o que pedir para provar.'
      )
    ]),

    cap('capsula', 'Montando a entrega', [
      p('Uma boa entrega de vestimenta é curta e prática:'),
      lista(
        [
          '**Três regras de caimento** para o corpo dele. Ex.: barra sem sobra, camisa por fora com barra reta, monocromia para alongar.',
          '**Peças-chave**: de 8 a 12 peças que combinam entre si, nas cores da paleta.',
          '**Lista de compras** em ordem de prioridade, dentro do investimento que ele marcou.',
          '**Uma combinação completa** para a ocasião difícil.',
          '**O que ajustar no costureiro**: muitas vezes vale mais ajustar do que comprar.'
        ],
        true
      ),
      h('Peças-chave por estilo'),
      tabela(
        ['Estilo', 'Peças-chave'],
        [
          [
            'Natural Esportivo',
            'Camisetas lisas de malha boa, jeans reto, jaqueta leve, tênis branco.'
          ],
          [
            'Clássico Tradicional',
            'Camisa branca e azul, calça de alfaiataria cinza, blazer marinho, sapato marrom.'
          ],
          [
            'Elegante',
            'Malha fina, calça de alfaiataria, blazer desestruturado, mocassim.'
          ],
          [
            'Criativo',
            'Uma peça de destaque (estampa, cor ou textura) sobre base neutra, tênis diferente.'
          ],
          [
            'Romântico',
            'Tecidos macios, tricô, camisas em tons suaves, linhas arredondadas.'
          ],
          [
            'Sexy',
            'Peças ajustadas ao corpo, gola V, camisa com botões abertos, couro.'
          ],
          [
            'Dramático',
            'Preto, contraste forte, cortes retos e modernos, sobreposições.'
          ]
        ]
      ),
      dica(
        'No retorno, peça uma foto com a combinação montada. É o melhor depoimento que você pode ter e mostra o que ainda precisa de ajuste.',
        'Na prática'
      )
    ]),

    cap('indicacoes', 'Roupas e sapatos indicados', [
      p(
        'Quando o formulário chega, o painel indica **três roupas e três sapatos** do catálogo do Método VIC. Cada peça do catálogo foi pensada para um dos 7 estilos do visagismo, e o estilo do cliente é o que mais pesa na escolha.'
      ),
      tabela(
        ['O que conta', 'De onde vem'],
        [
          [
            'Estilo',
            'Diagnóstico visagista e coloração (o estilo escolhido e as palavras que ele quer transmitir).'
          ],
          [
            'Peças que mais usa',
            'Etapa 2 deste formulário. Peças do tipo que ele já usa sobem na lista.'
          ],
          [
            'Caimento',
            'Etapa 1. Quem prefere solto não recebe peças justas no topo.'
          ],
          ['Ocasiões', 'Coloração: trabalho, eventos, fim de semana, viagens.'],
          [
            'Investimento',
            'Etapa 2. Pouco puxa peças acessíveis; alto libera as premium.'
          ]
        ]
      ),
      lista(
        [
          'Abra a resposta de vestimenta no painel. As indicações ficam no topo, com o **preço médio** de cada peça.',
          'Confira os motivos embaixo de cada item. Se não fizer sentido, toque em **Trocar** e escolha outra peça, com filtro por tipo.',
          'Use as indicações como as primeiras peças da lista de compras da entrega.'
        ],
        true
      ),
      atencao(
        'O preço médio é uma referência de mercado e muda com o tempo e a loja. Confira antes de passar um valor fechado para o cliente.'
      )
    ])
  ]
}
