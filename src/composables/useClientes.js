/**
 * Clientes do barbeiro: não existe tabela própria. Um cliente é o conjunto de
 * respostas, pedidos e avaliações com o mesmo WhatsApp (só os dígitos, com
 * DDI), dentro do mesmo barbeiro.
 */
import { supabase } from '@/config/supabase.js'
import { numeroWhatsapp } from '@/utils/whatsapp.js'

/** Chave do cliente: o número com DDI, só dígitos. */
export const chaveCliente = whatsapp => numeroWhatsapp(whatsapp)

/** Lê todas as páginas de uma consulta (o PostgREST devolve até 1000). */
async function todas(montar, tamanho = 1000, limite = 10000) {
  const linhas = []
  for (let de = 0; de < limite; de += tamanho) {
    const { data, error } = await montar().range(de, de + tamanho - 1)
    if (error) throw error
    linhas.push(...(data || []))
    if (!data || data.length < tamanho) break
  }
  return linhas
}

const COLS_FICHA =
  'id, barbeiro_id, tipo, nome, whatsapp, idioma, status, estilo, predominantes, qtd_fotos, pedido_id, criado_em'
const COLS_PEDIDO =
  'id, token, barbeiro_id, plano_nome, valor_centavos, status, nome, whatsapp, email, metodo, parcelas, formularios, criado_em'
const COLS_AVAL =
  'id, barbeiro_id, diagnostico_id, nome, nota, nps, comentario, respostas, criado_em'

/**
 * Respostas, pedidos e avaliações de um barbeiro (ou de todos, para o admin,
 * com `barbeiroId` nulo).
 */
export async function carregarBase(barbeiroId) {
  const filtro = q => (barbeiroId ? q.eq('barbeiro_id', barbeiroId) : q)
  const [fichas, pedidos, avaliacoes] = await Promise.all([
    todas(() =>
      filtro(supabase.from('diagnosticos').select(COLS_FICHA)).order(
        'criado_em',
        { ascending: false }
      )
    ),
    todas(() =>
      filtro(supabase.from('pedidos').select(COLS_PEDIDO)).order('criado_em', {
        ascending: false
      })
    ),
    todas(() =>
      filtro(supabase.from('avaliacoes').select(COLS_AVAL)).order('criado_em', {
        ascending: false
      })
    )
  ])
  return { fichas, pedidos, avaliacoes }
}

const primeiroNome = n =>
  String(n || '')
    .trim()
    .toLowerCase()
    .split(/\s+/)[0]

/**
 * Agrupa por barbeiro + WhatsApp. Avaliações entram pelo diagnóstico ligado
 * a elas; sem ligação, pelo nome igual (quando só um cliente tem esse nome).
 */
export function agruparClientes({ fichas, pedidos, avaliacoes }) {
  const mapa = new Map()
  const pegar = (barbeiroId, whatsapp, nome, data) => {
    const chave = chaveCliente(whatsapp)
    if (!chave) return null
    const id = `${barbeiroId}:${chave}`
    let c = mapa.get(id)
    if (!c) {
      c = {
        id,
        chave,
        barbeiro_id: barbeiroId,
        nome: '',
        whatsapp,
        email: '',
        fichas: [],
        pedidos: [],
        avaliacoes: [],
        primeiro: data,
        ultimo: data,
        gasto: 0
      }
      mapa.set(id, c)
    }
    // O nome e o número mais recentes valem.
    if (!c.nome || data >= c.ultimo) {
      c.nome = nome || c.nome
      c.whatsapp = whatsapp || c.whatsapp
    }
    if (data > c.ultimo) c.ultimo = data
    if (data < c.primeiro) c.primeiro = data
    return c
  }

  const porFicha = new Map()
  for (const f of fichas) {
    const c = pegar(f.barbeiro_id, f.whatsapp, f.nome, f.criado_em)
    if (!c) continue
    c.fichas.push(f)
    porFicha.set(f.id, c)
  }
  for (const p of pedidos) {
    const c = pegar(p.barbeiro_id, p.whatsapp, p.nome, p.criado_em)
    if (!c) continue
    c.pedidos.push(p)
    if (p.email && !c.email) c.email = p.email
    if (p.status === 'pago') c.gasto += p.valor_centavos || 0
  }

  const lista = [...mapa.values()]
  const porNome = new Map()
  for (const c of lista) {
    const k = `${c.barbeiro_id}:${primeiroNome(c.nome)}`
    porNome.set(k, porNome.has(k) ? null : c)
  }
  for (const a of avaliacoes) {
    let c = a.diagnostico_id ? porFicha.get(a.diagnostico_id) : null
    if (!c && a.nome)
      c = porNome.get(`${a.barbeiro_id}:${primeiroNome(a.nome)}`)
    if (!c) continue
    c.avaliacoes.push(a)
    if (a.criado_em > c.ultimo) c.ultimo = a.criado_em
  }

  for (const c of lista) {
    const notas = c.avaliacoes.map(a => a.nota).filter(Boolean)
    c.nota = notas.length
      ? Math.round((notas.reduce((s, n) => s + n, 0) / notas.length) * 10) / 10
      : null
    c.tipos = [...new Set(c.fichas.map(f => f.tipo))]
  }
  return lista.sort((a, b) => String(b.ultimo).localeCompare(String(a.ultimo)))
}

/**
 * Todas as fichas de um cliente, com as respostas completas (`dados`), para
 * cruzar com o catálogo e para a página do cliente.
 */
export async function fichasDoCliente(barbeiroId, whatsapp, colunas = '*') {
  const chave = chaveCliente(whatsapp)
  const leves = await todas(() =>
    supabase
      .from('diagnosticos')
      .select('id, whatsapp')
      .eq('barbeiro_id', barbeiroId)
  )
  const ids = leves
    .filter(f => chaveCliente(f.whatsapp) === chave)
    .map(f => f.id)
  if (!ids.length) return []
  const { data, error } = await supabase
    .from('diagnosticos')
    .select(colunas)
    .in('id', ids)
    .order('criado_em', { ascending: false })
  if (error) throw error
  return data || []
}
