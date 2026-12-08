/** "há 3 dias", "ontem", "em 2 horas"... no idioma da tela. */
export function relativo(iso, locale = 'pt-BR') {
  if (!iso) return ''
  const seg = (new Date(iso).getTime() - Date.now()) / 1000
  const rtf = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' })
  const passos = [
    [60, 'second'],
    [3600, 'minute', 60],
    [86400, 'hour', 3600],
    [604800, 'day', 86400],
    [2629800, 'week', 604800],
    [31557600, 'month', 2629800],
    [Infinity, 'year', 31557600]
  ]
  const abs = Math.abs(seg)
  for (const [limite, unidade, div = 1] of passos) {
    if (abs < limite) return rtf.format(Math.round(seg / div), unidade)
  }
  return ''
}

/** Duas iniciais do nome, em maiúsculas. */
export function iniciais(nome) {
  return (
    String(nome || '?')
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map(p => p[0])
      .join('')
      .toUpperCase() || '?'
  )
}
