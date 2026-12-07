/**
 * Estado de um formulário de serviço (/<slug>/<tipo>): respostas, rascunho
 * no aparelho e o que vai para `enviar_ficha`.
 *
 * Como no diagnóstico, o rascunho é por link (e por pedido): fechar a aba no
 * meio não perde nada, e o mesmo aparelho pode responder para dois barbeiros.
 */
import { reactive, watch } from 'vue'
import { tr, perguntasDe, PALETA } from '@/data/formularios.js'

function novoUuid() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID()
  const b = globalThis.crypto.getRandomValues(new Uint8Array(16))
  b[6] = (b[6] & 0x0f) | 0x40
  b[8] = (b[8] & 0x3f) | 0x80
  const h = [...b].map(x => x.toString(16).padStart(2, '0')).join('')
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`
}

function origemDaUrl() {
  if (typeof window === 'undefined') return {}
  const q = new URLSearchParams(window.location.search)
  return Object.fromEntries(
    ['utm_source', 'utm_medium', 'utm_campaign']
      .map(k => [k, q.get(k)])
      .filter(([, v]) => v)
  )
}

/** Valor inicial de uma resposta, pelo tipo da pergunta. */
function vazioDe(p) {
  if (p.tipo === 'multipla' || p.tipo === 'cores') return []
  if (p.tipo === 'escala' || p.tipo === 'sim_nao') return null
  return ''
}

export function respondida(p, v) {
  if (Array.isArray(v)) return v.length > 0
  if (typeof v === 'number' || typeof v === 'boolean') return true
  return String(v ?? '').trim().length > 0
}

/** Opções de uma pergunta (as de cor vêm da paleta comum). */
export function opcoesDe(p) {
  return p.tipo === 'cores' ? PALETA : p.opcoes || []
}

/**
 * Texto legível da resposta, no idioma dado: é o que fica gravado junto com
 * o valor e o que o barbeiro lê.
 */
export function textoDaResposta(p, v, locale, t) {
  if (v === null || v === undefined || v === '') return ''
  const nomeOp = id => {
    const o = opcoesDe(p).find(x => x.id === id)
    if (!o) return id
    return o.k ? t(o.k) : tr(o.t, locale)
  }
  if (p.tipo === 'multipla' || p.tipo === 'cores') {
    return (v || []).map(nomeOp).join(', ')
  }
  if (p.tipo === 'unica') return nomeOp(v)
  if (p.tipo === 'sim_nao') return v ? t('servico.sim') : t('servico.nao')
  if (p.tipo === 'escala') {
    const [baixo, alto] = (p.rotulos || []).map(r => tr(r, locale))
    return `${v}/5${baixo ? ` (1 = ${baixo}; 5 = ${alto})` : ''}`
  }
  return String(v).trim()
}

export function useFicha(form, chave) {
  const RASCUNHO = `mv-ficha-${chave}`
  const perguntas = perguntasDe(form)

  const estado = reactive({
    nome: '',
    whatsapp: '',
    respostas: Object.fromEntries(perguntas.map(p => [p.id, vazioDe(p)])),
    // Depois de gravado: id/token autorizam as fotos; tela = onde parou.
    id: '',
    token: '',
    salvo: false,
    tela: '',
    etapa: 0
  })

  function carregarRascunho() {
    try {
      const salvo = JSON.parse(window.localStorage.getItem(RASCUNHO) || '{}')
      for (const k of ['nome', 'whatsapp', 'id', 'token', 'salvo', 'tela']) {
        if (salvo[k] !== undefined) estado[k] = salvo[k]
      }
      if (Number.isInteger(salvo.etapa)) estado.etapa = salvo.etapa
      for (const p of perguntas) {
        const v = salvo.respostas?.[p.id]
        if (v === undefined) continue
        // Tipo trocado desde o rascunho: ignora aquela resposta.
        if (Array.isArray(vazioDe(p)) !== Array.isArray(v)) continue
        estado.respostas[p.id] = v
      }
    } catch {
      // Rascunho corrompido ou storage bloqueado: começa do zero.
    }
  }

  function salvarRascunho() {
    try {
      window.localStorage.setItem(RASCUNHO, JSON.stringify(estado))
    } catch {
      // Navegação privada: segue sem rascunho.
    }
  }

  function limparRascunho() {
    try {
      window.localStorage.removeItem(RASCUNHO)
    } catch {
      // idem
    }
  }

  watch(estado, salvarRascunho, { deep: true })

  function prepararEnvio() {
    if (!estado.id) estado.id = novoUuid()
    if (!estado.token) estado.token = novoUuid()
  }

  /** O que vai para enviar_ficha. Perguntas sem resposta ficam de fora. */
  function payload({ tipo, locale, t, pedido }) {
    return {
      id: estado.id,
      token: estado.token,
      tipo,
      nome: estado.nome.trim(),
      whatsapp: estado.whatsapp.trim(),
      idioma: locale,
      pedido: pedido?.id || '',
      pedido_token: pedido?.token || '',
      origem: origemDaUrl(),
      respostas: perguntas
        .filter(p => respondida(p, estado.respostas[p.id]))
        .map(p => ({
          id: p.id,
          pergunta: tr(p.t, locale),
          valor: estado.respostas[p.id],
          resposta: textoDaResposta(p, estado.respostas[p.id], locale, t)
        }))
    }
  }

  /** Resumo em texto para o WhatsApp do barbeiro. */
  function resumo({ titulo, locale, t }) {
    const linhas = [`*${titulo}*`, `${t('servico.waNome')}: ${estado.nome}`, '']
    for (const p of perguntas) {
      const v = estado.respostas[p.id]
      if (!respondida(p, v)) continue
      linhas.push(
        `• ${tr(p.t, locale)}`,
        `  ${textoDaResposta(p, v, locale, t)}`
      )
    }
    return linhas.join('\n')
  }

  return {
    estado,
    perguntas,
    carregarRascunho,
    limparRascunho,
    prepararEnvio,
    payload,
    resumo
  }
}
