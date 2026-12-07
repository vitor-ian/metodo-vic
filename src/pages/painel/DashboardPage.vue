<template>
  <div class="pn-page db">
    <header class="pn-head">
      <div>
        <p class="db__data">{{ hojeTexto }}</p>
        <h1 class="pn-title">{{ saudacao }}</h1>
      </div>
      <div class="db__filtros">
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
          class="db__sel"
        />
        <div
          class="pn-abas"
          role="tablist"
          :aria-label="$t('painel.dash.periodo')"
        >
          <button
            v-for="p in PERIODOS"
            :key="p"
            type="button"
            role="tab"
            :aria-selected="dias === p"
            @click="dias = p"
          >
            {{ $t('painel.dash.dias', { n: p }) }}
          </button>
        </div>
      </div>
    </header>

    <div class="pn-entra db__grade">
      <!-- Página ainda fora do ar: o que falta, numa régua. -->
      <section
        v-if="!auth.ehAdmin && !auth.perfil.pagina_ativa"
        class="db__ativar"
      >
        <div class="db__ativar-txt">
          <h2>{{ $t('painel.dash.ativarTitulo') }}</h2>
          <p>{{ $t('painel.dash.ativarTexto') }}</p>
        </div>
        <div
          class="db__regua"
          :aria-label="
            $t('painel.dash.reguaAria', {
              n: feitas,
              total: obrigatorias.length
            })
          "
        >
          <span
            v-for="p in obrigatorias"
            :key="p.id"
            class="db__marca"
            :class="{ 'db__marca--ok': p.ok }"
          >
            <q-icon
              :name="p.ok ? 'check' : 'radio_button_unchecked'"
              size="14px"
            />
            {{ $t(`painel.pag.pend.${p.id}`) }}
          </span>
        </div>
        <q-btn
          unelevated
          no-caps
          class="db__ativar-btn"
          to="/painel/pagina"
          :label="$t('painel.dash.terminar')"
          icon-right="arrow_forward"
        />
      </section>

      <!-- Números do período, numa faixa só. -->
      <section class="pn-card db__kpis" :aria-busy="carregando">
        <div class="db__kpi">
          <span class="pn-rotulo">{{ $t('painel.dash.respostas') }}</span>
          <span class="pn-num">{{ fmt(d?.respostas) }}</span>
          <Delta :atual="d?.respostas" :antes="d?.respostas_antes" />
          <Faisca :valores="serie.map(s => s.respostas)" />
        </div>
        <div class="db__kpi">
          <span class="pn-rotulo">{{ $t('painel.dash.receita') }}</span>
          <span class="pn-num">{{ moeda(d?.receita || 0, locale) }}</span>
          <Delta :atual="d?.receita" :antes="d?.receita_antes" />
          <Faisca :valores="serie.map(s => s.receita)" />
        </div>
        <div class="db__kpi">
          <span class="pn-rotulo">{{ $t('painel.dash.vendas') }}</span>
          <span class="pn-num">{{ fmt(d?.vendas) }}</span>
          <span class="db__kpi-sub">{{
            d?.vendas
              ? $t('painel.dash.ticket', {
                  valor: moeda(Math.round(d.receita / d.vendas), locale)
                })
              : $t('painel.dash.semVendas')
          }}</span>
        </div>
        <div class="db__kpi">
          <span class="pn-rotulo">{{ $t('painel.dash.nota') }}</span>
          <span class="pn-num">
            <template v-if="d?.nota_media">
              {{
                Number(d.nota_media).toLocaleString(locale, {
                  maximumFractionDigits: 1
                })
              }}
              <q-icon name="star" size="24px" class="db__estrela" />
            </template>
            <template v-else>–</template>
          </span>
          <span class="db__kpi-sub">{{
            d?.avaliacoes
              ? $t(
                  'painel.dash.notaSub',
                  { n: d.avaliacoes, nps: d.nps ?? '–' },
                  d.avaliacoes
                )
              : $t('painel.dash.semAvaliacoes')
          }}</span>
        </div>
      </section>

      <!-- Série diária -->
      <section class="pn-card db__serie">
        <div class="pn-card__head">
          <h2 class="pn-card__title">{{ $t('painel.dash.evolucao') }}</h2>
          <div class="pn-abas" role="tablist">
            <button
              v-for="m in ['respostas', 'receita']"
              :key="m"
              type="button"
              role="tab"
              :aria-selected="metrica === m"
              @click="metrica = m"
            >
              {{ $t(`painel.dash.${m}`) }}
            </button>
          </div>
        </div>
        <p class="db__leitura" aria-live="polite">
          <template v-if="foco">
            <strong>{{ valorFmt(foco[metrica]) }}</strong>
            {{ dataLonga(foco.dia) }}
          </template>
          <template v-else>
            <strong>{{ valorFmt(totalMetrica) }}</strong>
            {{ $t('painel.dash.noPeriodo', { n: dias }) }}
          </template>
        </p>
        <svg
          class="db__barras"
          :viewBox="`0 0 ${serie.length * 10} 100`"
          preserveAspectRatio="none"
          role="img"
          :aria-label="$t('painel.dash.graficoAria')"
          @mouseleave="foco = null"
        >
          <line
            x1="0"
            y1="99.5"
            :x2="serie.length * 10"
            y2="99.5"
            class="db__base"
          />
          <g v-for="(s, i) in serie" :key="s.dia">
            <rect
              :x="i * 10 + 1.5"
              :y="100 - altura(s[metrica])"
              width="7"
              :height="altura(s[metrica])"
              rx="1.2"
              class="db__barra"
              :class="{ 'db__barra--foco': foco?.dia === s.dia }"
            />
            <rect
              :x="i * 10"
              y="0"
              width="10"
              height="100"
              fill="transparent"
              @mouseenter="foco = s"
              @focus="foco = s"
            >
              <title>{{ dataLonga(s.dia) }}: {{ valorFmt(s[metrica]) }}</title>
            </rect>
          </g>
        </svg>
        <div class="db__eixo">
          <span>{{ dataCurta(serie[0]?.dia) }}</span>
          <span>{{ dataCurta(serie[serie.length - 1]?.dia) }}</span>
        </div>
      </section>

      <!-- Por formulário -->
      <section class="pn-card db__tipos">
        <h2 class="pn-card__title">{{ $t('painel.dash.porFormulario') }}</h2>
        <ul v-if="porTipo.length" class="db__hbar">
          <li v-for="item in porTipo" :key="item.id">
            <span class="db__hbar-l">
              <q-icon :name="item.icon" size="16px" />
              {{ item.nome }}
            </span>
            <span class="db__hbar-t">
              <span :style="{ transform: `scaleX(${item.n / maxTipo})` }" />
            </span>
            <span class="db__hbar-n">{{ item.n }}</span>
          </li>
        </ul>
        <div v-else class="pn-vazio">
          <q-icon name="inbox" size="32px" />
          <p>{{ $t('painel.dash.semRespostas') }}</p>
        </div>
      </section>

      <!-- Funil de status -->
      <section class="pn-card db__funil">
        <div class="pn-card__head">
          <h2 class="pn-card__title">{{ $t('painel.dash.funil') }}</h2>
          <router-link to="/painel/respostas" class="db__mais">{{
            $t('painel.dash.verTodas')
          }}</router-link>
        </div>
        <div
          v-if="totalStatus"
          class="db__pilha"
          role="img"
          :aria-label="$t('painel.dash.funilAria')"
        >
          <span
            v-for="s in funil"
            v-show="s.n"
            :key="s.id"
            :class="`db__pilha--${s.id}`"
            :style="{ flexGrow: s.n }"
          />
        </div>
        <ul class="db__legenda">
          <li v-for="s in funil" :key="s.id">
            <router-link
              :to="{ path: '/painel/respostas', query: { status: s.id } }"
            >
              <span class="db__cor" :class="`db__pilha--${s.id}`" />
              {{ $t(s.key) }}
              <strong>{{ s.n }}</strong>
            </router-link>
          </li>
        </ul>
        <div class="db__alertas">
          <router-link
            v-if="d?.sem_fotos"
            :to="{ path: '/painel/respostas', query: { fotos: 'pendentes' } }"
            class="db__alerta"
          >
            <q-icon name="hide_image" size="18px" />
            {{ $t('painel.dash.semFotos', { n: d.sem_fotos }) }}
          </router-link>
          <router-link
            v-if="d?.pendentes"
            to="/painel/vendas"
            class="db__alerta"
          >
            <q-icon name="pending_actions" size="18px" />
            {{
              $t(
                'painel.dash.pedidosPendentes',
                { n: d.pendentes },
                d.pendentes
              )
            }}
          </router-link>
        </div>
      </section>

      <!-- Recentes -->
      <section class="pn-card db__recentes">
        <h2 class="pn-card__title">{{ $t('painel.dash.recentes') }}</h2>
        <ul v-if="d?.recentes?.length" class="db__lista">
          <li v-for="r in d.recentes" :key="r.id">
            <router-link :to="rotaDe(r)">
              <span class="db__ini">{{ iniciais(r.nome) }}</span>
              <span class="db__quem">
                <strong>{{ r.nome }}</strong>
                <em>{{ nomeTipo(r.tipo) }} · {{ relativo(r.criado_em) }}</em>
              </span>
              <span class="pn-status" :class="`pn-status--${r.status}`">{{
                $t(`painel.status.${r.status}`)
              }}</span>
            </router-link>
          </li>
        </ul>
        <div v-else class="pn-vazio">
          <q-icon name="forum" size="32px" />
          <strong>{{ $t('painel.dash.vazioTitulo') }}</strong>
          <p>{{ $t('painel.dash.vazioTexto') }}</p>
          <q-btn
            outline
            no-caps
            color="primary"
            class="pn-btn"
            to="/painel/formularios"
            :label="$t('painel.dash.verLinks')"
          />
        </div>
      </section>

      <!-- Atalhos -->
      <section class="pn-card db__atalhos">
        <h2 class="pn-card__title">{{ $t('painel.dash.atalhos') }}</h2>
        <button
          v-for="a in atalhos"
          :key="a.id"
          type="button"
          class="db__atalho"
          :disabled="!a.link"
          @click="copiar(a.link)"
        >
          <q-icon :name="a.icon" size="20px" />
          <span>
            <strong>{{ $t(a.label) }}</strong>
            <em>{{
              a.link
                ? a.link.replace(/^https?:\/\//, '')
                : $t(a.vazio || 'painel.dash.semLink')
            }}</em>
          </span>
          <q-icon name="content_copy" size="18px" class="db__atalho-c" />
        </button>
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, h } from 'vue'
import { useQuasar, copyToClipboard, QIcon } from 'quasar'
import { useI18n } from 'vue-i18n'
import { supabase } from '@/config/supabase.js'
import { useAuthStore } from '@/stores/auth.js'
import { statusList } from '@/data/status.js'
import { formularioPorId, tr } from '@/data/formularios.js'
import {
  moeda,
  linkDaPagina,
  linkDoFormulario,
  linkDaAvaliacao
} from '@/config/site.js'
import { pendencias } from '@/composables/usePagina.js'

const $q = useQuasar()
const { t, locale } = useI18n()
const auth = useAuthStore()

const PERIODOS = [7, 30, 90]
const dias = ref(30)
const barbeiro = ref(null)
const barbeiros = ref([])
const d = ref(null)
const planos = ref([])
const carregando = ref(false)
const metrica = ref('respostas')
const foco = ref(null)

/** Variação contra o período anterior: seta e texto, não só cor. */
const Delta = props => {
  const atual = Number(props.atual) || 0
  const antes = Number(props.antes) || 0
  if (!antes && !atual) return h('span', { class: 'pn-delta' }, '–')
  if (!antes)
    return h(
      'span',
      { class: 'pn-delta pn-delta--sobe' },
      t('painel.dash.novo')
    )
  const pct = Math.round(((atual - antes) / antes) * 100)
  const cls = pct > 0 ? 'pn-delta--sobe' : pct < 0 ? 'pn-delta--desce' : ''
  return h('span', { class: `pn-delta ${cls}` }, [
    h(QIcon, {
      name: pct > 0 ? 'north_east' : pct < 0 ? 'south_east' : 'east',
      size: '14px'
    }),
    t('painel.dash.vsAntes', { pct: `${pct > 0 ? '+' : ''}${pct}%` })
  ])
}
Delta.props = ['atual', 'antes']

/** Faísca: a forma da série, sem eixo. */
const Faisca = props => {
  const v = props.valores || []
  if (v.length < 2) return null
  const max = Math.max(...v, 1)
  const pts = v
    .map((n, i) => `${(i / (v.length - 1)) * 100},${28 - (n / max) * 26}`)
    .join(' ')
  return h(
    'svg',
    {
      class: 'db__faisca',
      viewBox: '0 0 100 30',
      preserveAspectRatio: 'none',
      'aria-hidden': 'true'
    },
    [
      h('polyline', {
        points: pts,
        fill: 'none',
        'vector-effect': 'non-scaling-stroke'
      })
    ]
  )
}
Faisca.props = ['valores']

const serie = computed(() => d.value?.serie || [])
const totalMetrica = computed(() =>
  serie.value.reduce((s, x) => s + (Number(x[metrica.value]) || 0), 0)
)
const maxSerie = computed(() =>
  Math.max(1, ...serie.value.map(s => Number(s[metrica.value]) || 0))
)
function altura(v) {
  const n = Number(v) || 0
  return n ? Math.max(2, (n / maxSerie.value) * 96) : 0
}
function valorFmt(v) {
  return metrica.value === 'receita' ? moeda(v || 0, locale.value) : fmt(v)
}

const porTipo = computed(() =>
  Object.entries(d.value?.por_tipo || {})
    .map(([id, n]) => ({
      id,
      n,
      icon: formularioPorId[id]?.icon || 'description',
      nome: formularioPorId[id]
        ? tr(formularioPorId[id].nome, locale.value)
        : id
    }))
    .sort((a, b) => b.n - a.n)
)
const maxTipo = computed(() => Math.max(1, ...porTipo.value.map(x => x.n)))

const funil = computed(() =>
  statusList.map(s => ({ ...s, n: d.value?.por_status?.[s.id] || 0 }))
)
const totalStatus = computed(() => funil.value.reduce((a, s) => a + s.n, 0))

const obrigatorias = computed(() =>
  pendencias(auth.perfil, planos.value).filter(p => p.obrigatorio)
)
const feitas = computed(() => obrigatorias.value.filter(p => p.ok).length)

const opcoesBarbeiro = computed(() =>
  barbeiros.value.map(b => ({ label: b.nome || b.email, value: b.id }))
)

const slug = computed(() => auth.perfil?.slug)
const atalhos = computed(() => [
  {
    id: 'pagina',
    icon: 'storefront',
    label: 'painel.dash.linkPagina',
    link:
      slug.value && auth.perfil.pagina_ativa ? linkDaPagina(slug.value) : '',
    vazio: slug.value ? 'painel.dash.paginaOff' : 'painel.dash.semLink'
  },
  {
    id: 'diag',
    icon: 'face_retouching_natural',
    label: 'painel.dash.linkDiag',
    link: slug.value ? linkDoFormulario(slug.value) : ''
  },
  {
    id: 'aval',
    icon: 'star_rate',
    label: 'painel.dash.linkAval',
    link: slug.value ? linkDaAvaliacao(slug.value) : ''
  }
])

const saudacao = computed(() => {
  const hora = new Date().getHours()
  const nome = String(auth.perfil?.nome || '').split(/\s+/)[0]
  const chave = hora < 12 ? 'bomDia' : hora < 18 ? 'boaTarde' : 'boaNoite'
  return t(`painel.dash.${chave}`, { nome })
})
const hojeTexto = computed(() =>
  new Date().toLocaleDateString(locale.value, {
    weekday: 'long',
    day: 'numeric',
    month: 'long'
  })
)

function fmt(n) {
  return n === undefined || n === null
    ? '–'
    : Number(n).toLocaleString(locale.value)
}
function dataLonga(dia) {
  return dia
    ? new Date(`${dia}T00:00`).toLocaleDateString(locale.value, {
        weekday: 'short',
        day: 'numeric',
        month: 'short'
      })
    : ''
}
function dataCurta(dia) {
  return dia
    ? new Date(`${dia}T00:00`).toLocaleDateString(locale.value, {
        day: 'numeric',
        month: 'short'
      })
    : ''
}
function relativo(iso) {
  const min = Math.round((Date.now() - new Date(iso).getTime()) / 60000)
  const rtf = new Intl.RelativeTimeFormat(locale.value, { numeric: 'auto' })
  if (min < 60) return rtf.format(-min, 'minute')
  if (min < 60 * 24) return rtf.format(-Math.round(min / 60), 'hour')
  return rtf.format(-Math.round(min / 1440), 'day')
}
function iniciais(nome) {
  return String(nome || '?')
    .split(/\s+/)
    .slice(0, 2)
    .map(p => p[0])
    .join('')
    .toUpperCase()
}
function nomeTipo(tipo) {
  const f = formularioPorId[tipo]
  return f ? tr(f.nome, locale.value) : tipo
}
function rotaDe(r) {
  return r.tipo === 'visagismo'
    ? { name: 'diagnostico', params: { id: r.id } }
    : { name: 'ficha', params: { id: r.id } }
}

async function copiar(link) {
  if (!link) return
  await copyToClipboard(link)
  $q.notify({ type: 'positive', message: t('painel.dash.copiado') })
}

async function carregar() {
  carregando.value = true
  try {
    const { data, error } = await supabase.rpc('painel_dashboard', {
      p_barbeiro: barbeiro.value || null,
      p_dias: dias.value
    })
    if (error) throw error
    d.value = data
  } catch {
    $q.notify({ type: 'negative', message: t('painel.dash.erro') })
  } finally {
    carregando.value = false
  }
}

watch([dias, barbeiro], carregar)

onMounted(async () => {
  carregar()
  if (auth.ehAdmin) {
    const { data } = await supabase
      .from('perfis')
      .select('id, nome, email')
      .order('nome')
    barbeiros.value = data || []
  } else {
    const { data } = await supabase
      .from('planos')
      .select('id, ativo, preco_centavos')
      .eq('barbeiro_id', auth.perfil.id)
    planos.value = data || []
  }
})
</script>

<style scoped>
.db__data {
  margin: 0;
  font-family: var(--font-heavy);
  font-weight: 650;
  font-size: 0.88rem;
  color: var(--mv-muted);
}
.db__data::first-letter {
  text-transform: uppercase;
}
.db__filtros {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: center;
}
.db__sel {
  min-width: 200px;
}
.db__grade {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 1rem;
}
.db__grade > .pn-card + .pn-card {
  margin-top: 0;
}
.db__ativar,
.db__kpis {
  grid-column: 1 / -1;
}
.db__serie {
  grid-column: span 8;
}
.db__tipos {
  grid-column: span 4;
}
.db__funil {
  grid-column: span 5;
}
.db__recentes {
  grid-column: span 7;
}
.db__atalhos {
  grid-column: 1 / -1;
}
@media (max-width: 1100px) {
  .db__serie,
  .db__tipos,
  .db__funil,
  .db__recentes {
    grid-column: 1 / -1;
  }
}

/* ---- ativar a página: faixa escura com a régua ---- */
.db__ativar {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 1.25rem 2rem;
  align-items: center;
  padding: clamp(1.25rem, 3vw, 1.75rem);
  border-radius: var(--pn-radius);
  background: #0b0b0c;
  color: #fff;
}
.db__ativar h2 {
  margin: 0;
  font-family: var(--font-display);
  font-weight: 400;
  font-size: clamp(1.5rem, 3vw, 2rem);
  line-height: 1;
  text-transform: uppercase;
}
.db__ativar p {
  margin: 0.5rem 0 0;
  color: rgba(255, 255, 255, 0.7);
  max-width: 56ch;
}
.db__regua {
  grid-column: 1 / -1;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  padding-top: 1rem;
  border-top: 1px dashed rgba(255, 255, 255, 0.2);
}
.db__marca {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.35rem 0.75rem;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.08);
  color: rgba(255, 255, 255, 0.75);
  font-size: 0.82rem;
  font-weight: 600;
}
.db__marca--ok {
  background: rgba(46, 160, 90, 0.2);
  color: #9be3b4;
}
.db__ativar-btn {
  grid-row: 1;
  grid-column: 2;
  background: var(--mv-green);
  color: #fff;
  border-radius: 999px;
  font-family: var(--font-heavy);
  font-weight: 800;
  padding: 0.6rem 1.3rem;
}
@media (max-width: 700px) {
  .db__ativar {
    grid-template-columns: 1fr;
  }
  .db__ativar-btn {
    grid-row: auto;
    grid-column: auto;
    justify-self: start;
  }
}

/* ---- faixa de números ---- */
.db__kpis {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  padding: 0;
}
.db__kpi {
  display: grid;
  align-content: start;
  gap: 0.45rem;
  padding: 1.25rem 1.5rem;
  border-left: 1px solid var(--mv-line);
  min-width: 0;
}
.db__kpi:first-child {
  border-left: 0;
}
.db__kpi .pn-num {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.db__kpi-sub {
  font-size: 0.8rem;
  color: var(--mv-muted);
}
.db__estrela {
  color: #d99a1e;
}
.db__kpis :deep(.db__faisca) {
  width: 100%;
  height: 30px;
  margin-top: 0.25rem;
}
.db__kpis :deep(.db__faisca polyline) {
  stroke: var(--mv-hl);
  stroke-width: 1.75;
  stroke-linejoin: round;
}
@media (max-width: 900px) {
  .db__kpis {
    grid-template-columns: 1fr 1fr;
  }
  .db__kpi:nth-child(3) {
    border-left: 0;
  }
  .db__kpi:nth-child(n + 3) {
    border-top: 1px solid var(--mv-line);
  }
}

/* ---- série ---- */
.db__leitura {
  margin: 0 0 0.75rem;
  font-size: 0.88rem;
  color: var(--mv-muted);
  min-height: 1.6em;
}
.db__leitura strong {
  margin-right: 0.35rem;
  font-family: var(--font-display);
  font-weight: 400;
  font-size: 1.5rem;
  color: var(--mv-ink);
}
.db__barras {
  display: block;
  width: 100%;
  height: 190px;
}
.db__base {
  stroke: var(--mv-line-strong);
  stroke-width: 1;
  vector-effect: non-scaling-stroke;
}
.db__barra {
  fill: var(--mv-hl);
  opacity: 0.85;
  transition: opacity 0.15s;
}
.db__barra--foco {
  opacity: 1;
  fill: var(--mv-green-deep);
}
.db__eixo {
  display: flex;
  justify-content: space-between;
  margin-top: 0.4rem;
  font-size: 0.75rem;
  color: var(--mv-muted);
}

/* ---- barras horizontais ---- */
.db__hbar {
  display: grid;
  gap: 0.85rem;
  margin: 0;
  padding: 0;
  list-style: none;
}
.db__hbar li {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 2.5rem;
  grid-template-areas: 'l n' 't t';
  gap: 0.35rem 0.5rem;
  align-items: center;
}
.db__hbar-l {
  grid-area: l;
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.88rem;
  font-weight: 600;
  min-width: 0;
}
.db__hbar-t {
  grid-area: t;
  height: 8px;
  border-radius: 999px;
  background: var(--mv-surface-2);
  overflow: hidden;
}
.db__hbar-t span {
  display: block;
  height: 100%;
  background: var(--mv-hl);
  border-radius: inherit;
  transform-origin: left;
  transition: transform 0.6s var(--ease-out);
}
.db__hbar-n {
  grid-area: n;
  text-align: right;
  font-family: var(--font-heavy);
  font-weight: 800;
  font-variant-numeric: tabular-nums;
}

/* ---- funil ---- */
.db__mais {
  font-family: var(--font-heavy);
  font-weight: 700;
  font-size: 0.85rem;
  color: var(--mv-hl);
  text-decoration: none;
}
.db__pilha {
  display: flex;
  gap: 3px;
  height: 14px;
  margin-bottom: 1rem;
}
.db__pilha span {
  border-radius: 4px;
  min-width: 6px;
}
.db__pilha--novo {
  background: var(--mv-hl);
}
.db__pilha--em_contato {
  background: #d98a1c;
}
.db__pilha--agendado {
  background: #3a6fd0;
}
.db__pilha--concluido {
  background: #2a9457;
}
.db__pilha--arquivado {
  background: #b9bcc1;
}
.db__legenda {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.25rem 1rem;
  margin: 0;
  padding: 0;
  list-style: none;
}
.db__legenda a {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.35rem 0;
  color: var(--mv-ink);
  text-decoration: none;
  font-size: 0.88rem;
}
.db__legenda a:hover {
  color: var(--mv-hl);
}
.db__legenda strong {
  margin-left: auto;
  font-variant-numeric: tabular-nums;
}
.db__cor {
  width: 10px;
  height: 10px;
  border-radius: 3px;
}
.db__alertas {
  display: grid;
  gap: 0.5rem;
  margin-top: 1rem;
}
.db__alerta {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.65rem 0.85rem;
  border-radius: 12px;
  background: var(--warn-tint);
  color: var(--warn);
  font-weight: 650;
  font-size: 0.88rem;
  text-decoration: none;
}

/* ---- recentes ---- */
.db__lista {
  margin: 0;
  padding: 0;
  list-style: none;
}
.db__lista a {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 0.7rem 0.5rem;
  margin-inline: -0.5rem;
  border-radius: 12px;
  color: var(--mv-ink);
  text-decoration: none;
  transition: background 0.15s;
}
.db__lista a:hover {
  background: var(--mv-surface);
}
.db__ini {
  flex-shrink: 0;
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  background: var(--mv-surface-2);
  font-family: var(--font-heavy);
  font-weight: 800;
  font-size: 0.78rem;
}
.db__quem {
  flex: 1;
  min-width: 0;
  display: grid;
}
.db__quem strong {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 0.95rem;
}
.db__quem em {
  font-style: normal;
  font-size: 0.8rem;
  color: var(--mv-muted);
}

/* ---- atalhos ---- */
.db__atalhos {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.75rem;
}
.db__atalhos .pn-card__title {
  grid-column: 1 / -1;
  margin-bottom: 0.25rem;
}
.db__atalho {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  min-width: 0;
  padding: 0.85rem 1rem;
  border: 1px solid var(--mv-line);
  border-radius: 14px;
  background: var(--mv-surface);
  color: var(--mv-ink);
  text-align: left;
  cursor: pointer;
  transition:
    border-color 0.2s,
    background 0.2s;
}
.db__atalho:hover:not(:disabled) {
  border-color: var(--mv-ink);
  background: #fff;
}
.db__atalho:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}
.db__atalho > span {
  flex: 1;
  min-width: 0;
  display: grid;
}
.db__atalho strong {
  font-family: var(--font-heavy);
  font-size: 0.9rem;
}
.db__atalho em {
  font-style: normal;
  font-size: 0.78rem;
  color: var(--mv-muted);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.db__atalho-c {
  color: var(--mv-muted);
}
@media (max-width: 860px) {
  .db__atalhos {
    grid-template-columns: 1fr;
  }
}
@media (prefers-reduced-motion: reduce) {
  .db__hbar-t span,
  .db__barra {
    transition: none;
  }
}
</style>
