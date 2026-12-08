/**
 * Clientes, catálogo e indicações, recusa de cadastro e as opções novas da
 * página do barbeiro. Junta-se ao index.js e ao servicos.js em src/i18n.
 */
export default {
  vitrine: {
    anos: 'anos de profissão',
    navResultados: 'Resultados',
    navDuvidas: 'Dúvidas',
    adTitulo: 'Antes e depois',
    adSub:
      'Arraste a linha para comparar. Cada resultado partiu do diagnóstico de quem está na foto.',
    antes: 'Antes',
    depois: 'Depois',
    depoAnterior: 'Depoimento anterior',
    depoProximo: 'Próximo depoimento',
    faqTitulo: 'Perguntas frequentes',
    atendimentos: 'atendimentos',
    notaMedia: 'nota média dos clientes',
    padrao: {
      faq1: 'Preciso ir até a barbearia para o diagnóstico?',
      faq1Texto:
        'Não. Você responde os formulários e envia as fotos pelo celular, quando puder. O atendimento presencial vem depois, já com tudo analisado.',
      faq2: 'Quanto tempo leva para receber o resultado?',
      faq2Texto:
        'Depois que você envia as respostas e as fotos, eu analiso e entro em contato pelo WhatsApp para combinar o próximo passo.',
      faq3: 'E se eu não gostar do resultado?',
      faq3Texto:
        'A consultoria parte das suas respostas. Antes de qualquer mudança, conversamos sobre o plano e ajustamos o que for preciso.',
      faq4: 'Posso parcelar?',
      faq4Texto:
        'Sim. Cada plano mostra o número de parcelas no cartão. No Pix, o pagamento é à vista.'
    }
  },

  painel: {
    menu: {
      clientes: 'Clientes',
      catalogo: 'Catálogo',
      recusadoTitulo: 'Cadastro não aprovado.',
      recusadoTexto:
        'A administração do Método VIC não aprovou este cadastro. Se acha que foi um engano, fale com o suporte.'
    },
    erros: {
      cadastroAprovado:
        'Esta conta já foi aprovada antes. Desative em vez de excluir.',
      paginaInvalida:
        'Algum campo da página está fora do formato. Confira a cor e os textos.'
    },
    barb: {
      abaRecusados: 'Recusados ({n})',
      tagRecusado: 'Recusado em {data}',
      recusar: 'Recusar',
      reconsiderar: 'Aprovar mesmo assim',
      reativar: 'Reativar',
      excluir: 'Excluir cadastro',
      recusarTitulo: 'Recusar cadastro?',
      recusarTexto:
        '{nome} não vai entrar no painel e verá um aviso de cadastro não aprovado. Você pode aprovar depois, se mudar de ideia.',
      recusado: 'Cadastro de {nome} recusado.',
      excluirTitulo: 'Excluir cadastro?',
      excluirTexto:
        'A conta de {nome} será apagada de vez, com o login. Isso não pode ser desfeito.',
      excluido: 'Cadastro excluído.'
    },
    ind: {
      titulo: 'Indicações',
      sub: 'Os 3 itens do catálogo que mais combinam com as respostas de {nome}. Troque o que quiser antes de enviar.',
      enviar: 'Mandar no WhatsApp',
      copiar: 'Copiar lista',
      copiado: 'Lista copiada.',
      recalcular: 'Refazer indicações',
      recalcularTitulo: 'Refazer as indicações?',
      recalcularTexto:
        'As trocas que você fez serão substituídas pelos itens que mais combinam hoje com as respostas.',
      refeito: 'Indicações refeitas.',
      vazioTitulo: 'O catálogo está vazio',
      vazioTexto:
        'Quando a administração cadastrar relógios, acessórios e perfumes, as indicações aparecem aqui sozinhas.',
      ver: 'Ver produto',
      trocar: 'Trocar',
      escolher: 'Escolher {categoria}',
      escolherSub:
        'Do que mais combina com as respostas para o que menos combina.',
      busca: 'Buscar marca ou modelo',
      tipo: 'Tipo',
      afinidade: 'Afinidade com as respostas',
      atual: 'Na lista',
      nada: 'Nada encontrado.',
      trocado: 'Indicação trocada.',
      erro: 'Não deu para salvar as indicações. Tente de novo.',
      erroCarregar: 'Não deu para carregar o catálogo agora.',
      waMsg: 'Oi, {nome}! Separei algumas indicações que combinam com você:'
    },
    cli: {
      titulo: 'Clientes',
      sub: 'Quem já respondeu um formulário, comprou um plano ou avaliou o atendimento. Abra um cliente para ver tudo dele num lugar só.',
      verCliente: 'Ver tudo deste cliente',
      busca: 'Buscar por nome, WhatsApp ou e-mail',
      ordenar: 'Ordenar por',
      ordemRecentes: 'Mais recentes',
      ordemGasto: 'Quem mais comprou',
      ordemNome: 'Nome',
      total: '{n} cliente | {n} clientes',
      compraram: '{n} comprou um plano | {n} compraram um plano',
      formularios: 'Formulários',
      pedidosN: 'nenhum pedido | {n} pedido | {n} pedidos',
      mais: 'Mostrar mais',
      semResultado: 'Nenhum cliente com essa busca.',
      vazioTitulo: 'Nenhum cliente ainda',
      vazioTexto:
        'Assim que alguém responder um formulário ou comprar pela sua página, ele aparece aqui.',
      erro: 'Não deu para carregar os clientes.',
      naoEncontrado: 'Cliente não encontrado',
      naoEncontradoTexto:
        'Pode ser que as respostas dele tenham sido apagadas, ou que o link esteja incompleto.',
      desde: 'Cliente desde {data}',
      conversar: 'Conversar',
      respostas: 'Formulários respondidos',
      gasto: 'Total em compras',
      nota: 'Nota média',
      ultimo: 'Último contato',
      semFormularios: 'Nenhum formulário respondido.',
      editarIndicacoes: 'Ver ou trocar na ficha',
      pedidos: 'Pedidos',
      semPedidos: 'Nenhum pedido.',
      avaliacoes: 'Avaliações',
      nps: 'Recomendaria: {n}/10',
      semAvaliacoes: 'Ainda não avaliou.'
    },
    cat: {
      titulo: 'Catálogo',
      sub: 'Relógios, acessórios e perfumes que o painel cruza com as respostas dos clientes para indicar 3 de cada. Quanto mais itens e mais bem marcados, melhores as indicações.',
      novo: 'Novo item',
      editar: 'Editar item',
      busca: 'Buscar marca, modelo ou descrição',
      faixa: 'Faixa de preço',
      soInativos: 'Só inativos',
      vazioTitulo: 'Nada por aqui',
      vazioTexto: 'Mude os filtros ou cadastre um item novo.',
      inativo: 'Inativo',
      enviarFoto: 'Enviar foto',
      erroFoto: 'Não deu para enviar a foto.',
      obrigatorio: 'Obrigatório',
      marca: 'Marca',
      nome: 'Modelo ou nome',
      descricao: 'Descrição curta',
      descricaoDica: 'Aparece para o barbeiro na hora de escolher.',
      link: 'Link do produto (opcional)',
      linkInvalido: 'Use um link que comece com https://',
      tags: 'Características',
      tagsDica:
        'Marque tudo o que descreve o item. É assim que ele cruza com as respostas.',
      ativoSim: 'Ativo: entra nas indicações',
      ativoNao: 'Inativo: fica fora das indicações',
      salvo: 'Item salvo.',
      apagarTitulo: 'Apagar item?',
      apagarTexto:
        '{nome} sai do catálogo. Indicações já feitas com ele continuam nas fichas.',
      apagado: 'Item apagado.',
      erroCarregar: 'Não deu para carregar o catálogo.'
    },
    pag: {
      anos: 'Anos de profissão',
      atendidos: 'Clientes atendidos',
      numerosDica:
        'Opcionais. Aparecem na página como números, ao lado da nota média.',
      abaVisual: 'Visual',
      abaConteudo: 'Conteúdo',
      corLivre: 'Outra cor',
      corHex: 'Código da cor',
      corHexInvalida: 'Use o formato #1a2b3c',
      corDica:
        'Os botões usam texto {tinta} nesta cor, para continuar legíveis. Nos textos, a cor é ajustada ao fundo quando precisa.',
      tintaBranca: 'branco',
      tintaEscura: 'escuro',
      fonte: 'Fonte dos títulos',
      fonteAmostra: 'Estilo',
      fontes: {
        impacto: 'Impacto',
        editorial: 'Editorial',
        classica: 'Clássica',
        contemporanea: 'Contemporânea',
        geometrica: 'Geométrica'
      },
      tema: 'Fundo',
      temas: { escuro: 'Escuro', claro: 'Claro' },
      botoes: 'Botões',
      formas: { redondo: 'Arredondados', reto: 'Retos' },
      secoes: 'Seções da página',
      secoesDica:
        'Planos aparecem sempre. As outras você mostra ou esconde. Seções sem conteúdo não aparecem.',
      secao: {
        manifesto: 'Sobre você e diferenciais',
        antes_depois: 'Antes e depois',
        como: 'Como funciona',
        depoimentos: 'Depoimentos',
        faq: 'Perguntas frequentes'
      },
      adTitulo: 'Antes e depois',
      adDica:
        'Até 8 pares. Use fotos no mesmo ângulo e na mesma luz, e só com autorização do cliente.',
      adAdd: 'Adicionar par',
      adVazio: 'Nenhum par ainda. Sem fotos, a seção não aparece na página.',
      ad: { antes: 'Antes', depois: 'Depois' },
      adLegenda: 'Legenda (ex.: corte e barba para rosto oval)',
      depoTitulo: 'Depoimentos',
      depoDica:
        'Até 10. Aparecem antes das avaliações que os clientes deixam pelo link.',
      depoAdd: 'Adicionar depoimento',
      depoNome: 'Nome',
      depoDetalhe: 'Detalhe (ex.: advogado, cliente desde 2023)',
      depoTexto: 'Depoimento',
      faqTitulo: 'Perguntas frequentes',
      faqDica: 'Até 10. Responda o que os clientes mais perguntam no WhatsApp.',
      faqAdd: 'Adicionar pergunta',
      faqPergunta: 'Pergunta',
      faqResposta: 'Resposta',
      fechoTitulo: 'Frase final',
      fechoDica:
        'O convite grande no fim da página. Em branco, usa a frase padrão.',
      previaFaixa: 'Visagismo ✦ Coloração ✦ Estilo'
    }
  }
}
