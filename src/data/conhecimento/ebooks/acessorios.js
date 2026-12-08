import { p, h, lista, dica, atencao, tabela, pergunta, cap } from '../blocos.js'

export default {
  capitulos: [
    cap('base', 'Detalhe que comunica', [
      p(
        'Acessórios são a parte da imagem que mais muda com menos dinheiro e menos esforço. Um relógio do tamanho certo, um cinto que conversa com o sapato e óculos que respeitam o rosto fazem mais do que uma roupa nova.'
      ),
      p(
        'O formulário tem três etapas: o que ele usa hoje, o que ele procura e quanta presença quer. Com as respostas, o painel já indica **três relógios e três acessórios** do catálogo do Método VIC. Este guia explica como ler as respostas e como ajustar essas indicações.'
      )
    ]),

    cap('usa', 'Etapa 1: O que você usa', [
      pergunta(
        'acessorios.usa',
        'O ponto de partida. Quem não usa nada deve começar com uma ou duas peças, não com cinco.'
      ),
      pergunta(
        'acessorios.metal',
        'Cruze com a coloração, se houver: prata favorece subtons frios; dourado, quentes. Regra simples: relógio, fivela do cinto e anéis no mesmo metal.'
      ),
      pergunta(
        'acessorios.relogio',
        'Mostra o gosto e o hábito. Quem usa smartwatch todo dia dificilmente troca. Proponha um segundo relógio, para ocasiões.'
      ),
      pergunta(
        'acessorios.oculos',
        'Quem usa óculos de grau o tempo todo tem o acessório mais visível do rosto. A armação precisa conversar com o formato do rosto e com o corte.'
      ),
      pergunta(
        'acessorios.punho',
        'Decide o tamanho da caixa do relógio. Se ele não sabe, a foto do pulso da coloração ajuda, ou peça para medir com uma fita.'
      ),
      tabela(
        ['Punho', 'Caixa do relógio'],
        [
          ['Fino (até 16 cm)', '34 a 39 mm'],
          ['Médio (16 a 18 cm)', '38 a 42 mm'],
          ['Largo (acima de 18 cm)', '42 mm ou mais']
        ]
      ),
      h('Óculos e formato do rosto'),
      tabela(
        ['Rosto', 'Armação que equilibra'],
        [
          ['Redondo', 'Retangular ou quadrada, com ângulos.'],
          ['Quadrado', 'Redonda ou oval, que suaviza a mandíbula.'],
          ['Oval', 'Quase todas. Cuide só da proporção com o rosto.'],
          ['Retangular', 'Armação alta ou aviador, que encurta o rosto.'],
          [
            'Triangular',
            'Com a parte de cima marcada (browline), que dá largura à testa.'
          ],
          [
            'Triângulo invertido',
            'Leve, sem aro em cima ou com a base mais larga.'
          ],
          ['Losango', 'Oval ou browline, sem largura extra nas maçãs.']
        ]
      )
    ]),

    cap('procura', 'Etapa 2: O que você procura', [
      pergunta(
        'acessorios.quer',
        'O que ele quer comprar. As indicações dão prioridade a esses tipos.'
      ),
      pergunta(
        'acessorios.estilo_geral',
        'Até dois estilos. É o filtro principal das indicações de acessórios.'
      ),
      pergunta(
        'acessorios.relogio_estilo',
        'Os tipos de relógio. Clássico e minimalista para trabalho e ocasiões formais; mergulho, cronógrafo e aviador para um dia a dia mais esportivo; smart para quem quer funções.'
      ),
      pergunta(
        'acessorios.pulseira',
        'Couro é mais formal; aço, versátil; borracha e tecido, esportivos. Uma pulseira extra muda a cara do mesmo relógio.'
      ),
      pergunta(
        'acessorios.investimento',
        'As indicações respeitam a faixa. "Sem preferência" libera todas, e você pode mostrar opções de faixas diferentes.'
      )
    ]),

    cap('presenca', 'Etapa 3: Presença', [
      pergunta(
        'acessorios.presenca',
        'No lado discreto: caixa fina, mostrador limpo, uma peça por vez. No lado marcante: relógios maiores, metais em destaque, pulseiras sobrepostas.'
      ),
      pergunta(
        'acessorios.ocasioes',
        'Mostra onde investir. Trabalho e reuniões pedem relógio e cinto; eventos e encontros aceitam peças com mais presença.'
      ),
      pergunta(
        'acessorios.duvida',
        'Responda essa dúvida no atendimento. É a pergunta de que ele vai lembrar.'
      ),
      h('Regras que não falham'),
      lista([
        'Cinto e sapato do mesmo material e tom: couro marrom com couro marrom.',
        'Metais na mesma cor: relógio, fivela e anel.',
        'Um ponto de destaque por vez. Relógio marcante pede pulso sem outras pulseiras chamativas.',
        'Relógio social cabe dentro do punho da camisa.',
        'Em ambiente formal, corrente por dentro da camisa.'
      ])
    ]),

    cap('indicacoes', 'As indicações automáticas', [
      p(
        'Quando o formulário chega, o painel cruza as respostas com o catálogo e mostra três relógios e três acessórios. Cada item do catálogo tem características marcadas: estilo, metal, pulseira, tamanho da caixa, presença, ocasiões e faixa de preço. Cada característica que bate com uma resposta soma pontos, e o painel mostra os motivos embaixo de cada item.'
      ),
      p(
        'Se o cliente também respondeu a coloração ou o diagnóstico visagista, o estilo escolhido lá também conta.'
      ),
      lista(
        [
          'Abra a resposta de acessórios no painel. As indicações ficam no topo.',
          'Confira os motivos de cada item. Se não fizer sentido para esse cliente, toque em **Trocar**.',
          'A lista de troca vem ordenada do que mais combina para o que menos combina, com busca e filtro por tipo.',
          'Quando estiver bom, mande pelo WhatsApp ou copie a lista.'
        ],
        true
      ),
      dica(
        'As indicações são um ponto de partida. O seu olhar transforma uma lista em consultoria: explique para o cliente por que cada peça combina com ele.',
        'Na prática'
      ),
      atencao(
        'Os itens do catálogo são referências de modelo e faixa de preço. Confira disponibilidade e preço antes de indicar uma loja.'
      )
    ])
  ]
}
