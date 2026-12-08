import { p, lista, dica, atencao, tabela, exemplo, aula, q } from '../blocos.js'

export default {
  aulas: [
    aula(
      'escuta',
      'Escuta ativa na cadeira',
      6,
      [
        p(
          'O formulário faz a primeira escuta. A segunda acontece na cadeira, nos primeiros minutos, antes de qualquer corte. O objetivo é confirmar o que ele escreveu e descobrir o que ele não escreveu.'
        ),
        lista([
          'Comece pelas palavras dele: "Você escreveu que quer transmitir confiança. Me conta mais."',
          'Pergunte e espere. Três segundos de silêncio fazem a pessoa completar o raciocínio.',
          'Repita com suas palavras para confirmar: "Então o que te incomoda é parecer mais novo do que é, principalmente no trabalho."',
          'Anote. Mostra que você está levando a conversa a sério.'
        ]),
        atencao(
          'Não comece mostrando a proposta. Quem chega com a solução pronta parece não ter ouvido.'
        )
      ],
      [
        q(
          'Qual é a melhor forma de abrir a conversa?',
          [
            'Mostrar fotos de cortes da moda',
            'Retomar uma resposta do formulário com as palavras dele',
            'Perguntar quanto ele quer gastar'
          ],
          1,
          'Retomar as palavras dele mostra que você leu e abre espaço para ele completar.'
        ),
        q(
          'Para que serve repetir com suas palavras o que ele disse?',
          [
            'Para preencher o tempo',
            'Para corrigir o cliente',
            'Para confirmar que você entendeu'
          ],
          2,
          'É a forma mais simples de evitar um mal-entendido antes de pegar a máquina.'
        )
      ]
    ),

    aula(
      'perfil',
      'A conversa no ritmo do cliente',
      6,
      [
        p(
          'O diagnóstico mostra a tendência comportamental do cliente. Use para escolher **como falar**, não o que propor.'
        ),
        tabela(
          ['Tendência', 'Fale assim', 'Evite'],
          [
            [
              'Dominância',
              'Resultado primeiro, poucas opções, decisão rápida.',
              'Rodeios e excesso de detalhe.'
            ],
            [
              'Influência',
              'Entusiasmo, referências visuais, como os outros vão perceber.',
              'Explicações técnicas longas.'
            ],
            [
              'Estabilidade',
              'Passo a passo, segurança, mudança gradual, retorno combinado.',
              'Pressão e mudança brusca.'
            ],
            [
              'Conformidade',
              'Critério, porquês, instruções por escrito.',
              'Respostas vagas, como "vai ficar bom".'
            ]
          ]
        ),
        dica(
          'Na dúvida, pergunte: "Você prefere que eu explique cada detalhe ou que eu vá direto ao ponto?" A resposta já diz muito.',
          'Na prática'
        )
      ],
      [
        q(
          'Um cliente com tendência de Conformidade pergunta por que o degradê vai ser médio. O que fazer?',
          [
            'Explicar o critério: o degradê baixo alongaria o rosto dele',
            'Dizer que é tendência',
            'Trocar para degradê baixo'
          ],
          0,
          'Quem tende à Conformidade confia em critério. Explicar o porquê é o que dá segurança.'
        ),
        q(
          'A tendência comportamental serve para…',
          [
            'rotular o cliente',
            'ajustar a forma de conduzir a conversa',
            'decidir o corte sozinha'
          ],
          1,
          'É um guia de comunicação, não um diagnóstico de personalidade.'
        )
      ]
    ),

    aula(
      'apresentar',
      'Apresentando a proposta',
      6,
      [
        p('Uma proposta bem apresentada tem quatro partes, nesta ordem:'),
        lista(
          [
            '**O que eu ouvi**: a mensagem desejada e o incômodo, nas palavras dele.',
            '**O que eu vi**: duas ou três observações das fotos, sem julgamento ("sua mandíbula é marcada", não "seu rosto é largo").',
            '**O que eu proponho**: corte, barba e, se for o caso, cores.',
            '**Por quê**: a ligação entre cada escolha e o que ele quer transmitir.'
          ],
          true
        ),
        exemplo('Na prática', [
          [
            'Ouvi',
            '"Você quer parecer mais sério no trabalho, e as entradas te incomodam."'
          ],
          ['Vi', '"Sua testa é alta e a barba é cheia e bem distribuída."'],
          [
            'Proponho',
            '"Topo com textura penteado para a frente, laterais em degradê médio e a barba mantida, com contorno mais limpo."'
          ],
          [
            'Por quê',
            '"A textura disfarça as entradas, o degradê médio não alonga o rosto e o contorno da barba passa seriedade."'
          ]
        ]),
        dica(
          'Mostre uma referência visual. A mesma palavra ("curto", "volume") significa coisas diferentes para você e para ele.'
        )
      ],
      [
        q(
          'Qual é a ordem recomendada?',
          [
            'Proponho, preço, ouvi',
            'Vi, proponho, ouvi',
            'Ouvi, vi, proponho, por quê'
          ],
          2,
          'Começar pelo que ele disse mostra que a proposta nasceu da escuta.'
        ),
        q(
          'Qual frase é uma observação sem julgamento?',
          [
            '"Seu rosto é largo demais"',
            '"Sua mandíbula é marcada"',
            '"Você precisa disfarçar o queixo"'
          ],
          1,
          'Descreva o que vê. A pessoa decide o que quer equilibrar.'
        )
      ]
    ),

    aula(
      'manter',
      'Recomendações que ele consegue manter',
      6,
      [
        p(
          'A melhor proposta é a que o cliente consegue manter sozinho até a próxima visita. Cruze com a rotina que ele descreveu no diagnóstico: filhos pequenos, academia cedo, viagens.'
        ),
        lista([
          'Diga quanto tempo o penteado leva em casa. Se passa de 5 minutos para quem tem rotina corrida, repense.',
          'Indique o produto e a quantidade: "uma ervilha de pomada, nos fios secos".',
          'Combine a frequência: em média, 2 a 3 semanas para degradês baixos e 4 a 6 para cortes com mais comprimento.',
          'Barba: quando aparar, óleo ou balm, e como manter o contorno entre as visitas.'
        ]),
        dica(
          'Mande as instruções por escrito no WhatsApp, junto com a foto do resultado. Ela vira a referência dele no espelho.',
          'Na prática'
        )
      ],
      [
        q(
          'O cliente tem filhos pequenos e pouco tempo de manhã. O que priorizar?',
          [
            'Penteado que exige secador',
            'Barba com desenho diário',
            'Corte de manutenção fácil'
          ],
          2,
          'A proposta precisa caber na rotina. Senão, na segunda semana ele já desistiu.'
        ),
        q(
          'Por que mandar as instruções por escrito?',
          [
            'Ele consulta em casa e lembra de você',
            'É obrigatório',
            'Para cobrar à parte'
          ],
          0,
          'Instrução por escrito evita erro em casa e mantém você presente até o retorno.'
        )
      ]
    ),

    aula(
      'vender',
      'Vender sem empurrar',
      6,
      [
        p(
          'No atendimento consultivo, a venda é consequência do diagnóstico. Se a coloração ou os acessórios resolvem algo que ele disse, oferecer é ajudar.'
        ),
        lista([
          'Ligue a oferta a uma resposta dele: "Você disse que não sabe o que vestir em reuniões. A consultoria de vestimenta resolve exatamente isso."',
          'Ofereça uma coisa por vez. Duas ofertas no mesmo dia viram pressão.',
          'Aceite o não. Anote no painel e retome no retorno, se fizer sentido.',
          'Use as indicações do catálogo como amostra: mostrar três relógios que combinam com ele explica o serviço melhor do que qualquer discurso.'
        ]),
        atencao(
          'Nunca indique algo que não combina com o cliente só porque está no plano mais caro. A confiança vale mais do que a venda.'
        )
      ],
      [
        q(
          'Qual é a melhor forma de oferecer outro serviço?',
          [
            'Oferecer todos os planos de uma vez',
            'Ligar a oferta a algo que o cliente disse',
            'Dar desconto sem motivo'
          ],
          1,
          'A oferta ligada a uma dor real soa como continuação do atendimento, não como venda.'
        ),
        q(
          'O cliente recusou a oferta. O que fazer?',
          [
            'Anotar e retomar no retorno, se fizer sentido',
            'Insistir até ele aceitar',
            'Deixar de oferecer qualquer coisa a ele'
          ],
          0,
          'Um não hoje pode ser um sim no próximo corte, quando a necessidade aparecer.'
        )
      ]
    )
  ]
}
