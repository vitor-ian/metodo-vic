import {
  p,
  h,
  lista,
  dica,
  atencao,
  tabela,
  pergunta,
  cores,
  cap
} from '../blocos.js'

export default {
  capitulos: [
    cap('base', 'O que é coloração pessoal', [
      p(
        'Coloração pessoal é a análise das cores que harmonizam com os tons naturais de uma pessoa: pele, olhos e cabelo. As cores certas perto do rosto suavizam olheiras, uniformizam a pele e dão aspecto descansado. As erradas fazem o contrário, e a pessoa costuma sentir isso sem saber explicar.'
      ),
      p('A análise olha quatro características:'),
      tabela(
        ['Característica', 'A pergunta', 'Exemplo'],
        [
          [
            'Temperatura',
            'O subtom da pele puxa para o dourado (quente) ou para o rosado e azulado (frio)?',
            'Quem fica bem em dourado e verde-oliva costuma ser quente.'
          ],
          [
            'Profundidade',
            'Os tons naturais são claros ou escuros?',
            'Pele clara e cabelo loiro: claro. Pele negra e olhos pretos: profundo.'
          ],
          [
            'Intensidade',
            'As cores naturais são vivas ou suaves, acinzentadas?',
            'Olhos azul-gelo e cabelo preto: intenso. Castanho acinzentado: suave.'
          ],
          [
            'Contraste',
            'Qual a diferença entre cabelo, pele e olhos?',
            'Cabelo preto e pele clara: contraste alto. Tudo no mesmo tom: baixo.'
          ]
        ]
      ),
      atencao(
        'O formulário dá pistas, não a análise final. A autoavaliação erra com frequência, principalmente no subtom. Confirme com as fotos e, no atendimento, com tecidos ou cartelas sob luz natural.',
        'Pistas, não veredito'
      ),
      p(
        'O formulário tem cinco etapas e pede três fotos em luz do dia: o rosto sem filtro, os olhos de perto e a parte de dentro do pulso. Os próximos capítulos seguem as etapas, na mesma ordem em que aparecem no painel.'
      )
    ]),

    cap('tons', 'Etapa 1: Seus tons naturais', [
      pergunta(
        'coloracao.pele',
        'Dá a profundidade. Cuidado: a pessoa costuma escolher o tom de quando está bronzeada, ou de quando está há meses sem sol. Confira na foto do rosto.'
      ),
      pergunta(
        'coloracao.olhos',
        'Olhos claros com cabelo escuro sugerem contraste alto. Mel e verde com reflexo dourado apontam para quente; azul e cinza acinzentados, para frio.'
      ),
      pergunta(
        'coloracao.cabelo',
        'O formulário pede a cor natural, sem tintura. Grisalho muda a análise: reduz o contraste e tende a esfriar a paleta.'
      ),
      pergunta(
        'coloracao.sol',
        'Pele que queima e nunca bronzeia costuma ter subtom frio e profundidade clara. Bronzear com facilidade sugere subtom quente ou oliva.'
      ),
      pergunta(
        'coloracao.veias',
        'Azuladas sugerem frio; esverdeadas, quente; misto, neutro. É o teste menos confiável de todos: use só para desempatar.'
      ),
      pergunta(
        'coloracao.metal',
        'Uma das pistas mais úteis, porque a pessoa já testou na vida real. Prata favorece os frios; dourado, os quentes; os dois, os neutros.'
      ),
      h('Lendo o conjunto'),
      tabela(
        ['Sinal', 'Tende a quente', 'Tende a frio'],
        [
          ['Sol', 'Bronzeia fácil', 'Queima'],
          ['Veias', 'Esverdeadas', 'Azuladas'],
          ['Metal', 'Dourado', 'Prata'],
          [
            'Olhos',
            'Mel, verde, castanho com reflexo dourado',
            'Azul, cinza, castanho escuro sem reflexo'
          ],
          [
            'Cabelo',
            'Ruivo, castanho com reflexo dourado',
            'Preto azulado, loiro acinzentado, grisalho'
          ]
        ]
      ),
      dica(
        'Quando três ou mais sinais apontam para o mesmo lado, a temperatura está bem indicada. Quando se dividem, trate como neutro e confirme no atendimento com dois tecidos perto do rosto, lado a lado: um quente (laranja, mostarda) e um frio (pink, azul royal).',
        'Na prática'
      )
    ]),

    cap('cores', 'Etapa 2: Suas cores', [
      pergunta(
        'coloracao.elogios',
        'É a evidência mais valiosa do formulário: cores que já funcionaram no rosto dele, na vida real. Se combinam com a temperatura da etapa 1, viram as âncoras da paleta.'
      ),
      pergunta(
        'coloracao.evita',
        'Mostra cores que apagam ou avermelham a pele. Também mostra preconceitos ("rosa não é para mim"). Separe uma coisa da outra na conversa.'
      ),
      pergunta(
        'coloracao.quer',
        'O desejo. Se a cor desejada não favorece, ela não está proibida: use longe do rosto (calça, tênis, acessórios) ou numa versão que favoreça. Um vermelho mais tijolo para quem é quente; mais cereja para quem é frio.'
      ),
      pergunta(
        'coloracao.neutros',
        'Neutros são a base do guarda-roupa. Preto puro favorece quem tem contraste alto; quem tem contraste baixo fica melhor em marinho, grafite ou marrom. Bege, marrom e oliva são aliados dos quentes; cinza e marinho, dos frios.'
      ),
      cores(
        ['mostarda', 'terracota', 'laranja', 'oliva', 'marrom', 'bege'],
        'Cores que costumam favorecer subtons quentes'
      ),
      cores(
        ['marinho', 'azul', 'azul_claro', 'vinho', 'roxo', 'cinza'],
        'Cores que costumam favorecer subtons frios'
      ),
      dica(
        'Quando o cliente recebe elogio numa cor que, pela teoria, não seria dele, acredite no elogio. As pessoas reagem ao rosto, não à tabela.'
      )
    ]),

    cap('combina', 'Etapa 3: Como você combina', [
      pergunta(
        'coloracao.contraste',
        'Compare com o contraste pessoal. Cabelo escuro com pele clara sustenta combinações fortes, como preto com branco. Quem tem contraste baixo fica melhor em tom sobre tom. Se a preferência e o contraste pessoal divergem, procure o meio: contraste médio.'
      ),
      pergunta(
        'coloracao.estampas',
        'Orienta a escala. Estampas grandes e marcantes pedem personalidade e contraste; discretas (listras finas, xadrez pequeno, micro padronagem) funcionam para quase todo mundo.'
      ),
      pergunta(
        'coloracao.obrigatoria',
        'Uniforme ou cor da marca entra na paleta de qualquer jeito. Se ela não favorece, compense no que fica mais perto do rosto: a camiseta por baixo, a gola, a barba bem cuidada.'
      )
    ]),

    cap('estilo', 'Etapa 4: Seu estilo', [
      pergunta(
        'coloracao.palavras',
        'As palavras viram decisões de cor. Use a tabela abaixo como ponto de partida.'
      ),
      tabela(
        ['Palavra', 'Como traduzir em cor'],
        [
          [
            'Autoridade',
            'Neutros escuros (marinho, grafite, preto), contraste alto, pouca cor.'
          ],
          ['Confiança', 'Marinho, azul, branco, contraste médio a alto.'],
          [
            'Proximidade',
            'Tons médios e suaves, azul-claro, bege, verde, contraste baixo.'
          ],
          ['Criatividade', 'Uma cor de destaque inesperada sobre base neutra.'],
          [
            'Elegância e sofisticação',
            'Monocromia, tons profundos (vinho, marinho, verde-escuro), texturas nobres.'
          ],
          [
            'Modernidade',
            'Preto, branco e cinza, poucas cores, linhas limpas.'
          ],
          ['Ousadia', 'Cores saturadas e contrastes fora do comum.'],
          [
            'Simplicidade e discrição',
            'Neutros, poucas combinações, tom sobre tom.'
          ]
        ]
      ),
      pergunta(
        'coloracao.estilos',
        'Os mesmos 7 estilos universais do diagnóstico visagista. Se ele também respondeu o diagnóstico, compare: coerência entre os dois é sinal de clareza; divergência é assunto para a conversa.'
      ),
      pergunta(
        'coloracao.estilo_hoje',
        'O ponto de partida. A distância entre o estilo de hoje e o desejado mostra o tamanho da mudança.'
      ),
      pergunta(
        'coloracao.referencias',
        'Mostra o que ele admira, com nome e sobrenome. Pesquise as pessoas e marcas citadas antes do atendimento e leve imagens.'
      )
    ]),

    cap('rotina', 'Etapa 5: Rotina e objetivo', [
      pergunta(
        'coloracao.ambiente',
        'Define o código. Corporativo pede neutros e pouca cor; criativo aceita cor e estampa; ao ar livre pede tecidos e cores práticas.'
      ),
      pergunta(
        'coloracao.ocasioes',
        'Priorize a paleta para as ocasiões marcadas. Se são trabalho e reuniões, comece pelos neutros e pelas camisas.'
      ),
      pergunta(
        'coloracao.conforto',
        'Quem fica no lado do conforto quer cores fáceis de combinar entre si; quem vai para o impacto aceita peças de destaque.'
      ),
      pergunta(
        'coloracao.mudanca',
        'Dosa a proposta. Pouca disposição: ajuste os neutros e acrescente uma cor nova. Muita disposição: dá para propor uma paleta inteira.'
      ),
      pergunta(
        'coloracao.nunca',
        'Respeite. Uma proposta que inclui o que ele disse que não usaria perde a credibilidade inteira.'
      ),
      pergunta(
        'coloracao.objetivo',
        'Use as palavras dele para fechar a apresentação: "Você queria X. Estas cores fazem X porque…"'
      )
    ]),

    cap('entrega', 'Montando a entrega', [
      p('A entrega da coloração cabe numa página. Sugestão de estrutura:'),
      lista(
        [
          '**Características**: temperatura, profundidade, intensidade e contraste, uma frase para cada.',
          '**Neutros de base**: três ou quatro.',
          '**Cores de destaque**: de cinco a oito, começando pelas que já rendem elogios.',
          '**Cores para usar longe do rosto**: as que ele quer, mas não favorecem.',
          '**Metal**: prata, dourado ou os dois.',
          '**Três combinações prontas** para as ocasiões que ele marcou.'
        ],
        true
      ),
      h('Cabelo e barba'),
      p(
        'Para o barbeiro, a coloração também orienta tonalização e pigmentação. Pigmento para barba falhada deve seguir o tom natural mais escuro dos fios, nunca o preto absoluto, que fica artificial em quem não tem cabelo preto.'
      ),
      p(
        'Para grisalhos, combine com ele a intenção: manter (o grisalho valoriza quem tem subtom frio e contraste baixo) ou suavizar com tonalizante, que disfarça sem cobrir tudo.'
      ),
      dica(
        'Mande a paleta pelo WhatsApp como imagem. O cliente consulta na hora de comprar, e cada consulta lembra que foi você quem fez.',
        'Na prática'
      )
    ])
  ]
}
