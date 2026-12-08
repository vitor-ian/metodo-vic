/**
 * Contas de cor para a página do barbeiro, que aceita qualquer cor em hex:
 * a partir da cor escolhida saem variações que sempre passam no contraste
 * (WCAG 2: 4.5:1 para texto, 3:1 para elementos grandes).
 */

export function hexValido(hex) {
  return /^#[0-9a-f]{6}$/i.test(String(hex || ''))
}

export function hexParaRgb(hex) {
  const n = parseInt(String(hex).slice(1), 16)
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255]
}

export function rgbParaHex([r, g, b]) {
  return `#${[r, g, b]
    .map(v =>
      Math.max(0, Math.min(255, Math.round(v)))
        .toString(16)
        .padStart(2, '0')
    )
    .join('')}`
}

/** Luminância relativa (WCAG). */
export function luminancia(hex) {
  const [r, g, b] = hexParaRgb(hex).map(v => {
    const c = v / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function contraste(a, b) {
  const [l1, l2] = [luminancia(a), luminancia(b)].sort((x, y) => y - x)
  return (l1 + 0.05) / (l2 + 0.05)
}

/** Mistura `a` com `b` (t = 0 → a, t = 1 → b). */
export function misturar(a, b, t) {
  const x = hexParaRgb(a)
  const y = hexParaRgb(b)
  return rgbParaHex(x.map((v, i) => v + (y[i] - v) * t))
}

/**
 * A cor mais parecida com `hex` que tenha pelo menos `minimo` de contraste
 * com `fundo`: clareia (fundo escuro) ou escurece (fundo claro) aos poucos.
 */
export function ajustarContraste(hex, fundo, minimo = 4.5) {
  if (contraste(hex, fundo) >= minimo) return hex
  const alvo = luminancia(fundo) < 0.5 ? '#ffffff' : '#000000'
  for (let t = 0.04; t <= 1; t += 0.04) {
    const c = misturar(hex, alvo, t)
    if (contraste(c, fundo) >= minimo) return c
  }
  return alvo
}

/** Texto que fica legível em cima da cor: branco ou quase preto. */
export function tintaSobre(hex) {
  return contraste('#ffffff', hex) >= contraste('#111111', hex)
    ? '#ffffff'
    : '#111111'
}

/** Cor em rgba, para brilhos e fundos translúcidos. */
export function comAlfa(hex, alfa) {
  const [r, g, b] = hexParaRgb(hex)
  return `rgba(${r}, ${g}, ${b}, ${alfa})`
}
