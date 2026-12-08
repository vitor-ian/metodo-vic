/**
 * Blocos de conteúdo dos e-books e cursos. Cada capítulo (ou aula) é uma
 * lista destes blocos, desenhados por components/conhecimento/BlocoConteudo.vue.
 *
 * Texto aceita **negrito** e nada mais (não é HTML).
 */

/** Parágrafo. */
export const p = x => ({ t: 'p', x })

/** Subtítulo dentro do capítulo. */
export const h = x => ({ t: 'h', x })

/** Lista de itens; `ordenada` numera. */
export const lista = (itens, ordenada = false) => ({
  t: 'lista',
  itens,
  ordenada
})

/** Destaque prático ("Na prática"). */
export const dica = (x, titulo = '') => ({ t: 'dica', x, titulo })

/** Cuidado, limite ou aviso. */
export const atencao = (x, titulo = '') => ({ t: 'atencao', x, titulo })

/** Tabela: cabeçalho e linhas (a primeira coluna vira rótulo). */
export const tabela = (cab, linhas) => ({ t: 'tabela', cab, linhas })

/**
 * Uma pergunta do formulário, com o texto e as opções de verdade, e como
 * ler a resposta. `ref` é 'formulario.pergunta' (ex.: 'acessorios.punho') ou
 * a chave de i18n de uma pergunta do diagnóstico (ex.: 'diag.e2').
 */
export const pergunta = (ref, x) => ({ t: 'pergunta', ref, x })

/** Caso de exemplo: pares [rótulo, texto]. */
export const exemplo = (titulo, linhas) => ({ t: 'exemplo', titulo, linhas })

/** Amostras da PALETA dos formulários, por id. */
export const cores = (ids, legenda = '') => ({ t: 'cores', ids, legenda })

/** Capítulo de e-book. */
export const cap = (id, titulo, blocos) => ({ id, titulo, blocos })

/**
 * Aula de curso. `quiz`: perguntas de fixação, cada uma com a alternativa
 * certa em `certa` (índice) e a explicação mostrada depois da escolha.
 */
export const aula = (id, titulo, minutos, blocos, quiz = []) => ({
  id,
  titulo,
  minutos,
  blocos,
  quiz
})

/** Pergunta de fixação: a primeira opção não precisa ser a certa. */
export const q = (p, opcoes, certa, explica) => ({ p, opcoes, certa, explica })
