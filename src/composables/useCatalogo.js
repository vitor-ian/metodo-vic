/**
 * Catálogo lido uma vez por sessão do painel (muda pouco e só pelo admin).
 * `recarregarCatalogo()` depois de editar.
 */
import { ref } from 'vue'
import { supabase } from '@/config/supabase.js'
import { BUCKET_CATALOGO } from '@/config/site.js'

const itens = ref([])
let promessa = null

export function urlImagemCatalogo(caminho) {
  if (!caminho) return ''
  if (/^https?:\/\//.test(caminho) || caminho.startsWith('/')) return caminho
  return supabase.storage.from(BUCKET_CATALOGO).getPublicUrl(caminho).data
    .publicUrl
}

export function recarregarCatalogo() {
  promessa = (async () => {
    const { data, error } = await supabase
      .from('catalogo')
      .select('*')
      .order('categoria')
      .order('marca')
      .order('nome')
      .limit(2000)
    if (error) {
      promessa = null
      throw error
    }
    itens.value = data || []
    return itens.value
  })()
  return promessa
}

export function useCatalogo() {
  if (!promessa) recarregarCatalogo().catch(() => {})
  return { itens, pronto: () => promessa || recarregarCatalogo() }
}
