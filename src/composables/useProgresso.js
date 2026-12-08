/**
 * Progresso nos e-books e cursos da área de conhecimento.
 *
 * Fica no aparelho (localStorage), separado por conta: é só para a pessoa
 * saber onde parou. Nada disso vai para o banco.
 */
import { reactive } from 'vue'
import { useAuthStore } from '@/stores/auth.js'

const PREFIXO = 'vic:conhecimento:'

const vazio = () => ({ ebooks: {}, cursos: {} })
const memoria = reactive({ conta: null, dados: vazio() })

function abrir(conta) {
  if (memoria.conta === conta) return
  memoria.conta = conta
  try {
    const salvo = JSON.parse(localStorage.getItem(PREFIXO + conta) || 'null')
    memoria.dados = {
      ebooks:
        salvo?.ebooks && typeof salvo.ebooks === 'object' ? salvo.ebooks : {},
      cursos:
        salvo?.cursos && typeof salvo.cursos === 'object' ? salvo.cursos : {}
    }
  } catch {
    memoria.dados = vazio()
  }
}

function gravar() {
  try {
    localStorage.setItem(PREFIXO + memoria.conta, JSON.stringify(memoria.dados))
  } catch {
    // Aba anônima ou armazenamento cheio: o progresso vale só nesta visita.
  }
}

function acrescentar(grupo, id, campo, valor) {
  const reg = (memoria.dados[grupo][id] ||= { [campo]: [] })
  reg[campo] ||= []
  if (!reg[campo].includes(valor)) reg[campo].push(valor)
  reg.ultimo = valor
  reg.em = new Date().toISOString()
  gravar()
}

export function useProgresso() {
  const auth = useAuthStore()
  abrir(auth.perfil?.id || 'anonimo')

  /** Ids dos capítulos lidos de um e-book. */
  const capitulosLidos = id => memoria.dados.ebooks[id]?.lidos || []
  /** Ids das aulas concluídas de um curso. */
  const aulasFeitas = id => memoria.dados.cursos[id]?.feitas || []
  /** Último capítulo ou aula visto. */
  const ultimoDoEbook = id => memoria.dados.ebooks[id]?.ultimo || ''
  const ultimaDoCurso = id => memoria.dados.cursos[id]?.ultimo || ''

  const marcarCapitulo = (ebook, capitulo) =>
    acrescentar('ebooks', ebook, 'lidos', capitulo)
  const concluirAula = (curso, aula) =>
    acrescentar('cursos', curso, 'feitas', aula)

  /** 0 a 100. */
  const porcento = (feitos, total) =>
    total ? Math.min(100, Math.round((feitos / total) * 100)) : 0

  /**
   * O que a pessoa abriu por último e ainda não terminou, para o atalho
   * "continue de onde parou": { tipo, id, em }.
   */
  function emAndamento(ebooks, cursos) {
    const lista = [
      ...ebooks.map(e => ({
        tipo: 'ebook',
        id: e.id,
        em: memoria.dados.ebooks[e.id]?.em,
        feito: capitulosLidos(e.id).length >= e.capitulos
      })),
      ...cursos.map(c => ({
        tipo: 'curso',
        id: c.id,
        em: memoria.dados.cursos[c.id]?.em,
        feito: aulasFeitas(c.id).length >= c.aulas
      }))
    ]
    return (
      lista
        .filter(x => x.em && !x.feito)
        .sort((a, b) => (a.em < b.em ? 1 : -1))[0] || null
    )
  }

  return {
    capitulosLidos,
    aulasFeitas,
    ultimoDoEbook,
    ultimaDoCurso,
    marcarCapitulo,
    concluirAula,
    porcento,
    emAndamento
  }
}
