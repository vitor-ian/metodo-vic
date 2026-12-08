import {
  p,
  h,
  lista,
  dica,
  atencao,
  tabela,
  pergunta,
  exemplo,
  cap
} from '../blocos.js'

export default {
  capitulos: [
    cap('comeco', 'Antes da tesoura', [
      p(
        'O diagnóstico visagista é a parte do Método VIC que acontece antes do atendimento. O cliente responde pelo celular, em cerca de 10 minutos, três blocos: **escuta ativa**, **tendência comportamental** e **estilo desejado**. Depois manda seis fotos do rosto e, se quiser, imagens de referência.'
      ),
      p(
        'Visagismo é criar uma imagem pessoal coerente com a identidade de alguém, usando as linhas, as formas, os volumes e as cores do corte e da barba. O formato do rosto importa, mas não decide sozinho: duas pessoas com o mesmo rosto quadrado podem querer transmitir coisas opostas.'
      ),
      h('O que o diagnóstico responde'),
      lista([
        'Quem é essa pessoa e em que momento da vida ela está.',
        'O que ela quer comunicar e o que a incomoda hoje.',
        'Como ela prefere ser conduzida numa conversa.',
        'Qual estilo ela deseja transmitir.',
        'Qual é o ponto de partida físico: rosto, cabelo, barba, nuca.'
      ]),
      dica(
        'Leia as respostas inteiras antes de olhar as fotos. Quem olha as fotos primeiro tende a decidir o corte pelo formato do rosto e depois procura nas respostas só o que confirma a decisão.',
        'Na prática'
      )
    ]),

    cap('escuta', 'Escuta ativa: as 11 perguntas', [
      p(
        'As perguntas abertas vêm em ordem de proximidade: primeiro o contexto de vida, depois a motivação, por fim a imagem. Cada uma tem um papel na sua proposta.'
      ),
      h('Contexto de vida'),
      pergunta(
        'diag.e9',
        'A idade orienta, não limita. Serve para calibrar o quanto uma tendência combina com o momento da pessoa e para antecipar entradas, fios brancos e mudanças na densidade da barba.'
      ),
      pergunta(
        'diag.e10',
        'Mudanças recentes (separação, casamento marcado) costumam ser o gatilho da consultoria. Se o "há quanto tempo" é curto, a pessoa pode querer marcar um recomeço. Pergunte com cuidado no atendimento.'
      ),
      pergunta(
        'diag.e11',
        'Filhos pequenos significam pouco tempo de manhã. Isso pesa a favor de cortes de manutenção fácil e de barba que não exige desenho diário.'
      ),
      pergunta(
        'diag.e6',
        'A profissão define onde a imagem vai ser julgada. Advogado, vendedor, professor e criador de conteúdo seguem códigos diferentes. Ela também mostra quanto espaço há para ousar.'
      ),
      h('Motivação e expectativa'),
      pergunta(
        'diag.e1',
        'É a pergunta mais importante do bloco. "Indicação de um amigo" e "quero parecer mais sério no trabalho" pedem conversas diferentes. **Anote as palavras exatas**: você vai usá-las ao apresentar a proposta.'
      ),
      pergunta(
        'diag.e3',
        'Mostra o tamanho da expectativa. Se ele espera uma mudança radical, mas a rotina e a profissão pedem algo discreto, alinhe isso logo no começo do atendimento, antes de propor.'
      ),
      h('A imagem'),
      pergunta(
        'diag.e2',
        'A mensagem desejada é o objetivo da consultoria. Toda escolha de corte e barba deve servir a ela. As respostas mais comuns são confiança, seriedade, juventude, proximidade e autoridade.'
      ),
      pergunta(
        'diag.e4',
        'O incômodo é o problema a resolver. Pode ser físico (entradas, rosto redondo, barba falhada) ou de percepção ("pareço mais velho", "ninguém me leva a sério").'
      ),
      pergunta(
        'diag.e5',
        'O que ele gosta é o que você deve preservar. Mexer no que a pessoa ama da própria imagem é o jeito mais rápido de perder a confiança dela.'
      ),
      pergunta(
        'diag.e7',
        'A rotina decide a manutenção. Academia todo dia, capacete, viagens, home office: tudo isso muda o corte possível.'
      ),
      pergunta(
        'diag.e8',
        'Uma palavra resume quanto a imagem importa para ele. "Essencial" e "detalhe" pedem níveis diferentes de esforço na proposta.'
      ),
      dica(
        'Copie três trechos para as anotações da resposta: a mensagem desejada, o incômodo e o que ele gosta. Eles viram o roteiro da sua apresentação: "Você quer transmitir X, hoje te incomoda Y, e vamos manter Z."',
        'Na prática'
      )
    ]),

    cap('perfil', 'Tendência comportamental', [
      p(
        'São doze situações do dia a dia, cada uma com quatro alternativas. Cada alternativa soma um ponto para uma de quatro tendências: **Dominância (D)**, **Influência (I)**, **Estabilidade (S)** e **Conformidade (C)**. A ordem das alternativas muda a cada pergunta, para que a pessoa não responda pela posição.'
      ),
      atencao(
        'Isto não é um teste psicológico nem um diagnóstico de personalidade. É uma indicação de como a pessoa prefere ser conduzida e de como costuma decidir. Use para ajustar a sua conversa, nunca para rotular o cliente.',
        'Use com cuidado'
      ),
      tabela(
        ['Tendência', 'Como conduzir a conversa', 'O que costuma funcionar'],
        [
          [
            'Dominância',
            'Vá direto ao ponto. Apresente o resultado antes dos detalhes e dê poucas opções.',
            'Linhas definidas, acabamento preciso, manutenção rápida.'
          ],
          [
            'Influência',
            'Converse, mostre referências, fale de como os outros vão perceber.',
            'Mais abertura para tendências e para algo que chame atenção.'
          ],
          [
            'Estabilidade',
            'Dê segurança. Explique o passo a passo e proponha mudanças graduais.',
            'Evolução do que ele já usa, sem ruptura, com retorno combinado.'
          ],
          [
            'Conformidade',
            'Explique o porquê de cada escolha, com critério. Ele vai perguntar.',
            'Propostas justificadas, simetria, instruções de manutenção por escrito.'
          ]
        ]
      ),
      p(
        'O resultado mostra as quatro tendências em porcentagem. Olhe as duas maiores: a maioria das pessoas combina duas. Um D com C alto quer objetividade e precisão; um I com S alto quer se sentir bem acolhido na mudança.'
      ),
      dica(
        'Quando as quatro estão perto de 25%, não force uma leitura. Converse e observe como ele reage às suas primeiras perguntas.'
      )
    ]),

    cap('estilos', 'Os 7 estilos universais', [
      p(
        'Na última etapa, o cliente escolhe o estilo que deseja transmitir. É o desejo, não necessariamente o estilo de hoje. A distância entre os dois é o caminho da consultoria.'
      ),
      tabela(
        ['Estilo', 'O que transmite', 'Direção para corte e barba'],
        [
          [
            'Natural Esportivo',
            'Praticidade, leveza, acessibilidade.',
            'Movimento e textura, pouca definição, barba curta ou por fazer, manutenção simples.'
          ],
          [
            'Clássico Tradicional',
            'Confiabilidade, ordem, seriedade.',
            'Contornos limpos, risca ou penteado para o lado, degradê suave, barba aparada e simétrica.'
          ],
          [
            'Elegante',
            'Sofisticação, qualidade, discrição.',
            'Corte atemporal, acabamento impecável, volume controlado, barba bem desenhada ou rosto limpo.'
          ],
          [
            'Criativo',
            'Originalidade, expressão.',
            'Assimetrias, texturas, cor ou desenhos, combinações fora do comum.'
          ],
          [
            'Romântico',
            'Gentileza, delicadeza, proximidade.',
            'Linhas arredondadas, comprimento médio, ondas, barba macia sem cantos duros.'
          ],
          [
            'Sexy',
            'Confiança, magnetismo.',
            'Volume e textura no topo, barba que marca a mandíbula, ar de despenteado de propósito.'
          ],
          [
            'Dramático',
            'Força, modernidade, impacto.',
            'Contraste forte, laterais bem baixas, linhas retas e marcadas, barba com desenho geométrico.'
          ]
        ]
      ),
      p(
        'Raramente alguém é um estilo só. Use o escolhido como predominante e tempere com a profissão e com a mensagem desejada. Um advogado que escolhe Sexy pode querer magnetismo sem perder a autoridade: a resposta está no acabamento, não no corte inteiro.'
      )
    ]),

    cap('fotos', 'As seis fotos', [
      p(
        'O cliente tira as fotos com a câmera guiada do formulário, que mostra uma moldura de enquadramento, ou envia da galeria. Ele recebe orientações: rosto inteiro no quadro, luz natural de frente, roupa lisa, sem óculos nem boné, fundo neutro.'
      ),
      tabela(
        ['Foto', 'O que observar'],
        [
          [
            'Frente',
            'Formato do rosto, simetria, proporção entre testa, meio do rosto e queixo, entradas, largura das maçãs.'
          ],
          [
            'Perfis',
            'Projeção do queixo e da testa, nariz, ângulo da mandíbula, nuca e pescoço. Compare os dois lados: redemoinhos e falhas de barba costumam ser assimétricos.'
          ],
          [
            '45°',
            'Volume nas laterais, como a barba acompanha a mandíbula, transição entre costeleta e barba.'
          ],
          [
            'Costas',
            'Nuca, redemoinhos, linha de crescimento e formato da cabeça. Cabeça achatada atrás pede volume na coroa.'
          ]
        ]
      ),
      atencao(
        'Se uma foto chegar escura, cortada ou com óculos, peça outra pelo WhatsApp antes do atendimento. Você também pode enviar a foto nova pelo painel, no lugar da antiga.'
      ),
      h('Formatos de rosto'),
      p(
        'Divida o rosto em três terços: da linha do cabelo às sobrancelhas, das sobrancelhas à base do nariz e da base do nariz ao queixo. Compare a largura da testa, das maçãs e da mandíbula. O objetivo não é transformar todo rosto em oval: é equilibrar o que a pessoa quer equilibrar e reforçar o que ela quer reforçar.'
      ),
      tabela(
        ['Formato', 'Como reconhecer', 'Para equilibrar'],
        [
          [
            'Oval',
            'Mais comprido que largo, testa um pouco mais larga que a mandíbula, contornos suaves.',
            'Aceita quase tudo. Escolha pelo estilo e pela mensagem.'
          ],
          [
            'Redondo',
            'Largura e comprimento parecidos, mandíbula arredondada.',
            'Volume no topo e laterais baixas para alongar. Barba mais longa no queixo, com cantos definidos.'
          ],
          [
            'Quadrado',
            'Testa, maçãs e mandíbula com larguras parecidas, mandíbula angulosa.',
            'Para suavizar: textura e laterais menos rentes. Para reforçar autoridade: manter as linhas e o contorno marcado.'
          ],
          [
            'Retangular',
            'Comprimento bem maior que a largura.',
            'Pouco volume no topo, algum volume nas laterais. Barba mais cheia nas laterais e curta no queixo.'
          ],
          [
            'Triangular',
            'Mandíbula mais larga que a testa.',
            'Volume no alto e nas laterais superiores. Barba curta e rente nas laterais da mandíbula.'
          ],
          [
            'Triângulo invertido',
            'Testa larga, queixo estreito.',
            'Menos volume nas laterais de cima. Barba cheia no queixo e na mandíbula para dar base.'
          ],
          [
            'Losango',
            'Maçãs largas, testa e queixo estreitos.',
            'Volume na testa e no queixo, laterais controladas na altura das maçãs, barba que alarga o queixo.'
          ]
        ]
      ),
      dica(
        'Use os perfis para a barba. Queixo pouco projetado ganha força com barba mais longa na ponta. Mandíbula pouco marcada ganha definição com o contorno do pescoço limpo, cerca de dois dedos acima do pomo de adão.',
        'Na prática'
      )
    ]),

    cap('sintese', 'Do diagnóstico à proposta', [
      p('Com tudo em mãos, junte as peças nesta ordem:'),
      lista(
        [
          '**Mensagem desejada e estilo escolhido**: é o destino.',
          '**Incômodo e o que ele gosta**: o que resolver e o que manter.',
          '**Fotos**: o ponto de partida físico e o que é possível.',
          '**Rotina, profissão e filhos**: o limite de manutenção.',
          '**Tendência comportamental**: como apresentar a proposta.'
        ],
        true
      ),
      exemplo('Caso: Rafael, 34 anos', [
        [
          'Respostas',
          'Advogado, recém-separado, quer transmitir "confiança e autoridade". As entradas incomodam. Gosta da barba. Rotina corrida, academia às 6h.'
        ],
        ['Tendência', 'Dominância 42%, Conformidade 33%.'],
        ['Estilo', 'Elegante.'],
        [
          'Fotos',
          'Rosto oval tendendo a alongado, entradas moderadas, barba cheia e bem distribuída.'
        ],
        [
          'Proposta',
          'Curto com textura no topo, penteado para a frente para suavizar as entradas, laterais em degradê médio (baixo demais alongaria o rosto). Barba mantida, com contorno definido na bochecha e no pescoço. Manutenção a cada 3 semanas.'
        ],
        [
          'Como apresentar',
          'Direto e com critério: primeiro o resultado ("mais autoridade, entradas menos aparentes"), depois o porquê de cada escolha.'
        ]
      ]),
      h('Erros comuns'),
      lista([
        'Decidir pelo formato do rosto e ignorar a mensagem desejada.',
        'Propor uma manutenção que a rotina não comporta.',
        'Mudar o que o cliente disse que gosta.',
        'Apresentar a tendência comportamental como rótulo ("você é D").',
        'Não registrar a proposta. Anote no painel o que foi combinado, para o retorno.'
      ]),
      dica(
        'Depois do atendimento, mude o status para Concluído e mande o link de avaliação no mesmo dia. A nota e o comentário aparecem na página do cliente e podem aparecer na sua página de vendas.'
      )
    ]),

    cap('beleza', 'Produtos de cuidado indicados', [
      p(
        'O corte não termina na cadeira. No diagnóstico, o painel indica **três produtos de cuidado** do catálogo (shampoo, tônico, pomada, óleo de barba, protetor solar...) com o preço médio de cada um, para o cliente manter o resultado em casa.'
      ),
      p(
        'A indicação lê o que ele contou na escuta ativa. Por isso vale anotar as palavras dele como ele falou:'
      ),
      tabela(
        ['Se ele falou de...', 'O painel puxa'],
        [
          ['Queda, entradas, cabelo ralo', 'Tônico e shampoo antiqueda.'],
          ['Caspa, couro cabeludo descamando', 'Shampoo anticaspa.'],
          [
            'Pele ou cabelo oleoso, espinhas',
            'Limpeza facial e produtos de toque seco.'
          ],
          ['Barba falhada ou que não cresce', 'Óleo e balm de barba, tônico.'],
          [
            'Irritação depois de fazer a barba',
            'Pós-barba e produtos para pele sensível.'
          ],
          ['Cachos ou crespos', 'Leave-in e creme de pentear.'],
          ['Rotina corrida', 'Produtos práticos, de um passo só.']
        ]
      ),
      p(
        'O estilo escolhido decide o acabamento da pomada: Natural e Criativo puxam efeito fosco; Tradicional, Elegante, Sexy e Dramático puxam brilho. Sem nenhuma queixa, entram o básico que todo homem deveria usar: shampoo, limpeza facial e protetor solar.'
      ),
      dica(
        'Mostre o produto na cadeira, aplicando no próprio cliente. Ele aprende a usar e entende por que você indicou. Se trocar algum item na lista, use **Trocar**: a lista vem ordenada do que mais combina para o que menos combina.',
        'Na prática'
      ),
      atencao(
        'Tônicos como o minoxidil são tratamento: indique com a orientação de procurar um dermatologista, principalmente em casos de queda intensa.'
      )
    ])
  ]
}
