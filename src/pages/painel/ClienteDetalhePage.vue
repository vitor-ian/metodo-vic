<template>
  <div class="pn-page cd">
    <q-btn
      flat
      no-caps
      dense
      icon="arrow_back"
      :label="$t('painel.menu.clientes')"
      class="cd__voltar"
      @click="voltar"
    />

    <div v-if="carregando" class="row justify-center q-py-xl">
      <q-spinner size="34px" color="primary" />
    </div>

    <div v-else-if="!cliente" class="pn-card q-mt-md pn-vazio">
      <q-icon name="person_off" size="32px" />
      <strong>{{ $t('painel.cli.naoEncontrado') }}</strong>
      <p>{{ $t('painel.cli.naoEncontradoTexto') }}</p>
    </div>

    <template v-else>
      <header class="pn-head cd__head">
        <div class="cd__quem">
          <span class="cd__avatar" aria-hidden="true">{{
            iniciais(cliente.nome)
          }}</span>
          <div>
            <h1 class="pn-title">{{ cliente.nome }}</h1>
            <p class="cd__contato">
              <span>{{ telefoneLegivel(cliente.whatsapp) }}</span>
              <span v-if="cliente.email">{{ cliente.email }}</span>
              <span>{{
                $t('painel.cli.desde', { data: dataCurta(cliente.primeiro) })
              }}</span>
            </p>
            <p v-if="perfilTexto" class="cd__perfil">{{ perfilTexto }}</p>
          </div>
        </div>
        <q-btn
          unelevated
          no-caps
          class="pn-btn cd__whats"
          :href="linkWhatsapp(cliente.whatsapp)"
          target="_blank"
          rel="noopener"
        >
          <BrandIcon name="whatsapp" size="18px" />
          <span class="q-ml-sm">{{ $t('painel.cli.conversar') }}</span>
        </q-btn>
      </header>

      <section class="pn-card cd__kpis pn-entra">
        <div>
          <span class="pn-rotulo">{{ $t('painel.cli.respostas') }}</span>
          <span class="pn-num">{{ cliente.fichas.length }}</span>
        </div>
        <div>
          <span class="pn-rotulo">{{ $t('painel.cli.gasto') }}</span>
          <span class="pn-num">{{ moeda(cliente.gasto, locale) }}</span>
        </div>
        <div>
          <span class="pn-rotulo">{{ $t('painel.cli.nota') }}</span>
          <span class="pn-num">{{
            cliente.nota ? cliente.nota.toLocaleString(locale) : '–'
          }}</span>
        </div>
        <div>
          <span class="pn-rotulo">{{ $t('painel.cli.ultimo') }}</span>
          <span class="cd__kpi-txt">{{
            relativo(cliente.ultimo, locale)
          }}</span>
        </div>
      </section>

      <div class="cd__grid">
        <div class="cd__main">
          <section class="pn-card">
            <h2 class="pn-card__title">{{ $t('painel.cli.formularios') }}</h2>
            <ul v-if="cliente.fichas.length" class="cd__linhas">
              <li v-for="f in cliente.fichas" :key="f.id">
                <router-link :to="rotaFicha(f)" class="cd__linha">
                  <span class="cd__ic">
                    <q-icon
                      :name="formularioPorId[f.tipo]?.icon || 'description'"
                      size="18px"
                    />
                  </span>
                  <span class="cd__linha-txt">
                    <strong>{{ nomeTipo(f.tipo) }}</strong>
                    <span>{{ dataCurta(f.criado_em) }}</span>
                  </span>
                  <span class="pn-status" :class="`pn-status--${f.status}`">
                    {{ $t(`painel.status.${f.status}`) }}
                  </span>
                  <q-icon name="chevron_right" class="cd__seta" />
                </router-link>
              </li>
            </ul>
            <p v-else class="pn-sub">{{ $t('painel.cli.semFormularios') }}</p>
          </section>

          <section v-if="indicacoes.length" class="pn-card">
            <h2 class="pn-card__title">{{ $t('painel.ind.titulo') }}</h2>
            <div v-for="bloco in indicacoes" :key="bloco.id" class="cd__ind">
              <h3 class="cd__ind-titulo">
                <q-icon :name="bloco.icon" size="17px" />
                {{ bloco.titulo }}
              </h3>
              <ol class="cd__ind-lista">
                <li v-for="(i, n) in bloco.itens" :key="`${i.id}-${n}`">
                  <span class="cd__ind-n">{{ n + 1 }}</span>
                  <span>
                    <span v-if="i.marca" class="cd__ind-marca">{{
                      i.marca
                    }}</span>
                    {{ i.nome }}
                  </span>
                  <span
                    v-if="formatarPreco(i.preco, locale)"
                    class="cd__ind-preco"
                  >
                    {{ formatarPreco(i.preco, locale) }}
                  </span>
                </li>
              </ol>
              <router-link :to="bloco.rota" class="cd__ind-editar">
                {{ $t('painel.cli.editarIndicacoes') }}
              </router-link>
            </div>
          </section>

          <section class="pn-card">
            <h2 class="pn-card__title">{{ $t('painel.cli.pedidos') }}</h2>
            <ul v-if="cliente.pedidos.length" class="cd__linhas">
              <li v-for="p in cliente.pedidos" :key="p.id" class="cd__linha">
                <span class="cd__ic">
                  <q-icon name="receipt_long" size="18px" />
                </span>
                <span class="cd__linha-txt">
                  <strong>{{ p.plano_nome }}</strong>
                  <span>{{ dataCurta(p.criado_em) }}</span>
                </span>
                <span class="cd__valor">{{
                  moeda(p.valor_centavos, locale)
                }}</span>
                <span class="pn-status" :class="`pn-status--${p.status}`">
                  {{ $t(`pedido.status.${p.status}`) }}
                </span>
              </li>
            </ul>
            <p v-else class="pn-sub">{{ $t('painel.cli.semPedidos') }}</p>
          </section>
        </div>

        <aside class="cd__side">
          <section class="pn-card">
            <h2 class="pn-card__title">{{ $t('painel.cli.avaliacoes') }}</h2>
            <template v-if="cliente.avaliacoes.length">
              <article
                v-for="a in cliente.avaliacoes"
                :key="a.id"
                class="cd__aval"
              >
                <div class="cd__aval-topo">
                  <EstrelasNota
                    :model-value="a.nota"
                    somente-leitura
                    tamanho="17px"
                  />
                  <span>{{ dataCurta(a.criado_em) }}</span>
                </div>
                <p v-if="a.comentario" class="cd__aval-txt">
                  “{{ a.comentario }}”
                </p>
                <span v-if="a.nps !== null" class="cd__aval-nps">
                  {{ $t('painel.cli.nps', { n: a.nps }) }}
                </span>
              </article>
            </template>
            <p v-else class="pn-sub">{{ $t('painel.cli.semAvaliacoes') }}</p>
          </section>
        </aside>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import BrandIcon from '@/components/ui/BrandIcon.vue'
import EstrelasNota from '@/components/EstrelasNota.vue'
import { supabase } from '@/config/supabase.js'
import { useAuthStore } from '@/stores/auth.js'
import { carregarBase, agruparClientes } from '@/composables/useClientes.js'
import { formularioPorId, tr } from '@/data/formularios.js'
import {
  CATEGORIAS,
  CATEGORIAS_DO_FORM,
  categoriaPorId,
  formatarPreco
} from '@/data/catalogo.js'
import { diagPerfis, diagEstilos } from '@/data/diagnostico.js'
import { moeda } from '@/config/site.js'
import { linkWhatsapp, telefoneLegivel } from '@/utils/whatsapp.js'
import { relativo, iniciais } from '@/utils/datas.js'

const { t, locale } = useI18n()
const auth = useAuthStore()
const route = useRoute()
const router = useRouter()

const carregando = ref(true)
const cliente = ref(null)
const completas = ref([])

const nomeTipo = tipo =>
  formularioPorId[tipo] ? tr(formularioPorId[tipo].nome, locale.value) : tipo

const dataCurta = iso =>
  iso
    ? new Date(iso).toLocaleDateString(locale.value, {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      })
    : ''

const rotaFicha = f =>
  f.tipo === 'visagismo'
    ? { name: 'diagnostico', params: { id: f.id } }
    : { name: 'ficha', params: { id: f.id } }

/** Perfil comportamental e estilo do diagnóstico visagista mais recente. */
const perfilTexto = computed(() => {
  const v = cliente.value?.fichas.find(f => f.tipo === 'visagismo')
  if (!v) return ''
  const partes = (v.predominantes || [])
    .filter(k => diagPerfis[k])
    .map(k => t(diagPerfis[k].nameKey))
  const estilo = diagEstilos.find(e => e.id === v.estilo)
  if (estilo) partes.push(t(estilo.nameKey))
  return partes.join(' · ')
})

/** Indicações gravadas nas fichas (beleza, roupas, acessórios, perfumes...). */
const indicacoes = computed(() => {
  const blocos = []
  const vistos = new Set()
  for (const f of completas.value) {
    for (const [cat, itens] of Object.entries(f.indicacoes || {})) {
      if (!Array.isArray(itens) || !itens.length || vistos.has(cat)) continue
      const c = categoriaPorId[cat]
      if (!c) continue
      vistos.add(cat)
      blocos.push({
        id: cat,
        icon: c.icon,
        titulo: tr(c.t, locale.value),
        itens,
        rota: rotaFicha(f)
      })
    }
  }
  const ordem = CATEGORIAS.map(c => c.id)
  return blocos.sort((a, b) => ordem.indexOf(a.id) - ordem.indexOf(b.id))
})

function voltar() {
  if (window.history.state?.back?.startsWith('/painel')) router.back()
  else router.push('/painel/clientes')
}

async function carregar() {
  carregando.value = true
  cliente.value = null
  completas.value = []
  try {
    const barbeiroId = auth.ehAdmin ? route.query.b || null : auth.perfil.id
    const base = await carregarBase(barbeiroId)
    const achado = agruparClientes(base).find(
      c => c.chave === route.params.chave
    )
    cliente.value = achado || null
    const ids = (achado?.fichas || [])
      .filter(f => CATEGORIAS_DO_FORM[f.tipo || 'visagismo'])
      .map(f => f.id)
    if (ids.length) {
      const { data } = await supabase
        .from('diagnosticos')
        .select('id, tipo, indicacoes, criado_em')
        .in('id', ids)
        .order('criado_em', { ascending: false })
      completas.value = (data || []).map(d => ({
        ...d,
        tipo: d.tipo || 'visagismo'
      }))
    }
  } catch {
    cliente.value = null
  } finally {
    carregando.value = false
  }
}

onMounted(carregar)
watch(() => route.params.chave, carregar)
</script>

<style scoped lang="scss">
.cd__voltar {
  margin-bottom: 0.75rem;
  color: var(--mv-muted);
}
.cd__head {
  align-items: center;
}
.cd__quem {
  display: flex;
  align-items: center;
  gap: 1rem;
  min-width: 0;
}
.cd__avatar {
  flex: none;
  width: 64px;
  height: 64px;
  border-radius: 999px;
  display: grid;
  place-items: center;
  background: var(--mv-ink);
  color: #fff;
  font-family: var(--font-display);
  font-size: 1.45rem;
}
.cd__contato {
  display: flex;
  flex-wrap: wrap;
  gap: 0.2rem 1rem;
  margin: 0.4rem 0 0;
  font-size: 0.88rem;
  color: var(--mv-muted);
}
.cd__perfil {
  margin: 0.35rem 0 0;
  font-family: var(--font-heavy);
  font-weight: 700;
  font-size: 0.85rem;
  color: var(--mv-green-deep);
}
.cd__whats {
  background: #128c4a;
  color: #fff;
}
.cd__kpis {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;
  margin-bottom: 1rem;
}
.cd__kpis > div {
  display: grid;
  gap: 0.35rem;
  align-content: start;
}
.cd__kpi-txt {
  font-family: var(--font-heavy);
  font-weight: 750;
  font-size: 1.1rem;
  color: var(--mv-ink);
}
.cd__grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 340px;
  gap: 1rem;
  align-items: start;
}
.cd__main,
.cd__side {
  display: grid;
  gap: 1rem;
  min-width: 0;
}
.cd__main .pn-card + .pn-card,
.cd__side .pn-card + .pn-card {
  margin-top: 0;
}
.cd__linhas {
  list-style: none;
  margin: 0;
  padding: 0;
}
.cd__linhas > li + li {
  border-top: 1px solid var(--mv-line);
}
.cd__linha {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  padding: 0.7rem 0.25rem;
  color: inherit;
  text-decoration: none;
  border-radius: 10px;
}
a.cd__linha:hover {
  background: var(--mv-surface);
}
a.cd__linha:focus-visible {
  outline: 2px solid var(--mv-hl);
}
.cd__ic {
  flex: none;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: grid;
  place-items: center;
  background: var(--mv-surface-2);
  color: var(--pn-ink-soft);
}
.cd__linha-txt {
  flex: 1;
  display: grid;
  min-width: 0;
}
.cd__linha-txt strong {
  font-family: var(--font-heavy);
  font-weight: 700;
  color: var(--mv-ink);
}
.cd__linha-txt span {
  font-size: 0.8rem;
  color: var(--mv-muted);
}
.cd__valor {
  font-family: var(--font-heavy);
  font-weight: 750;
  font-variant-numeric: tabular-nums;
}
.cd__seta {
  color: var(--mv-faint);
}
.cd__ind + .cd__ind {
  margin-top: 1.1rem;
  padding-top: 1.1rem;
  border-top: 1px solid var(--mv-line);
}
.cd__ind-titulo {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  margin: 0 0 0.5rem;
  font-family: var(--font-heavy);
  font-weight: 700;
  font-size: 0.9rem;
  color: var(--pn-ink-soft);
}
.cd__ind-lista {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 0.4rem;
}
.cd__ind-lista li {
  display: flex;
  align-items: baseline;
  gap: 0.6rem;
  font-size: 0.92rem;
  color: var(--mv-ink);
}
.cd__ind-n {
  font-family: var(--font-display);
  color: var(--mv-faint);
}
.cd__ind-preco {
  margin-left: auto;
  padding-left: 0.5rem;
  font-size: 0.82rem;
  font-variant-numeric: tabular-nums;
  color: var(--mv-muted);
  white-space: nowrap;
}
.cd__ind-marca {
  font-family: var(--font-heavy);
  font-weight: 750;
  margin-right: 0.2rem;
}
.cd__ind-editar {
  display: inline-block;
  margin-top: 0.6rem;
  font-family: var(--font-heavy);
  font-weight: 700;
  font-size: 0.82rem;
  color: var(--mv-green-deep);
}
.cd__aval + .cd__aval {
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid var(--mv-line);
}
.cd__aval-topo {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  font-size: 0.8rem;
  color: var(--mv-muted);
}
.cd__aval-txt {
  margin: 0.5rem 0 0;
  line-height: 1.55;
  color: var(--mv-ink);
  text-wrap: pretty;
}
.cd__aval-nps {
  display: inline-block;
  margin-top: 0.4rem;
  font-size: 0.78rem;
  font-weight: 700;
  color: var(--mv-muted);
}

@media (max-width: 1023px) {
  .cd__grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
@media (max-width: 640px) {
  .cd__kpis {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .cd__avatar {
    width: 52px;
    height: 52px;
    font-size: 1.2rem;
  }
  .cd__linha .pn-status {
    display: none;
  }
}
</style>
