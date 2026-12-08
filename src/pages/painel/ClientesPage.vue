<template>
  <div class="pn-page cl">
    <header class="pn-head">
      <div>
        <h1 class="pn-title">{{ $t('painel.cli.titulo') }}</h1>
        <p class="pn-sub">{{ $t('painel.cli.sub') }}</p>
      </div>
    </header>

    <div class="pn-card cl__filtros">
      <q-input
        v-model="busca"
        dense
        outlined
        clearable
        debounce="200"
        :placeholder="$t('painel.cli.busca')"
        class="cl__busca"
      >
        <template #prepend><q-icon name="search" /></template>
      </q-input>
      <q-select
        v-model="ordem"
        dense
        outlined
        emit-value
        map-options
        :options="opcoesOrdem"
        :label="$t('painel.cli.ordenar')"
        class="cl__sel"
      />
      <q-select
        v-if="auth.ehAdmin"
        v-model="barbeiro"
        dense
        outlined
        emit-value
        map-options
        clearable
        :options="opcoesBarbeiro"
        :label="$t('painel.dash.todos')"
        class="cl__sel cl__sel--wide"
      />
    </div>

    <div v-if="carregando" class="cl__lista">
      <q-skeleton v-for="n in 6" :key="n" height="76px" class="cl__esq" />
    </div>

    <div v-else-if="!clientes.length" class="pn-card pn-vazio">
      <q-icon name="contacts" size="36px" />
      <strong>{{ $t('painel.cli.vazioTitulo') }}</strong>
      <p>{{ $t('painel.cli.vazioTexto') }}</p>
    </div>

    <template v-else>
      <p class="cl__resumo">
        {{ $t('painel.cli.total', { n: clientes.length }, clientes.length) }}
        <span>·</span>
        {{ $t('painel.cli.compraram', { n: compradores }, compradores) }}
        <template v-if="notaGeral">
          <span>·</span>
          <q-icon name="star" size="15px" class="cl__estrela" />
          {{ notaGeral.toLocaleString(locale) }}
        </template>
      </p>

      <ul class="cl__lista pn-entra">
        <li v-for="c in visiveis" :key="c.id">
          <router-link :to="linkDe(c)" class="cl__item">
            <span class="cl__avatar" aria-hidden="true">{{
              iniciais(c.nome)
            }}</span>
            <span class="cl__quem">
              <strong>{{ c.nome }}</strong>
              <span>
                {{ telefoneLegivel(c.whatsapp) }}
                <template v-if="auth.ehAdmin && nomeBarbeiro(c)">
                  · {{ nomeBarbeiro(c) }}
                </template>
              </span>
            </span>
            <span class="cl__forms" :aria-label="$t('painel.cli.formularios')">
              <span
                v-for="tipo in c.tipos"
                :key="tipo"
                class="cl__form"
                :title="nomeTipo(tipo)"
              >
                <q-icon
                  :name="formularioPorId[tipo]?.icon || 'description'"
                  size="16px"
                />
              </span>
            </span>
            <span class="cl__gasto">
              <strong v-if="c.gasto" class="pn-num cl__num">{{
                moeda(c.gasto, locale)
              }}</strong>
              <span v-else-if="c.pedidos.length" class="cl__nada">—</span>
              <span class="cl__mini">
                {{
                  $t(
                    'painel.cli.pedidosN',
                    { n: c.pedidos.length },
                    c.pedidos.length
                  )
                }}
              </span>
            </span>
            <span class="cl__nota">
              <template v-if="c.nota">
                <q-icon name="star" size="16px" class="cl__estrela" />
                {{ c.nota.toLocaleString(locale) }}
              </template>
              <span v-else class="cl__nada">—</span>
            </span>
            <span class="cl__quando">{{ relativo(c.ultimo) }}</span>
            <q-icon name="chevron_right" size="20px" class="cl__seta" />
          </router-link>
        </li>
      </ul>

      <div v-if="filtrados.length > limite" class="row justify-center q-mt-md">
        <q-btn
          outline
          no-caps
          color="primary"
          class="pn-btn"
          :label="$t('painel.cli.mais')"
          @click="limite += 60"
        />
      </div>
      <p v-if="!filtrados.length" class="pn-sub text-center q-mt-lg">
        {{ $t('painel.cli.semResultado') }}
      </p>
    </template>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useQuasar } from 'quasar'
import { useI18n } from 'vue-i18n'
import { supabase } from '@/config/supabase.js'
import { useAuthStore } from '@/stores/auth.js'
import { carregarBase, agruparClientes } from '@/composables/useClientes.js'
import { formularioPorId, tr } from '@/data/formularios.js'
import { moeda } from '@/config/site.js'
import { relativo as relativoDe, iniciais } from '@/utils/datas.js'
import { telefoneLegivel } from '@/utils/whatsapp.js'

const $q = useQuasar()
const { t, locale } = useI18n()
const auth = useAuthStore()
const route = useRoute()
const router = useRouter()

const carregando = ref(true)
const clientes = ref([])
const barbeiros = ref([])
const busca = ref(String(route.query.q || ''))
const ordem = ref('recentes')
const barbeiro = ref(route.query.barbeiro || null)
const limite = ref(60)

const opcoesOrdem = computed(() => [
  { value: 'recentes', label: t('painel.cli.ordemRecentes') },
  { value: 'gasto', label: t('painel.cli.ordemGasto') },
  { value: 'nome', label: t('painel.cli.ordemNome') }
])
const opcoesBarbeiro = computed(() =>
  barbeiros.value.map(b => ({ label: b.nome || b.email, value: b.id }))
)

const filtrados = computed(() => {
  const termo = String(busca.value || '')
    .trim()
    .toLowerCase()
  const digitos = termo.replace(/\D/g, '')
  let lista = clientes.value.filter(
    c =>
      !termo ||
      c.nome.toLowerCase().includes(termo) ||
      (c.email || '').toLowerCase().includes(termo) ||
      (digitos.length >= 3 && c.chave.includes(digitos))
  )
  if (ordem.value === 'gasto')
    lista = [...lista].sort((a, b) => b.gasto - a.gasto)
  if (ordem.value === 'nome')
    lista = [...lista].sort((a, b) =>
      a.nome.localeCompare(b.nome, locale.value)
    )
  return lista
})
const visiveis = computed(() => filtrados.value.slice(0, limite.value))
const compradores = computed(
  () =>
    clientes.value.filter(c => c.pedidos.some(p => p.status === 'pago')).length
)
const notaGeral = computed(() => {
  const notas = clientes.value.flatMap(c => c.avaliacoes.map(a => a.nota))
  if (!notas.length) return null
  return Math.round((notas.reduce((s, n) => s + n, 0) / notas.length) * 10) / 10
})

const nomeTipo = tipo =>
  formularioPorId[tipo] ? tr(formularioPorId[tipo].nome, locale.value) : tipo
const nomeBarbeiro = c =>
  barbeiros.value.find(b => b.id === c.barbeiro_id)?.nome || ''
const relativo = iso => relativoDe(iso, locale.value)

function linkDe(c) {
  return {
    name: 'cliente',
    params: { chave: c.chave },
    query: auth.ehAdmin ? { b: c.barbeiro_id } : {}
  }
}

async function carregar() {
  carregando.value = true
  try {
    const base = await carregarBase(
      auth.ehAdmin ? barbeiro.value : auth.perfil.id
    )
    clientes.value = agruparClientes(base)
  } catch {
    $q.notify({ type: 'negative', message: t('painel.cli.erro') })
    clientes.value = []
  } finally {
    carregando.value = false
  }
}

watch(barbeiro, v => {
  router.replace({ query: { ...route.query, barbeiro: v || undefined } })
  carregar()
})

onMounted(async () => {
  if (auth.ehAdmin) {
    const { data } = await supabase
      .from('perfis')
      .select('id, nome, email')
      .order('nome')
    barbeiros.value = data || []
  }
  carregar()
})
</script>

<style scoped lang="scss">
.cl__filtros {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-bottom: 1.25rem;
  padding: 0.75rem;
}
.cl__busca {
  flex: 1 1 260px;
}
.cl__sel {
  min-width: 170px;
}
.cl__sel--wide {
  min-width: 220px;
}
.cl__resumo {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;
  margin: 0 0 0.75rem;
  font-family: var(--font-heavy);
  font-weight: 650;
  font-size: 0.85rem;
  color: var(--mv-muted);
}
.cl__estrela {
  color: #b7791f;
}
.cl__lista {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.5rem;
}
.cl__esq {
  border-radius: var(--pn-radius);
}
.cl__item {
  display: grid;
  grid-template-columns:
    44px minmax(0, 1.6fr) minmax(0, 1fr)
    8.5rem 4rem 7.5rem 20px;
  align-items: center;
  gap: 1rem;
  padding: 0.85rem 1rem;
  border: 1px solid var(--mv-line);
  border-radius: var(--pn-radius);
  background: var(--pn-sheet);
  color: inherit;
  text-decoration: none;
  transition:
    border-color 0.2s var(--ease-out),
    box-shadow 0.2s var(--ease-out),
    transform 0.25s var(--ease-out);
}
.cl__item:hover {
  border-color: var(--mv-line-strong);
  box-shadow: var(--pn-shadow);
  transform: translateY(-1px);
}
.cl__item:focus-visible {
  outline: 2px solid var(--mv-hl);
  outline-offset: 2px;
}
.cl__avatar {
  width: 44px;
  height: 44px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  background: var(--mv-accent-tint);
  color: var(--mv-green-deep);
  font-family: var(--font-heavy);
  font-weight: 800;
  font-size: 0.9rem;
}
.cl__quem {
  display: grid;
  min-width: 0;
}
.cl__quem strong {
  font-family: var(--font-heavy);
  font-weight: 750;
  color: var(--mv-ink);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.cl__quem span,
.cl__mini,
.cl__quando {
  font-size: 0.8rem;
  color: var(--mv-muted);
}
.cl__forms {
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
}
.cl__form {
  width: 28px;
  height: 28px;
  border-radius: 8px;
  display: grid;
  place-items: center;
  background: var(--mv-surface-2);
  color: var(--pn-ink-soft);
}
.cl__gasto {
  display: grid;
  justify-items: end;
}
.cl__num {
  font-size: 1.15rem;
}
.cl__nota {
  display: inline-flex;
  align-items: center;
  gap: 0.2rem;
  justify-content: flex-end;
  font-family: var(--font-heavy);
  font-weight: 700;
}
.cl__nada {
  color: var(--mv-faint);
}
.cl__quando {
  text-align: right;
}
.cl__seta {
  color: var(--mv-faint);
}

@media (max-width: 900px) {
  .cl__item {
    grid-template-columns: 40px minmax(0, 1fr) auto;
    grid-template-areas:
      'av quem gasto'
      'av forms quando';
    row-gap: 0.4rem;
  }
  .cl__avatar {
    grid-area: av;
    width: 40px;
    height: 40px;
  }
  .cl__quem {
    grid-area: quem;
  }
  .cl__forms {
    grid-area: forms;
  }
  .cl__gasto {
    grid-area: gasto;
  }
  .cl__quando {
    grid-area: quando;
  }
  .cl__nota,
  .cl__seta {
    display: none;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cl__item {
    transition: none;
  }
  .cl__item:hover {
    transform: none;
  }
}
</style>
