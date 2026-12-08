import { p, h, lista, dica, atencao, tabela, pergunta, cap } from '../blocos.js'

export default {
  capitulos: [
    cap('base', 'O básico da perfumaria', [
      p(
        'Perfume é a parte invisível da imagem, e uma das mais lembradas. O formulário pergunta o gosto, os momentos de uso, o clima e o investimento. Com isso, o painel indica três perfumes do catálogo, e você ajusta.'
      ),
      h('Famílias olfativas'),
      tabela(
        ['Família', 'Como é', 'Funciona bem'],
        [
          [
            'Cítrica',
            'Limão, bergamota, laranja. Fresca e leve.',
            'Calor, dia, trabalho.'
          ],
          [
            'Aromática',
            'Lavanda, ervas, notas verdes. O clássico "cheiro de barbearia" (fougère).',
            'Dia a dia. Agrada quase todo mundo.'
          ],
          [
            'Amadeirada',
            'Cedro, sândalo, vetiver. Seca e elegante.',
            'Trabalho, noite, frio.'
          ],
          [
            'Especiada',
            'Pimenta, cardamomo, canela. Quente e marcante.',
            'Noite, frio, encontros.'
          ],
          [
            'Doce',
            'Baunilha, fava tonka, âmbar. Envolvente.',
            'Noite, encontros, frio.'
          ],
          [
            'Aquática',
            'Notas marinhas e de ozônio. Limpa e moderna.',
            'Calor, esporte, dia.'
          ],
          [
            'Couro',
            'Couro, tabaco, defumado. Intensa.',
            'Noite e ocasiões especiais.'
          ],
          [
            'Floral',
            'Íris, gerânio, flor de laranjeira. Nos masculinos aparece suave.',
            'Para quem quer fugir do óbvio.'
          ]
        ]
      ),
      h('Concentração'),
      tabela(
        ['Tipo', 'Concentração aproximada', 'Duração aproximada'],
        [
          ['Eau de Cologne', '2 a 5%', '1 a 2 horas'],
          ['Eau de Toilette', '5 a 15%', '3 a 5 horas'],
          ['Eau de Parfum', '15 a 20%', '5 a 8 horas'],
          ['Parfum ou Extrait', '20 a 30%', '8 horas ou mais']
        ]
      ),
      p(
        'A duração também depende da pele, do clima e das notas. Cítricos evaporam rápido mesmo em concentração alta; amadeirados e âmbar duram mais.'
      )
    ]),

    cap('gosto', 'Etapa 1: Seu gosto', [
      pergunta(
        'perfumes.frequencia',
        'Quem usa todo dia precisa de algo versátil, que não canse. Quem usa só em ocasiões especiais pode ter um perfume mais marcante.'
      ),
      pergunta(
        'perfumes.atuais',
        'A pista mais valiosa. Pesquise a família dos perfumes citados e procure o padrão: quem gosta de três amadeirados provavelmente vai gostar de um quarto. O painel tira da indicação o perfume que ele já usa.'
      ),
      pergunta(
        'perfumes.familias',
        'Até três. "Não sei" é comum. Nesse caso, os perfumes atuais e os momentos dizem mais.'
      ),
      pergunta(
        'perfumes.odeia',
        'Elimina na hora. Um cheiro odiado pesa mais que dez preferências, e o painel tira muitos pontos de quem tem essa nota.'
      )
    ]),

    cap('quando', 'Etapa 2: Quando e quanto', [
      pergunta(
        'perfumes.intensidade',
        'No lado leve, só quem chega perto sente: cítricos, aquáticos, eau de toilette. No lado intenso, deixa rastro: especiados, âmbar, couro, eau de parfum.'
      ),
      pergunta(
        'perfumes.momentos',
        'Muita gente precisa de dois perfumes: um para o dia e o trabalho, outro para a noite e os encontros.'
      ),
      pergunta(
        'perfumes.clima',
        'O calor intensifica e o frio abafa. Clima quente: cítricos, aquáticos, aromáticos. Frio: amadeirados, especiados, doces. Clima que varia: um de cada.'
      ),
      pergunta(
        'perfumes.sensibilidade',
        'Se sim, prefira fragrâncias mais leves, sugira testar uma amostra por alguns dias antes de comprar o frasco e não insista em notas que ele já sabe que incomodam. O painel já favorece os leves nesse caso.'
      ),
      pergunta(
        'perfumes.investimento',
        'Acessível: perfumaria nacional de massa. Intermediário: nacionais premium e importados de entrada. Importado de grife: as grandes marcas. Nicho: perfumaria autoral, para quem quer algo raro.'
      ),
      atencao(
        'Alergia diagnosticada é assunto para o dermatologista. A consultoria indica fragrâncias, não trata a pele.'
      )
    ]),

    cap('uso', 'Como usar e conservar', [
      lista([
        'De 2 a 4 borrifadas: pescoço, nuca e pulsos. Em ambiente fechado, menos.',
        'Não esfregue os pulsos: aquece a pele e apressa a evaporação das notas de saída.',
        'Pele hidratada segura o perfume por mais tempo.',
        'Guarde longe de luz, calor e umidade. O banheiro é o pior lugar da casa.',
        'Teste na pele e espere uns 30 minutos antes de decidir. O cheiro da fita é a saída; o que fica é o fundo.'
      ]),
      dica(
        'Peça para o cliente levar o perfume atual no atendimento. Sentir na pele dele é a melhor forma de calibrar a indicação.',
        'Na prática'
      )
    ]),

    cap('indicacoes', 'As indicações automáticas', [
      p(
        'O painel cruza famílias, intensidade, momentos, clima, sensibilidade, o que ele odeia e o investimento com o catálogo, e mostra três perfumes com os motivos de cada um.'
      ),
      lista(
        [
          'Abra a resposta de perfumes no painel. As indicações ficam no topo.',
          'Confira os motivos. Se um perfume não fizer sentido para ele, toque em **Trocar**.',
          'Escolha na lista ordenada pelo que mais combina, com busca por marca ou nome.',
          'Mande pelo WhatsApp ou copie a lista.'
        ],
        true
      ),
      dica(
        'Indique onde testar antes de comprar. Perfume comprado sem testar na pele é a causa número um de frasco esquecido na gaveta.'
      ),
      atencao(
        'Os perfumes do catálogo são referências. Preço, disponibilidade e até a fórmula mudam com o tempo: confirme antes de indicar uma loja.'
      )
    ])
  ]
}
