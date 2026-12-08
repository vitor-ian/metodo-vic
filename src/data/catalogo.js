/**
 * Catálogo de relógios, acessórios, perfumes, produtos de beleza, roupas e
 * sapatos (tabela `catalogo`, mantida pelo admin) e a regra que indica 3 itens
 * de cada para um cliente.
 *
 * Cada item tem `tags`: palavras do vocabulário abaixo. A indicação cruza as
 * tags com as respostas do cliente em todos os formulários que ele preencheu
 * (acessórios, perfumes, vestimenta, coloração e o diagnóstico visagista),
 * soma pontos e devolve os melhores com o motivo de cada um. `preco_centavos`
 * é o preço médio de mercado, só para o barbeiro ter uma referência.
 *
 * Para incluir uma tag nova: acrescente aqui (com os três idiomas) e, se ela
 * deve pesar na indicação, em `pontuar`.
 */
import { tr } from './formularios.js'

export const CATEGORIAS = [
  {
    id: 'relogio',
    icon: 'watch',
    t: ['Relógios', 'Watches', 'Relojes'],
    um: ['Relógio', 'Watch', 'Reloj']
  },
  {
    id: 'acessorio',
    icon: 'diamond',
    t: ['Acessórios', 'Accessories', 'Accesorios'],
    um: ['Acessório', 'Accessory', 'Accesorio']
  },
  {
    id: 'perfume',
    icon: 'spa',
    t: ['Perfumes', 'Fragrances', 'Perfumes'],
    um: ['Perfume', 'Fragrance', 'Perfume']
  },
  {
    id: 'beleza',
    icon: 'sanitizer',
    t: ['Beleza e cuidados', 'Grooming', 'Belleza y cuidado'],
    um: ['Produto de beleza', 'Grooming product', 'Producto de belleza']
  },
  {
    id: 'roupa',
    icon: 'checkroom',
    t: ['Roupas', 'Clothing', 'Ropa'],
    um: ['Roupa', 'Garment', 'Prenda']
  },
  {
    id: 'sapato',
    // Material Icons não tem sapato: um tênis desenhado (sintaxe path do QIcon).
    icon: 'M2 17.2v-3.1c0-.5.4-.9.9-.9h.6L5.6 7.6c.2-.5.7-.7 1.2-.5l3 1.1-.7 1.5c-.1.3 0 .6.3.7.3.1.6 0 .7-.3l.8-1.6 1.1.4-.7 1.5c-.1.3 0 .6.3.7.3.1.6 0 .7-.3l.8-1.5 1.3 1.6 4.6 1.2c1.4.4 2.4 1.7 2.4 3.1v1.9c0 .5-.4.9-.9.9H2.9c-.5 0-.9-.4-.9-.9z|0 0 24 24',
    t: ['Sapatos', 'Shoes', 'Zapatos'],
    um: ['Sapato', 'Shoe', 'Zapato']
  }
]
export const categoriaPorId = Object.fromEntries(CATEGORIAS.map(c => [c.id, c]))

const tipos = lista => lista.map(([id, ...t]) => ({ id, t }))

/** Tipos de acessório (coluna `tipo`). */
export const TIPOS_ACESSORIO = tipos([
  ['oculos_grau', 'Óculos de grau', 'Prescription glasses', 'Gafas graduadas'],
  ['oculos_sol', 'Óculos de sol', 'Sunglasses', 'Gafas de sol'],
  ['anel', 'Anel', 'Ring', 'Anillo'],
  ['corrente', 'Corrente', 'Chain', 'Cadena'],
  ['pulseira', 'Pulseira', 'Bracelet', 'Pulsera'],
  ['cinto', 'Cinto', 'Belt', 'Cinturón'],
  ['carteira', 'Carteira', 'Wallet', 'Billetera'],
  ['bone', 'Boné ou chapéu', 'Cap or hat', 'Gorra o sombrero'],
  ['mochila', 'Mochila ou bolsa', 'Backpack or bag', 'Mochila o bolso']
])

/** Tipos por categoria (coluna `tipo`; relógio e perfume não usam). */
export const TIPOS = {
  acessorio: TIPOS_ACESSORIO,
  beleza: tipos([
    ['shampoo', 'Shampoo', 'Shampoo', 'Champú'],
    ['condicionador', 'Condicionador', 'Conditioner', 'Acondicionador'],
    ['leave_in', 'Leave-in ou creme de pentear', 'Leave-in', 'Leave-in'],
    ['tonico', 'Tônico capilar', 'Hair tonic', 'Tónico capilar'],
    ['modelador', 'Pomada ou cera', 'Pomade or wax', 'Pomada o cera'],
    ['oleo_barba', 'Óleo de barba', 'Beard oil', 'Aceite de barba'],
    ['balm_barba', 'Balm de barba', 'Beard balm', 'Bálsamo de barba'],
    ['shampoo_barba', 'Shampoo de barba', 'Beard wash', 'Champú de barba'],
    ['sabonete_facial', 'Limpeza facial', 'Face wash', 'Limpiador facial'],
    ['hidratante', 'Hidratante', 'Moisturizer', 'Hidratante'],
    ['protetor_solar', 'Protetor solar', 'Sunscreen', 'Protector solar'],
    ['pos_barba', 'Pós-barba', 'Aftershave', 'Aftershave']
  ]),
  roupa: tipos([
    ['camiseta', 'Camiseta', 'T-shirt', 'Camiseta'],
    ['camisa', 'Camisa', 'Shirt', 'Camisa'],
    ['polo', 'Camisa polo', 'Polo shirt', 'Polo'],
    ['jeans', 'Jeans', 'Jeans', 'Jeans'],
    ['calca', 'Calça casual', 'Casual trousers', 'Pantalón casual'],
    ['alfaiataria', 'Alfaiataria', 'Tailoring', 'Sastrería'],
    ['bermuda', 'Bermuda', 'Shorts', 'Bermuda'],
    ['blazer', 'Blazer ou terno', 'Blazer or suit', 'Blazer o traje'],
    ['jaqueta', 'Jaqueta ou casaco', 'Jacket or coat', 'Chaqueta o abrigo'],
    ['malha', 'Tricô ou malha', 'Knitwear', 'Punto']
  ]),
  sapato: tipos([
    ['tenis', 'Tênis', 'Sneakers', 'Zapatillas'],
    ['social', 'Sapato social', 'Dress shoes', 'Zapatos de vestir'],
    ['mocassim', 'Mocassim ou dockside', 'Loafers', 'Mocasines'],
    ['bota', 'Bota', 'Boots', 'Botas'],
    ['sandalia', 'Sandália ou alpargata', 'Sandals', 'Sandalias']
  ])
}

export const FAIXAS = [
  ['acessivel', 'Acessível', 'Affordable', 'Accesible'],
  ['intermediario', 'Intermediário', 'Mid-range', 'Intermedio'],
  ['premium', 'Premium', 'Premium', 'Premium'],
  ['luxo', 'Luxo', 'Luxury', 'Lujo'],
  ['nicho', 'Nicho', 'Niche', 'Nicho']
].map(([id, ...t]) => ({ id, t }))

/** Grupos de tags, por categoria. O admin escolhe dentro de cada grupo. */
const g = (id, t, tags) => ({
  id,
  t,
  tags: tags.map(([tid, ...tt]) => ({ id: tid, t: tt }))
})

const ESTILO = g(
  'estilo',
  ['Estilo', 'Style', 'Estilo'],
  [
    ['classico', 'Clássico', 'Classic', 'Clásico'],
    ['casual', 'Casual', 'Casual', 'Casual'],
    ['esportivo', 'Esportivo', 'Sporty', 'Deportivo'],
    ['minimalista', 'Minimalista', 'Minimalist', 'Minimalista'],
    ['vintage', 'Vintage', 'Vintage', 'Vintage'],
    ['ousado', 'Ousado', 'Bold', 'Atrevido']
  ]
)
const ESTILO_RELOGIO = g(
  'estilo',
  ['Estilo', 'Style', 'Estilo'],
  [
    ['classico', 'Clássico', 'Classic', 'Clásico'],
    ['casual', 'Casual', 'Casual', 'Casual'],
    ['esportivo', 'Esportivo', 'Sporty', 'Deportivo'],
    ['minimalista', 'Minimalista', 'Minimalist', 'Minimalista'],
    ['vintage', 'Vintage', 'Vintage', 'Vintage'],
    ['mergulho', 'Mergulhador', 'Diver', 'Buceo'],
    ['cronografo', 'Cronógrafo', 'Chronograph', 'Cronógrafo'],
    ['aviador', 'Aviador', 'Pilot', 'Aviador'],
    ['smart', 'Smartwatch', 'Smartwatch', 'Smartwatch']
  ]
)
const METAL = g(
  'metal',
  ['Metal', 'Metal', 'Metal'],
  [
    ['prata', 'Prateado', 'Silver', 'Plateado'],
    ['dourado', 'Dourado', 'Gold', 'Dorado'],
    ['rose', 'Rosé', 'Rose gold', 'Rosé'],
    ['preto', 'Preto', 'Black', 'Negro']
  ]
)
const PULSEIRA = g(
  'pulseira',
  ['Pulseira', 'Strap', 'Correa'],
  [
    ['couro', 'Couro', 'Leather', 'Cuero'],
    ['aco', 'Aço', 'Steel', 'Acero'],
    ['borracha', 'Borracha', 'Rubber', 'Caucho'],
    ['tecido', 'Tecido', 'Fabric', 'Tela']
  ]
)
const CAIXA = g(
  'caixa',
  ['Caixa', 'Case', 'Caja'],
  [
    ['caixa_pequena', 'Caixa pequena', 'Small case', 'Caja pequeña'],
    ['caixa_media', 'Caixa média', 'Medium case', 'Caja mediana'],
    ['caixa_grande', 'Caixa grande', 'Large case', 'Caja grande']
  ]
)
const PRESENCA = g(
  'presenca',
  ['Presença', 'Presence', 'Presencia'],
  [
    ['discreto', 'Discreto', 'Subtle', 'Discreto'],
    ['marcante', 'Marcante', 'Statement', 'Llamativo']
  ]
)
const OCASIAO = g(
  'ocasiao',
  ['Ocasião', 'Occasion', 'Ocasión'],
  [
    ['dia_a_dia', 'Dia a dia', 'Everyday', 'Día a día'],
    ['trabalho', 'Trabalho', 'Work', 'Trabajo'],
    ['eventos', 'Eventos', 'Events', 'Eventos'],
    ['esporte', 'Esporte', 'Sports', 'Deporte'],
    ['viagens', 'Viagens', 'Travel', 'Viajes']
  ]
)

/** Os 7 estilos do visagismo, usados nas roupas e sapatos. */
const ESTILO_PESSOAL_TAGS = g(
  'estilo_pessoal',
  ['Estilo do visagismo', 'Visagism style', 'Estilo del visagismo'],
  [
    ['natural', 'Natural', 'Natural', 'Natural'],
    ['tradicional', 'Tradicional', 'Traditional', 'Tradicional'],
    ['elegante', 'Elegante', 'Elegant', 'Elegante'],
    ['criativo', 'Criativo', 'Creative', 'Creativo'],
    ['romantico', 'Romântico', 'Romantic', 'Romántico'],
    ['sexy', 'Sexy', 'Sexy', 'Sexy'],
    ['dramatico', 'Dramático', 'Dramatic', 'Dramático']
  ]
)
const OCASIAO_ROUPA = g(
  'ocasiao',
  ['Ocasião', 'Occasion', 'Ocasión'],
  [
    ...OCASIAO.tags.map(x => [x.id, ...x.t]),
    ['encontros', 'Encontros', 'Dates', 'Citas']
  ]
)

export const GRUPOS = {
  relogio: [ESTILO_RELOGIO, METAL, PULSEIRA, CAIXA, PRESENCA, OCASIAO],
  acessorio: [
    ESTILO,
    g(
      'metal',
      ['Metal', 'Metal', 'Metal'],
      [
        ...METAL.tags.map(x => [x.id, ...x.t]),
        ['sem_metal', 'Sem metal', 'No metal', 'Sin metal']
      ]
    ),
    PRESENCA,
    OCASIAO
  ],
  perfume: [
    g(
      'familia',
      ['Família', 'Family', 'Familia'],
      [
        ['citrico', 'Cítrico', 'Citrus', 'Cítrico'],
        ['amadeirado', 'Amadeirado', 'Woody', 'Amaderado'],
        ['aromatico', 'Aromático', 'Aromatic', 'Aromático'],
        ['especiado', 'Especiado', 'Spicy', 'Especiado'],
        ['doce', 'Doce', 'Sweet', 'Dulce'],
        ['aquatico', 'Aquático', 'Aquatic', 'Acuático'],
        ['couro', 'Couro e tabaco', 'Leather', 'Cuero'],
        ['floral', 'Floral', 'Floral', 'Floral']
      ]
    ),
    g(
      'intensidade',
      ['Intensidade', 'Strength', 'Intensidad'],
      [
        ['leve', 'Leve', 'Light', 'Ligera'],
        ['moderada', 'Moderada', 'Moderate', 'Moderada'],
        ['intensa', 'Intensa', 'Strong', 'Intensa']
      ]
    ),
    g(
      'momento',
      ['Momento', 'Moment', 'Momento'],
      [
        ['dia_a_dia', 'Dia a dia', 'Everyday', 'Día a día'],
        ['trabalho', 'Trabalho', 'Work', 'Trabajo'],
        ['noite', 'Noite', 'Night', 'Noche'],
        ['encontros', 'Encontros', 'Dates', 'Citas'],
        ['esporte', 'Esporte', 'Sports', 'Deporte']
      ]
    ),
    g(
      'clima',
      ['Clima', 'Climate', 'Clima'],
      [
        ['clima_quente', 'Calor', 'Warm weather', 'Calor'],
        ['clima_frio', 'Frio', 'Cold weather', 'Frío'],
        ['clima_todos', 'Qualquer clima', 'Any weather', 'Cualquier clima']
      ]
    )
  ],
  beleza: [
    g(
      'necessidade',
      ['Para quem tem', 'Addresses', 'Para quien tiene'],
      [
        ['queda', 'Queda de cabelo', 'Hair loss', 'Caída del cabello'],
        ['caspa', 'Caspa', 'Dandruff', 'Caspa'],
        ['oleosidade', 'Oleosidade', 'Oily skin or hair', 'Grasa'],
        ['ressecamento', 'Ressecamento', 'Dryness', 'Resequedad'],
        ['cachos', 'Cachos e crespos', 'Curly hair', 'Rizos'],
        ['barba_falhada', 'Barba falhada', 'Patchy beard', 'Barba despoblada'],
        ['sensivel', 'Pele sensível', 'Sensitive skin', 'Piel sensible'],
        ['anti_idade', 'Sinais de idade', 'Signs of ageing', 'Signos de edad']
      ]
    ),
    g(
      'acabamento',
      ['Acabamento', 'Finish', 'Acabado'],
      [
        ['fosco', 'Efeito fosco', 'Matte', 'Mate'],
        ['brilho', 'Com brilho', 'Shine', 'Con brillo'],
        ['fixacao_forte', 'Fixação forte', 'Strong hold', 'Fijación fuerte']
      ]
    ),
    g(
      'rotina',
      ['Rotina', 'Routine', 'Rutina'],
      [
        ['pratico', 'Rotina prática', 'Quick routine', 'Rutina práctica'],
        ['tratamento', 'Tratamento', 'Treatment', 'Tratamiento']
      ]
    )
  ],
  roupa: [
    ESTILO_PESSOAL_TAGS,
    g(
      'caimento',
      ['Caimento', 'Fit', 'Corte'],
      [
        ['justo', 'Justo', 'Slim', 'Ajustado'],
        ['ajustado', 'Ajustado', 'Tailored', 'Entallado'],
        ['solto', 'Solto', 'Relaxed', 'Holgado']
      ]
    ),
    OCASIAO_ROUPA
  ],
  sapato: [ESTILO_PESSOAL_TAGS, OCASIAO_ROUPA]
}

const ROTULOS = {}
for (const lista of Object.values(GRUPOS))
  for (const grupo of lista) for (const t of grupo.tags) ROTULOS[t.id] ||= t.t
for (const f of FAIXAS) ROTULOS[`faixa:${f.id}`] = f.t
for (const lista of Object.values(TIPOS))
  for (const t of lista) ROTULOS[`tipo:${t.id}`] = t.t

/** Rótulo de uma tag (ou `faixa:<id>`, `tipo:<id>`) no idioma. */
export function rotuloTag(id, locale) {
  return ROTULOS[id] ? tr(ROTULOS[id], locale) : id
}

export const rotuloFaixa = (id, locale) => rotuloTag(`faixa:${id}`, locale)
export const rotuloTipo = (id, locale) => rotuloTag(`tipo:${id}`, locale)

/** Preço médio em reais (`preco_centavos`), sem centavos. '' se não houver. */
export function formatarPreco(centavos, locale = 'pt-BR') {
  if (centavos === null || centavos === undefined || centavos === '') return ''
  const n = Number(centavos)
  if (!Number.isFinite(n) || n <= 0) return ''
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0
  }).format(Math.round(n / 100))
}

/* -------------------------------------------------------------------------- */
/* Preferências do cliente                                                     */
/* -------------------------------------------------------------------------- */

/**
 * Junta as respostas de todas as fichas do cliente num só objeto:
 * `{ acessorios: { metal: 'dourado', ... }, perfumes: {...}, coloracao: {...},
 *    visagismo: { estilos, escuta, idade } }`. A ficha mais recente de cada
 * tipo vence. `fichas`: linhas de `diagnosticos` com `tipo`, `dados`, `estilo`,
 * `escuta` e `criado_em`. `escuta` vira um texto só, para a busca de palavras
 * que indica produtos de beleza (queda, caspa, barba falhada...).
 */
export function preferenciasDe(fichas) {
  const out = {}
  const ordenadas = [...(fichas || [])].sort((a, b) =>
    String(a.criado_em || '').localeCompare(String(b.criado_em || ''))
  )
  for (const f of ordenadas) {
    let tipo = f.tipo || 'visagismo'
    // Fichas de antes da união de coloração, estilo e paleta.
    if (tipo === 'estilo' || tipo === 'paleta') tipo = 'coloracao'
    const alvo = (out[tipo] ||= {})
    if (tipo === 'visagismo') {
      if (f.estilo) alvo.estilos = [f.estilo]
      const escuta = Array.isArray(f.escuta) ? f.escuta : []
      if (escuta.length) {
        alvo.escuta = escuta
          .map(r => String(r?.resposta || ''))
          .filter(Boolean)
          .join(' \n ')
        const idade = escuta.find(r => r?.chave === 'diag.e9')
        const n = parseInt(String(idade?.resposta || ''), 10)
        if (n > 0 && n < 120) alvo.idade = n
      }
      continue
    }
    for (const r of Array.isArray(f.dados) ? f.dados : []) {
      if (
        r &&
        r.id &&
        r.valor !== undefined &&
        r.valor !== null &&
        r.valor !== ''
      )
        alvo[r.id] = r.valor
    }
  }
  return out
}

/* -------------------------------------------------------------------------- */
/* Pontuação                                                                   */
/* -------------------------------------------------------------------------- */

const lista = v =>
  Array.isArray(v) ? v : v === undefined || v === null || v === '' ? [] : [v]

/** Estilos do visagismo/coloração (natural, elegante...) → tags do catálogo. */
const ESTILO_PESSOAL = {
  natural: ['casual', 'minimalista', 'discreto'],
  tradicional: ['classico', 'discreto'],
  elegante: ['classico', 'minimalista'],
  criativo: ['vintage', 'ousado'],
  romantico: ['vintage', 'classico'],
  sexy: ['marcante', 'ousado'],
  dramatico: ['marcante', 'ousado']
}

/** Palavras que a imagem deve transmitir → tags. */
const PALAVRAS = {
  elegancia: ['classico'],
  sofisticacao: ['classico', 'minimalista'],
  modernidade: ['minimalista', 'smart'],
  autoridade: ['classico', 'marcante'],
  criatividade: ['vintage', 'ousado'],
  simplicidade: ['minimalista', 'discreto'],
  ousadia: ['ousado', 'marcante'],
  discricao: ['discreto'],
  proximidade: ['casual'],
  confianca: ['marcante']
}

/** Ocasiões dos formulários → tags de ocasião do catálogo. */
const OCASIOES = {
  trabalho: 'trabalho',
  reunioes: 'trabalho',
  eventos: 'eventos',
  encontros: 'eventos',
  fim_semana: 'dia_a_dia',
  viagens: 'viagens',
  esporte: 'esporte'
}

const ORDEM_FAIXA = {
  acessivel: 0,
  intermediario: 1,
  premium: 2,
  luxo: 3,
  nicho: 2.5
}

/** Palavras que a imagem deve transmitir → estilos do visagismo (roupas). */
const PALAVRA_ESTILO = {
  elegancia: ['elegante'],
  sofisticacao: ['elegante'],
  modernidade: ['criativo'],
  autoridade: ['tradicional', 'dramatico'],
  criatividade: ['criativo'],
  simplicidade: ['natural'],
  ousadia: ['dramatico', 'sexy'],
  discricao: ['natural', 'tradicional'],
  proximidade: ['natural', 'romantico'],
  confianca: ['sexy', 'dramatico']
}

/** Peças que o cliente mais usa (vestimenta) → tipos de roupa e sapato. */
const PECA_TIPO = {
  camiseta: ['camiseta'],
  camisa: ['camisa'],
  polo: ['polo'],
  jeans: ['jeans', 'calca'],
  alfaiataria: ['alfaiataria', 'calca'],
  bermuda: ['bermuda'],
  blazer: ['blazer'],
  jaqueta: ['jaqueta', 'malha'],
  tenis: ['tenis'],
  sapato: ['social', 'mocassim']
}

/** Investimento da vestimenta → faixa do catálogo. */
const INVESTIMENTO_ROUPA = {
  basico: 'acessivel',
  moderado: 'intermediario',
  alto: 'premium'
}

/**
 * O que o cliente contou na escuta do visagismo → necessidade de beleza.
 * Em português, inglês e espanhol, sem acento (o texto é normalizado).
 */
const QUEIXAS = [
  [
    /queda|caindo|cair o cabelo|entrada|calv|careca|ralo|hair loss|thinning|bald|caida|entradas/,
    'queda'
  ],
  [/caspa|descama|dandruff|flak/, 'caspa'],
  [/oleos|espinha|acne|cravo|brilhando|oily|grasa|graso|granos/, 'oleosidade'],
  [
    /resseca|cabelo seco|pele seca|barba seca|frizz|aspero|dry|resec/,
    'ressecamento'
  ],
  [/cach|crespo|ondulad|curl|rizo|rizad|afro/, 'cachos'],
  [/falh|barba rala|barba fina|nao cresce|patchy|despoblad/, 'barba_falhada'],
  [/irrit|vermelh|sensivel|alergi|encravad|sensitive|razor|ardor/, 'sensivel'],
  [
    /ruga|envelhec|olheira|cansad|aparenta mais|wrinkle|aging|arruga|ojeras/,
    'anti_idade'
  ]
]
const ROTINA_CORRIDA =
  /corrid|sem tempo|pouco tempo|pratic|rapid|busy|no time|prisa|poco tiempo/
const FALA_DE_BARBA = /barba|beard/
const tirarAcento = s =>
  String(s || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()

/** Palavras no "cheiro que não suporta" → família a evitar. */
const ODEIA = [
  [/doce|baunilha|a[çc]ucar|caramelo/i, 'doce'],
  [/c[ií]tric|lim[aã]o|laranja/i, 'citrico'],
  [/madeira|amadeirad/i, 'amadeirado'],
  [/couro|tabaco|fumo/i, 'couro'],
  [/flor|floral/i, 'floral'],
  [/especiar|canela|pimenta|cravo/i, 'especiado'],
  [/aqu[aá]tic|marinh|mar\b/i, 'aquatico'],
  [/erva|lavanda|aromátic/i, 'aromatico']
]

/**
 * Pontua um item do catálogo para as preferências do cliente.
 * Devolve `{ pontos, motivos }`; `motivos` são ids de tag (ou `faixa:<id>`,
 * `tipo:<id>`) que bateram, na ordem de peso, para mostrar ao barbeiro.
 */
export function pontuar(item, pref) {
  const tags = new Set(item.tags || [])
  const ac = pref.acessorios || {}
  const pe = pref.perfumes || {}
  const co = pref.coloracao || {}
  const vi = pref.visagismo || {}
  const motivos = new Map()
  let pontos = 0
  const soma = (tag, peso, motivo = tag) => {
    if (!tags.has(tag)) return
    pontos += peso
    if (peso > 0) motivos.set(motivo, (motivos.get(motivo) || 0) + peso)
  }

  const faixa = (resposta, pesoIgual = 3) => {
    if (!resposta || resposta === 'indiferente' || !item.faixa) return
    const a = ORDEM_FAIXA[resposta]
    const b = ORDEM_FAIXA[item.faixa]
    if (a === undefined || b === undefined) return
    const d = Math.abs(a - b)
    if (d === 0 || resposta === item.faixa) {
      pontos += pesoIgual
      motivos.set(`faixa:${item.faixa}`, pesoIgual)
    } else if (d <= 1) pontos += 0.5
    else pontos -= 2 * d
  }

  // Estilo pessoal (vale para relógios e acessórios).
  const estiloPessoal = () => {
    for (const e of lista(co.estilos).concat(lista(vi.estilos)))
      for (const t of ESTILO_PESSOAL[e] || []) soma(t, 1)
    for (const p of lista(co.palavras))
      for (const t of PALAVRAS[p] || []) soma(t, 0.75)
  }

  const metal = () => {
    const m = ac.metal
    if (m === 'misto') {
      if (['prata', 'dourado', 'rose', 'preto'].some(x => tags.has(x)))
        pontos += 1
    } else if (m === 'nenhum') {
      soma('sem_metal', 3)
      soma('preto', 1)
    } else if (m) {
      soma(m, 3)
      if (m === 'dourado') soma('rose', 1)
    }
    // Da coloração: o metal que fica melhor na pele.
    if (co.metal === 'prata' || co.metal === 'dourado') soma(co.metal, 1.5)
  }

  const presenca = () => {
    const p = Number(ac.presenca)
    if (!p) return
    if (p <= 2) {
      soma('discreto', 2)
      soma('marcante', -1.5)
    } else if (p >= 4) {
      soma('marcante', 2)
      soma('discreto', -1)
    }
  }

  const ocasioes = (resp, peso = 1) => {
    for (const o of lista(resp)) if (OCASIOES[o]) soma(OCASIOES[o], peso)
  }

  if (item.categoria === 'relogio') {
    for (const e of lista(ac.relogio_estilo)) soma(e, 3)
    for (const e of lista(ac.estilo_geral)) soma(e, 2)
    if (ac.relogio && ac.relogio !== 'nenhum') soma(ac.relogio, 1.5)
    for (const p of lista(ac.pulseira)) soma(p, 2)
    const punho = ac.punho
    if (punho === 'fino') {
      soma('caixa_pequena', 2)
      soma('caixa_media', 1)
      soma('caixa_grande', -2)
    } else if (punho === 'medio') {
      soma('caixa_media', 2)
    } else if (punho === 'largo') {
      soma('caixa_grande', 2)
      soma('caixa_media', 0.5)
      soma('caixa_pequena', -1.5)
    }
    // Quem não pediu smartwatch quase nunca quer um.
    if (!lista(ac.relogio_estilo).includes('smart') && ac.relogio !== 'smart')
      soma('smart', -3)
    metal()
    presenca()
    ocasioes(ac.ocasioes)
    ocasioes(co.ocasioes, 0.5)
    estiloPessoal()
    faixa(ac.investimento)
  } else if (item.categoria === 'acessorio') {
    const quer = lista(ac.quer)
    const usa = lista(ac.usa).map(x => (x === 'bolsa' ? 'mochila' : x))
    const tipo = item.tipo
    if (quer.includes(tipo)) {
      pontos += 4
      motivos.set(`tipo:${tipo}`, 4)
    } else if (usa.includes(tipo)) pontos += 1.5
    if (tipo === 'oculos_grau' && ['sempre', 'leitura'].includes(ac.oculos)) {
      pontos += 2
      motivos.set(`tipo:${tipo}`, (motivos.get(`tipo:${tipo}`) || 0) + 2)
    }
    if (tipo === 'oculos_sol' && ac.oculos === 'sol') pontos += 1.5
    if (tipo === 'oculos_grau' && ac.oculos === 'nao' && !quer.includes(tipo))
      pontos -= 3
    for (const e of lista(ac.estilo_geral)) soma(e, 2)
    metal()
    presenca()
    ocasioes(ac.ocasioes)
    estiloPessoal()
    faixa(ac.investimento)
  } else if (item.categoria === 'perfume') {
    for (const f of lista(pe.familias)) if (f !== 'nao_sei') soma(f, 3)
    const i = Number(pe.intensidade)
    if (i) {
      const alvo = i <= 2 ? 'leve' : i === 3 ? 'moderada' : 'intensa'
      soma(alvo, 2)
      if (alvo === 'leve') soma('intensa', -2)
      if (alvo === 'intensa') soma('leve', -1)
    }
    for (const m of lista(pe.momentos)) soma(m, 1.5)
    if (pe.clima === 'quente') {
      soma('clima_quente', 2)
      soma('clima_todos', 1)
      soma('clima_frio', -1.5)
    } else if (pe.clima === 'frio') {
      soma('clima_frio', 2)
      soma('clima_todos', 1)
    } else if (pe.clima === 'varia') soma('clima_todos', 2)
    if (pe.sensibilidade === true || pe.sensibilidade === 'sim') {
      soma('leve', 1)
      soma('intensa', -2)
    }
    const odeia = String(pe.odeia || '')
    if (odeia) for (const [re, fam] of ODEIA) if (re.test(odeia)) soma(fam, -4)
    // Quem já usa este perfume não precisa da indicação.
    const atuais = String(pe.atuais || '').toLowerCase()
    if (atuais && item.nome && atuais.includes(String(item.nome).toLowerCase()))
      pontos -= 3
    faixa(pe.investimento)
  } else if (item.categoria === 'roupa' || item.categoria === 'sapato') {
    const ve = pref.vestimenta || {}
    // O estilo do visagismo é o que mais pesa: a peça nasce de um estilo.
    const estilos = [...new Set(lista(vi.estilos).concat(lista(co.estilos)))]
    estilos.forEach((e, i) => soma(e, i === 0 ? 4 : 2.5))
    for (const p of lista(co.palavras))
      for (const e of PALAVRA_ESTILO[p] || []) soma(e, 1)
    const usa = new Set(lista(ve.pecas).flatMap(p => PECA_TIPO[p] || []))
    if (usa.has(item.tipo)) {
      pontos += 2
      motivos.set(`tipo:${item.tipo}`, 2)
    }
    if (item.categoria === 'roupa') {
      if (ve.caimento) soma(ve.caimento, 2)
      if (lista(ve.disfarcar).includes('barriga')) soma('justo', -2)
    }
    ocasioes(co.ocasioes)
    faixa(INVESTIMENTO_ROUPA[ve.investimento] || ve.investimento)
  } else if (item.categoria === 'beleza') {
    const texto = tirarAcento(vi.escuta)
    for (const [re, tag] of QUEIXAS) if (re.test(texto)) soma(tag, 4)
    if (vi.idade >= 35) soma('anti_idade', 1.5)
    if (ROTINA_CORRIDA.test(texto)) soma('pratico', 2)
    if (
      FALA_DE_BARBA.test(texto) &&
      ['oleo_barba', 'balm_barba', 'shampoo_barba'].includes(item.tipo)
    ) {
      pontos += 1.5
      motivos.set(`tipo:${item.tipo}`, 1.5)
    }
    // Modelador: o acabamento acompanha o estilo.
    for (const e of lista(vi.estilos).concat(lista(co.estilos))) {
      if (['natural', 'criativo'].includes(e)) soma('fosco', 1.5)
      if (['tradicional', 'elegante', 'sexy', 'dramatico'].includes(e))
        soma('brilho', 1.5)
    }
    // Sem queixa nenhuma, o básico que todo homem deveria usar.
    if (['protetor_solar', 'sabonete_facial', 'shampoo'].includes(item.tipo))
      pontos += 1
    faixa(ac.investimento || pe.investimento, 1.5)
  }

  return {
    pontos: Math.round(pontos * 100) / 100,
    motivos: [...motivos.entries()].sort((a, b) => b[1] - a[1]).map(([k]) => k)
  }
}

/** Categorias indicadas para cada formulário. */
export const CATEGORIAS_DO_FORM = {
  visagismo: ['beleza'],
  vestimenta: ['roupa', 'sapato'],
  acessorios: ['relogio', 'acessorio'],
  perfumes: ['perfume']
}

/** Categorias em que a variedade é de tipo (não de marca). */
const DIVERSIDADE_POR_TIPO = {
  acessorio: 4,
  beleza: 6,
  roupa: 3,
  sapato: 3
}

/**
 * Itens ativos de uma categoria, ordenados do mais indicado para o menos.
 * Empate: mantém a ordem do catálogo (marca, nome).
 */
export function ranquear(itens, categoria, pref) {
  return itens
    .filter(i => i.categoria === categoria && i.ativo !== false)
    .map((item, ordem) => ({ item, ordem, ...pontuar(item, pref) }))
    .sort((a, b) => b.pontos - a.pontos || a.ordem - b.ordem)
}

/**
 * Os `n` melhores, evitando repetir o mesmo tipo (3 óculos ou 3 shampoos
 * seguidos dizem pouco) ou, em relógios e perfumes, a mesma marca: quem
 * repete perde pontos na escolha.
 */
export function indicar(itens, categoria, pref, n = 3) {
  const ranking = ranquear(itens, categoria, pref)
  const escolhidos = []
  const usados = {}
  const restantes = [...ranking]
  const porTipo = categoria in DIVERSIDADE_POR_TIPO
  const multa = DIVERSIDADE_POR_TIPO[categoria] || 1.5
  const chaveDe = r => (porTipo ? r.item.tipo : r.item.marca)
  while (escolhidos.length < n && restantes.length) {
    let melhor = 0
    let melhorNota = -Infinity
    restantes.forEach((r, i) => {
      const nota = r.pontos - (usados[chaveDe(r)] || 0) * multa
      if (nota > melhorNota) {
        melhorNota = nota
        melhor = i
      }
    })
    const [r] = restantes.splice(melhor, 1)
    usados[chaveDe(r)] = (usados[chaveDe(r)] || 0) + 1
    escolhidos.push(r)
  }
  return escolhidos
}

/** O que vai para `diagnosticos.indicacoes[categoria]`: uma cópia enxuta. */
export function resumoItem(item, motivos = []) {
  return {
    id: item.id,
    marca: item.marca || '',
    nome: item.nome,
    tipo: item.tipo || '',
    faixa: item.faixa || '',
    imagem: item.imagem || '',
    link: item.link || '',
    preco: item.preco_centavos ?? null,
    motivos: motivos.slice(0, 4)
  }
}
