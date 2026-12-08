<template>
  <div class="pn-page">
    <q-btn
      flat
      no-caps
      dense
      icon="arrow_back"
      :label="$t('painel.menu.respostas')"
      class="fd-voltar"
      @click="voltar"
    />

    <div v-if="carregando" class="row justify-center q-py-xl">
      <q-spinner size="34px" color="primary" />
    </div>

    <div v-else-if="!ficha" class="pn-card q-mt-md">
      <strong>{{ $t('painel.ficha.naoEncontrado') }}</strong>
      <p class="pn-sub">{{ $t('painel.ficha.naoEncontradoTexto') }}</p>
    </div>

    <template v-else>
      <header class="pn-head fd-head">
        <div>
          <p class="fd-tipo">
            <span class="pn-chip pn-chip--marca">
              <q-icon :name="form?.icon || 'assignment'" size="15px" />
              {{ nomeForm }}
            </span>
            <span>
              {{
                $t('painel.ficha.recebidoEm', {
                  data: dataHora(ficha.criado_em)
                })
              }}
            </span>
            <span v-if="auth.ehAdmin && ficha.barbeiro">
              · {{ ficha.barbeiro.nome }}
            </span>
          </p>
          <h1 class="pn-title">{{ ficha.nome }}</h1>
        </div>
        <div class="fd-acoes">
          <q-btn
            v-if="linkCliente"
            unelevated
            no-caps
            class="pn-btn fd-whats"
            :href="linkCliente"
            target="_blank"
            rel="noopener"
          >
            <BrandIcon name="whatsapp" size="18px" />
            <span class="q-ml-sm">{{ $t('painel.ficha.whatsCliente') }}</span>
          </q-btn>
          <q-btn
            outline
            no-caps
            color="primary"
            class="pn-btn"
            icon="content_copy"
            :label="$t('painel.fs.copiar')"
            @click="copiarRespostas"
          />
        </div>
      </header>

      <div class="fd-grid">
        <div class="fd-main">
          <!-- Relógios, acessórios e perfumes indicados pelo catálogo -->
          <IndicacoesCard
            v-if="CATEGORIAS_DO_FORM[ficha.tipo]"
            :ficha="ficha"
            @salvo="v => (ficha.indicacoes = v)"
          />

          <!-- Respostas, na ordem das etapas do formulário -->
          <section class="pn-card">
            <div class="fd-sec-head">
              <h2 class="pn-card__title">{{ $t('painel.fs.respostas') }}</h2>
              <span class="fd-cont">
                {{ respondidas }}/{{ totalPerguntas }}
              </span>
            </div>

            <div v-for="bloco in blocos" :key="bloco.id" class="fd-bloco">
              <div class="fd-bloco__cab">
                <h3 class="fd-bloco__titulo">{{ bloco.titulo }}</h3>
                <router-link
                  v-if="bloco.capitulo"
                  :to="linkDoEbook(guia, bloco.capitulo)"
                  class="fd-bloco__guia"
                >
                  <q-icon name="menu_book" size="15px" />
                  {{ $t('painel.con.comoLer') }}
                </router-link>
              </div>
              <dl class="fd-resp">
                <template v-for="item in bloco.itens" :key="item.id">
                  <dt>{{ item.pergunta }}</dt>
                  <dd :class="{ 'fd-resp--vazia': !item.resposta }">
                    <span v-if="item.cores.length" class="fd-cores">
                      <span
                        v-for="c in item.cores"
                        :key="c.id"
                        class="fd-cor"
                        :style="{ background: c.cor }"
                        :title="c.nome"
                      />
                    </span>
                    {{ item.resposta || $t('painel.fs.semResposta') }}
                  </dd>
                </template>
              </dl>
            </div>
          </section>

          <section v-if="form?.fotos?.length" class="pn-card">
            <div class="fd-sec-head">
              <h2 class="pn-card__title">
                {{ $t('painel.ficha.fotosTitulo') }}
              </h2>
              <span
                class="fd-cont"
                :class="{ 'fd-cont--ok': fotos.completas.value }"
              >
                {{ fotos.enviadas.value }}/{{ form.fotos.length }}
              </span>
            </div>
            <p v-if="!ficha.fotos_enviadas_em" class="fd-dica">
              <q-icon name="info" size="16px" />
              {{ $t('painel.ficha.fotosPendentes') }}
            </p>
            <div class="fd-fotos">
              <FotoSlot
                v-for="f in form.fotos"
                :key="f.id"
                :label="tr(f.t, locale)"
                :url="fotos.angulos[f.id].url"
                :estado="fotos.angulos[f.id].estado"
                visualizar
                @ver="verFoto(f.id)"
                @arquivos="arq => subirFoto(f.id, arq[0])"
              />
            </div>
          </section>
        </div>

        <aside class="fd-side">
          <GuiaFormulario :tipo="ficha.tipo" />

          <section class="pn-card">
            <h2 class="pn-card__title">{{ $t('painel.ficha.atendimento') }}</h2>
            <div class="fd-status">
              <button
                v-for="s in statusList"
                :key="s.id"
                type="button"
                class="fd-status__op"
                :class="{ 'fd-status__op--on': ficha.status === s.id }"
                :aria-pressed="ficha.status === s.id"
                @click="mudarStatus(s.id)"
              >
                <q-icon :name="s.icon" size="18px" />
                {{ $t(s.key) }}
              </button>
            </div>
            <q-input
              v-model="notas"
              class="q-mt-md"
              outlined
              type="textarea"
              autogrow
              :label="$t('painel.ficha.notas')"
              :hint="$t('painel.ficha.notasDica')"
              input-style="min-height: 90px; max-height: 280px"
            />
            <q-btn
              unelevated
              no-caps
              color="primary"
              class="pn-btn q-mt-sm"
              :label="$t('painel.ficha.salvarNotas')"
              :disable="notas === (ficha.notas || '')"
              :loading="salvandoNotas"
              @click="salvarNotas"
            />
          </section>

          <section v-if="pedido" class="pn-card fd-pedido">
            <h2 class="pn-card__title">{{ $t('painel.fs.pedido') }}</h2>
            <p class="fd-pedido__plano">{{ pedido.plano_nome }}</p>
            <p class="fd-pedido__valor pn-num">
              {{ moeda(pedido.valor_centavos, locale) }}
            </p>
            <span class="pn-status" :class="`pn-status--${pedido.status}`">
              {{ $t(`pedido.status.${pedido.status}`) }}
            </span>
            <div class="fd-pedido__acoes">
              <q-btn
                flat
                no-caps
                dense
                color="primary"
                icon="receipt_long"
                :label="$t('painel.fs.verVendas')"
                to="/painel/vendas"
              />
              <q-btn
                flat
                no-caps
                dense
                color="primary"
                icon="open_in_new"
                :label="$t('painel.fs.abrirPedido')"
                :href="linkDoPedido(pedido.id, pedido.token)"
                target="_blank"
                rel="noopener"
              />
            </div>
          </section>

          <section class="pn-card">
            <h2 class="pn-card__title">{{ $t('painel.ficha.dadosEnvio') }}</h2>
            <q-btn
              flat
              no-caps
              dense
              color="primary"
              icon="person"
              class="fd-cliente-link"
              :label="$t('painel.cli.verCliente')"
              :to="linkDoCliente"
            />
            <dl class="fd-dados">
              <dt>{{ $t('painel.ficha.whatsapp') }}</dt>
              <dd>{{ ficha.whatsapp }}</dd>
              <dt>{{ $t('painel.ficha.idioma') }}</dt>
              <dd>{{ idiomaNome }}</dd>
              <template v-if="origemTexto">
                <dt>{{ $t('painel.ficha.origem') }}</dt>
                <dd>{{ origemTexto }}</dd>
              </template>
            </dl>
          </section>

          <q-btn
            flat
            no-caps
            color="negative"
            icon="delete_outline"
            :label="$t('painel.fs.apagar')"
            class="pn-btn fd-apagar"
            @click="apagar"
          />
        </aside>
      </div>
    </template>

    <q-dialog
      v-model="visor.aberto"
      maximized
      transition-show="fade"
      transition-hide="fade"
    >
      <div class="fd-visor" @click.self="visor.aberto = false">
        <div class="fd-visor__bar">
          <strong>{{ visor.atual?.label }}</strong>
          <q-btn
            flat
            round
            icon="close"
            color="white"
            :aria-label="$t('painel.comum.fechar')"
            @click="visor.aberto = false"
          />
        </div>
        <q-btn
          v-if="visor.lista.length > 1"
          class="fd-visor__nav fd-visor__nav--prev"
          flat
          round
          icon="chevron_left"
          color="white"
          size="lg"
          :aria-label="$t('painel.ficha.anterior')"
          @click="passarFoto(-1)"
        />
        <img
          v-if="visor.atual"
          class="fd-visor__img"
          :src="visor.atual.url"
          :alt="visor.atual.label"
        />
        <q-btn
          v-if="visor.lista.length > 1"
          class="fd-visor__nav fd-visor__nav--next"
          flat
          round
          icon="chevron_right"
          color="white"
          size="lg"
          :aria-label="$t('painel.ficha.proxima')"
          @click="passarFoto(1)"
        />
      </div>
    </q-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useQuasar, copyToClipboard } from 'quasar'
import { useI18n } from 'vue-i18n'
import BrandIcon from '@/components/ui/BrandIcon.vue'
import FotoSlot from '@/components/FotoSlot.vue'
import IndicacoesCard from '@/components/IndicacoesCard.vue'
import { CATEGORIAS_DO_FORM } from '@/data/catalogo.js'
import { chaveCliente } from '@/composables/useClientes.js'
import { supabase } from '@/config/supabase.js'
import { useAuthStore } from '@/stores/auth.js'
import { useFotos } from '@/composables/useFotos.js'
import { textoDaResposta, opcoesDe } from '@/composables/useFicha.js'
import GuiaFormulario from '@/components/conhecimento/GuiaFormulario.vue'
import {
  ebookDoFormulario,
  linkDoEbook,
  capituloDaEtapa
} from '@/data/conhecimento/index.js'
import {
  pastaDo,
  listarPasta,
  apagarDoBucket
} from '@/composables/useArquivos.js'
import { statusList, statusPorId } from '@/data/status.js'
import { locales } from '@/data/diagnostico.js'
import { formularioPorId, tr } from '@/data/formularios.js'
import { linkWhatsapp } from '@/utils/whatsapp.js'
import { linkDoPedido, moeda } from '@/config/site.js'

const $q = useQuasar()
const { t, locale } = useI18n()
const auth = useAuthStore()
const route = useRoute()
const router = useRouter()

const ficha = ref(null)
const pedido = ref(null)
const carregando = ref(true)
const notas = ref('')
const salvandoNotas = ref(false)
const visor = reactive({ aberto: false, lista: [], indice: 0, atual: null })

const form = computed(() => formularioPorId[ficha.value?.tipo] || null)
const nomeForm = computed(() =>
  form.value ? tr(form.value.nome, locale.value) : ficha.value?.tipo || ''
)

// As chaves das fotos vêm do formulário, que só se sabe depois de carregar:
// o useFotos é montado com todas as fotos possíveis dos formulários.
const todasAsFotos = [
  ...new Set(
    Object.values(formularioPorId).flatMap(f => (f.fotos || []).map(x => x.id))
  )
]
const fotos = useFotos(() => ficha.value, {
  painel: true,
  chaves: todasAsFotos
})

/**
 * Respostas na ordem das etapas do formulário atual. O texto gravado
 * (`resposta`, no idioma do cliente) tem prioridade: é o que ele leu. Se a
 * pergunta saiu do formulário depois, ela aparece num bloco à parte, com o
 * texto que foi gravado.
 */
const blocos = computed(() => {
  if (!ficha.value) return []
  const salvas = new Map((ficha.value.dados || []).map(d => [d.id, d]))
  const usadas = new Set()
  const idioma = ficha.value.idioma || 'pt-BR'
  const linha = (p, d) => {
    const cores =
      p?.tipo === 'cores' && Array.isArray(d?.valor)
        ? d.valor
            .map(id => opcoesDe(p).find(o => o.id === id))
            .filter(Boolean)
            .map(o => ({ id: o.id, cor: o.cor, nome: tr(o.t, locale.value) }))
        : []
    return {
      id: p?.id || d.id,
      pergunta: d?.pergunta || tr(p.t, locale.value),
      resposta:
        d?.resposta ||
        (d && p ? textoDaResposta(p, d.valor, idioma, t) : '') ||
        '',
      cores
    }
  }
  const lista = (form.value?.etapas || []).map((e, i) => ({
    id: `etapa-${i}`,
    titulo: tr(e.titulo, locale.value),
    capitulo: capituloDaEtapa(ficha.value.tipo, i),
    itens: e.perguntas.map(p => {
      usadas.add(p.id)
      return linha(p, salvas.get(p.id))
    })
  }))
  const sobras = [...salvas.values()].filter(d => !usadas.has(d.id))
  if (sobras.length) {
    lista.push({
      id: 'outras',
      titulo: t('painel.fs.outras'),
      itens: sobras.map(d => linha(null, d))
    })
  }
  return lista
})

/** E-book que explica este formulário (área de conhecimento). */
const guia = computed(() => ebookDoFormulario(ficha.value?.tipo))

const totalPerguntas = computed(() =>
  blocos.value.reduce((n, b) => n + b.itens.length, 0)
)
const respondidas = computed(() =>
  blocos.value.reduce((n, b) => n + b.itens.filter(i => i.resposta).length, 0)
)

const idiomaNome = computed(
  () =>
    locales.find(l => l.code === ficha.value?.idioma)?.name ||
    ficha.value?.idioma
)
const origemTexto = computed(() => {
  const o = ficha.value?.origem || {}
  return [o.utm_source, o.utm_medium, o.utm_campaign]
    .filter(Boolean)
    .join(' / ')
})

/** Página do cliente (todas as respostas, pedidos e avaliações dele). */
const linkDoCliente = computed(() => ({
  name: 'cliente',
  params: { chave: chaveCliente(ficha.value?.whatsapp) || '0' },
  query: auth.ehAdmin ? { b: ficha.value?.barbeiro_id } : {}
}))

/** Mensagem no idioma em que o cliente respondeu. */
const linkCliente = computed(() => {
  if (!ficha.value?.whatsapp) return ''
  const idioma = ficha.value.idioma || 'pt-BR'
  const params = {
    nome: ficha.value.nome.split(' ')[0],
    barbeiro: auth.perfil?.nome || '',
    servico: form.value ? tr(form.value.nome, idioma) : ''
  }
  return linkWhatsapp(
    ficha.value.whatsapp,
    t(
      params.barbeiro ? 'painel.fs.waClienteDe' : 'painel.fs.waCliente',
      params,
      { locale: idioma }
    )
  )
})

function dataHora(iso) {
  return new Date(iso).toLocaleString(locale.value, {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

function voltar() {
  if (window.history.state?.back?.startsWith('/painel')) router.back()
  else router.push('/painel/respostas')
}

const SELECT = '*, barbeiro:perfis(nome, slug)'

async function carregar() {
  carregando.value = true
  try {
    const { data, error } = await supabase
      .from('diagnosticos')
      .select(SELECT)
      .eq('id', route.params.id)
      .maybeSingle()
    if (error) throw error
    // O diagnóstico visagista tem a ficha própria.
    if (data?.tipo === 'visagismo') {
      router.replace({ name: 'diagnostico', params: { id: data.id } })
      return
    }
    ficha.value = data
    if (!data) return
    notas.value = data.notas || ''
    fotos.carregar(data.arquivos || {}).catch(() => {
      $q.notify({ type: 'warning', message: t('painel.ficha.erroFotos') })
    })
    if (data.pedido_id) {
      const { data: p } = await supabase
        .from('pedidos')
        .select('id, token, plano_nome, valor_centavos, status')
        .eq('id', data.pedido_id)
        .maybeSingle()
      pedido.value = p || null
    }
  } catch {
    ficha.value = null
  } finally {
    carregando.value = false
  }
}

async function atualizar(campos, mensagem) {
  const { data, error } = await supabase
    .from('diagnosticos')
    .update(campos)
    .eq('id', ficha.value.id)
    .select(SELECT)
    .single()
  if (error) {
    $q.notify({ type: 'negative', message: t('painel.comum.erroSalvar') })
    return false
  }
  ficha.value = data
  if (mensagem) $q.notify({ type: 'positive', message: mensagem })
  return true
}

function mudarStatus(id) {
  if (ficha.value.status === id) return
  atualizar(
    { status: id },
    t('painel.ficha.statusMudou', { status: t(statusPorId[id].key) })
  )
}

async function salvarNotas() {
  salvandoNotas.value = true
  await atualizar({ notas: notas.value }, t('painel.ficha.notasSalvas'))
  salvandoNotas.value = false
}

async function copiarRespostas() {
  const linhas = [`${nomeForm.value} — ${ficha.value.nome}`, '']
  for (const b of blocos.value) {
    linhas.push(b.titulo.toUpperCase())
    for (const i of b.itens) {
      if (!i.resposta) continue
      linhas.push(`• ${i.pergunta}`, `  ${i.resposta}`)
    }
    linhas.push('')
  }
  await copyToClipboard(linhas.join('\n').trim())
  $q.notify({ type: 'positive', message: t('painel.fs.copiado') })
}

async function subirFoto(chave, arquivo) {
  await fotos.enviarAngulo(chave, arquivo)
  if (fotos.angulos[chave].estado === 'erro') {
    $q.notify({ type: 'negative', message: t('painel.ficha.erroEnviarFoto') })
  }
}

function verFoto(chave) {
  const lista = (form.value?.fotos || [])
    .filter(f => fotos.angulos[f.id].url && fotos.angulos[f.id].estado === 'ok')
    .map(f => ({
      chave: f.id,
      label: tr(f.t, locale.value),
      url: fotos.angulos[f.id].url
    }))
  const indice = Math.max(
    0,
    lista.findIndex(f => f.chave === chave)
  )
  Object.assign(visor, { aberto: true, lista, indice, atual: lista[indice] })
}

function passarFoto(direcao) {
  const n = visor.lista.length
  visor.indice = (visor.indice + direcao + n) % n
  visor.atual = visor.lista[visor.indice]
}

function teclas(e) {
  if (!visor.aberto) return
  if (e.key === 'ArrowRight') passarFoto(1)
  if (e.key === 'ArrowLeft') passarFoto(-1)
}

function apagar() {
  $q.dialog({
    title: t('painel.fs.apagarTitulo'),
    message: t('painel.fs.apagarTexto', { nome: ficha.value.nome }),
    cancel: { flat: true, noCaps: true, label: t('painel.comum.cancelar') },
    ok: {
      color: 'negative',
      unelevated: true,
      noCaps: true,
      label: t('painel.comum.apagar')
    }
  }).onOk(async () => {
    try {
      const pasta = pastaDo(ficha.value.id, ficha.value.token)
      await apagarDoBucket(await listarPasta(pasta))
      const { error } = await supabase
        .from('diagnosticos')
        .delete()
        .eq('id', ficha.value.id)
      if (error) throw error
      $q.notify({ type: 'positive', message: t('painel.fs.apagado') })
      router.replace('/painel/respostas')
    } catch {
      $q.notify({ type: 'negative', message: t('painel.ficha.erroApagar') })
    }
  })
}

onMounted(() => {
  window.addEventListener('keydown', teclas)
  carregar()
})
onBeforeUnmount(() => window.removeEventListener('keydown', teclas))
</script>

<style scoped>
.fd-voltar {
  color: var(--mv-muted);
  margin-bottom: 0.75rem;
}
.fd-head {
  align-items: flex-start;
}
.fd-tipo {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.35rem 0.6rem;
  margin: 0 0 0.5rem;
  font-size: 0.85rem;
  color: var(--mv-muted);
}
.fd-acoes {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.fd-whats {
  background: #1f9d55;
  color: #fff;
}
.fd-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 320px;
  gap: 1rem;
  align-items: start;
}
.fd-main,
.fd-side {
  display: grid;
  gap: 1rem;
  min-width: 0;
}
.fd-main .pn-card + .pn-card,
.fd-side .pn-card + .pn-card {
  margin-top: 0;
}
.fd-side {
  position: sticky;
  top: 1rem;
}
@media (max-width: 1023px) {
  .fd-grid {
    grid-template-columns: minmax(0, 1fr);
  }
  .fd-side {
    position: static;
  }
}
.fd-sec-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 1rem;
}
.fd-cont {
  font-family: var(--font-heavy);
  font-weight: 700;
  color: var(--mv-faint);
  font-variant-numeric: tabular-nums;
}
.fd-cont--ok {
  color: var(--ok, #17703b);
}

.fd-bloco + .fd-bloco {
  margin-top: 1.5rem;
  padding-top: 1.25rem;
  border-top: 1px solid var(--mv-line);
}
.fd-bloco__cab {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.25rem 1rem;
  margin-bottom: 0.85rem;
}
.fd-bloco__guia {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-family: var(--font-heavy);
  font-weight: 700;
  font-size: 0.78rem;
  color: var(--mv-green-deep);
  text-decoration: none;
}
.fd-bloco__guia:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}
.fd-bloco__titulo {
  margin: 0;
  font-family: var(--font-heavy);
  font-size: 0.95rem;
  font-weight: 700;
  color: var(--mv-ink);
}
.fd-resp {
  display: grid;
  grid-template-columns: minmax(180px, 0.9fr) minmax(0, 1.3fr);
  gap: 0.7rem 1.5rem;
  margin: 0;
}
.fd-resp dt {
  font-size: 0.86rem;
  color: var(--mv-muted);
  line-height: 1.45;
}
.fd-resp dd {
  margin: 0;
  color: var(--mv-ink);
  line-height: 1.5;
  white-space: pre-line;
  word-break: break-word;
}
.fd-resp .fd-resp--vazia {
  color: var(--mv-faint);
  font-style: italic;
}
@media (max-width: 640px) {
  .fd-resp {
    grid-template-columns: minmax(0, 1fr);
    gap: 0.2rem;
  }
  .fd-resp dd {
    margin-bottom: 0.8rem;
  }
}
.fd-cores {
  display: inline-flex;
  gap: 4px;
  margin-right: 0.5rem;
  vertical-align: -3px;
}
.fd-cor {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.15);
}

.fd-dica {
  display: flex;
  gap: 0.5rem;
  align-items: flex-start;
  margin: -0.25rem 0 1rem;
  padding: 0.65rem 0.8rem;
  border-radius: 10px;
  background: var(--mv-surface);
  font-size: 0.85rem;
  color: var(--mv-muted);
}
.fd-fotos {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
  gap: 1rem 0.85rem;
}

.fd-status {
  display: grid;
  gap: 0.4rem;
}
.fd-status__op {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.6rem 0.75rem;
  border: 1px solid var(--mv-line);
  border-radius: 10px;
  background: var(--mv-bg);
  font-family: var(--font-heavy);
  font-weight: 600;
  font-size: 0.88rem;
  color: var(--mv-muted);
  cursor: pointer;
  text-align: left;
  transition:
    border-color 0.18s,
    background 0.18s;
}
.fd-status__op:hover {
  border-color: var(--mv-line-strong);
}
.fd-status__op--on {
  border-color: var(--mv-hl);
  background: var(--mv-accent-tint);
  color: var(--mv-ink);
}
.fd-status__op--on .q-icon {
  color: var(--mv-hl);
}

.fd-pedido__plano {
  margin: 0;
  font-weight: 600;
  color: var(--mv-ink);
}
.fd-pedido__valor {
  margin: 0.15rem 0 0.6rem;
  font-size: 1.6rem;
}
.fd-pedido__acoes {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 0.75rem;
  margin-top: 0.75rem;
}

.fd-cliente-link {
  margin: -0.5rem 0 0.75rem -0.35rem;
}
.fd-dados {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.45rem 1rem;
  margin: 0;
  font-size: 0.9rem;
}
.fd-dados dt {
  color: var(--mv-faint);
}
.fd-dados dd {
  margin: 0;
  color: var(--mv-ink);
  word-break: break-word;
}
.fd-apagar {
  justify-self: start;
}

.fd-visor {
  position: relative;
  display: grid;
  place-items: center;
  width: 100vw;
  height: 100vh;
  background: rgba(5, 5, 6, 0.96);
}
.fd-visor__bar {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.5rem 0.75rem 0.5rem 1.25rem;
  color: #fff;
  font-family: var(--font-heavy);
  z-index: 1;
}
.fd-visor__img {
  max-width: calc(100vw - 2rem);
  max-height: calc(100vh - 7rem);
  object-fit: contain;
  border-radius: 8px;
}
.fd-visor__nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(255, 255, 255, 0.08);
}
.fd-visor__nav--prev {
  left: 0.75rem;
}
.fd-visor__nav--next {
  right: 0.75rem;
}
</style>
