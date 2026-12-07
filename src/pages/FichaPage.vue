<template>
  <main class="fc" :style="estiloCor">
    <!-- Cabeçalho mínimo: marca, progresso e idioma. Sem saída no meio. -->
    <header class="fhd">
      <div class="fhd__bar">
        <img
          class="fhd__logo"
          src="/img/logo-curso-metodo-vic.png"
          :alt="$t('logoAlt')"
          width="240"
          height="58"
        />
        <span v-if="form && barbeiro" class="fhd__nome">{{
          tr(form.nome, locale)
        }}</span>
        <LanguageSwitcher class="fhd__lang" />
      </div>
      <div
        v-if="progresso !== null"
        class="fhd__prog"
        role="progressbar"
        :aria-valuenow="Math.round(progresso * 100)"
        aria-valuemin="0"
        aria-valuemax="100"
        :aria-label="$t('servico.progresso')"
      >
        <span :style="{ transform: `scaleX(${progresso})` }" />
      </div>
    </header>

    <div class="mv-container mv-container--narrow fc__wrap">
      <!-- ================= CARREGANDO ================= -->
      <section v-if="tela === 'carregando'" class="fc__tela fc__centro">
        <q-spinner size="34px" class="fc__spin" />
        <p class="fc__nota">{{ $t('envio.loading') }}</p>
      </section>

      <!-- ================= SEM ACESSO ================= -->
      <section v-else-if="tela === 'indisponivel'" class="fc__tela">
        <h1 class="mv-display mv-h2 fc__titulo">
          {{ $t('servico.offTitulo') }}
        </h1>
        <p class="mv-body">{{ $t('servico.offTexto') }}</p>
      </section>

      <!-- ================= JÁ RESPONDIDO (pelo pedido) ================= -->
      <section v-else-if="tela === 'ja'" class="fc__tela">
        <q-icon name="task_alt" size="44px" class="fc__ok-ic" />
        <h1 class="mv-display mv-h2 fc__titulo">
          {{ $t('servico.jaTitulo') }}
        </h1>
        <p class="mv-body">{{ $t('servico.jaTexto') }}</p>
        <q-btn
          v-if="pedido"
          unelevated
          no-caps
          class="mv-cta fc__cta"
          :to="`/pedido/${pedido.id}?t=${pedido.token}`"
        >
          <span>{{ $t('servico.voltarPedido') }}</span>
          <q-icon name="arrow_forward" size="20px" />
        </q-btn>
      </section>

      <!-- ================= CAPA ================= -->
      <section v-else-if="tela === 'capa'" class="fc__tela">
        <p class="fc__com">
          <q-icon :name="form.icon" size="18px" />
          {{
            barbeiro.nome
              ? $t('envio.withBarber', { nome: barbeiro.nome })
              : 'Método VIC'
          }}
        </p>
        <h1 class="mv-display mv-h1 fc__titulo">{{ tr(form.nome, locale) }}</h1>
        <p class="mv-lead fc__lead">{{ tr(form.resumo, locale) }}</p>

        <ul class="fc__meta">
          <li>
            <strong>{{ perguntas.length }}</strong>
            {{ $t('servico.perguntas') }}
          </li>
          <li>
            <strong>{{ form.minutos }}</strong>
            {{ $t('servico.minutos') }}
          </li>
          <li v-if="form.fotos?.length">
            <strong>{{ form.fotos.length }}</strong>
            {{ $t('servico.fotos', form.fotos.length) }}
          </li>
        </ul>

        <blockquote v-if="barbeiro.mensagem" class="fc__recado">
          <span>{{ $t('envio.fromBarber', { nome: barbeiro.nome }) }}</span>
          {{ barbeiro.mensagem }}
        </blockquote>

        <q-form class="fc__form" greedy @submit="comecar">
          <q-input
            v-model="estado.nome"
            :label="$t('form.nameLabel')"
            outlined
            no-error-icon
            autocomplete="name"
            :rules="[obrigatorio]"
            lazy-rules
          />
          <q-input
            v-model="estado.whatsapp"
            :label="$t('form.whatsappLabel')"
            outlined
            inputmode="tel"
            autocomplete="tel"
            no-error-icon
            :rules="[obrigatorio, telefone]"
            lazy-rules
          />
          <p v-if="pedidoInfo" class="fc__pedido">
            <q-icon name="verified" size="18px" />
            {{ $t('servico.doPlano', { plano: pedidoInfo.plano }) }}
          </p>
          <q-btn type="submit" unelevated no-caps class="mv-cta fc__cta">
            <span>{{ $t('servico.comecar') }}</span>
            <q-icon name="arrow_forward" size="20px" />
          </q-btn>
        </q-form>
      </section>

      <!-- ================= ETAPAS ================= -->
      <section
        v-else-if="tela === 'etapa'"
        :key="`etapa-${estado.etapa}`"
        class="fc__tela fc__tela--etapa"
      >
        <p class="fc__passo">
          {{
            $t('servico.etapaDe', {
              n: estado.etapa + 1,
              total: form.etapas.length
            })
          }}
        </p>
        <h2 class="mv-display mv-h3 fc__titulo">
          {{ tr(etapaAtual.titulo, locale) }}
        </h2>

        <div class="fc__qs">
          <PerguntaCampo
            v-for="(p, i) in etapaAtual.perguntas"
            :id="`pq-${p.id}`"
            :key="p.id"
            v-model="estado.respostas[p.id]"
            :pergunta="p"
            :numero="numeroInicial + i"
            :erro="erros.includes(p.id)"
          />
        </div>

        <div class="fc__nav">
          <q-btn flat no-caps class="fc__voltar" @click="voltarEtapa">
            <q-icon name="arrow_back" size="18px" />
            <span>{{ $t('diag.back') }}</span>
          </q-btn>
          <q-btn
            unelevated
            no-caps
            class="mv-cta"
            :loading="enviando"
            @click="avancarEtapa"
          >
            <span>{{
              ultimaEtapa ? $t('servico.enviar') : $t('servico.proxima')
            }}</span>
            <q-icon
              :name="ultimaEtapa ? 'send' : 'arrow_forward'"
              size="20px"
            />
          </q-btn>
        </div>
        <p v-if="erroEnvio" class="fc__falha" role="alert">
          <q-icon name="wifi_off" size="18px" />
          {{ erroEnvio }}
        </p>
      </section>

      <!-- ================= FOTOS ================= -->
      <section v-else-if="tela === 'fotos'" class="fc__tela">
        <p class="fc__passo">{{ $t('servico.quaseLa') }}</p>
        <h2 class="mv-display mv-h3 fc__titulo">
          {{ $t('servico.fotosTitulo') }}
        </h2>
        <p class="mv-body">{{ $t('servico.fotosTexto') }}</p>

        <button type="button" class="fc__cam" @click="abrirCamera()">
          <q-icon name="photo_camera" size="26px" />
          <span>
            <strong>{{ $t('envio.camCtaBtn') }}</strong>
            <em>{{ $t('servico.camSub') }}</em>
          </span>
          <q-icon name="arrow_forward" size="20px" class="fc__cam-seta" />
        </button>

        <div class="fc__fotos">
          <div v-for="f in form.fotos" :key="f.id" class="fc__foto">
            <FotoSlot
              :label="tr(f.t, locale)"
              :url="fotos.angulos[f.id].url"
              :estado="fotos.angulos[f.id].estado"
              camera
              removivel
              :destaque="proximaFoto === f.id"
              @arquivos="lista => fotos.enviarAngulo(f.id, lista[0])"
              @camera="abrirCamera(f.id)"
              @remover="fotos.removerAngulo(f.id)"
            />
            <p class="fc__foto-i">{{ tr(f.instr, locale) }}</p>
          </div>
        </div>

        <div class="fc__nav">
          <q-btn
            flat
            no-caps
            class="fc__voltar"
            :disable="fotos.ocupado.value"
            @click="concluir"
          >
            {{ $t('servico.depois') }}
          </q-btn>
          <q-btn
            unelevated
            no-caps
            class="mv-cta"
            :disable="fotos.ocupado.value || !fotos.enviadas.value"
            :loading="finalizando"
            @click="fecharFotos"
          >
            <span>{{ $t('servico.concluir') }}</span>
            <q-icon name="check" size="20px" />
          </q-btn>
        </div>

        <CameraGuiada
          v-model="camera.aberta"
          :angulos="angulosCamera"
          :inicio="camera.inicio"
          :feitos="fotosFeitas"
          @foto="(id, arquivo) => fotos.enviarAngulo(id, arquivo)"
        />
      </section>

      <!-- ================= FIM ================= -->
      <section v-else-if="tela === 'fim'" class="fc__tela fc__fim">
        <span class="fc__selo"><q-icon name="check" size="34px" /></span>
        <h1 class="mv-display mv-h2 fc__titulo">
          {{ $t('servico.fimTitulo') }}
        </h1>
        <p class="mv-lead">
          {{ $t('servico.fimTexto', { nome: barbeiro.nome || 'Método VIC' }) }}
        </p>

        <div class="fc__fim-acoes">
          <q-btn
            v-if="pedido"
            unelevated
            no-caps
            class="mv-cta"
            :to="`/pedido/${pedido.id}?t=${pedido.token}`"
          >
            <span>{{ $t('servico.voltarPedido') }}</span>
            <q-icon name="arrow_forward" size="20px" />
          </q-btn>
          <q-btn
            v-if="linkZap"
            :unelevated="!pedido"
            :outline="!!pedido"
            no-caps
            :class="pedido ? 'mv-cta mv-cta--ghost' : 'mv-cta'"
            :href="linkZap"
            target="_blank"
            rel="noopener"
          >
            <BrandIcon name="whatsapp" size="20px" />
            <span>{{ $t('servico.avisar') }}</span>
          </q-btn>
        </div>

        <details class="fc__resumo">
          <summary>{{ $t('servico.verRespostas') }}</summary>
          <dl>
            <template v-for="p in perguntas" :key="p.id">
              <template v-if="respondida(p, estado.respostas[p.id])">
                <dt>{{ tr(p.t, locale) }}</dt>
                <dd>
                  {{ textoDaResposta(p, estado.respostas[p.id], locale, t) }}
                </dd>
              </template>
            </template>
          </dl>
        </details>

        <button type="button" class="fc__nova" @click="recomecar">
          {{ $t('servico.novaResposta') }}
        </button>
      </section>
    </div>
  </main>
</template>

<script setup>
import { ref, reactive, computed, watch, onMounted, nextTick } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import LanguageSwitcher from '@/components/LanguageSwitcher.vue'
import BrandIcon from '@/components/ui/BrandIcon.vue'
import PerguntaCampo from '@/components/PerguntaCampo.vue'
import FotoSlot from '@/components/FotoSlot.vue'
import CameraGuiada from '@/components/CameraGuiada.vue'
import { formularioPorId, tr } from '@/data/formularios.js'
import { supabase } from '@/config/supabase.js'
import {
  useFicha,
  respondida,
  textoDaResposta
} from '@/composables/useFicha.js'
import { useFotos } from '@/composables/useFotos.js'
import { estiloDaCor } from '@/composables/usePagina.js'
import { linkWhatsapp } from '@/utils/whatsapp.js'

const { t, locale } = useI18n()
const route = useRoute()
const slug = String(route.params.slug || '').toLowerCase()
const tipo = String(route.params.tipo || '')
const form = formularioPorId[tipo]

// Pedido: ?p=<id>&t=<token> libera o formulário do plano comprado.
const pedido =
  route.query.p && route.query.t
    ? { id: String(route.query.p), token: String(route.query.t) }
    : null

const {
  estado,
  perguntas,
  carregarRascunho,
  limparRascunho,
  prepararEnvio,
  payload,
  resumo
} = useFicha(form, `${slug}-${tipo}${pedido ? `-${pedido.id}` : ''}`)

const fotos = useFotos(() => (estado.salvo ? estado : null), {
  chaves: (form?.fotos || []).map(f => f.id)
})

// 'carregando' | 'indisponivel' | 'ja' | 'capa' | 'etapa' | 'fotos' | 'fim'
const tela = ref('carregando')
const barbeiro = ref(null)
const pedidoInfo = ref(null)
const enviando = ref(false)
const erroEnvio = ref('')
const finalizando = ref(false)
const erros = ref([])
const camera = reactive({ aberta: false, inicio: '' })

watch(
  locale,
  () => {
    document.title = form
      ? `${tr(form.nome, locale.value)} | Método VIC`
      : 'Método VIC'
  },
  { immediate: true }
)

const estiloCor = computed(() => estiloDaCor(barbeiro.value?.cor))

const etapaAtual = computed(() => form.etapas[estado.etapa] || form.etapas[0])
const ultimaEtapa = computed(() => estado.etapa === form.etapas.length - 1)
const numeroInicial = computed(
  () =>
    form.etapas
      .slice(0, estado.etapa)
      .reduce((n, e) => n + e.perguntas.length, 0) + 1
)

/** Progresso da barra: perguntas obrigatórias respondidas (e as fotos). */
const progresso = computed(() => {
  if (!form || ['carregando', 'indisponivel', 'ja'].includes(tela.value))
    return null
  if (tela.value === 'fim') return 1
  if (tela.value === 'capa') return 0
  const obrig = perguntas.filter(p => !p.opcional)
  const feitas = obrig.filter(p => respondida(p, estado.respostas[p.id])).length
  const temFotos = form.fotos?.length ? 1 : 0
  const base = feitas / (obrig.length || 1)
  if (tela.value === 'fotos')
    return 0.85 + 0.15 * (fotos.enviadas.value / form.fotos.length)
  return temFotos ? base * 0.85 : base * 0.98
})

const obrigatorio = v =>
  (!!v && String(v).trim().length > 1) || t('form.required')
const telefone = v =>
  (v && v.replace(/\D/g, '').length >= 10) || t('form.whatsappInvalid')

const fotosFeitas = computed(() =>
  (form?.fotos || [])
    .filter(f => ['ok', 'enviando'].includes(fotos.angulos[f.id].estado))
    .map(f => f.id)
)
const proximaFoto = computed(
  () => (form?.fotos || []).find(f => !fotosFeitas.value.includes(f.id))?.id
)
const angulosCamera = computed(() =>
  (form?.fotos || []).map(f => ({
    id: f.id,
    label: tr(f.t, locale.value),
    instrucao: tr(f.instr, locale.value)
  }))
)

const linkZap = computed(() =>
  barbeiro.value?.whatsapp
    ? linkWhatsapp(
        barbeiro.value.whatsapp,
        resumo({ titulo: tr(form.nome, locale.value), locale: locale.value, t })
      )
    : ''
)

function subirTopo() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

function comecar() {
  tela.value = 'etapa'
  estado.tela = 'etapa'
  subirTopo()
}

function voltarEtapa() {
  erros.value = []
  if (estado.etapa === 0) {
    tela.value = 'capa'
    estado.tela = 'capa'
  } else estado.etapa -= 1
  subirTopo()
}

async function avancarEtapa() {
  erros.value = etapaAtual.value.perguntas
    .filter(p => !p.opcional && !respondida(p, estado.respostas[p.id]))
    .map(p => p.id)
  if (erros.value.length) {
    await nextTick()
    document
      .getElementById(`pq-${erros.value[0]}`)
      ?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    return
  }
  if (!ultimaEtapa.value) {
    estado.etapa += 1
    subirTopo()
    return
  }
  await enviar()
}

async function enviar() {
  enviando.value = true
  erroEnvio.value = ''
  prepararEnvio()
  try {
    const { error } = await supabase.rpc('enviar_ficha', {
      p_slug: slug,
      p_dados: payload({ tipo, locale: locale.value, t, pedido })
    })
    if (error) throw error
    estado.salvo = true
    if (form.fotos?.length) {
      tela.value = 'fotos'
      estado.tela = 'fotos'
    } else {
      concluir()
    }
    subirTopo()
  } catch (e) {
    const msg = String(e?.message || '')
    if (msg.includes('ja_respondido')) {
      tela.value = 'ja'
      return
    }
    erroEnvio.value = msg.includes('muitos_envios')
      ? t('servico.erroMuitos')
      : t('servico.erroEnvio')
  } finally {
    enviando.value = false
  }
}

function abrirCamera(id = '') {
  camera.inicio = id || proximaFoto.value || ''
  camera.aberta = true
}

async function fecharFotos() {
  finalizando.value = true
  try {
    await supabase.rpc('finalizar_envio', {
      p_id: estado.id,
      p_token: estado.token,
      p_etapa: 'fotos'
    })
  } catch {
    // As fotos já estão registradas; marcar a etapa é só informativo.
  } finally {
    finalizando.value = false
  }
  concluir()
}

function concluir() {
  tela.value = 'fim'
  estado.tela = 'fim'
  subirTopo()
}

function recomecar() {
  limparRascunho()
  window.location.reload()
}

onMounted(async () => {
  if (!form) {
    tela.value = 'indisponivel'
    return
  }
  carregarRascunho()
  const { data, error } = await supabase.rpc('ficha_publica', {
    p_slug: slug,
    p_tipo: tipo,
    p_pedido: pedido?.id || null,
    p_token: pedido?.token || null
  })
  if (error || !data) {
    tela.value = 'indisponivel'
    return
  }
  barbeiro.value = data
  pedidoInfo.value = data.pedido
  if (data.pedido) {
    if (!estado.nome) estado.nome = data.pedido.nome
    if (!estado.whatsapp) estado.whatsapp = data.pedido.whatsapp
  }

  if (estado.salvo && ['fotos', 'fim'].includes(estado.tela)) {
    tela.value = estado.tela
    if (estado.tela === 'fotos') fotos.carregar().catch(() => {})
  } else if (data.pedido?.respondido) {
    tela.value = 'ja'
  } else if (estado.tela === 'etapa') {
    tela.value = 'etapa'
  } else {
    tela.value = 'capa'
  }
})
</script>

<style scoped>
.fc {
  display: block;
  min-height: 100vh;
  background: var(--mv-bg);
  padding-bottom: clamp(3rem, 8vh, 5rem);
}
.fhd {
  position: sticky;
  top: 0;
  z-index: var(--z-nav);
  background: #0a0a0a;
  margin-bottom: clamp(2rem, 6vh, 3.5rem);
}
.fhd__bar {
  display: flex;
  align-items: center;
  gap: 1rem;
  max-width: 1120px;
  margin-inline: auto;
  padding: 0.85rem clamp(1rem, 4vw, 2rem);
}
.fhd__logo {
  flex-shrink: 0;
  height: 32px;
  width: auto;
}
.fhd__nome {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  padding-left: 1rem;
  border-left: 1px solid rgba(255, 255, 255, 0.18);
  font-family: var(--font-heavy);
  font-weight: 650;
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.78);
}
.fhd__lang {
  flex-shrink: 0;
  margin-left: auto;
}
.fhd__prog {
  height: 3px;
  background: rgba(255, 255, 255, 0.12);
}
.fhd__prog span {
  display: block;
  height: 100%;
  background: var(--mv-green-bright);
  transform-origin: left;
  transition: transform 0.6s var(--ease-out);
}
@media (max-width: 560px) {
  .fhd__logo {
    height: 26px;
  }
  .fhd__nome {
    padding-left: 0.75rem;
    font-size: 0.78rem;
  }
}

.fc__tela {
  animation: fc-entra 0.55s var(--ease-out) both;
}
@keyframes fc-entra {
  from {
    opacity: 0;
    transform: translateY(14px);
  }
}
.fc__centro {
  display: grid;
  justify-items: center;
  gap: 1rem;
  padding-top: 15vh;
}
.fc__spin {
  color: var(--mv-hl);
}
.fc__nota {
  color: var(--mv-muted);
}
.fc__com {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  margin: 0 0 1rem;
  padding: 0.35rem 0.8rem 0.35rem 0.6rem;
  border-radius: 999px;
  background: var(--mv-accent-tint);
  color: var(--mv-green-deep);
  font-family: var(--font-heavy);
  font-weight: 700;
  font-size: 0.82rem;
}
.fc__titulo {
  margin: 0 0 1rem;
}
.fc__lead {
  margin: 0;
}
.fc__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.75rem;
  margin: 1.75rem 0 0;
  padding: 1.1rem 0 0;
  list-style: none;
  border-top: 1px solid var(--mv-line);
  color: var(--mv-muted);
  font-size: 0.9rem;
}
.fc__meta strong {
  font-family: var(--font-display);
  font-weight: 400;
  font-size: 1.6rem;
  color: var(--mv-ink);
  margin-right: 0.3rem;
  vertical-align: -0.1em;
}
.fc__recado {
  margin: 1.75rem 0 0;
  padding: 1.1rem 1.25rem;
  border-radius: 14px;
  background: var(--mv-surface);
  color: var(--mv-ink);
  font-size: 0.98rem;
  line-height: 1.6;
}
.fc__recado span {
  display: block;
  margin-bottom: 0.3rem;
  font-family: var(--font-heavy);
  font-weight: 700;
  font-size: 0.8rem;
  color: var(--mv-hl);
}
.fc__form {
  display: grid;
  gap: 0.35rem;
  margin-top: 2rem;
  max-width: 460px;
}
.fc__pedido {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  margin: 0 0 0.5rem;
  color: var(--ok);
  font-weight: 600;
  font-size: 0.9rem;
}
.fc__cta {
  justify-self: start;
  margin-top: 0.5rem;
}
.fc__passo {
  margin: 0 0 0.6rem;
  font-family: var(--font-heavy);
  font-weight: 700;
  font-size: 0.82rem;
  color: var(--mv-hl);
}
/* Só espaço entre as perguntas: cada uma é um <fieldset>, e uma borda nele
   passaria por trás da legenda. */
.fc__qs {
  display: grid;
  gap: 2.4rem;
  margin-top: 1.75rem;
}
.fc__nav {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--mv-line);
}
.fc__voltar {
  color: var(--mv-muted);
  font-family: var(--font-heavy);
  font-weight: 700;
}
.fc__voltar :deep(.q-btn__content) {
  gap: 0.4rem;
}
.fc__falha {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  margin: 1rem 0 0;
  padding: 0.8rem 1rem;
  border-radius: 12px;
  background: var(--bad-tint);
  color: var(--bad);
  font-weight: 600;
  font-size: 0.92rem;
}
.fc__cam {
  display: flex;
  align-items: center;
  gap: 1rem;
  width: 100%;
  margin: 1.5rem 0 1.25rem;
  padding: 1.1rem 1.25rem;
  border: 0;
  border-radius: 16px;
  background: #0a0a0a;
  color: #fff;
  text-align: left;
  cursor: pointer;
  transition: transform 0.25s var(--ease-out);
}
.fc__cam:hover {
  transform: translateY(-2px);
}
.fc__cam:focus-visible {
  outline: 2px solid var(--mv-hl);
  outline-offset: 3px;
}
.fc__cam > .q-icon:first-child {
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: var(--mv-green);
}
.fc__cam span {
  display: grid;
  gap: 0.15rem;
  flex: 1;
}
.fc__cam strong {
  font-family: var(--font-heavy);
  font-size: 1rem;
}
.fc__cam em {
  font-style: normal;
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.7);
}
.fc__fotos {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(170px, 1fr));
  gap: 1rem;
}
.fc__foto-i {
  margin: 0.5rem 0 0;
  font-size: 0.82rem;
  line-height: 1.45;
  color: var(--mv-muted);
}
.fc__fim {
  text-align: left;
}
.fc__selo {
  display: grid;
  place-items: center;
  width: 72px;
  height: 72px;
  margin-bottom: 1.5rem;
  border-radius: 50%;
  background: var(--mv-green);
  color: #fff;
  box-shadow: 0 16px 40px -12px var(--mv-green-glow);
  animation: fc-selo 0.7s var(--ease-out) both;
}
@keyframes fc-selo {
  from {
    transform: scale(0.6);
    opacity: 0;
  }
}
.fc__ok-ic {
  color: var(--ok);
  margin-bottom: 1rem;
}
.fc__fim-acoes {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 2rem;
}
.fc__fim-acoes :deep(.q-btn__content) {
  gap: 0.6rem;
}
.fc__resumo {
  margin-top: 2.5rem;
  border-top: 1px solid var(--mv-line);
  padding-top: 1rem;
}
.fc__resumo summary {
  cursor: pointer;
  font-family: var(--font-heavy);
  font-weight: 700;
  color: var(--mv-ink);
  padding: 0.4rem 0;
}
.fc__resumo dl {
  display: grid;
  gap: 0.2rem;
  margin: 1rem 0 0;
}
.fc__resumo dt {
  margin-top: 0.8rem;
  font-weight: 600;
  color: var(--mv-ink);
  font-size: 0.92rem;
}
.fc__resumo dd {
  margin: 0;
  color: var(--mv-muted);
  font-size: 0.92rem;
}
.fc__nova {
  margin-top: 2rem;
  border: 0;
  background: none;
  padding: 0;
  color: var(--mv-muted);
  font-size: 0.85rem;
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
}
@media (prefers-reduced-motion: reduce) {
  .fc__tela,
  .fc__selo {
    animation: none;
  }
  .fhd__prog span,
  .fc__cam {
    transition: none;
  }
}
</style>
