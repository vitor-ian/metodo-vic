/**
 * Clients, catalog and recommendations, sign-up refusal and the new barber
 * page options. Merged with index.js and servicos.js in src/i18n.
 */
export default {
  vitrine: {
    anos: 'years in the trade',
    navResultados: 'Results',
    navDuvidas: 'FAQ',
    adTitulo: 'Before and after',
    adSub:
      'Drag the line to compare. Every result started from the diagnosis of the person in the photo.',
    antes: 'Before',
    depois: 'After',
    depoAnterior: 'Previous testimonial',
    depoProximo: 'Next testimonial',
    faqTitulo: 'Frequently asked questions',
    atendimentos: 'clients served',
    notaMedia: 'average client rating',
    padrao: {
      faq1: 'Do I need to come in for the diagnosis?',
      faq1Texto:
        'No. You answer the forms and send the photos from your phone, whenever you can. The in-person session comes later, with everything already analyzed.',
      faq2: 'How long until I get the result?',
      faq2Texto:
        'Once you send your answers and photos, I review them and reach out on WhatsApp to plan the next step.',
      faq3: "What if I don't like the result?",
      faq3Texto:
        'The consultation starts from your answers. Before any change, we talk through the plan and adjust whatever is needed.',
      faq4: 'Can I pay in installments?',
      faq4Texto:
        'Yes. Each plan shows the number of card installments. Pix is paid upfront.'
    }
  },

  painel: {
    menu: {
      conhecimento: 'Knowledge',
      grupoAprender: 'Learn',
      clientes: 'Clients',
      catalogo: 'Catalog',
      recusadoTitulo: 'Sign-up not approved.',
      recusadoTexto:
        'The Método VIC team did not approve this sign-up. If you think this is a mistake, contact support.'
    },
    erros: {
      cadastroAprovado:
        'This account was approved before. Deactivate it instead of deleting.',
      paginaInvalida:
        'A page field is in the wrong format. Check the color and the texts.'
    },
    barb: {
      abaRecusados: 'Refused ({n})',
      tagRecusado: 'Refused on {data}',
      recusar: 'Refuse',
      reconsiderar: 'Approve anyway',
      reativar: 'Reactivate',
      excluir: 'Delete sign-up',
      recusarTitulo: 'Refuse sign-up?',
      recusarTexto:
        "{nome} won't get into the panel and will see a not-approved notice. You can approve later if you change your mind.",
      recusado: "{nome}'s sign-up refused.",
      excluirTitulo: 'Delete sign-up?',
      excluirTexto:
        "{nome}'s account will be permanently deleted, login included. This can't be undone.",
      excluido: 'Sign-up deleted.'
    },
    ind: {
      titulo: 'Recommendations',
      sub: "The 3 catalog items that best match {nome}'s answers. Swap anything before sending.",
      enviar: 'Send on WhatsApp',
      copiar: 'Copy list',
      copiado: 'List copied.',
      recalcular: 'Redo recommendations',
      recalcularTitulo: 'Redo the recommendations?',
      recalcularTexto:
        'Your swaps will be replaced by the items that best match the answers today.',
      refeito: 'Recommendations redone.',
      vazioTitulo: 'The catalog is empty',
      vazioTexto:
        'Once the admin adds items to the catalog, recommendations show up here on their own.',
      ver: 'View product',
      trocar: 'Swap',
      escolher: 'Choose a {categoria}',
      escolherSub: 'From best to worst match with the answers.',
      busca: 'Search brand or model',
      tipo: 'Type',
      precoMedio: 'avg. price',
      precoMedioCurto: 'avg. price {valor}',
      afinidade: 'Match with the answers',
      atual: 'In the list',
      nada: 'Nothing found.',
      trocado: 'Recommendation swapped.',
      erro: "Couldn't save the recommendations. Try again.",
      erroCarregar: "Couldn't load the catalog right now.",
      waMsg: 'Hi {nome}! I picked a few recommendations that suit you:'
    },
    cli: {
      titulo: 'Clients',
      sub: 'Everyone who answered a form, bought a plan or rated a session. Open a client to see everything in one place.',
      verCliente: 'See everything for this client',
      busca: 'Search by name, WhatsApp or email',
      ordenar: 'Sort by',
      ordemRecentes: 'Most recent',
      ordemGasto: 'Top buyers',
      ordemNome: 'Name',
      total: '{n} client | {n} clients',
      compraram: '{n} bought a plan | {n} bought a plan',
      formularios: 'Forms',
      pedidosN: 'no orders | {n} order | {n} orders',
      mais: 'Show more',
      semResultado: 'No client matches that search.',
      vazioTitulo: 'No clients yet',
      vazioTexto:
        'As soon as someone answers a form or buys from your page, they show up here.',
      erro: "Couldn't load clients.",
      naoEncontrado: 'Client not found',
      naoEncontradoTexto:
        'Their answers may have been deleted, or the link is incomplete.',
      desde: 'Client since {data}',
      conversar: 'Chat',
      respostas: 'Forms answered',
      gasto: 'Total purchases',
      nota: 'Average rating',
      ultimo: 'Last contact',
      semFormularios: 'No forms answered.',
      editarIndicacoes: 'View or swap in the form',
      pedidos: 'Orders',
      semPedidos: 'No orders.',
      avaliacoes: 'Reviews',
      nps: 'Would recommend: {n}/10',
      semAvaliacoes: 'No review yet.'
    },
    cat: {
      titulo: 'Catalog',
      sub: "Watches, accessories and fragrances the panel matches against clients' answers to recommend 3 of each. More items, better tagged, means better recommendations.",
      novo: 'New item',
      editar: 'Edit item',
      busca: 'Search brand, model or description',
      faixa: 'Price range',
      preco: 'Average price',
      precoDica: 'Market reference, in Brazilian reais.',
      precoInvalido: 'Numbers only, like 249.90',
      soInativos: 'Inactive only',
      vazioTitulo: 'Nothing here',
      vazioTexto: 'Change the filters or add a new item.',
      inativo: 'Inactive',
      enviarFoto: 'Upload photo',
      erroFoto: "Couldn't upload the photo.",
      obrigatorio: 'Required',
      marca: 'Brand',
      nome: 'Model or name',
      descricao: 'Short description',
      descricaoDica: 'Shown to the barber when choosing.',
      link: 'Product link (optional)',
      linkInvalido: 'Use a link that starts with https://',
      tags: 'Attributes',
      tagsDica:
        "Tick everything that describes the item. That's how it matches the answers.",
      ativoSim: 'Active: included in recommendations',
      ativoNao: 'Inactive: left out of recommendations',
      salvo: 'Item saved.',
      apagarTitulo: 'Delete item?',
      apagarTexto:
        '{nome} leaves the catalog. Recommendations already made with it stay in the forms.',
      apagado: 'Item deleted.',
      erroCarregar: "Couldn't load the catalog."
    },
    con: {
      titulo: 'Knowledge',
      sub: 'Free e-books and courses to apply the Método VIC in your appointments.',
      tudoGratis: 'All free',
      gratis: 'Free',
      soPt: 'E-book and course content is in Portuguese.',
      continue: 'Pick up where you left off',
      continuar: 'Continue',
      comecar: 'Start',
      rever: 'Review',
      concluido: 'Completed',
      cursos: 'Courses',
      cursosSub: 'Short lessons, each with a quick quiz at the end.',
      ebooks: 'Form e-books',
      ebooksSub:
        'One guide per form: what each question reveals and how to turn the answers into your appointment.',
      capitulosN: '{n} chapter | {n} chapters',
      aulasN: '{n} lesson | {n} lessons',
      minLeitura: '{n} min read',
      minTotal: '{n} min in total',
      minAula: '{n} min',
      capsLidos: '{n} of {total} chapters read',
      aulasFeitas: '{n} of {total} lessons completed',
      lido: 'Read',
      noAparelho: 'Progress is saved on this device.',
      ebook: 'E-book',
      curso: 'Course',
      naoEncontrado: 'Content not found.',
      erroCarregar: "Couldn't load the content.",
      tentar: 'Try again',
      comecarLeitura: 'Start reading',
      lerDeNovo: 'Read again',
      baixar: 'Download PDF',
      sumario: 'Contents',
      capituloN: 'Chapter {n}',
      fimGuia: 'End of the guide',
      fimGuiaSub: 'Now put it to work in your next appointment.',
      outrosGuias: 'Other guides',
      noFormulario: 'In the form',
      formaAberta: 'Open answer',
      formaCores: 'Picks up to {n} colors from the palette',
      formaSimNao: 'Yes or no',
      formaEscala: 'Scale of 1 to 5, from “{a}” to “{b}”',
      guiaForm: 'Guide to this form',
      guiaFormSub:
        'What each question reveals and how to use the answers in your appointment.',
      lerGuia: "Read this form's guide",
      comoLer: 'How to read it',
      aulas: 'Lessons',
      aulaN: 'Lesson {n} of {total}',
      quiz: 'Quick quiz',
      quizSub: "To lock in what you read. It isn't graded.",
      certo: 'Right!',
      errado: 'Not quite.',
      tenteOutra: 'Try another option.',
      anterior: 'Previous lesson',
      concluirAula: 'Complete and continue',
      concluirCurso: 'Complete the course',
      cursoConcluido: 'Course completed!',
      cursoConcluidoSub:
        'You finished all {n} lessons. Enjoy your next appointment!',
      verOutros: 'See more content'
    },
    pag: {
      anos: 'Years in the trade',
      atendidos: 'Clients served',
      numerosDica:
        'Optional. They show on the page as numbers, next to the average rating.',
      abaVisual: 'Look',
      abaConteudo: 'Content',
      corLivre: 'Other color',
      corHex: 'Color code',
      corHexInvalida: 'Use the format #1a2b3c',
      corDica:
        'Buttons use {tinta} text on this color so they stay readable. In texts, the color is adjusted to the background when needed.',
      tintaBranca: 'white',
      tintaEscura: 'dark',
      fonte: 'Heading font',
      fonteAmostra: 'Style',
      fontes: {
        impacto: 'Impact',
        editorial: 'Editorial',
        classica: 'Classic',
        contemporanea: 'Contemporary',
        geometrica: 'Geometric'
      },
      tema: 'Background',
      temas: { escuro: 'Dark', claro: 'Light' },
      botoes: 'Buttons',
      formas: { redondo: 'Rounded', reto: 'Square' },
      secoes: 'Page sections',
      secoesDica:
        "Plans always show. Show or hide the others. Sections with no content don't appear.",
      secao: {
        manifesto: 'About you and highlights',
        antes_depois: 'Before and after',
        como: 'How it works',
        depoimentos: 'Testimonials',
        faq: 'FAQ'
      },
      adTitulo: 'Before and after',
      adDica:
        "Up to 8 pairs. Use photos from the same angle and light, and only with the client's permission.",
      adAdd: 'Add pair',
      adVazio:
        "No pairs yet. Without photos, the section doesn't show on the page.",
      ad: { antes: 'Before', depois: 'After' },
      adLegenda: 'Caption (e.g. cut and beard for an oval face)',
      depoTitulo: 'Testimonials',
      depoDica:
        'Up to 10. They show before the reviews clients leave through the link.',
      depoAdd: 'Add testimonial',
      depoNome: 'Name',
      depoDetalhe: 'Detail (e.g. lawyer, client since 2023)',
      depoTexto: 'Testimonial',
      faqTitulo: 'FAQ',
      faqDica: 'Up to 10. Answer what clients ask most on WhatsApp.',
      faqAdd: 'Add question',
      faqPergunta: 'Question',
      faqResposta: 'Answer',
      fechoTitulo: 'Closing line',
      fechoDica:
        'The big invitation at the end of the page. Leave blank for the default line.',
      previaFaixa: 'Visagismo ✦ Coloração ✦ Estilo'
    }
  }
}
