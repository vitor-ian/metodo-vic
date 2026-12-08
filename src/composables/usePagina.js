/**
 * Página do barbeiro (/<slug>): o texto padrão, as cores, a foto e a lista
 * do que falta para ir ao ar.
 *
 * A página nasce pré-configurada: enquanto o barbeiro não salva, ela mostra
 * o texto padrão (no idioma de quem lê) e os três planos sugeridos pela
 * migration. Ir ao ar pede o mínimo da lista `pendencias` — a mesma regra
 * que o banco confere em privado.validar_pagina.
 */
import { supabase } from '@/config/supabase.js'
import { BUCKET_VITRINE } from '@/config/site.js'
import {
  ajustarContraste,
  comAlfa,
  hexValido,
  misturar,
  tintaSobre
} from '@/utils/cor.js'

/** Cores da página. `cor` é o acento; todas passam 4.5:1 com texto branco. */
export const CORES_PAGINA = [
  { id: 'vinho', cor: '#c43c58', claro: '#d4526c', escuro: '#a42e46' },
  { id: 'dourado', cor: '#8f6b2e', claro: '#a8823f', escuro: '#6f5222' },
  { id: 'oliva', cor: '#5d6b2f', claro: '#72823b', escuro: '#465124' },
  { id: 'azul', cor: '#31609a', claro: '#3f75b8', escuro: '#244a78' },
  { id: 'terracota', cor: '#a9532d', claro: '#c0653b', escuro: '#86401f' }
]

/**
 * A cor da página: um dos tons prontos ou qualquer hex (`#1a7f5a`). Para hex,
 * `cor` é a versão que aguenta texto branco por cima (botões do checkout e do
 * pedido); `original` é a cor exata que o barbeiro escolheu.
 */
export function corDaPagina(id) {
  const pronta = CORES_PAGINA.find(c => c.id === id)
  if (pronta) return { ...pronta, original: pronta.cor }
  if (!hexValido(id))
    return { ...CORES_PAGINA[0], original: CORES_PAGINA[0].cor }
  const hex = id.toLowerCase()
  const cor = ajustarContraste(hex, '#ffffff', 4.5)
  return {
    id: hex,
    original: hex,
    cor,
    claro: misturar(cor, '#ffffff', 0.14),
    escuro: misturar(cor, '#000000', 0.2)
  }
}

/**
 * Pares de fontes da página. `titulo` vai nos títulos, `texto` no resto.
 * `caixaAlta`: títulos em maiúsculas (só a Anton, que foi desenhada assim).
 */
export const FONTES_PAGINA = [
  {
    id: 'impacto',
    titulo: "'Anton', Impact, sans-serif",
    texto: "'Inter', system-ui, sans-serif",
    peso: 400,
    espaco: '0.005em',
    altura: 1.02,
    caixaAlta: true
  },
  {
    id: 'editorial',
    titulo: "'Fraunces Variable', Georgia, serif",
    texto: "'Inter', system-ui, sans-serif",
    peso: 560,
    espaco: '-0.025em',
    altura: 1.02
  },
  {
    id: 'classica',
    titulo: "'DM Serif Display', Georgia, serif",
    texto: "'DM Sans Variable', system-ui, sans-serif",
    peso: 400,
    espaco: '-0.01em',
    altura: 1.04
  },
  {
    id: 'contemporanea',
    titulo: "'Bricolage Grotesque Variable', system-ui, sans-serif",
    texto: "'Inter', system-ui, sans-serif",
    peso: 720,
    espaco: '-0.035em',
    altura: 1
  },
  {
    id: 'geometrica',
    titulo: "'Archivo Variable', system-ui, sans-serif",
    texto: "'Inter', system-ui, sans-serif",
    peso: 820,
    espaco: '-0.03em',
    altura: 1,
    caixaAlta: true
  }
]

export function fonteDaPagina(id) {
  return FONTES_PAGINA.find(f => f.id === id) || FONTES_PAGINA[0]
}

/** As fontes extras só baixam quando alguém escolhe (ou abre uma página com elas). */
const CARREGAR_FONTE = {
  editorial: () => import('@fontsource-variable/fraunces'),
  classica: () =>
    Promise.all([
      import('@fontsource/dm-serif-display/400.css'),
      import('@fontsource-variable/dm-sans')
    ]),
  contemporanea: () => import('@fontsource-variable/bricolage-grotesque')
}

export function carregarFonte(id) {
  return CARREGAR_FONTE[id]?.().catch(() => {}) || Promise.resolve()
}

/** Seções que o barbeiro pode esconder. Planos ficam sempre. */
export const SECOES_PAGINA = [
  'manifesto',
  'antes_depois',
  'como',
  'depoimentos',
  'faq'
]

export function secaoVisivel(pagina, id) {
  return pagina?.secoes?.[id] !== false
}

/**
 * Variáveis CSS da página pública: tema, cor e fontes. As cores de texto
 * saem da cor escolhida, ajustadas para passar no contraste com o fundo.
 * `.vt-inv` (seções invertidas) usa o conjunto `--vti-*`.
 */
export function estiloDaVitrine(pagina) {
  const c = corDaPagina(pagina?.cor)
  const acc = c.original
  const f = fonteDaPagina(pagina?.fonte)
  const escuro = pagina?.tema !== 'claro'
  const fundoEscuro = misturar('#0b0b0c', acc, 0.035)
  const fundoClaro = misturar('#ffffff', acc, 0.025)
  const temas = {
    escuro: {
      bg: fundoEscuro,
      sup: misturar(fundoEscuro, '#ffffff', 0.055),
      ink: '#f5f3f2',
      soft: 'rgba(245, 243, 242, 0.72)',
      linha: 'rgba(255, 255, 255, 0.13)',
      acc: ajustarContraste(acc, fundoEscuro, 4.5)
    },
    claro: {
      bg: fundoClaro,
      sup: misturar(fundoClaro, '#000000', 0.04),
      ink: '#141213',
      soft: '#4d494a',
      linha: 'rgba(0, 0, 0, 0.11)',
      acc: ajustarContraste(acc, fundoClaro, 4.5)
    }
  }
  const a = escuro ? temas.escuro : temas.claro
  const b = escuro ? temas.claro : temas.escuro
  const vars = {
    ...estiloDaCor(pagina?.cor),
    '--vt-cor': acc,
    '--vt-cor-tinta': tintaSobre(acc),
    '--vt-cor-brilho': comAlfa(acc, 0.35),
    '--vt-cor-suave': comAlfa(acc, 0.14),
    '--vt-titulo': f.titulo,
    '--vt-texto': f.texto,
    '--vt-titulo-peso': f.peso,
    '--vt-titulo-espaco': f.espaco,
    '--vt-titulo-altura': f.altura,
    '--vt-titulo-caixa': f.caixaAlta ? 'uppercase' : 'none',
    '--vt-raio': pagina?.botoes === 'reto' ? '4px' : '999px',
    '--vt-raio-card': pagina?.botoes === 'reto' ? '6px' : '22px'
  }
  for (const [k, v] of Object.entries(a)) vars[`--vt-${k}`] = v
  for (const [k, v] of Object.entries(b)) vars[`--vti-${k}`] = v
  return vars
}

/** Variáveis CSS que trocam o acento da página inteira. */
export function estiloDaCor(id) {
  const c = corDaPagina(id)
  return {
    '--mv-hl': c.cor,
    '--mv-green': c.cor,
    '--mv-green-bright': c.claro,
    '--mv-green-deep': c.escuro,
    '--mv-green-glow': `${c.cor}42`,
    '--mv-accent-tint': `${c.cor}1a`
  }
}

/**
 * Texto padrão da página. A página pública é sempre em português, então o
 * texto sugerido também é, mesmo com o painel em outro idioma.
 */
export function paginaPadrao(tOriginal, perfil = {}) {
  const t = (chave, params = {}) =>
    tOriginal(chave, params, { locale: 'pt-BR' })
  const primeiro =
    String(perfil.nome || '')
      .trim()
      .split(/\s+/)[0] || ''
  return {
    titulo: t('vitrine.padrao.titulo'),
    subtitulo: t('vitrine.padrao.subtitulo', {
      cidade: perfil.cidade || t('vitrine.padrao.suaCidade')
    }),
    sobre: t('vitrine.padrao.sobre', { nome: primeiro }),
    foto: '',
    cor: 'vinho',
    fonte: 'impacto',
    tema: 'escuro',
    botoes: 'redondo',
    avaliacoes: true,
    secoes: {},
    diferenciais: [1, 2, 3].map(n => ({
      titulo: t(`vitrine.padrao.dif${n}`),
      texto: t(`vitrine.padrao.dif${n}Texto`)
    })),
    antes_depois: [],
    depoimentos: [],
    faq: [1, 2, 3, 4].map(n => ({
      p: t(`vitrine.padrao.faq${n}`),
      r: t(`vitrine.padrao.faq${n}Texto`)
    })),
    fecho: ''
  }
}

const LISTAS_LIVRES = new Set(['faq', 'antes_depois', 'depoimentos'])

/** A página salva por cima da padrão: o que o barbeiro não preencheu usa o padrão. */
export function paginaCompleta(t, perfil) {
  const salva = perfil?.pagina || {}
  const padrao = paginaPadrao(t, perfil)
  const final = { ...padrao }
  for (const k of Object.keys(salva)) {
    const v = salva[k]
    if (v === '' || v === null || v === undefined) continue
    // Listas que o barbeiro pode esvaziar de propósito.
    if (Array.isArray(v) && !v.length && !LISTAS_LIVRES.has(k)) continue
    final[k] = v
  }
  return final
}

export function urlDaFoto(caminho) {
  if (!caminho) return ''
  // URL completa, prévia local ou imagem do próprio site (/img/...).
  if (/^https?:|^blob:|^\//.test(caminho)) return caminho
  return supabase.storage.from(BUCKET_VITRINE).getPublicUrl(caminho).data
    .publicUrl
}

/** Reduz e sobe a foto (público). Devolve o caminho no bucket. */
export function enviarFotoDaPagina(usuarioId, arquivo) {
  return enviarImagemPublica(BUCKET_VITRINE, usuarioId, arquivo)
}

/**
 * Reduz a imagem para no máximo `lado` px e sobe como JPEG num bucket
 * público, dentro de `pasta`. Devolve o caminho no bucket.
 */
export async function enviarImagemPublica(bucket, pasta, arquivo, lado = 1400) {
  const bitmap = await createImageBitmap(arquivo, {
    imageOrientation: 'from-image'
  })
  const k = Math.min(1, lado / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * k)
  canvas.height = Math.round(bitmap.height * k)
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  bitmap.close?.()
  const blob = await new Promise(r => canvas.toBlob(r, 'image/jpeg', 0.86))
  const sorte = Math.random().toString(36).slice(2, 6)
  const caminho = `${pasta}/${Date.now().toString(36)}${sorte}.jpg`
  const { error } = await supabase.storage
    .from(bucket)
    .upload(caminho, blob, { contentType: 'image/jpeg' })
  if (error) throw error
  return caminho
}

/**
 * O que falta para a página ir ao ar. `obrigatorio` bloqueia a ativação;
 * o resto é recomendação.
 */
export function pendencias(perfil, planos) {
  const pagina = perfil?.pagina || {}
  const digitos = String(perfil?.whatsapp || '').replace(/\D/g, '')
  const planosAtivos = (planos || []).filter(
    p => p.ativo && p.preco_centavos > 0
  )
  return [
    { id: 'link', obrigatorio: true, ok: !!perfil?.slug },
    { id: 'whatsapp', obrigatorio: true, ok: digitos.length >= 10 },
    { id: 'apresentacao', obrigatorio: true, ok: !!pagina.revisada },
    {
      id: 'planos',
      obrigatorio: true,
      ok: !!pagina.planos_ok && planosAtivos.length > 0
    },
    { id: 'foto', obrigatorio: false, ok: !!pagina.foto },
    { id: 'instagram', obrigatorio: false, ok: !!perfil?.instagram }
  ]
}

export function prontaParaAtivar(perfil, planos) {
  return pendencias(perfil, planos).every(p => p.ok || !p.obrigatorio)
}
