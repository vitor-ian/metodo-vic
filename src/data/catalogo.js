/**
 * Catálogo de relógios, acessórios e perfumes (tabela `catalogo`, mantida pelo
 * admin) e a regra que indica 3 itens de cada para um cliente.
 *
 * Cada item tem `tags`: palavras do vocabulário abaixo. A indicação cruza as
 * tags com as respostas do cliente em todos os formulários que ele preencheu
 * (acessórios, perfumes, coloração e o diagnóstico visagista), soma pontos e
 * devolve os melhores com o motivo de cada um.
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
  }
]
export const categoriaPorId = Object.fromEntries(CATEGORIAS.map(c => [c.id, c]))

/** Tipos de acessório (coluna `tipo`). */
export const TIPOS_ACESSORIO = [
  ['oculos_grau', 'Óculos de grau', 'Prescription glasses', 'Gafas graduadas'],
  ['oculos_sol', 'Óculos de sol', 'Sunglasses', 'Gafas de sol'],
  ['anel', 'Anel', 'Ring', 'Anillo'],
  ['corrente', 'Corrente', 'Chain', 'Cadena'],
  ['pulseira', 'Pulseira', 'Bracelet', 'Pulsera'],
  ['cinto', 'Cinto', 'Belt', 'Cinturón'],
  ['carteira', 'Carteira', 'Wallet', 'Billetera'],
  ['bone', 'Boné ou chapéu', 'Cap or hat', 'Gorra o sombrero'],
  ['mochila', 'Mochila ou bolsa', 'Backpack or bag', 'Mochila o bolso']
].map(([id, ...t]) => ({ id, t }))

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
  ]
}

const ROTULOS = {}
for (const lista of Object.values(GRUPOS))
  for (const grupo of lista) for (const t of grupo.tags) ROTULOS[t.id] ||= t.t
for (const f of FAIXAS) ROTULOS[`faixa:${f.id}`] = f.t
for (const t of TIPOS_ACESSORIO) ROTULOS[`tipo:${t.id}`] = t.t

/** Rótulo de uma tag (ou `faixa:<id>`, `tipo:<id>`) no idioma. */
export function rotuloTag(id, locale) {
  return ROTULOS[id] ? tr(ROTULOS[id], locale) : id
}

export const rotuloFaixa = (id, locale) => rotuloTag(`faixa:${id}`, locale)
export const rotuloTipo = (id, locale) => rotuloTag(`tipo:${id}`, locale)

/* -------------------------------------------------------------------------- */
/* Preferências do cliente                                                     */
/* -------------------------------------------------------------------------- */

/**
 * Junta as respostas de todas as fichas do cliente num só objeto:
 * `{ acessorios: { metal: 'dourado', ... }, perfumes: {...}, coloracao: {...},
 *    visagismo: { estilo } }`. A ficha mais recente de cada tipo vence.
 * `fichas`: linhas de `diagnosticos` com `tipo`, `dados`, `estilo`, `criado_em`.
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
  }

  return {
    pontos: Math.round(pontos * 100) / 100,
    motivos: [...motivos.entries()].sort((a, b) => b[1] - a[1]).map(([k]) => k)
  }
}

/** Categorias indicadas para cada formulário. */
export const CATEGORIAS_DO_FORM = {
  acessorios: ['relogio', 'acessorio'],
  perfumes: ['perfume']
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
 * Os `n` melhores, evitando repetir o mesmo tipo de acessório (3 óculos
 * seguidos dizem pouco): quem repete o tipo perde pontos na escolha.
 */
export function indicar(itens, categoria, pref, n = 3) {
  const ranking = ranquear(itens, categoria, pref)
  const escolhidos = []
  const usados = {}
  const restantes = [...ranking]
  while (escolhidos.length < n && restantes.length) {
    let melhor = 0
    let melhorNota = -Infinity
    restantes.forEach((r, i) => {
      const chave = categoria === 'acessorio' ? r.item.tipo : r.item.marca
      const nota =
        r.pontos - (usados[chave] || 0) * (categoria === 'acessorio' ? 4 : 1.5)
      if (nota > melhorNota) {
        melhorNota = nota
        melhor = i
      }
    })
    const [r] = restantes.splice(melhor, 1)
    const chave = categoria === 'acessorio' ? r.item.tipo : r.item.marca
    usados[chave] = (usados[chave] || 0) + 1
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
    motivos: motivos.slice(0, 4)
  }
}
