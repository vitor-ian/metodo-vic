import ptBR from './pt-BR'
import enUS from './en-US'
import es from './es'
import ptBRServicos from './pt-BR/servicos.js'
import enUSServicos from './en-US/servicos.js'
import esServicos from './es/servicos.js'

/**
 * Cada idioma tem o catálogo principal (index.js) e o dos módulos de venda
 * (servicos.js: página do barbeiro, formulários de serviço, pedidos e as
 * telas novas do painel). Os dois se juntam aqui, chave a chave.
 */
function mesclar(base, extra) {
  const saida = { ...base }
  for (const [chave, valor] of Object.entries(extra)) {
    const atual = saida[chave]
    saida[chave] =
      atual &&
      typeof atual === 'object' &&
      valor &&
      typeof valor === 'object' &&
      !Array.isArray(valor)
        ? mesclar(atual, valor)
        : valor
  }
  return saida
}

export default {
  'pt-BR': mesclar(ptBR, ptBRServicos),
  'en-US': mesclar(enUS, enUSServicos),
  es: mesclar(es, esServicos)
}
