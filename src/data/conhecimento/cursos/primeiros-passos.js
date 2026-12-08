import { p, h, lista, dica, atencao, tabela, aula, q } from '../blocos.js'

export default {
  aulas: [
    aula(
      'fluxo',
      'Como o método funciona',
      4,
      [
        p(
          'O Método VIC organiza a consultoria em seis momentos. Cada um tem um lugar no sistema, e entender a ordem evita a maior parte das dúvidas dos clientes.'
        ),
        lista(
          [
            '**Página de vendas**: o cliente conhece você, vê resultados e escolhe um plano.',
            '**Pedido**: logo depois do pagamento, ele recebe a página do pedido com os formulários que o plano liberou.',
            '**Formulários**: diagnóstico visagista, coloração e estilo, vestimenta, acessórios e perfumes, respondidos pelo celular.',
            '**Painel**: você vê respostas, fotos, indicações do catálogo e anota o que combinar.',
            '**Atendimento**: você chega sabendo o que ele quer e o que propor.',
            '**Avaliação**: nota, recomendação e comentário, que podem aparecer na sua página.'
          ],
          true
        ),
        dica(
          'Cada formulário tem um e-book nesta área. Ao abrir uma resposta no painel, o cartão "Guia deste formulário" leva direto para ele.',
          'Atalho'
        )
      ],
      [
        q(
          'Quando o cliente recebe acesso aos formulários do plano?',
          [
            'Depois do atendimento',
            'Assim que o pagamento é aprovado, na página do pedido',
            'Só quando você manda cada link à mão'
          ],
          1,
          'A página do pedido abre logo depois do pagamento, com os formulários que o plano liberou e o andamento de cada um.'
        ),
        q(
          'Onde o cliente deixa a nota depois do atendimento?',
          [
            'No link de avaliação',
            'No formulário de coloração',
            'Na página de vendas'
          ],
          0,
          'O link de avaliação pede nota de 1 a 5, recomendação de 0 a 10 e um comentário.'
        )
      ]
    ),

    aula(
      'pagina',
      'Uma página que vende',
      6,
      [
        p(
          'A página de vendas é o seu cartão de visita. Ela já nasce preenchida com textos sugeridos, mas só vai ao ar depois que você revisa o essencial em **Minha página**.'
        ),
        h('O que mais pesa na decisão do cliente'),
        lista([
          'Uma foto sua, de rosto, com boa luz.',
          'Apresentação em primeira pessoa: quem você é, como trabalha e o que o cliente ganha.',
          'Antes e depois reais, com o mesmo ângulo e a mesma luz.',
          'Depoimentos com nome e contexto ("advogado, cliente desde 2023").',
          'Planos claros: o que inclui e quanto custa.',
          'Perguntas frequentes: responda ali o que mais perguntam no WhatsApp.'
        ]),
        h('O visual'),
        p(
          'Em **Minha página → Visual** você escolhe a cor de destaque, a fonte dos títulos, o fundo claro ou escuro, o formato dos botões e quais seções aparecem. Use a cor que já está na sua barbearia ou no seu Instagram: o cliente reconhece.'
        ),
        atencao(
          'Só publique antes e depois com autorização do cliente, de preferência por escrito (uma mensagem no WhatsApp já serve de registro).',
          'Autorização'
        )
      ],
      [
        q(
          'O que é mais recomendado para as fotos de antes e depois?',
          [
            'Filtro para melhorar o depois',
            'Ângulos diferentes para mostrar variedade',
            'Mesmo ângulo, mesma luz e autorização do cliente'
          ],
          2,
          'Mesmo ângulo e mesma luz deixam a comparação honesta. A autorização protege você e o cliente.'
        ),
        q(
          'Onde você muda a cor e a fonte da sua página?',
          ['Em Perfil', 'Em Minha página → Visual', 'Em Formulários'],
          1,
          'A aba Visual de Minha página tem cor, fonte, fundo, botões e as seções que aparecem.'
        )
      ]
    ),

    aula(
      'formularios',
      'Os formulários certos para cada cliente',
      5,
      [
        p(
          'Cada plano libera um conjunto de formulários. Em **Formulários** você também pode deixar algum aberto por link, para mandar sem plano (para um cliente antigo, por exemplo).'
        ),
        tabela(
          ['Formulário', 'Quando usar'],
          [
            ['Diagnóstico visagista', 'Sempre. É a base do corte e da barba.'],
            [
              'Coloração e estilo',
              'Quando o cliente quer orientação de cores, de estilo ou uma mudança de imagem.'
            ],
            [
              'Vestimenta',
              'Para quem quer renovar o guarda-roupa ou trava em alguma ocasião.'
            ],
            [
              'Acessórios',
              'Relógio, óculos e detalhes. Gera indicações automáticas do catálogo.'
            ],
            [
              'Perfumes',
              'Presente, ocasião especial ou quem quer uma assinatura. Também gera indicações.'
            ]
          ]
        ),
        dica(
          'Mande o link com uma mensagem curta dizendo quanto tempo leva e para que serve: "São 10 minutos e me ajudam a chegar no seu atendimento sabendo exatamente o que você quer."',
          'Mensagem que funciona'
        ),
        p(
          'As fotos fazem parte das respostas. Se chegarem ruins, peça outras. Dá também para enviar a foto pelo painel, no lugar da que o cliente mandou.'
        )
      ],
      [
        q(
          'Qual formulário deve estar em todo atendimento?',
          ['Perfumes', 'Vestimenta', 'Diagnóstico visagista'],
          2,
          'O diagnóstico visagista é a base de corte e barba. Os outros complementam.'
        ),
        q(
          'Uma foto chegou escura. O que fazer?',
          [
            'Pedir outra e, se precisar, enviar a nova pelo painel',
            'Decidir só pelas respostas',
            'Cancelar o pedido'
          ],
          0,
          'Foto ruim leva a leitura errada. Peça outra antes do atendimento.'
        )
      ]
    ),

    aula(
      'painel',
      'Lendo as respostas no painel',
      5,
      [
        p(
          'Em **Respostas** ficam todos os formulários, com filtro por tipo. Ao abrir uma resposta você vê as perguntas na ordem do formulário, as fotos, o pedido e os dados do cliente.'
        ),
        lista([
          '**Status**: Novo, Em contato, Agendado, Concluído e Arquivado. Mude conforme o atendimento avança.',
          '**Anotações**: só você e a equipe do Método VIC veem. Registre a proposta combinada.',
          '**Indicações**: acessórios e perfumes chegam com três sugestões do catálogo, que você pode trocar.',
          '**Ver tudo deste cliente**: abre a página do cliente, com todos os formulários, pedidos e avaliações dele.'
        ]),
        dica(
          'Em cada etapa das respostas há o link "Como ler", que abre o capítulo certo do e-book daquele formulário.',
          'Atalho'
        )
      ],
      [
        q(
          'Quem vê as anotações de uma resposta?',
          [
            'O cliente',
            'Você e a equipe do Método VIC',
            'Qualquer pessoa com o link'
          ],
          1,
          'As anotações são internas. O cliente não vê.'
        ),
        q(
          'O que acontece quando você toca em Trocar numa indicação?',
          [
            'Abre a lista do catálogo, ordenada pelo que mais combina',
            'A indicação é apagada',
            'A indicação vai para o cliente'
          ],
          0,
          'Você escolhe outro item na lista, que já vem ordenada pela afinidade com as respostas.'
        )
      ]
    ),

    aula(
      'depois',
      'Depois do atendimento',
      5,
      [
        p(
          'O atendimento termina, a relação não. Três hábitos fazem o cliente voltar e indicar você:'
        ),
        lista(
          [
            'Mude o status para **Concluído** e mande o link de avaliação no mesmo dia.',
            'Mande por escrito o que foi combinado: corte, manutenção, paleta, indicações.',
            'Combine o retorno. A recorrência natural do barbeiro é o corte a cada 3 ou 4 semanas.'
          ],
          true
        ),
        p(
          'Avaliações com comentário podem aparecer na sua página, junto com os depoimentos. Na página do cliente você vê o histórico completo, útil para oferecer o próximo serviço: quem fez o diagnóstico é o cliente ideal para a coloração; quem fez a coloração, para vestimenta e acessórios.'
        )
      ],
      [
        q(
          'Quando mandar o link de avaliação?',
          [
            'Depois de um mês',
            'Só se o cliente pedir',
            'No mesmo dia do atendimento'
          ],
          2,
          'No mesmo dia, a experiência está fresca e a chance de resposta é muito maior.'
        ),
        q(
          'Qual é um bom próximo serviço para quem fez só o diagnóstico visagista?',
          ['Coloração e estilo', 'Outro diagnóstico', 'Nenhum'],
          0,
          'A coloração continua o trabalho do diagnóstico: das linhas do rosto para as cores.'
        )
      ]
    )
  ]
}
