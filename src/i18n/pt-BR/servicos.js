/**
 * Módulos de venda: página do barbeiro, checkout, pedidos, formulários de
 * serviço e as telas novas do painel. Mesclado sobre index.js (ver
 * src/i18n/index.js), então também pode sobrescrever chaves de lá.
 *
 * Atenção ao formato do vue-i18n: "|" separa plural e "@" abre link de
 * mensagem. Para escrever um deles literalmente, use {'|'} ou {'@'}.
 */
export default {
  vitrine: {
    offTitulo: 'Esta página ainda não está no ar',
    offTexto:
      'O visagista ainda está terminando de configurar a página. Se você recebeu este link, fale direto com ele.',
    previa:
      'Prévia: só você está vendo. Os clientes veem esta página quando ela for publicada.',
    previaLink: 'Voltar a editar',
    previaCompra: 'Na prévia a compra fica desligada.',
    nav: 'Seções da página',
    navPlanos: 'Planos',
    navComo: 'Como funciona',
    navDepoimentos: 'Depoimentos',
    contratar: 'Contratar',
    assina: '{nome} · Método VIC',
    verPlanos: 'Ver os planos',
    conversar: 'Conversar no WhatsApp',
    aPartir: 'A partir de',
    avaliacoesN: '{n} avaliação | {n} avaliações',
    cargo: 'Visagista formado no Método VIC',
    voltaPedido: 'Você já contratou o {plano}.',
    voltaLink: 'Continuar o pedido',
    planosTitulo: 'Escolha o seu plano',
    planosSub:
      'Pagamento na hora. Assim que ele é aprovado, os formulários do plano ficam liberados para você responder no seu tempo.',
    semPlanos: 'Nenhum plano disponível no momento. Fale pelo WhatsApp.',
    maisEscolhido: 'O mais escolhido',
    ate: 'ou {n}x de {valor}',
    escolher: 'Escolher este plano',
    seguro: 'Pagamento protegido. Os dados do cartão não ficam salvos.',
    comoTitulo: 'Como funciona',
    passo1: 'Escolha o plano',
    passo1Texto: 'Cada plano diz o que inclui. Na dúvida, chame no WhatsApp.',
    passo2: 'Pague pelo site',
    passo2Texto: 'Pix ou cartão em até 12x. A confirmação sai na hora.',
    passo3: 'Responda os formulários',
    passo3Texto:
      'Perguntas objetivas e algumas fotos. Dá para parar e continuar depois.',
    passo4: 'Receba a sua consultoria',
    passo4Texto:
      'Com as respostas em mãos, o visagista prepara a sua análise e marca o atendimento.',
    depoTitulo: 'Quem já passou por aqui',
    notaAria: 'Nota média {n} de 5',
    cliente: 'Cliente',
    fechoTitulo: 'Sua imagem, com método.',
    formado: 'Formado no Método VIC',
    zapTexto: 'Olá, {nome}! Vi a sua página e queria tirar uma dúvida.',

    padrao: {
      titulo: 'Imagem com intenção, do corte ao estilo.',
      subtitulo:
        'Consultoria de visagismo em {cidade}: o corte, a barba e o estilo pensados para quem você é e para o que quer comunicar.',
      suaCidade: 'atendimento presencial e online',
      sobre:
        'Sou {nome}, visagista formado no Método VIC. Antes de pegar a tesoura, eu escuto: sua rotina, sua profissão, o que você quer transmitir. A partir daí, o formato do rosto, as cores e o estilo viram um plano claro, que você consegue manter no dia a dia.',
      dif1: 'Escuta antes do corte',
      dif1Texto:
        'Um diagnóstico com perguntas e fotos antes do atendimento. Nada de achismo na cadeira.',
      dif2: 'Método, não moda',
      dif2Texto:
        'Visagismo aplicado ao seu rosto e ao seu perfil, não à tendência da vez.',
      dif3: 'Plano para manter',
      dif3Texto:
        'Você sai sabendo o que pedir, o que usar e como manter, com tudo por escrito.'
    },

    ck: {
      com: 'Com {nome}',
      fechar: 'Fechar',
      demo: 'Pagamento de demonstração: nenhuma cobrança real é feita.',
      etapa: 'Etapa {n} de 2',
      dadosTitulo: 'Seus dados',
      nome: 'Nome completo',
      email: 'E-mail (opcional)',
      emailInvalido: 'Confira o e-mail.',
      irPagamento: 'Ir para o pagamento',
      pagTitulo: 'Pagamento',
      pix: 'Pix',
      cartao: 'Cartão',
      qrAlt: 'QR Code do Pix',
      pixTexto:
        'Abra o app do seu banco, escolha pagar com Pix e leia o QR Code, ou use o código copia e cola.',
      copiaECola: 'Pix copia e cola',
      pixCopiado: 'Código Pix copiado.',
      numero: 'Número do cartão',
      numeroInvalido: 'Número de cartão inválido.',
      nomeCartao: 'Nome impresso no cartão',
      validade: 'Validade (MM/AA)',
      validadeInvalida: 'Validade inválida.',
      cvv: 'CVV',
      cvvInvalido: 'CVV inválido.',
      parcelas: 'Parcelas',
      aVista: 'À vista · {valor}',
      vezes: '{n}x de {valor}',
      cartaoTeste:
        'Demonstração: use qualquer cartão válido, como 4242 4242 4242 4242. Final 0002 simula um pagamento recusado.',
      simularPix: 'Já paguei: simular a confirmação',
      pagar: 'Pagar {valor}',
      processando: 'Confirmando o pagamento…',
      aprovado: 'Pagamento aprovado',
      aprovadoTexto:
        'Os formulários do seu plano já estão liberados. Responda agora ou volte depois pelo link do pedido.',
      responder: 'Ir para os formulários',
      recusado:
        'O pagamento foi recusado. Confira os dados ou tente outro cartão.',
      indisponivel:
        'Este plano não está mais disponível. Atualize a página e escolha de novo.',
      erro: 'Não foi possível concluir o pagamento. Tente de novo em instantes.'
    }
  },

  pedido: {
    metaTitulo: 'Seu pedido · Método VIC',
    erroTitulo: 'Pedido não encontrado',
    erroTexto:
      'Confira se o link está completo. Ele chegou na confirmação do pagamento.',
    status: {
      pago: 'Pago',
      cancelado: 'Cancelado',
      reembolsado: 'Reembolsado'
    },
    titulo: '{nome}, falta pouco.',
    tituloFim: 'Tudo pronto, {nome}.',
    lead: 'Falta responder {n} formulário para {barbeiro} preparar a sua consultoria. | Faltam {n} formulários para {barbeiro} preparar a sua consultoria.',
    leadFim:
      'Você respondeu tudo. {barbeiro} já recebeu e vai falar com você para marcar o atendimento.',
    formsAria: 'Formulários do plano',
    progresso: '{n} de {total} respondidos',
    respondidoEm: 'Respondido em {data}',
    minutos: 'Cerca de {n} min',
    responder: 'Responder',
    feito: 'Feito',
    recibo: 'Recibo',
    plano: 'Plano',
    valor: 'Valor',
    pagamento: 'Pagamento',
    cartao: 'Cartão final {final} · {n}x',
    data: 'Data',
    numero: 'Número do pedido',
    falar: 'Falar com {nome}',
    guardar: 'Copiar o link do pedido',
    linkCopiado: 'Link copiado. Guarde para voltar quando quiser.',
    zapTexto:
      'Olá! Comprei o plano {plano} (pedido {numero}) e queria falar sobre ele.'
  },

  servico: {
    sim: 'Sim',
    nao: 'Não',
    waNome: 'Nome',
    opcional: 'opcional',
    escolhidas: '{n} de {max} escolhidas',
    progresso: 'Progresso do formulário',
    offTitulo: 'Formulário indisponível',
    offTexto:
      'Este formulário não está aberto agora. Se você comprou um plano, use o link da página do seu pedido.',
    jaTitulo: 'Você já respondeu este formulário',
    jaTexto:
      'As respostas deste pedido já foram enviadas. Se quiser mudar alguma coisa, fale com o seu visagista.',
    voltarPedido: 'Voltar ao pedido',
    perguntas: 'perguntas',
    minutos: 'minutos',
    fotos: 'foto | fotos',
    doPlano: 'Incluído no seu plano {plano}',
    comecar: 'Começar',
    etapaDe: 'Etapa {n} de {total}',
    enviar: 'Enviar respostas',
    proxima: 'Próxima etapa',
    quaseLa: 'Quase lá',
    fotosTitulo: 'Agora, as fotos',
    fotosTexto:
      'Luz do dia e sem filtro. A câmera guiada mostra o enquadramento de cada uma.',
    camSub: 'Uma foto de cada vez, com o enquadramento na tela',
    depois: 'Mando as fotos depois',
    concluir: 'Concluir',
    fimTitulo: 'Respostas enviadas',
    fimTexto:
      '{nome} já recebeu tudo e vai usar na sua consultoria. Se quiser, avise pelo WhatsApp.',
    avisar: 'Avisar pelo WhatsApp',
    verRespostas: 'Ver as minhas respostas',
    novaResposta: 'Responder de novo',
    erroMuitos:
      'Muitos envios seguidos deste link. Aguarde alguns minutos e tente de novo.',
    erroEnvio:
      'Não foi possível enviar agora. Suas respostas continuam salvas neste aparelho: tente de novo.'
  },

  painel: {
    menu: {
      dashboard: 'Visão geral',
      respostas: 'Respostas',
      grupoVender: 'Vender',
      pagina: 'Minha página',
      paginaOff: 'A página ainda não está no ar',
      vendas: 'Vendas',
      grupoConfigurar: 'Configurar',
      formularios: 'Formulários',
      perfil: 'Meu perfil'
    },

    erros: {
      slugReservado: 'Este endereço é reservado pelo sistema. Escolha outro.',
      limitePlanos: 'Você chegou ao limite de 8 planos.',
      paginaIncompleta:
        'Isso tiraria do ar uma informação que a sua página publicada precisa.'
    },

    lista: {
      titulo: 'Respostas',
      formulario: 'Formulário',
      todosForms: 'Todos os formulários',
      doPedido: 'Veio de uma compra',
      vazio: 'Nenhuma resposta por aqui ainda.'
    },

    fs: {
      apagar: 'Apagar resposta',
      apagarTitulo: 'Apagar esta resposta?',
      apagarTexto:
        'As respostas de {nome} e as fotos são apagadas de vez. Não dá para desfazer.',
      apagado: 'Resposta apagada.',
      respostas: 'Respostas',
      semResposta: 'Não respondida',
      outras: 'Outras respostas',
      copiar: 'Copiar respostas',
      copiado: 'Respostas copiadas.',
      pedido: 'Pedido',
      verVendas: 'Ver em Vendas',
      abrirPedido: 'Página do pedido',
      waCliente:
        'Olá, {nome}! Recebi as suas respostas de {servico}. Vamos marcar o atendimento?',
      waClienteDe:
        'Olá, {nome}! Aqui é {barbeiro}. Recebi as suas respostas de {servico}. Vamos marcar o atendimento?'
    },

    dash: {
      bomDia: 'Bom dia, {nome}',
      boaTarde: 'Boa tarde, {nome}',
      boaNoite: 'Boa noite, {nome}',
      todos: 'Todos os visagistas',
      periodo: 'Período',
      dias: '{n} dias',
      ativarTitulo: 'Sua página de vendas está quase pronta',
      ativarTexto:
        'Ela já vem montada com textos e três planos. Revise, confirme os preços e publique para começar a vender.',
      reguaAria: '{n} de {total} etapas concluídas',
      terminar: 'Terminar a configuração',
      respostas: 'Respostas',
      receita: 'Receita',
      vendas: 'Vendas',
      ticket: 'Ticket médio {valor}',
      semVendas: 'Nenhuma venda no período',
      nota: 'Nota média',
      notaSub: '{n} avaliação · NPS {nps} | {n} avaliações · NPS {nps}',
      semAvaliacoes: 'Ainda sem avaliações',
      novo: 'novo',
      vsAntes: '{pct} vs. período anterior',
      evolucao: 'Evolução',
      noPeriodo: 'nos últimos {n} dias',
      graficoAria: 'Gráfico de barras por dia',
      porFormulario: 'Por formulário',
      semRespostas: 'Nenhuma resposta no período.',
      funil: 'Atendimentos',
      verTodas: 'Ver todas',
      funilAria: 'Distribuição dos atendimentos por status',
      semFotos: '{n} sem fotos',
      pedidosPendentes:
        '{n} pedido com formulário pendente | {n} pedidos com formulário pendente',
      recentes: 'Chegaram agora',
      vazioTitulo: 'Nenhuma resposta ainda',
      vazioTexto:
        'Mande o link do diagnóstico para um cliente ou publique a sua página para vender os planos.',
      verLinks: 'Ver os meus links',
      atalhos: 'Seus links',
      semLink: 'Defina o seu endereço em Formulários',
      paginaOff: 'Ainda fora do ar: publique em Minha página',
      linkPagina: 'Página de vendas',
      linkDiag: 'Diagnóstico visagista',
      linkAval: 'Avaliação pós-atendimento',
      copiado: 'Link copiado.',
      erro: 'Não foi possível carregar os números.'
    },

    forms: {
      titulo: 'Formulários',
      sub: 'Escolha o que fica aberto por link e o que só se libera com a compra de um plano.',
      endereco: 'Seu endereço',
      enderecoSub:
        'É a base de todos os links: a sua página, o diagnóstico e os formulários.',
      recebendo: 'Recebendo respostas',
      pausado: 'Respostas pausadas',
      chaveSub: 'Desligado, nenhum link aceita respostas novas.',
      chaveSubOn: 'Os links abertos e os dos pedidos aceitam respostas.',
      seus: 'Formulários abertos: {n} de {total}',
      legenda:
        'Link aberto: qualquer pessoa com o link responde. Só pelo plano: o formulário fica fechado e é liberado para quem compra um plano que o inclui.',
      linkAberto: 'Link aberto',
      soPlano: 'Só pelo plano',
      fechado: 'Fechado',
      respostas: 'resposta | respostas',
      ultimos30: 'em 30 dias',
      perguntasN: '{n} perguntas',
      minN: '{n} min',
      abrirLink: 'Abrir o link de {nome}',
      copiarLink: 'Copiar o link',
      abrir: 'Abrir',
      mandarZap: 'Mandar pelo WhatsApp',
      verRespostas: 'Ver as respostas',
      configDiag: 'Ajustes do diagnóstico',
      avalTitulo: 'Avaliação pós-atendimento',
      avalTexto:
        'Depois do atendimento, peça a avaliação do cliente. As notas aparecem na sua página.',
      avalIr: 'Ir para Avaliações',
      naoSalvo: 'Alterações não salvas',
      descartar: 'Descartar',
      slugReservado: 'Este endereço é reservado. Escolha outro.',
      msgZap:
        'Olá! Para a sua consultoria, responda o formulário de {nome}: {link}',
      copiadoFechado:
        'Link copiado, mas este formulário está fechado: abra o link ou mande pelo pedido do cliente.',
      paginaNoAr:
        'A sua página está no ar e precisa deste endereço. Tire a página do ar antes de mudar.',
      sairTitulo: 'Sair sem salvar?',
      sairTexto: 'As alterações desta página vão se perder.',
      sairSem: 'Sair sem salvar'
    },

    perfil: {
      titulo: 'Meu perfil',
      sub: 'Seus dados aparecem na página de vendas e nas mensagens para os clientes.',
      nomeDica: 'Como os clientes vão ver o seu nome.',
      whatsappDica:
        'Com DDD. É para onde vão as dúvidas e os avisos dos clientes.',
      whatsappNoAr:
        'A sua página está no ar e precisa de um WhatsApp. Tire a página do ar antes de apagar.'
    },

    pag: {
      titulo: 'Minha página',
      noAr: 'No ar',
      foraDoAr: 'Fora do ar',
      sub: 'A página onde o cliente conhece o seu trabalho, escolhe um plano e paga.',
      ver: 'Ver a página',
      previa: 'Ver a prévia',
      copiar: 'Copiar o link',
      pubAtivaTitulo: 'Sua página está no ar',
      pubAtivaTexto:
        'Divulgue o link na bio do Instagram e no WhatsApp. As compras aparecem em Vendas.',
      pubTitulo: 'Falta pouco para publicar: {n} de {total}',
      pubTexto:
        'A página já vem preenchida. Revise o que está marcado abaixo e publique.',
      publicar: 'Publicar a página',
      tirar: 'Tirar do ar',
      feito: 'Feito',
      obrigatorio: 'Obrigatório',
      recomendado: 'Recomendado',
      pend: {
        link: 'Escolher o endereço da página',
        whatsapp: 'Informar o WhatsApp',
        apresentacao: 'Revisar a apresentação',
        planos: 'Confirmar os planos e preços',
        foto: 'Colocar uma foto sua',
        instagram: 'Informar o Instagram'
      },
      ir: {
        link: 'Escolher',
        whatsapp: 'Informar',
        apresentacao: 'Revisar',
        planos: 'Confirmar',
        foto: 'Enviar',
        instagram: 'Informar'
      },
      abaApresentacao: 'Apresentação',
      abaPlanos: 'Planos ({n})',
      foto: 'Sua foto',
      fotoDica:
        'Retrato vertical, de preferência com luz natural. Aparece no topo da página.',
      trocarFoto: 'Trocar a foto',
      enviarFoto: 'Enviar foto',
      fotoSalvarAviso: 'Foto enviada. Salve para ela entrar na página.',
      fotoErro: 'Não foi possível enviar a foto. Tente outra imagem.',
      campoTitulo: 'Título',
      campoTituloDica: 'A frase principal, no topo. Curta e com a sua voz.',
      campoSub: 'Subtítulo',
      campoSobre: 'Sobre você',
      campoSobreDica: 'Quem você é e como trabalha, em um parágrafo.',
      diferenciais: 'Diferenciais',
      difTitulo: 'Título',
      difTexto: 'Texto',
      addDif: 'Adicionar diferencial',
      cor: 'Cor de destaque',
      cores: {
        vinho: 'Vinho',
        dourado: 'Dourado',
        oliva: 'Oliva',
        azul: 'Azul',
        terracota: 'Terracota'
      },
      mostrarAval: 'Mostrar a nota e os depoimentos das avaliações',
      salvarRevisar: 'Salvar e marcar como revisada',
      padraoNota: 'Textos sugeridos. Ajuste com a sua voz e salve.',
      previaRotulo: 'Prévia do topo',
      salva: 'Página salva.',
      publicadaTitulo: 'Página publicada',
      publicadaTexto:
        'Ela já está no ar em {link}. Divulgue na bio e no WhatsApp.',
      incompleta: 'Ainda falta concluir as etapas obrigatórias para publicar.',

      planosTitulo: 'Seus planos',
      planosSub:
        'Até 8 planos. Cada um libera os formulários escolhidos para quem compra.',
      novoPlano: 'Novo plano',
      editarPlano: 'Editar plano',
      subir: 'Subir',
      descer: 'Descer',
      destaque: 'Destaque',
      oculto: 'Oculto',
      emAte: 'em até {n}x',
      mostrarPlano: 'Mostrar na página',
      editar: 'Editar',
      semPlanos: 'Nenhum plano',
      semPlanosTexto: 'Crie pelo menos um plano para publicar a página.',
      confirmados: 'Planos confirmados',
      confirmarTitulo: 'Confirme os planos',
      confirmarTexto: 'Revise os nomes, preços e o que cada plano libera.',
      confirmar: 'Confirmar os planos',
      planoNome: 'Nome do plano',
      planoDesc: 'Descrição curta',
      planoPreco: 'Preço',
      precoInvalido: 'Informe um preço maior que zero.',
      planoParcelas: 'Parcelamento',
      aVista: 'Só à vista',
      ateN: 'Até {n}x',
      planoForms: 'Formulários liberados na compra',
      planoItens: 'O que está incluído',
      item: 'Item {n}',
      addItem: 'Adicionar item',
      flagDestaque: 'Destacar como o mais escolhido',
      flagAtivo: 'Mostrar na página',
      planoSalvo: 'Plano salvo.',
      limitePlanos: 'Você chegou ao limite de 8 planos.',
      apagarTitulo: 'Apagar plano?',
      apagarTexto:
        'O plano {nome} sai da página. As vendas que já foram feitas continuam registradas.'
    },

    vendas: {
      titulo: 'Vendas',
      sub: 'Os planos comprados pela sua página e o andamento dos formulários de cada cliente.',
      tudo: 'Tudo',
      demo: 'Pagamentos em modo de demonstração: nenhuma cobrança real é feita ainda.',
      pagos: 'Pedidos pagos',
      ticket: 'Ticket médio',
      aguardando: 'Aguardando respostas',
      aguardandoSub: 'pedidos com formulário pendente',
      porPlano: 'Por plano',
      semVendasPeriodo: 'Nenhuma venda no período.',
      metodos: 'Formas de pagamento',
      pedidos: 'Pedidos',
      vazioTitulo: 'Nenhuma venda ainda',
      vazioTexto:
        'Quando alguém comprar um plano pela sua página, o pedido aparece aqui.',
      irPagina: 'Configurar a página',
      formsAria: 'Formulários do pedido',
      respondido: 'respondido',
      pendente: 'pendente',
      acoes: 'Ações do pedido',
      mandarLink: 'Mandar o link do pedido',
      copiarLink: 'Copiar o link do pedido',
      abrir: 'Abrir {nome}',
      cancelar: 'Cancelar pedido',
      reembolsar: 'Marcar como reembolsado',
      reativar: 'Reativar pedido',
      msgCliente:
        'Olá, {nome}! Seu plano {plano} está confirmado. Os formulários estão aqui: {link}',
      canceladoTitulo: 'Cancelar este pedido?',
      reembolsadoTitulo: 'Marcar como reembolsado?',
      statusTexto:
        'Os formulários do pedido deixam de aceitar respostas. As que já chegaram continuam salvas.',
      erro: 'Não foi possível atualizar o pedido.'
    }
  }
}
