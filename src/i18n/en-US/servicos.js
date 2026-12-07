/**
 * Sales modules: barber page, checkout, orders, service forms and the new
 * panel screens. Merged over index.js (see src/i18n/index.js).
 *
 * vue-i18n format: "|" separates plural forms and "@" starts a linked
 * message. To write one literally, use {'|'} or {'@'}.
 */
export default {
  vitrine: {
    offTitulo: 'This page is not live yet',
    offTexto:
      'The consultant is still setting up this page. If someone sent you this link, reach out to them directly.',
    previa:
      'Preview: only you can see this. Clients see the page once it is published.',
    previaLink: 'Back to editing',
    previaCompra: 'Purchases are turned off in the preview.',
    nav: 'Page sections',
    navPlanos: 'Plans',
    navComo: 'How it works',
    navDepoimentos: 'Testimonials',
    contratar: 'Book now',
    assina: '{nome} · Método VIC',
    verPlanos: 'See the plans',
    conversar: 'Chat on WhatsApp',
    aPartir: 'From',
    avaliacoesN: '{n} review | {n} reviews',
    cargo: 'Image consultant trained in Método VIC',
    voltaPedido: 'You already purchased {plano}.',
    voltaLink: 'Continue your order',
    planosTitulo: 'Choose your plan',
    planosSub:
      'Pay right here. As soon as the payment clears, the plan’s forms are unlocked for you to answer at your own pace.',
    semPlanos: 'No plans available right now. Reach out on WhatsApp.',
    maisEscolhido: 'Most popular',
    ate: 'or {n}x of {valor}',
    escolher: 'Choose this plan',
    seguro: 'Secure payment. Card details are never stored.',
    comoTitulo: 'How it works',
    passo1: 'Choose a plan',
    passo1Texto: 'Each plan lists what it includes. Not sure? Ask on WhatsApp.',
    passo2: 'Pay online',
    passo2Texto:
      'Pix or card in up to 12 instalments. Confirmation is instant.',
    passo3: 'Answer the forms',
    passo3Texto:
      'Straightforward questions and a few photos. You can stop and pick up later.',
    passo4: 'Get your consultation',
    passo4Texto:
      'With your answers in hand, the consultant prepares your analysis and books the session.',
    depoTitulo: 'What clients say',
    notaAria: 'Average rating {n} out of 5',
    cliente: 'Client',
    fechoTitulo: 'Your image, by method.',
    formado: 'Trained in Método VIC',
    zapTexto: 'Hi {nome}! I saw your page and have a question.',

    padrao: {
      titulo: 'Image with intent, from the cut to the style.',
      subtitulo:
        'Visagism consulting in {cidade}: haircut, beard and style designed around who you are and what you want to convey.',
      suaCidade: 'in person and online',
      sobre:
        'I’m {nome}, an image consultant trained in Método VIC. Before I pick up the scissors, I listen: your routine, your work, what you want to convey. From there, your face shape, colours and style become a clear plan you can keep up day to day.',
      dif1: 'Listening before cutting',
      dif1Texto:
        'A diagnosis with questions and photos before the session. No guesswork in the chair.',
      dif2: 'Method, not trends',
      dif2Texto:
        'Visagism applied to your face and your profile, not to whatever is in fashion.',
      dif3: 'A plan you can keep',
      dif3Texto:
        'You leave knowing what to ask for, what to wear and how to maintain it, all in writing.'
    },

    ck: {
      com: 'With {nome}',
      fechar: 'Close',
      demo: 'Demo payment: no real charge is made.',
      etapa: 'Step {n} of 2',
      dadosTitulo: 'Your details',
      nome: 'Full name',
      email: 'Email (optional)',
      emailInvalido: 'Check the email address.',
      irPagamento: 'Continue to payment',
      pagTitulo: 'Payment',
      pix: 'Pix',
      cartao: 'Card',
      qrAlt: 'Pix QR code',
      pixTexto:
        'Open your banking app, choose Pix and scan the QR code, or use the copy-and-paste code.',
      copiaECola: 'Pix copy-and-paste code',
      pixCopiado: 'Pix code copied.',
      numero: 'Card number',
      numeroInvalido: 'Invalid card number.',
      nomeCartao: 'Name on card',
      validade: 'Expiry (MM/YY)',
      validadeInvalida: 'Invalid expiry date.',
      cvv: 'CVV',
      cvvInvalido: 'Invalid CVV.',
      parcelas: 'Instalments',
      aVista: 'Single payment · {valor}',
      vezes: '{n}x of {valor}',
      cartaoTeste:
        'Demo: use any valid card, such as 4242 4242 4242 4242. A card ending in 0002 simulates a declined payment.',
      simularPix: 'I’ve paid: simulate the confirmation',
      pagar: 'Pay {valor}',
      processando: 'Confirming your payment…',
      aprovado: 'Payment approved',
      aprovadoTexto:
        'Your plan’s forms are unlocked. Answer them now or come back later through your order link.',
      responder: 'Go to the forms',
      recusado:
        'The payment was declined. Check the details or try another card.',
      indisponivel:
        'This plan is no longer available. Refresh the page and choose again.',
      erro: 'We couldn’t complete the payment. Please try again in a moment.'
    }
  },

  pedido: {
    metaTitulo: 'Your order · Método VIC',
    erroTitulo: 'Order not found',
    erroTexto:
      'Check that the link is complete. It came with your payment confirmation.',
    status: {
      pago: 'Paid',
      cancelado: 'Cancelled',
      reembolsado: 'Refunded'
    },
    titulo: '{nome}, almost there.',
    tituloFim: 'All set, {nome}.',
    lead: '{n} form left so {barbeiro} can prepare your consultation. | {n} forms left so {barbeiro} can prepare your consultation.',
    leadFim:
      'You’ve answered everything. {barbeiro} has received it and will contact you to book the session.',
    formsAria: 'Plan forms',
    progresso: '{n} of {total} answered',
    respondidoEm: 'Answered on {data}',
    minutos: 'About {n} min',
    responder: 'Answer',
    feito: 'Done',
    recibo: 'Receipt',
    plano: 'Plan',
    valor: 'Amount',
    pagamento: 'Payment',
    cartao: 'Card ending {final} · {n}x',
    data: 'Date',
    numero: 'Order number',
    falar: 'Talk to {nome}',
    guardar: 'Copy order link',
    linkCopiado: 'Link copied. Keep it to come back any time.',
    zapTexto:
      'Hi! I bought the {plano} plan (order {numero}) and would like to talk about it.'
  },

  servico: {
    sim: 'Yes',
    nao: 'No',
    waNome: 'Name',
    opcional: 'optional',
    escolhidas: '{n} of {max} selected',
    progresso: 'Form progress',
    offTitulo: 'Form unavailable',
    offTexto:
      'This form isn’t open right now. If you bought a plan, use the link on your order page.',
    jaTitulo: 'You’ve already answered this form',
    jaTexto:
      'The answers for this order were already sent. To change anything, talk to your consultant.',
    voltarPedido: 'Back to order',
    perguntas: 'questions',
    minutos: 'minutes',
    fotos: 'photo | photos',
    doPlano: 'Included in your {plano} plan',
    comecar: 'Start',
    etapaDe: 'Step {n} of {total}',
    enviar: 'Send answers',
    proxima: 'Next step',
    quaseLa: 'Almost there',
    fotosTitulo: 'Now, the photos',
    fotosTexto:
      'Daylight and no filters. The guided camera shows the framing for each one.',
    camSub: 'One photo at a time, with the framing on screen',
    depois: 'I’ll send the photos later',
    concluir: 'Finish',
    fimTitulo: 'Answers sent',
    fimTexto:
      '{nome} has everything and will use it in your consultation. You can let them know on WhatsApp.',
    avisar: 'Let them know on WhatsApp',
    verRespostas: 'See my answers',
    novaResposta: 'Answer again',
    erroMuitos:
      'Too many submissions from this link. Wait a few minutes and try again.',
    erroEnvio:
      'We couldn’t send it right now. Your answers are still saved on this device: try again.'
  },

  painel: {
    menu: {
      dashboard: 'Overview',
      respostas: 'Responses',
      grupoVender: 'Sell',
      pagina: 'My page',
      paginaOff: 'Your page is not live yet',
      vendas: 'Sales',
      grupoConfigurar: 'Settings',
      formularios: 'Forms',
      perfil: 'My profile'
    },

    erros: {
      slugReservado: 'This address is reserved by the system. Choose another.',
      limitePlanos: 'You’ve reached the limit of 8 plans.',
      paginaIncompleta: 'This would remove something your published page needs.'
    },

    lista: {
      titulo: 'Responses',
      formulario: 'Form',
      todosForms: 'All forms',
      doPedido: 'Came from a purchase',
      vazio: 'No responses here yet.'
    },

    fs: {
      apagar: 'Delete response',
      apagarTitulo: 'Delete this response?',
      apagarTexto:
        '{nome}’s answers and photos are deleted for good. This can’t be undone.',
      apagado: 'Response deleted.',
      respostas: 'Answers',
      semResposta: 'Not answered',
      outras: 'Other answers',
      copiar: 'Copy answers',
      copiado: 'Answers copied.',
      pedido: 'Order',
      verVendas: 'See in Sales',
      abrirPedido: 'Order page',
      waCliente:
        'Hi {nome}! I got your {servico} answers. Shall we book the session?',
      waClienteDe:
        'Hi {nome}! It’s {barbeiro}. I got your {servico} answers. Shall we book the session?'
    },

    dash: {
      bomDia: 'Good morning, {nome}',
      boaTarde: 'Good afternoon, {nome}',
      boaNoite: 'Good evening, {nome}',
      todos: 'All consultants',
      periodo: 'Period',
      dias: '{n} days',
      ativarTitulo: 'Your sales page is almost ready',
      ativarTexto:
        'It comes pre-built with copy and three plans. Review it, confirm the prices and publish to start selling.',
      reguaAria: '{n} of {total} steps done',
      terminar: 'Finish setup',
      respostas: 'Responses',
      receita: 'Revenue',
      vendas: 'Sales',
      ticket: 'Average order {valor}',
      semVendas: 'No sales in this period',
      nota: 'Average rating',
      notaSub: '{n} review · NPS {nps} | {n} reviews · NPS {nps}',
      semAvaliacoes: 'No reviews yet',
      novo: 'new',
      vsAntes: '{pct} vs. previous period',
      evolucao: 'Trend',
      noPeriodo: 'in the last {n} days',
      graficoAria: 'Daily bar chart',
      porFormulario: 'By form',
      semRespostas: 'No responses in this period.',
      funil: 'Sessions',
      verTodas: 'See all',
      funilAria: 'Sessions by status',
      semFotos: '{n} without photos',
      pedidosPendentes:
        '{n} order with a pending form | {n} orders with pending forms',
      recentes: 'Just in',
      vazioTitulo: 'No responses yet',
      vazioTexto:
        'Send the diagnosis link to a client or publish your page to sell your plans.',
      verLinks: 'See my links',
      atalhos: 'Your links',
      semLink: 'Set your address in Forms',
      paginaOff: 'Not live yet: publish it in My page',
      linkPagina: 'Sales page',
      linkDiag: 'Visagism diagnosis',
      linkAval: 'Post-session review',
      copiado: 'Link copied.',
      erro: 'We couldn’t load the numbers.'
    },

    forms: {
      titulo: 'Forms',
      sub: 'Choose what stays open by link and what only unlocks with a plan purchase.',
      endereco: 'Your address',
      enderecoSub:
        'It’s the base of every link: your page, the diagnosis and the forms.',
      recebendo: 'Accepting responses',
      pausado: 'Responses paused',
      chaveSub: 'When off, no link accepts new responses.',
      chaveSubOn: 'Open links and order links accept responses.',
      seus: 'Open forms: {n} of {total}',
      legenda:
        'Open link: anyone with the link can answer. Plan only: the form stays closed and unlocks for whoever buys a plan that includes it.',
      linkAberto: 'Open link',
      soPlano: 'Plan only',
      fechado: 'Closed',
      respostas: 'response | responses',
      ultimos30: 'in 30 days',
      perguntasN: '{n} questions',
      minN: '{n} min',
      abrirLink: 'Open the {nome} link',
      copiarLink: 'Copy link',
      abrir: 'Open',
      mandarZap: 'Send on WhatsApp',
      verRespostas: 'See responses',
      configDiag: 'Diagnosis settings',
      avalTitulo: 'Post-session review',
      avalTexto:
        'After the session, ask the client for a review. Ratings show up on your page.',
      avalIr: 'Go to Reviews',
      naoSalvo: 'Unsaved changes',
      descartar: 'Discard',
      slugReservado: 'This address is reserved. Choose another.',
      msgZap:
        'Hi! For your consultation, please fill in the {nome} form: {link}',
      copiadoFechado:
        'Link copied, but this form is closed: open the link or send it through the client’s order.',
      paginaNoAr:
        'Your page is live and needs this address. Take the page offline before changing it.',
      sairTitulo: 'Leave without saving?',
      sairTexto: 'The changes on this page will be lost.',
      sairSem: 'Leave without saving'
    },

    perfil: {
      titulo: 'My profile',
      sub: 'Your details appear on your sales page and in messages to clients.',
      nomeDica: 'How clients will see your name.',
      whatsappDica:
        'With area code. Client questions and notifications go here.',
      whatsappNoAr:
        'Your page is live and needs a WhatsApp number. Take the page offline before removing it.'
    },

    pag: {
      titulo: 'My page',
      noAr: 'Live',
      foraDoAr: 'Offline',
      sub: 'The page where clients get to know your work, pick a plan and pay.',
      ver: 'View page',
      previa: 'View preview',
      copiar: 'Copy link',
      pubAtivaTitulo: 'Your page is live',
      pubAtivaTexto:
        'Share the link in your Instagram bio and on WhatsApp. Purchases show up in Sales.',
      pubTitulo: 'Almost ready to publish: {n} of {total}',
      pubTexto:
        'The page comes pre-filled. Review the items below and publish.',
      publicar: 'Publish page',
      tirar: 'Take offline',
      feito: 'Done',
      obrigatorio: 'Required',
      recomendado: 'Recommended',
      pend: {
        link: 'Choose the page address',
        whatsapp: 'Add your WhatsApp',
        apresentacao: 'Review the introduction',
        planos: 'Confirm plans and prices',
        foto: 'Add a photo of yourself',
        instagram: 'Add your Instagram'
      },
      ir: {
        link: 'Choose',
        whatsapp: 'Add',
        apresentacao: 'Review',
        planos: 'Confirm',
        foto: 'Upload',
        instagram: 'Add'
      },
      abaApresentacao: 'Introduction',
      abaPlanos: 'Plans ({n})',
      foto: 'Your photo',
      fotoDica:
        'A vertical portrait, ideally in natural light. It appears at the top of the page.',
      trocarFoto: 'Change photo',
      enviarFoto: 'Upload photo',
      fotoSalvarAviso: 'Photo uploaded. Save to add it to the page.',
      fotoErro: 'We couldn’t upload the photo. Try another image.',
      campoTitulo: 'Headline',
      campoTituloDica: 'The main line at the top. Short and in your own voice.',
      campoSub: 'Subheading',
      campoSobre: 'About you',
      campoSobreDica: 'Who you are and how you work, in one paragraph.',
      diferenciais: 'What sets you apart',
      difTitulo: 'Title',
      difTexto: 'Text',
      addDif: 'Add item',
      cor: 'Accent colour',
      cores: {
        vinho: 'Wine',
        dourado: 'Gold',
        oliva: 'Olive',
        azul: 'Blue',
        terracota: 'Terracotta'
      },
      mostrarAval: 'Show the rating and testimonials from reviews',
      salvarRevisar: 'Save and mark as reviewed',
      padraoNota: 'Suggested copy. Adjust it to your voice and save.',
      previaRotulo: 'Top of page preview',
      salva: 'Page saved.',
      publicadaTitulo: 'Page published',
      publicadaTexto:
        'It’s live at {link}. Share it in your bio and on WhatsApp.',
      incompleta: 'Finish the required steps before publishing.',

      planosTitulo: 'Your plans',
      planosSub:
        'Up to 8 plans. Each one unlocks the chosen forms for whoever buys it.',
      novoPlano: 'New plan',
      editarPlano: 'Edit plan',
      subir: 'Move up',
      descer: 'Move down',
      destaque: 'Featured',
      oculto: 'Hidden',
      emAte: 'up to {n}x',
      mostrarPlano: 'Show on page',
      editar: 'Edit',
      semPlanos: 'No plans',
      semPlanosTexto: 'Create at least one plan to publish the page.',
      confirmados: 'Plans confirmed',
      confirmarTitulo: 'Confirm your plans',
      confirmarTexto: 'Review the names, prices and what each plan unlocks.',
      confirmar: 'Confirm plans',
      planoNome: 'Plan name',
      planoDesc: 'Short description',
      planoPreco: 'Price',
      precoInvalido: 'Enter a price above zero.',
      planoParcelas: 'Instalments',
      aVista: 'Single payment only',
      ateN: 'Up to {n}x',
      planoForms: 'Forms unlocked on purchase',
      planoItens: 'What’s included',
      item: 'Item {n}',
      addItem: 'Add item',
      flagDestaque: 'Feature as most popular',
      flagAtivo: 'Show on page',
      planoSalvo: 'Plan saved.',
      limitePlanos: 'You’ve reached the limit of 8 plans.',
      apagarTitulo: 'Delete plan?',
      apagarTexto:
        'The {nome} plan will be removed from the page. Past sales stay on record.'
    },

    vendas: {
      titulo: 'Sales',
      sub: 'Plans bought through your page and how each client is doing with the forms.',
      tudo: 'All time',
      demo: 'Payments are in demo mode: no real charges are made yet.',
      pagos: 'Paid orders',
      ticket: 'Average order',
      aguardando: 'Awaiting answers',
      aguardandoSub: 'orders with a pending form',
      porPlano: 'By plan',
      semVendasPeriodo: 'No sales in this period.',
      metodos: 'Payment methods',
      pedidos: 'Orders',
      vazioTitulo: 'No sales yet',
      vazioTexto:
        'When someone buys a plan on your page, the order shows up here.',
      irPagina: 'Set up the page',
      formsAria: 'Order forms',
      respondido: 'answered',
      pendente: 'pending',
      acoes: 'Order actions',
      mandarLink: 'Send the order link',
      copiarLink: 'Copy the order link',
      abrir: 'Open {nome}',
      cancelar: 'Cancel order',
      reembolsar: 'Mark as refunded',
      reativar: 'Reactivate order',
      msgCliente:
        'Hi {nome}! Your {plano} plan is confirmed. Your forms are here: {link}',
      canceladoTitulo: 'Cancel this order?',
      reembolsadoTitulo: 'Mark as refunded?',
      statusTexto:
        'The order’s forms will stop accepting answers. Answers already received stay saved.',
      erro: 'We couldn’t update the order.'
    }
  }
}
