/**
 * Configuração do ambiente. Os valores vêm do .env (prefixo QCLI_, ver
 * .env.example); nada de segredo aqui — a chave do Supabase é a publicável.
 */
export const SUPABASE_URL = import.meta.env.QCLI_SUPABASE_URL || ''
export const SUPABASE_KEY = import.meta.env.QCLI_SUPABASE_KEY || ''

/** Endereço público: base do link do formulário e rodapé do PDF. */
export const SITE_URL = (
  import.meta.env.QCLI_SITE_URL ||
  (typeof window !== 'undefined' ? window.location.origin : '')
).replace(/\/$/, '')

/** Bucket das fotos e referências (ver a migration). */
export const BUCKET = 'diagnosticos'

export function linkDoFormulario(slug) {
  return `${SITE_URL}/diagnostico/${slug}`
}

/**
 * Link da avaliação pós-atendimento. Com o id do diagnóstico, a avaliação fica
 * ligada ao cliente (e ele só avalia uma vez).
 */
export function linkDaAvaliacao(slug, diagnosticoId = '') {
  const base = `${SITE_URL}/avaliacao/${slug}`
  return diagnosticoId ? `${base}?d=${diagnosticoId}` : base
}

/** Bucket público da foto da página do barbeiro. */
export const BUCKET_VITRINE = 'vitrine'

/** A página do barbeiro, com os planos: /<slug> */
export function linkDaPagina(slug) {
  return `${SITE_URL}/${slug}`
}

/**
 * Link de um formulário. O diagnóstico visagista mantém o endereço de sempre;
 * os de serviço ficam em /<slug>/<tipo>. Com pedido, o link abre o
 * formulário do plano comprado (mesmo com o link público fechado).
 */
export function linkDaFicha(slug, tipo, pedido = null) {
  const base =
    tipo === 'visagismo'
      ? `${SITE_URL}/diagnostico/${slug}`
      : `${SITE_URL}/${slug}/${tipo}`
  if (!pedido?.id) return base
  return `${base}?p=${pedido.id}&t=${pedido.token}`
}

/** A página do pedido: resumo da compra e os formulários do plano. */
export function linkDoPedido(id, token) {
  return `${SITE_URL}/pedido/${id}?t=${token}`
}

/** Valor em centavos → "R$ 1.234,56" (no idioma da tela). */
export function moeda(centavos, locale = 'pt-BR') {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: centavos % 100 ? 2 : 0
  }).format((Number(centavos) || 0) / 100)
}
