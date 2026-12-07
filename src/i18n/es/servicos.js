/**
 * Módulos de venta: página del barbero, checkout, pedidos, formularios de
 * servicio y las pantallas nuevas del panel. Se fusiona sobre index.js (ver
 * src/i18n/index.js).
 *
 * Formato de vue-i18n: "|" separa plurales y "@" abre un mensaje enlazado.
 * Para escribir uno literalmente, use {'|'} o {'@'}.
 */
export default {
  vitrine: {
    offTitulo: 'Esta página todavía no está publicada',
    offTexto:
      'El visagista aún está terminando de configurar la página. Si recibiste este enlace, habla directamente con él.',
    previa:
      'Vista previa: solo tú la ves. Los clientes verán la página cuando se publique.',
    previaLink: 'Volver a editar',
    previaCompra: 'En la vista previa la compra está desactivada.',
    nav: 'Secciones de la página',
    navPlanos: 'Planes',
    navComo: 'Cómo funciona',
    navDepoimentos: 'Testimonios',
    contratar: 'Contratar',
    assina: '{nome} · Método VIC',
    verPlanos: 'Ver los planes',
    conversar: 'Hablar por WhatsApp',
    aPartir: 'Desde',
    avaliacoesN: '{n} reseña | {n} reseñas',
    cargo: 'Visagista formado en el Método VIC',
    voltaPedido: 'Ya contrataste {plano}.',
    voltaLink: 'Continuar el pedido',
    planosTitulo: 'Elige tu plan',
    planosSub:
      'Pago en el momento. En cuanto se aprueba, los formularios del plan quedan disponibles para que respondas a tu ritmo.',
    semPlanos: 'No hay planes disponibles por ahora. Escribe por WhatsApp.',
    maisEscolhido: 'El más elegido',
    ate: 'o {n} cuotas de {valor}',
    escolher: 'Elegir este plan',
    seguro: 'Pago protegido. Los datos de la tarjeta no se guardan.',
    comoTitulo: 'Cómo funciona',
    passo1: 'Elige el plan',
    passo1Texto:
      'Cada plan indica lo que incluye. Si tienes dudas, escribe por WhatsApp.',
    passo2: 'Paga en la web',
    passo2Texto:
      'Pix o tarjeta en hasta 12 cuotas. La confirmación es inmediata.',
    passo3: 'Responde los formularios',
    passo3Texto:
      'Preguntas directas y algunas fotos. Puedes parar y seguir después.',
    passo4: 'Recibe tu consultoría',
    passo4Texto:
      'Con tus respuestas, el visagista prepara tu análisis y agenda la cita.',
    depoTitulo: 'Quienes ya pasaron por aquí',
    notaAria: 'Nota media {n} de 5',
    cliente: 'Cliente',
    fechoTitulo: 'Tu imagen, con método.',
    formado: 'Formado en el Método VIC',
    zapTexto: '¡Hola, {nome}! Vi tu página y quería hacerte una consulta.',

    padrao: {
      titulo: 'Imagen con intención, del corte al estilo.',
      subtitulo:
        'Consultoría de visagismo en {cidade}: el corte, la barba y el estilo pensados para quien eres y lo que quieres comunicar.',
      suaCidade: 'atención presencial y en línea',
      sobre:
        'Soy {nome}, visagista formado en el Método VIC. Antes de tomar la tijera, escucho: tu rutina, tu profesión, lo que quieres transmitir. A partir de ahí, la forma del rostro, los colores y el estilo se convierten en un plan claro, que puedes mantener en el día a día.',
      dif1: 'Escuchar antes de cortar',
      dif1Texto:
        'Un diagnóstico con preguntas y fotos antes de la cita. Nada de improvisar en la silla.',
      dif2: 'Método, no moda',
      dif2Texto:
        'Visagismo aplicado a tu rostro y a tu perfil, no a la tendencia del momento.',
      dif3: 'Un plan para mantener',
      dif3Texto:
        'Sales sabiendo qué pedir, qué usar y cómo mantenerlo, con todo por escrito.'
    },

    ck: {
      com: 'Con {nome}',
      fechar: 'Cerrar',
      demo: 'Pago de demostración: no se realiza ningún cobro real.',
      etapa: 'Paso {n} de 2',
      dadosTitulo: 'Tus datos',
      nome: 'Nombre completo',
      email: 'Correo (opcional)',
      emailInvalido: 'Revisa el correo.',
      irPagamento: 'Ir al pago',
      pagTitulo: 'Pago',
      pix: 'Pix',
      cartao: 'Tarjeta',
      qrAlt: 'Código QR de Pix',
      pixTexto:
        'Abre la app de tu banco, elige pagar con Pix y escanea el código QR, o usa el código copia y pega.',
      copiaECola: 'Pix copia y pega',
      pixCopiado: 'Código Pix copiado.',
      numero: 'Número de la tarjeta',
      numeroInvalido: 'Número de tarjeta no válido.',
      nomeCartao: 'Nombre impreso en la tarjeta',
      validade: 'Vencimiento (MM/AA)',
      validadeInvalida: 'Vencimiento no válido.',
      cvv: 'CVV',
      cvvInvalido: 'CVV no válido.',
      parcelas: 'Cuotas',
      aVista: 'Un solo pago · {valor}',
      vezes: '{n} cuotas de {valor}',
      cartaoTeste:
        'Demostración: usa cualquier tarjeta válida, como 4242 4242 4242 4242. Terminada en 0002 simula un pago rechazado.',
      simularPix: 'Ya pagué: simular la confirmación',
      pagar: 'Pagar {valor}',
      processando: 'Confirmando el pago…',
      aprovado: 'Pago aprobado',
      aprovadoTexto:
        'Los formularios de tu plan ya están disponibles. Respóndelos ahora o vuelve más tarde con el enlace del pedido.',
      responder: 'Ir a los formularios',
      recusado:
        'El pago fue rechazado. Revisa los datos o prueba con otra tarjeta.',
      indisponivel:
        'Este plan ya no está disponible. Actualiza la página y elige de nuevo.',
      erro: 'No fue posible completar el pago. Inténtalo de nuevo en un momento.'
    }
  },

  pedido: {
    metaTitulo: 'Tu pedido · Método VIC',
    erroTitulo: 'Pedido no encontrado',
    erroTexto:
      'Comprueba que el enlace esté completo. Llegó con la confirmación del pago.',
    status: {
      pago: 'Pagado',
      cancelado: 'Cancelado',
      reembolsado: 'Reembolsado'
    },
    titulo: '{nome}, falta poco.',
    tituloFim: 'Todo listo, {nome}.',
    lead: 'Falta {n} formulario para que {barbeiro} prepare tu consultoría. | Faltan {n} formularios para que {barbeiro} prepare tu consultoría.',
    leadFim:
      'Respondiste todo. {barbeiro} ya lo recibió y te contactará para agendar la cita.',
    formsAria: 'Formularios del plan',
    progresso: '{n} de {total} respondidos',
    respondidoEm: 'Respondido el {data}',
    minutos: 'Unos {n} min',
    responder: 'Responder',
    feito: 'Hecho',
    recibo: 'Recibo',
    plano: 'Plan',
    valor: 'Importe',
    pagamento: 'Pago',
    cartao: 'Tarjeta terminada en {final} · {n} cuotas',
    data: 'Fecha',
    numero: 'Número de pedido',
    falar: 'Hablar con {nome}',
    guardar: 'Copiar el enlace del pedido',
    linkCopiado: 'Enlace copiado. Guárdalo para volver cuando quieras.',
    zapTexto:
      '¡Hola! Compré el plan {plano} (pedido {numero}) y quería hablar sobre él.'
  },

  servico: {
    sim: 'Sí',
    nao: 'No',
    waNome: 'Nombre',
    opcional: 'opcional',
    escolhidas: '{n} de {max} elegidas',
    progresso: 'Progreso del formulario',
    offTitulo: 'Formulario no disponible',
    offTexto:
      'Este formulario no está abierto ahora. Si compraste un plan, usa el enlace de la página de tu pedido.',
    jaTitulo: 'Ya respondiste este formulario',
    jaTexto:
      'Las respuestas de este pedido ya se enviaron. Si quieres cambiar algo, habla con tu visagista.',
    voltarPedido: 'Volver al pedido',
    perguntas: 'preguntas',
    minutos: 'minutos',
    fotos: 'foto | fotos',
    doPlano: 'Incluido en tu plan {plano}',
    comecar: 'Empezar',
    etapaDe: 'Paso {n} de {total}',
    enviar: 'Enviar respuestas',
    proxima: 'Siguiente paso',
    quaseLa: 'Casi listo',
    fotosTitulo: 'Ahora, las fotos',
    fotosTexto:
      'Luz del día y sin filtro. La cámara guiada muestra el encuadre de cada una.',
    camSub: 'Una foto a la vez, con el encuadre en pantalla',
    depois: 'Envío las fotos después',
    concluir: 'Finalizar',
    fimTitulo: 'Respuestas enviadas',
    fimTexto:
      '{nome} ya recibió todo y lo usará en tu consultoría. Si quieres, avísale por WhatsApp.',
    avisar: 'Avisar por WhatsApp',
    verRespostas: 'Ver mis respuestas',
    novaResposta: 'Responder de nuevo',
    erroMuitos:
      'Demasiados envíos seguidos desde este enlace. Espera unos minutos e inténtalo de nuevo.',
    erroEnvio:
      'No se pudo enviar ahora. Tus respuestas siguen guardadas en este dispositivo: inténtalo de nuevo.'
  },

  painel: {
    menu: {
      dashboard: 'Resumen',
      respostas: 'Respuestas',
      grupoVender: 'Vender',
      pagina: 'Mi página',
      paginaOff: 'Tu página aún no está publicada',
      vendas: 'Ventas',
      grupoConfigurar: 'Configurar',
      formularios: 'Formularios',
      perfil: 'Mi perfil'
    },

    erros: {
      slugReservado:
        'Esta dirección está reservada por el sistema. Elige otra.',
      limitePlanos: 'Llegaste al límite de 8 planes.',
      paginaIncompleta:
        'Esto quitaría información que tu página publicada necesita.'
    },

    lista: {
      titulo: 'Respuestas',
      formulario: 'Formulario',
      todosForms: 'Todos los formularios',
      doPedido: 'Vino de una compra',
      vazio: 'Todavía no hay respuestas.'
    },

    fs: {
      apagar: 'Borrar respuesta',
      apagarTitulo: '¿Borrar esta respuesta?',
      apagarTexto:
        'Las respuestas de {nome} y las fotos se borran definitivamente. No se puede deshacer.',
      apagado: 'Respuesta borrada.',
      respostas: 'Respuestas',
      semResposta: 'Sin responder',
      outras: 'Otras respuestas',
      copiar: 'Copiar respuestas',
      copiado: 'Respuestas copiadas.',
      pedido: 'Pedido',
      verVendas: 'Ver en Ventas',
      abrirPedido: 'Página del pedido',
      waCliente:
        '¡Hola, {nome}! Recibí tus respuestas de {servico}. ¿Agendamos la cita?',
      waClienteDe:
        '¡Hola, {nome}! Soy {barbeiro}. Recibí tus respuestas de {servico}. ¿Agendamos la cita?'
    },

    dash: {
      bomDia: 'Buenos días, {nome}',
      boaTarde: 'Buenas tardes, {nome}',
      boaNoite: 'Buenas noches, {nome}',
      todos: 'Todos los visagistas',
      periodo: 'Período',
      dias: '{n} días',
      ativarTitulo: 'Tu página de ventas está casi lista',
      ativarTexto:
        'Ya viene armada con textos y tres planes. Revísala, confirma los precios y publícala para empezar a vender.',
      reguaAria: '{n} de {total} pasos completados',
      terminar: 'Terminar la configuración',
      respostas: 'Respuestas',
      receita: 'Ingresos',
      vendas: 'Ventas',
      ticket: 'Ticket medio {valor}',
      semVendas: 'Sin ventas en el período',
      nota: 'Nota media',
      notaSub: '{n} reseña · NPS {nps} | {n} reseñas · NPS {nps}',
      semAvaliacoes: 'Todavía sin reseñas',
      novo: 'nuevo',
      vsAntes: '{pct} vs. período anterior',
      evolucao: 'Evolución',
      noPeriodo: 'en los últimos {n} días',
      graficoAria: 'Gráfico de barras por día',
      porFormulario: 'Por formulario',
      semRespostas: 'Sin respuestas en el período.',
      funil: 'Atenciones',
      verTodas: 'Ver todas',
      funilAria: 'Distribución de las atenciones por estado',
      semFotos: '{n} sin fotos',
      pedidosPendentes:
        '{n} pedido con formulario pendiente | {n} pedidos con formularios pendientes',
      recentes: 'Recién llegadas',
      vazioTitulo: 'Todavía no hay respuestas',
      vazioTexto:
        'Envía el enlace del diagnóstico a un cliente o publica tu página para vender los planes.',
      verLinks: 'Ver mis enlaces',
      atalhos: 'Tus enlaces',
      semLink: 'Define tu dirección en Formularios',
      paginaOff: 'Aún sin publicar: publícala en Mi página',
      linkPagina: 'Página de ventas',
      linkDiag: 'Diagnóstico visagista',
      linkAval: 'Reseña tras la cita',
      copiado: 'Enlace copiado.',
      erro: 'No fue posible cargar los números.'
    },

    forms: {
      titulo: 'Formularios',
      sub: 'Elige qué queda abierto por enlace y qué solo se habilita con la compra de un plan.',
      endereco: 'Tu dirección',
      enderecoSub:
        'Es la base de todos los enlaces: tu página, el diagnóstico y los formularios.',
      recebendo: 'Recibiendo respuestas',
      pausado: 'Respuestas en pausa',
      chaveSub: 'Desactivado, ningún enlace acepta respuestas nuevas.',
      chaveSubOn:
        'Los enlaces abiertos y los de los pedidos aceptan respuestas.',
      seus: 'Formularios abiertos: {n} de {total}',
      legenda:
        'Enlace abierto: cualquiera con el enlace puede responder. Solo con plan: el formulario queda cerrado y se habilita para quien compra un plan que lo incluye.',
      linkAberto: 'Enlace abierto',
      soPlano: 'Solo con plan',
      fechado: 'Cerrado',
      respostas: 'respuesta | respuestas',
      ultimos30: 'en 30 días',
      perguntasN: '{n} preguntas',
      minN: '{n} min',
      abrirLink: 'Abrir el enlace de {nome}',
      copiarLink: 'Copiar el enlace',
      abrir: 'Abrir',
      mandarZap: 'Enviar por WhatsApp',
      verRespostas: 'Ver las respuestas',
      configDiag: 'Ajustes del diagnóstico',
      avalTitulo: 'Reseña tras la cita',
      avalTexto:
        'Después de la cita, pide la reseña del cliente. Las notas aparecen en tu página.',
      avalIr: 'Ir a Reseñas',
      naoSalvo: 'Cambios sin guardar',
      descartar: 'Descartar',
      slugReservado: 'Esta dirección está reservada. Elige otra.',
      msgZap:
        '¡Hola! Para tu consultoría, responde el formulario de {nome}: {link}',
      copiadoFechado:
        'Enlace copiado, pero este formulario está cerrado: abre el enlace o envíalo desde el pedido del cliente.',
      paginaNoAr:
        'Tu página está publicada y necesita esta dirección. Despublícala antes de cambiarla.',
      sairTitulo: '¿Salir sin guardar?',
      sairTexto: 'Se perderán los cambios de esta página.',
      sairSem: 'Salir sin guardar'
    },

    perfil: {
      titulo: 'Mi perfil',
      sub: 'Tus datos aparecen en la página de ventas y en los mensajes a los clientes.',
      nomeDica: 'Cómo verán tu nombre los clientes.',
      whatsappDica:
        'Con código de área. Aquí llegan las dudas y los avisos de los clientes.',
      whatsappNoAr:
        'Tu página está publicada y necesita un WhatsApp. Despublícala antes de borrarlo.'
    },

    pag: {
      titulo: 'Mi página',
      noAr: 'Publicada',
      foraDoAr: 'Sin publicar',
      sub: 'La página donde el cliente conoce tu trabajo, elige un plan y paga.',
      ver: 'Ver la página',
      previa: 'Ver la vista previa',
      copiar: 'Copiar el enlace',
      pubAtivaTitulo: 'Tu página está publicada',
      pubAtivaTexto:
        'Comparte el enlace en la bio de Instagram y en WhatsApp. Las compras aparecen en Ventas.',
      pubTitulo: 'Falta poco para publicar: {n} de {total}',
      pubTexto:
        'La página ya viene completa. Revisa lo que está marcado abajo y publícala.',
      publicar: 'Publicar la página',
      tirar: 'Despublicar',
      feito: 'Hecho',
      obrigatorio: 'Obligatorio',
      recomendado: 'Recomendado',
      pend: {
        link: 'Elegir la dirección de la página',
        whatsapp: 'Indicar el WhatsApp',
        apresentacao: 'Revisar la presentación',
        planos: 'Confirmar los planes y precios',
        foto: 'Subir una foto tuya',
        instagram: 'Indicar el Instagram'
      },
      ir: {
        link: 'Elegir',
        whatsapp: 'Indicar',
        apresentacao: 'Revisar',
        planos: 'Confirmar',
        foto: 'Subir',
        instagram: 'Indicar'
      },
      abaApresentacao: 'Presentación',
      abaPlanos: 'Planes ({n})',
      foto: 'Tu foto',
      fotoDica:
        'Retrato vertical, idealmente con luz natural. Aparece en la parte superior de la página.',
      trocarFoto: 'Cambiar la foto',
      enviarFoto: 'Subir foto',
      fotoSalvarAviso: 'Foto subida. Guarda para que entre en la página.',
      fotoErro: 'No fue posible subir la foto. Prueba con otra imagen.',
      campoTitulo: 'Título',
      campoTituloDica: 'La frase principal, arriba. Corta y con tu voz.',
      campoSub: 'Subtítulo',
      campoSobre: 'Sobre ti',
      campoSobreDica: 'Quién eres y cómo trabajas, en un párrafo.',
      diferenciais: 'Diferenciales',
      difTitulo: 'Título',
      difTexto: 'Texto',
      addDif: 'Añadir diferencial',
      cor: 'Color de acento',
      cores: {
        vinho: 'Vino',
        dourado: 'Dorado',
        oliva: 'Oliva',
        azul: 'Azul',
        terracota: 'Terracota'
      },
      mostrarAval: 'Mostrar la nota y los testimonios de las reseñas',
      salvarRevisar: 'Guardar y marcar como revisada',
      padraoNota: 'Textos sugeridos. Ajústalos con tu voz y guarda.',
      previaRotulo: 'Vista previa de la portada',
      salva: 'Página guardada.',
      publicadaTitulo: 'Página publicada',
      publicadaTexto:
        'Ya está publicada en {link}. Compártela en tu bio y en WhatsApp.',
      incompleta: 'Faltan pasos obligatorios para publicar.',

      planosTitulo: 'Tus planes',
      planosSub:
        'Hasta 8 planes. Cada uno habilita los formularios elegidos para quien lo compra.',
      novoPlano: 'Nuevo plan',
      editarPlano: 'Editar plan',
      subir: 'Subir',
      descer: 'Bajar',
      destaque: 'Destacado',
      oculto: 'Oculto',
      emAte: 'hasta {n} cuotas',
      mostrarPlano: 'Mostrar en la página',
      editar: 'Editar',
      semPlanos: 'Ningún plan',
      semPlanosTexto: 'Crea al menos un plan para publicar la página.',
      confirmados: 'Planes confirmados',
      confirmarTitulo: 'Confirma los planes',
      confirmarTexto:
        'Revisa los nombres, precios y lo que habilita cada plan.',
      confirmar: 'Confirmar los planes',
      planoNome: 'Nombre del plan',
      planoDesc: 'Descripción corta',
      planoPreco: 'Precio',
      precoInvalido: 'Indica un precio mayor que cero.',
      planoParcelas: 'Cuotas',
      aVista: 'Solo pago único',
      ateN: 'Hasta {n} cuotas',
      planoForms: 'Formularios habilitados con la compra',
      planoItens: 'Qué incluye',
      item: 'Ítem {n}',
      addItem: 'Añadir ítem',
      flagDestaque: 'Destacar como el más elegido',
      flagAtivo: 'Mostrar en la página',
      planoSalvo: 'Plan guardado.',
      limitePlanos: 'Llegaste al límite de 8 planes.',
      apagarTitulo: '¿Borrar el plan?',
      apagarTexto:
        'El plan {nome} sale de la página. Las ventas ya hechas siguen registradas.'
    },

    vendas: {
      titulo: 'Ventas',
      sub: 'Los planes comprados en tu página y el avance de los formularios de cada cliente.',
      tudo: 'Todo',
      demo: 'Pagos en modo de demostración: todavía no se realiza ningún cobro real.',
      pagos: 'Pedidos pagados',
      ticket: 'Ticket medio',
      aguardando: 'Esperando respuestas',
      aguardandoSub: 'pedidos con formulario pendiente',
      porPlano: 'Por plan',
      semVendasPeriodo: 'Sin ventas en el período.',
      metodos: 'Formas de pago',
      pedidos: 'Pedidos',
      vazioTitulo: 'Todavía no hay ventas',
      vazioTexto:
        'Cuando alguien compre un plan en tu página, el pedido aparecerá aquí.',
      irPagina: 'Configurar la página',
      formsAria: 'Formularios del pedido',
      respondido: 'respondido',
      pendente: 'pendiente',
      acoes: 'Acciones del pedido',
      mandarLink: 'Enviar el enlace del pedido',
      copiarLink: 'Copiar el enlace del pedido',
      abrir: 'Abrir {nome}',
      cancelar: 'Cancelar pedido',
      reembolsar: 'Marcar como reembolsado',
      reativar: 'Reactivar pedido',
      msgCliente:
        '¡Hola, {nome}! Tu plan {plano} está confirmado. Los formularios están aquí: {link}',
      canceladoTitulo: '¿Cancelar este pedido?',
      reembolsadoTitulo: '¿Marcar como reembolsado?',
      statusTexto:
        'Los formularios del pedido dejan de aceptar respuestas. Las que ya llegaron siguen guardadas.',
      erro: 'No fue posible actualizar el pedido.'
    }
  }
}
