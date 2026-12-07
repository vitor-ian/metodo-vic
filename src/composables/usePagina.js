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

/** Cores da página. `cor` é o acento; todas passam 4.5:1 com texto branco. */
export const CORES_PAGINA = [
  { id: 'vinho', cor: '#c43c58', claro: '#d4526c', escuro: '#a42e46' },
  { id: 'dourado', cor: '#8f6b2e', claro: '#a8823f', escuro: '#6f5222' },
  { id: 'oliva', cor: '#5d6b2f', claro: '#72823b', escuro: '#465124' },
  { id: 'azul', cor: '#31609a', claro: '#3f75b8', escuro: '#244a78' },
  { id: 'terracota', cor: '#a9532d', claro: '#c0653b', escuro: '#86401f' }
]

export function corDaPagina(id) {
  return CORES_PAGINA.find(c => c.id === id) || CORES_PAGINA[0]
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

/** Texto padrão da página, no idioma de quem está vendo. */
export function paginaPadrao(t, perfil = {}) {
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
    avaliacoes: true,
    diferenciais: [1, 2, 3].map(n => ({
      titulo: t(`vitrine.padrao.dif${n}`),
      texto: t(`vitrine.padrao.dif${n}Texto`)
    }))
  }
}

/** A página salva por cima da padrão: o que o barbeiro não preencheu usa o padrão. */
export function paginaCompleta(t, perfil) {
  const salva = perfil?.pagina || {}
  const padrao = paginaPadrao(t, perfil)
  const final = { ...padrao }
  for (const k of Object.keys(salva)) {
    const v = salva[k]
    if (v === '' || v === null || v === undefined) continue
    if (Array.isArray(v) && !v.length) continue
    final[k] = v
  }
  return final
}

export function urlDaFoto(caminho) {
  if (!caminho) return ''
  if (/^https?:|^blob:/.test(caminho)) return caminho
  return supabase.storage.from(BUCKET_VITRINE).getPublicUrl(caminho).data
    .publicUrl
}

/** Reduz e sobe a foto (público). Devolve o caminho no bucket. */
export async function enviarFotoDaPagina(usuarioId, arquivo) {
  const bitmap = await createImageBitmap(arquivo, {
    imageOrientation: 'from-image'
  })
  const lado = 1400
  const k = Math.min(1, lado / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * k)
  canvas.height = Math.round(bitmap.height * k)
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  bitmap.close?.()
  const blob = await new Promise(r => canvas.toBlob(r, 'image/jpeg', 0.86))
  const caminho = `${usuarioId}/${Date.now().toString(36)}.jpg`
  const { error } = await supabase.storage
    .from(BUCKET_VITRINE)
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
