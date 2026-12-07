<template>
  <div class="pn-page vd">
    <header class="pn-head">
      <div>
        <h1 class="pn-title">{{ $t('painel.vendas.titulo') }}</h1>
        <p class="pn-sub">{{ $t('painel.vendas.sub') }}</p>
      </div>
      <div class="vd__filtros">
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
          class="vd__sel"
        />
        <div class="pn-abas" role="tablist">
          <button
            v-for="p in PERIODOS"
            :key="p"
            type="button"
            role="tab"
            :aria-selected="periodo === p"
            @click="periodo = p"
          >
            {{
              p ? $t('painel.dash.dias', { n: p }) : $t('painel.vendas.tudo')
            }}
          </button>
        </div>
      </div>
    </header>

    <p class="vd__demo">
      <q-icon name="science" size="18px" />
      {{ $t('painel.vendas.demo') }}
    </p>

    <div class="pn-entra vd__grade">
      <section class="pn-card vd__kpis">
        <div class="vd__kpi">
          <span class="pn-rotulo">{{ $t('painel.dash.receita') }}</span>
          <span class="pn-num">{{ moeda(receita, locale) }}</span>
        </div>
        <div class="vd__kpi">
          <span class="pn-rotulo">{{ $t('painel.vendas.pagos') }}</span>
          <span class="pn-num">{{ pagos.length }}</span>
        </div>
        <div class="vd__kpi">
          <span class="pn-rotulo">{{ $t('painel.vendas.ticket') }}</span>
          <span class="pn-num">{{
            pagos.length
              ? moeda(Math.round(receita / pagos.length), locale)
              : '–'
          }}</span>
        </div>
        <div class="vd__kpi">
          <span class="pn-rotulo">{{ $t('painel.vendas.aguardando') }}</span>
          <span class="pn-num">{{ aguardando }}</span>
          <span class="vd__kpi-sub">{{
            $t('painel.vendas.aguardandoSub')
          }}</span>
        </div>
      </section>

      <section class="pn-card vd__planos">
        <h2 class="pn-card__title">{{ $t('painel.vendas.porPlano') }}</h2>
        <ul v-if="porPlano.length" class="vd__hbar">
          <li v-for="p in porPlano" :key="p.nome">
            <span class="vd__hbar-l">{{ p.nome }}</span>
            <span class="vd__hbar-n"
              >{{ moeda(p.valor, locale) }} · {{ p.n }}</span
            >
            <span class="vd__hbar-t"
              ><span :style="{ transform: `scaleX(${p.valor / maxPlano})` }"
            /></span>
          </li>
        </ul>
        <div v-else class="pn-vazio">
          <q-icon name="sell" size="30px" />
          <p>{{ $t('painel.vendas.semVendasPeriodo') }}</p>
        </div>
      </section>

      <section class="pn-card vd__metodos">
        <h2 class="pn-card__title">{{ $t('painel.vendas.metodos') }}</h2>
        <ul class="vd__met">
          <li v-for="m in metodos" :key="m.id">
            <q-icon :name="m.icon" size="20px" />
            <span>{{ m.nome }}</span>
            <strong>{{ m.n }}</strong>
            <em
              >{{
                pagos.length ? Math.round((m.n / pagos.length) * 100) : 0
              }}%</em
            >
          </li>
        </ul>
      </section>

      <!-- Pedidos -->
      <section class="pn-card vd__lista">
        <div class="pn-card__head">
          <h2 class="pn-card__title">{{ $t('painel.vendas.pedidos') }}</h2>
          <q-input
            v-model="busca"
            dense
            outlined
            clearable
            debounce="250"
            :placeholder="$t('painel.lista.busca')"
            class="vd__busca"
          >
            <template #prepend><q-icon name="search" /></template>
          </q-input>
        </div>

        <div v-if="carregando" class="pn-vazio"
          ><q-spinner size="28px" color="primary"
        /></div>
        <div v-else-if="!filtrados.length" class="pn-vazio">
          <q-icon name="receipt_long" size="34px" />
          <strong>{{ $t('painel.vendas.vazioTitulo') }}</strong>
          <p>{{ $t('painel.vendas.vazioTexto') }}</p>
          <q-btn
            outline
            no-caps
            color="primary"
            class="pn-btn"
            to="/painel/pagina"
            :label="$t('painel.vendas.irPagina')"
          />
        </div>

        <ul v-else class="vd__pedidos">
          <li v-for="p in filtrados" :key="p.id" class="vd__pedido">
            <div class="vd__quem">
              <strong>{{ p.nome }}</strong>
              <span
                >{{ p.whatsapp
                }}<template v-if="p.email"> · {{ p.email }}</template></span
              >
              <span v-if="auth.ehAdmin" class="vd__barb">{{
                p.barbeiro?.nome
              }}</span>
            </div>
            <div class="vd__plano">
              <strong>{{ p.plano_nome }}</strong>
              <span>{{ dataCurta(p.criado_em) }} · {{ metodoTexto(p) }}</span>
            </div>
            <div class="vd__forms" :title="$t('painel.vendas.formsAria')">
              <span
                v-for="f in p.formularios"
                :key="f"
                class="vd__form"
                :class="{ 'vd__form--ok': respondeu(p, f) }"
              >
                <q-icon
                  :name="formularioPorId[f]?.icon || 'description'"
                  size="14px"
                />
                <q-tooltip>
                  {{
                    formularioPorId[f] ? tr(formularioPorId[f].nome, locale) : f
                  }}
                  —
                  {{
                    respondeu(p, f)
                      ? $t('painel.vendas.respondido')
                      : $t('painel.vendas.pendente')
                  }}
                </q-tooltip>
              </span>
              <em>{{ respondidos(p) }}/{{ p.formularios.length }}</em>
            </div>
            <div class="vd__valor">
              <strong>{{ moeda(p.valor_centavos, locale) }}</strong>
              <span class="pn-status" :class="`pn-status--${p.status}`">{{
                $t(`pedido.status.${p.status}`)
              }}</span>
            </div>
            <q-btn
              flat
              round
              dense
              icon="more_vert"
              :aria-label="$t('painel.vendas.acoes')"
            >
              <q-menu anchor="bottom right" self="top right">
                <q-list dense style="min-width: 230px">
                  <q-item
                    clickable
                    :href="zapCliente(p)"
                    target="_blank"
                    rel="noopener"
                  >
                    <q-item-section avatar
                      ><BrandIcon name="whatsapp" size="18px"
                    /></q-item-section>
                    <q-item-section>{{
                      $t('painel.vendas.mandarLink')
                    }}</q-item-section>
                  </q-item>
                  <q-item v-close-popup clickable @click="copiarPedido(p)">
                    <q-item-section avatar
                      ><q-icon name="link"
                    /></q-item-section>
                    <q-item-section>{{
                      $t('painel.vendas.copiarLink')
                    }}</q-item-section>
                  </q-item>
                  <q-item
                    v-for="r in p.respostas"
                    :key="r.id"
                    clickable
                    :to="
                      r.tipo === 'visagismo'
                        ? { name: 'diagnostico', params: { id: r.id } }
                        : { name: 'ficha', params: { id: r.id } }
                    "
                  >
                    <q-item-section avatar
                      ><q-icon name="assignment_ind"
                    /></q-item-section>
                    <q-item-section>{{
                      $t('painel.vendas.abrir', {
                        nome: tr(formularioPorId[r.tipo]?.nome, locale)
                      })
                    }}</q-item-section>
                  </q-item>
                  <q-separator />
                  <q-item
                    v-if="p.status === 'pago'"
                    v-close-popup
                    clickable
                    @click="mudarStatus(p, 'cancelado')"
                  >
                    <q-item-section avatar
                      ><q-icon name="block"
                    /></q-item-section>
                    <q-item-section>{{
                      $t('painel.vendas.cancelar')
                    }}</q-item-section>
                  </q-item>
                  <q-item
                    v-if="p.status === 'pago'"
                    v-close-popup
                    clickable
                    @click="mudarStatus(p, 'reembolsado')"
                  >
                    <q-item-section avatar
                      ><q-icon name="undo"
                    /></q-item-section>
                    <q-item-section>{{
                      $t('painel.vendas.reembolsar')
                    }}</q-item-section>
                  </q-item>
                  <q-item
                    v-else
                    v-close-popup
                    clickable
                    @click="mudarStatus(p, 'pago')"
                  >
                    <q-item-section avatar
                      ><q-icon name="restart_alt"
                    /></q-item-section>
                    <q-item-section>{{
                      $t('painel.vendas.reativar')
                    }}</q-item-section>
                  </q-item>
                </q-list>
              </q-menu>
            </q-btn>
          </li>
        </ul>
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useQuasar, copyToClipboard } from 'quasar'
import { useI18n } from 'vue-i18n'
import BrandIcon from '@/components/ui/BrandIcon.vue'
import { supabase } from '@/config/supabase.js'
import { useAuthStore } from '@/stores/auth.js'
import { moeda, linkDoPedido } from '@/config/site.js'
import { formularioPorId, tr } from '@/data/formularios.js'
import { linkWhatsapp } from '@/utils/whatsapp.js'

const $q = useQuasar()
const { t, locale } = useI18n()
const auth = useAuthStore()

const PERIODOS = [30, 90, 365, 0]
const periodo = ref(30)
const barbeiro = ref(null)
const barbeiros = ref([])
const pedidos = ref([])
const carregando = ref(false)
const busca = ref('')

const opcoesBarbeiro = computed(() =>
  barbeiros.value.map(b => ({ label: b.nome || b.email, value: b.id }))
)

const filtrados = computed(() => {
  const termo = String(busca.value || '')
    .trim()
    .toLowerCase()
  if (!termo) return pedidos.value
  return pedidos.value.filter(p =>
    [p.nome, p.whatsapp, p.email, p.plano_nome].some(x =>
      String(x || '')
        .toLowerCase()
        .includes(termo)
    )
  )
})
const pagos = computed(() => pedidos.value.filter(p => p.status === 'pago'))
const receita = computed(() =>
  pagos.value.reduce((s, p) => s + p.valor_centavos, 0)
)
const aguardando = computed(
  () => pagos.value.filter(p => respondidos(p) < p.formularios.length).length
)
const porPlano = computed(() => {
  const m = {}
  for (const p of pagos.value) {
    m[p.plano_nome] ??= { nome: p.plano_nome, valor: 0, n: 0 }
    m[p.plano_nome].valor += p.valor_centavos
    m[p.plano_nome].n += 1
  }
  return Object.values(m).sort((a, b) => b.valor - a.valor)
})
const maxPlano = computed(() =>
  Math.max(1, ...porPlano.value.map(p => p.valor))
)
const metodos = computed(() => [
  {
    id: 'pix',
    icon: 'qr_code_2',
    nome: 'Pix',
    n: pagos.value.filter(p => p.metodo === 'pix').length
  },
  {
    id: 'cartao',
    icon: 'credit_card',
    nome: t('vitrine.ck.cartao'),
    n: pagos.value.filter(p => p.metodo === 'cartao').length
  }
])

function respondeu(p, tipo) {
  return (p.respostas || []).some(r => r.tipo === tipo)
}
function respondidos(p) {
  return p.formularios.filter(f => respondeu(p, f)).length
}
function dataCurta(iso) {
  return new Date(iso).toLocaleDateString(locale.value, {
    day: '2-digit',
    month: 'short',
    year: '2-digit'
  })
}
function metodoTexto(p) {
  if (p.metodo === 'pix') return 'Pix'
  return `${p.cartao_bandeira || t('vitrine.ck.cartao')} •••• ${p.cartao_final}${p.parcelas > 1 ? ` · ${p.parcelas}x` : ''}`
}
function zapCliente(p) {
  return linkWhatsapp(
    p.whatsapp,
    t('painel.vendas.msgCliente', {
      nome: String(p.nome).split(/\s+/)[0],
      plano: p.plano_nome,
      link: linkDoPedido(p.id, p.token)
    })
  )
}
async function copiarPedido(p) {
  await copyToClipboard(linkDoPedido(p.id, p.token))
  $q.notify({ type: 'positive', message: t('painel.form.linkCopiado') })
}

function mudarStatus(p, status) {
  const confirmar = status !== 'pago'
  const executar = async () => {
    const { error } = await supabase
      .from('pedidos')
      .update({ status })
      .eq('id', p.id)
    if (error) {
      $q.notify({ type: 'negative', message: t('painel.comum.erroSalvar') })
      return
    }
    p.status = status
  }
  if (!confirmar) return executar()
  $q.dialog({
    title: t(`painel.vendas.${status}Titulo`),
    message: t('painel.vendas.statusTexto'),
    cancel: { label: t('painel.comum.cancelar'), flat: true, noCaps: true },
    ok: {
      label: t(
        `painel.vendas.${status === 'cancelado' ? 'cancelar' : 'reembolsar'}`
      ),
      color: 'negative',
      unelevated: true,
      noCaps: true
    }
  }).onOk(executar)
}

async function carregar() {
  carregando.value = true
  try {
    let q = supabase
      .from('pedidos')
      .select('*, barbeiro:perfis(nome), respostas:diagnosticos(id, tipo)')
      .order('criado_em', { ascending: false })
      .limit(1000)
    if (periodo.value) {
      q = q.gte(
        'criado_em',
        new Date(Date.now() - periodo.value * 864e5).toISOString()
      )
    }
    if (barbeiro.value) q = q.eq('barbeiro_id', barbeiro.value)
    const { data, error } = await q
    if (error) throw error
    pedidos.value = data
  } catch {
    $q.notify({ type: 'negative', message: t('painel.vendas.erro') })
  } finally {
    carregando.value = false
  }
}

watch([periodo, barbeiro], carregar)

onMounted(async () => {
  carregar()
  if (auth.ehAdmin) {
    const { data } = await supabase
      .from('perfis')
      .select('id, nome, email')
      .order('nome')
    barbeiros.value = data || []
  }
})
</script>

<style scoped>
.vd__filtros {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: center;
}
.vd__sel {
  min-width: 200px;
}
.vd__demo {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin: -0.5rem 0 1.25rem;
  padding: 0.65rem 0.9rem;
  border-radius: 12px;
  background: var(--warn-tint);
  color: var(--warn);
  font-size: 0.86rem;
  font-weight: 600;
}
.vd__grade {
  display: grid;
  grid-template-columns: repeat(12, minmax(0, 1fr));
  gap: 1rem;
}
.vd__grade > .pn-card + .pn-card {
  margin-top: 0;
}
.vd__kpis,
.vd__lista {
  grid-column: 1 / -1;
}
.vd__planos {
  grid-column: span 8;
}
.vd__metodos {
  grid-column: span 4;
}
@media (max-width: 960px) {
  .vd__planos,
  .vd__metodos {
    grid-column: 1 / -1;
  }
}
.vd__kpis {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  padding: 0;
}
.vd__kpi {
  display: grid;
  align-content: start;
  gap: 0.4rem;
  padding: 1.25rem 1.5rem;
  border-left: 1px solid var(--mv-line);
  min-width: 0;
}
.vd__kpi:first-child {
  border-left: 0;
}
.vd__kpi .pn-num {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.vd__kpi-sub {
  font-size: 0.78rem;
  color: var(--mv-muted);
}
@media (max-width: 900px) {
  .vd__kpis {
    grid-template-columns: 1fr 1fr;
  }
  .vd__kpi:nth-child(3) {
    border-left: 0;
  }
  .vd__kpi:nth-child(n + 3) {
    border-top: 1px solid var(--mv-line);
  }
}
.vd__hbar {
  display: grid;
  gap: 0.9rem;
  margin: 0;
  padding: 0;
  list-style: none;
}
.vd__hbar li {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 0.35rem 0.75rem;
}
.vd__hbar-l {
  font-weight: 650;
  font-size: 0.9rem;
}
.vd__hbar-n {
  font-family: var(--font-heavy);
  font-weight: 700;
  font-size: 0.85rem;
  font-variant-numeric: tabular-nums;
}
.vd__hbar-t {
  grid-column: 1 / -1;
  height: 10px;
  border-radius: 999px;
  background: var(--mv-surface-2);
  overflow: hidden;
}
.vd__hbar-t span {
  display: block;
  height: 100%;
  background: var(--mv-hl);
  transform-origin: left;
  transition: transform 0.6s var(--ease-out);
}
.vd__met {
  display: grid;
  gap: 0.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
}
.vd__met li {
  display: grid;
  grid-template-columns: auto 1fr auto auto;
  gap: 0.75rem;
  align-items: center;
  padding: 0.75rem 0.9rem;
  border-radius: 12px;
  background: var(--mv-surface);
}
.vd__met strong {
  font-family: var(--font-display);
  font-weight: 400;
  font-size: 1.4rem;
}
.vd__met em {
  font-style: normal;
  font-size: 0.8rem;
  color: var(--mv-muted);
  min-width: 3ch;
  text-align: right;
}
.vd__busca {
  width: min(280px, 100%);
}
.vd__pedidos {
  margin: 0;
  padding: 0;
  list-style: none;
}
.vd__pedido {
  display: grid;
  /* Trilhas fixas nas colunas da direita: cada <li> é uma grade própria, e
     com "auto" as colunas de cliente e plano não se alinhariam entre linhas. */
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr) 15.5rem 8rem 2.25rem;
  gap: 0.75rem 1.5rem;
  align-items: center;
  padding: 0.95rem 0;
  border-top: 1px solid var(--mv-line);
}
.vd__pedido:first-child {
  border-top: 0;
}
.vd__quem,
.vd__plano {
  display: grid;
  min-width: 0;
}
.vd__quem strong,
.vd__plano strong {
  font-family: var(--font-heavy);
  font-weight: 750;
  font-size: 0.95rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.vd__quem span,
.vd__plano span {
  font-size: 0.8rem;
  color: var(--mv-muted);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.vd__barb {
  color: var(--mv-green-deep) !important;
}
.vd__forms {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0.25rem;
}
.vd__form {
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  border-radius: 8px;
  background: var(--mv-surface-2);
  color: var(--mv-faint);
}
.vd__form--ok {
  background: var(--ok-tint);
  color: var(--ok);
}
.vd__forms em {
  margin-left: 0.35rem;
  font-style: normal;
  font-family: var(--font-heavy);
  font-weight: 700;
  font-size: 0.8rem;
  color: var(--mv-muted);
}
.vd__valor {
  display: grid;
  justify-items: end;
  gap: 0.3rem;
}
.vd__valor strong {
  font-family: var(--font-display);
  font-weight: 400;
  font-size: 1.3rem;
  line-height: 1;
}
@media (max-width: 900px) {
  .vd__pedido {
    grid-template-columns: minmax(0, 1fr) auto;
  }
  .vd__forms {
    justify-content: flex-start;
  }
  .vd__plano {
    grid-column: 1;
  }
  .vd__valor {
    grid-row: 1;
    grid-column: 2;
  }
  .vd__forms {
    grid-column: 1;
  }
  .vd__pedido > .q-btn {
    grid-row: 2 / span 2;
    grid-column: 2;
    justify-self: end;
  }
}
@media (prefers-reduced-motion: reduce) {
  .vd__hbar-t span {
    transition: none;
  }
}
</style>
