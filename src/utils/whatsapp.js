/**
 * Link do WhatsApp para um número digitado à mão ("(11) 98888-7777",
 * "+351 912 345 678"...). Sem DDI, assume Brasil: 10 ou 11 dígitos.
 */
export function numeroWhatsapp(numero) {
  const digitos = String(numero || '').replace(/\D/g, '')
  if (!digitos) return ''
  if (digitos.length <= 11 && !String(numero).trim().startsWith('+')) {
    return `55${digitos}`
  }
  return digitos
}

export function linkWhatsapp(numero, texto = '') {
  const n = numeroWhatsapp(numero)
  if (!n) return ''
  return `https://wa.me/${n}${texto ? `?text=${encodeURIComponent(texto)}` : ''}`
}

/**
 * Número para exibir: brasileiro vira "(11) 99123-4567"; estrangeiro fica
 * "+351 912345678". O que não der para reconhecer volta como veio.
 */
export function telefoneLegivel(numero) {
  const n = numeroWhatsapp(numero)
  if (!n) return String(numero || '')
  const br = n.startsWith('55') && (n.length === 12 || n.length === 13)
  if (!br)
    return String(numero).trim().startsWith('+')
      ? String(numero).trim()
      : `+${n}`
  const ddd = n.slice(2, 4)
  const resto = n.slice(4)
  const corte = resto.length - 4
  return `(${ddd}) ${resto.slice(0, corte)}-${resto.slice(corte)}`
}
