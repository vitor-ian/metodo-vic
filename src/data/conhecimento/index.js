/**
 * Área de conhecimento do painel: e-books e cursos gratuitos para os
 * barbeiros visagistas.
 *
 * Aqui fica só o índice (títulos, tamanhos, capas). O texto de cada e-book e
 * de cada curso mora no próprio arquivo e só carrega quando alguém abre, para
 * não pesar no resto do painel.
 *
 * O conteúdo é escrito em português. A interface em volta segue o idioma do
 * painel.
 *
 * Para incluir um e-book: crie o arquivo em ./ebooks, acrescente aqui com o
 * mesmo número de capítulos e, se ele explica um formulário, ligue `form` e
 * `etapas` (índice da etapa do formulário → id do capítulo que a explica).
 */

export const EBOOKS = [
  {
    id: 'guia-visagismo',
    form: 'visagismo',
    icon: 'face_retouching_natural',
    titulo: 'Guia do diagnóstico visagista',
    subtitulo:
      'Escuta ativa, perfil comportamental, os 7 estilos e as seis fotos: como transformar as respostas em corte e barba.',
    capa: '#6e1f33',
    minutos: 12,
    capitulos: 7,
    // Seções do detalhe do diagnóstico → capítulo
    secoes: { fotos: 'fotos', diagnostico: 'escuta' },
    carregar: () => import('./ebooks/visagismo.js')
  },
  {
    id: 'guia-coloracao',
    form: 'coloracao',
    icon: 'palette',
    titulo: 'Guia de coloração e estilo',
    subtitulo:
      'Temperatura, profundidade, intensidade e contraste: como ler os tons naturais, montar a paleta e traduzir o estilo em cor.',
    capa: '#7a3b17',
    minutos: 9,
    capitulos: 7,
    etapas: ['tons', 'cores', 'combina', 'estilo', 'rotina'],
    carregar: () => import('./ebooks/coloracao.js')
  },
  {
    id: 'guia-vestimenta',
    form: 'vestimenta',
    icon: 'checkroom',
    titulo: 'Guia de vestimenta',
    subtitulo:
      'Caimento, proporção e guarda-roupa: como usar medidas, fotos e ocasiões para montar uma lista de peças que funciona.',
    capa: '#1d3452',
    minutos: 7,
    capitulos: 5,
    etapas: ['corpo', 'guarda-roupa'],
    carregar: () => import('./ebooks/vestimenta.js')
  },
  {
    id: 'guia-acessorios',
    form: 'acessorios',
    icon: 'watch',
    titulo: 'Guia de acessórios',
    subtitulo:
      'Relógio, óculos, cinto e metais: como ler as respostas, escolher o tamanho certo e ajustar as indicações do catálogo.',
    capa: '#2b3a2c',
    minutos: 6,
    capitulos: 5,
    etapas: ['usa', 'procura', 'presenca'],
    carregar: () => import('./ebooks/acessorios.js')
  },
  {
    id: 'guia-perfumes',
    form: 'perfumes',
    icon: 'spa',
    titulo: 'Guia de perfumes',
    subtitulo:
      'Famílias olfativas, concentração, clima e momento: como indicar um perfume que a pessoa vai usar de verdade.',
    capa: '#46284c',
    minutos: 6,
    capitulos: 5,
    etapas: ['gosto', 'quando'],
    carregar: () => import('./ebooks/perfumes.js')
  }
]

export const CURSOS = [
  {
    id: 'primeiros-passos',
    icon: 'rocket_launch',
    titulo: 'Primeiros passos no Método VIC',
    resumo:
      'Do primeiro acesso ao cliente avaliando: sua página, os formulários certos, o painel e o pós-atendimento.',
    aulas: 5,
    minutos: 25,
    carregar: () => import('./cursos/primeiros-passos.js')
  },
  {
    id: 'atendimento-consultivo',
    icon: 'record_voice_over',
    titulo: 'Atendimento consultivo',
    resumo:
      'Escuta na cadeira, conversa no ritmo do cliente, proposta bem apresentada e venda sem empurrar.',
    aulas: 5,
    minutos: 30,
    carregar: () => import('./cursos/atendimento-consultivo.js')
  }
]

export const ebookPorId = Object.fromEntries(EBOOKS.map(e => [e.id, e]))
export const cursoPorId = Object.fromEntries(CURSOS.map(c => [c.id, c]))

/**
 * E-book que explica um formulário. Estilo e paleta (de antes da união)
 * usam o guia da coloração.
 */
export function ebookDoFormulario(tipo) {
  const atual = tipo === 'estilo' || tipo === 'paleta' ? 'coloracao' : tipo
  return EBOOKS.find(e => e.form === atual) || null
}

/** Rota do e-book, opcionalmente aberto num capítulo. */
export function linkDoEbook(ebook, capitulo = '') {
  if (!ebook) return null
  return {
    name: 'ebook',
    params: { id: ebook.id },
    ...(capitulo ? { query: { cap: capitulo } } : {})
  }
}

/**
 * Capítulo que explica a etapa `indice` de um formulário. Só vale para o
 * formulário atual: respostas antigas de estilo/paleta têm outras etapas.
 */
export function capituloDaEtapa(tipo, indice) {
  const e = ebookDoFormulario(tipo)
  if (!e?.etapas || e.form !== tipo) return ''
  return e.etapas[indice] || ''
}
