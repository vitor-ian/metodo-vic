/**
 * Clientes, catálogo y recomendaciones, rechazo de registro y las nuevas
 * opciones de la página del barbero. Se une a index.js y servicos.js en
 * src/i18n.
 */
export default {
  vitrine: {
    anos: 'años de profesión',
    navResultados: 'Resultados',
    navDuvidas: 'Dudas',
    adTitulo: 'Antes y después',
    adSub:
      'Arrastra la línea para comparar. Cada resultado partió del diagnóstico de quien está en la foto.',
    antes: 'Antes',
    depois: 'Después',
    depoAnterior: 'Testimonio anterior',
    depoProximo: 'Siguiente testimonio',
    faqTitulo: 'Preguntas frecuentes',
    atendimentos: 'clientes atendidos',
    notaMedia: 'nota media de los clientes',
    padrao: {
      faq1: '¿Tengo que ir a la barbería para el diagnóstico?',
      faq1Texto:
        'No. Respondes los formularios y envías las fotos desde el móvil, cuando puedas. La sesión presencial viene después, con todo ya analizado.',
      faq2: '¿Cuánto tarda el resultado?',
      faq2Texto:
        'Cuando envías las respuestas y las fotos, las analizo y te escribo por WhatsApp para acordar el siguiente paso.',
      faq3: '¿Y si no me gusta el resultado?',
      faq3Texto:
        'La consultoría parte de tus respuestas. Antes de cualquier cambio, hablamos del plan y ajustamos lo que haga falta.',
      faq4: '¿Puedo pagar en cuotas?',
      faq4Texto:
        'Sí. Cada plan muestra el número de cuotas con tarjeta. Con Pix el pago es al contado.'
    }
  },

  painel: {
    menu: {
      clientes: 'Clientes',
      catalogo: 'Catálogo',
      recusadoTitulo: 'Registro no aprobado.',
      recusadoTexto:
        'El equipo de Método VIC no aprobó este registro. Si crees que es un error, habla con soporte.'
    },
    erros: {
      cadastroAprovado:
        'Esta cuenta ya fue aprobada antes. Desactívala en lugar de eliminarla.',
      paginaInvalida:
        'Algún campo de la página tiene un formato incorrecto. Revisa el color y los textos.'
    },
    barb: {
      abaRecusados: 'Rechazados ({n})',
      tagRecusado: 'Rechazado el {data}',
      recusar: 'Rechazar',
      reconsiderar: 'Aprobar igualmente',
      reativar: 'Reactivar',
      excluir: 'Eliminar registro',
      recusarTitulo: '¿Rechazar registro?',
      recusarTexto:
        '{nome} no entrará al panel y verá un aviso de registro no aprobado. Puedes aprobarlo después si cambias de idea.',
      recusado: 'Registro de {nome} rechazado.',
      excluirTitulo: '¿Eliminar registro?',
      excluirTexto:
        'La cuenta de {nome} se eliminará por completo, con el acceso. No se puede deshacer.',
      excluido: 'Registro eliminado.'
    },
    ind: {
      titulo: 'Recomendaciones',
      sub: 'Los 3 artículos del catálogo que mejor combinan con las respuestas de {nome}. Cambia lo que quieras antes de enviar.',
      enviar: 'Enviar por WhatsApp',
      copiar: 'Copiar lista',
      copiado: 'Lista copiada.',
      recalcular: 'Rehacer recomendaciones',
      recalcularTitulo: '¿Rehacer las recomendaciones?',
      recalcularTexto:
        'Tus cambios se reemplazarán por los artículos que mejor combinan hoy con las respuestas.',
      refeito: 'Recomendaciones rehechas.',
      vazioTitulo: 'El catálogo está vacío',
      vazioTexto:
        'Cuando la administración registre relojes, accesorios y perfumes, las recomendaciones aparecerán aquí solas.',
      ver: 'Ver producto',
      trocar: 'Cambiar',
      escolher: 'Elegir {categoria}',
      escolherSub: 'Del que más combina con las respuestas al que menos.',
      busca: 'Buscar marca o modelo',
      tipo: 'Tipo',
      afinidade: 'Afinidad con las respuestas',
      atual: 'En la lista',
      nada: 'No se encontró nada.',
      trocado: 'Recomendación cambiada.',
      erro: 'No se pudieron guardar las recomendaciones. Inténtalo de nuevo.',
      erroCarregar: 'No se pudo cargar el catálogo ahora.',
      waMsg: '¡Hola, {nome}! Elegí algunas recomendaciones que van contigo:'
    },
    cli: {
      titulo: 'Clientes',
      sub: 'Quien respondió un formulario, compró un plan o valoró la atención. Abre un cliente para ver todo en un solo lugar.',
      verCliente: 'Ver todo de este cliente',
      busca: 'Buscar por nombre, WhatsApp o e-mail',
      ordenar: 'Ordenar por',
      ordemRecentes: 'Más recientes',
      ordemGasto: 'Quien más compró',
      ordemNome: 'Nombre',
      total: '{n} cliente | {n} clientes',
      compraram: '{n} compró un plan | {n} compraron un plan',
      formularios: 'Formularios',
      pedidosN: 'ningún pedido | {n} pedido | {n} pedidos',
      mais: 'Mostrar más',
      semResultado: 'Ningún cliente con esa búsqueda.',
      vazioTitulo: 'Todavía no hay clientes',
      vazioTexto:
        'En cuanto alguien responda un formulario o compre en tu página, aparecerá aquí.',
      erro: 'No se pudieron cargar los clientes.',
      naoEncontrado: 'Cliente no encontrado',
      naoEncontradoTexto:
        'Puede que sus respuestas se hayan eliminado o que el enlace esté incompleto.',
      desde: 'Cliente desde {data}',
      conversar: 'Conversar',
      respostas: 'Formularios respondidos',
      gasto: 'Total en compras',
      nota: 'Nota media',
      ultimo: 'Último contacto',
      semFormularios: 'Ningún formulario respondido.',
      editarIndicacoes: 'Ver o cambiar en la ficha',
      pedidos: 'Pedidos',
      semPedidos: 'Ningún pedido.',
      avaliacoes: 'Valoraciones',
      nps: 'Recomendaría: {n}/10',
      semAvaliacoes: 'Aún no valoró.'
    },
    cat: {
      titulo: 'Catálogo',
      sub: 'Relojes, accesorios y perfumes que el panel cruza con las respuestas de los clientes para recomendar 3 de cada uno. Cuantos más artículos y mejor marcados, mejores las recomendaciones.',
      novo: 'Nuevo artículo',
      editar: 'Editar artículo',
      busca: 'Buscar marca, modelo o descripción',
      faixa: 'Rango de precio',
      soInativos: 'Solo inactivos',
      vazioTitulo: 'Nada por aquí',
      vazioTexto: 'Cambia los filtros o registra un artículo nuevo.',
      inativo: 'Inactivo',
      enviarFoto: 'Subir foto',
      erroFoto: 'No se pudo subir la foto.',
      obrigatorio: 'Obligatorio',
      marca: 'Marca',
      nome: 'Modelo o nombre',
      descricao: 'Descripción corta',
      descricaoDica: 'El barbero la ve al elegir.',
      link: 'Enlace del producto (opcional)',
      linkInvalido: 'Usa un enlace que empiece con https://',
      tags: 'Características',
      tagsDica:
        'Marca todo lo que describe el artículo. Así se cruza con las respuestas.',
      ativoSim: 'Activo: entra en las recomendaciones',
      ativoNao: 'Inactivo: queda fuera de las recomendaciones',
      salvo: 'Artículo guardado.',
      apagarTitulo: '¿Eliminar artículo?',
      apagarTexto:
        '{nome} sale del catálogo. Las recomendaciones ya hechas con él siguen en las fichas.',
      apagado: 'Artículo eliminado.',
      erroCarregar: 'No se pudo cargar el catálogo.'
    },
    pag: {
      anos: 'Años de profesión',
      atendidos: 'Clientes atendidos',
      numerosDica:
        'Opcionales. Aparecen en la página como números, junto a la nota media.',
      abaVisual: 'Visual',
      abaConteudo: 'Contenido',
      corLivre: 'Otro color',
      corHex: 'Código del color',
      corHexInvalida: 'Usa el formato #1a2b3c',
      corDica:
        'Los botones usan texto {tinta} sobre este color para seguir legibles. En los textos, el color se ajusta al fondo cuando hace falta.',
      tintaBranca: 'blanco',
      tintaEscura: 'oscuro',
      fonte: 'Fuente de los títulos',
      fonteAmostra: 'Estilo',
      fontes: {
        impacto: 'Impacto',
        editorial: 'Editorial',
        classica: 'Clásica',
        contemporanea: 'Contemporánea',
        geometrica: 'Geométrica'
      },
      tema: 'Fondo',
      temas: { escuro: 'Oscuro', claro: 'Claro' },
      botoes: 'Botones',
      formas: { redondo: 'Redondeados', reto: 'Rectos' },
      secoes: 'Secciones de la página',
      secoesDica:
        'Los planes aparecen siempre. Las demás las muestras u ocultas. Las secciones sin contenido no aparecen.',
      secao: {
        manifesto: 'Sobre ti y diferenciales',
        antes_depois: 'Antes y después',
        como: 'Cómo funciona',
        depoimentos: 'Testimonios',
        faq: 'Preguntas frecuentes'
      },
      adTitulo: 'Antes y después',
      adDica:
        'Hasta 8 pares. Usa fotos con el mismo ángulo y la misma luz, y solo con autorización del cliente.',
      adAdd: 'Añadir par',
      adVazio:
        'Todavía no hay pares. Sin fotos, la sección no aparece en la página.',
      ad: { antes: 'Antes', depois: 'Después' },
      adLegenda: 'Leyenda (ej.: corte y barba para rostro ovalado)',
      depoTitulo: 'Testimonios',
      depoDica:
        'Hasta 10. Aparecen antes de las valoraciones que los clientes dejan por el enlace.',
      depoAdd: 'Añadir testimonio',
      depoNome: 'Nombre',
      depoDetalhe: 'Detalle (ej.: abogado, cliente desde 2023)',
      depoTexto: 'Testimonio',
      faqTitulo: 'Preguntas frecuentes',
      faqDica:
        'Hasta 10. Responde lo que los clientes más preguntan por WhatsApp.',
      faqAdd: 'Añadir pregunta',
      faqPergunta: 'Pregunta',
      faqResposta: 'Respuesta',
      fechoTitulo: 'Frase final',
      fechoDica:
        'La invitación grande al final de la página. En blanco, usa la frase por defecto.',
      previaFaixa: 'Visagismo ✦ Coloração ✦ Estilo'
    }
  }
}
