<template>
  <div class="pn-page fs">
    <header class="pn-head">
      <div>
        <h1 class="pn-title">{{ $t('painel.forms.titulo') }}</h1>
        <p class="pn-sub">{{ $t('painel.forms.sub') }}</p>
      </div>
    </header>

    <div class="pn-entra fs__col">
      <!-- ============ Endereço e chave geral ============ -->
      <section class="pn-card fs__end">
        <div class="fs__end-top">
          <div>
            <h2 class="pn-card__title">{{ $t('painel.forms.endereco') }}</h2>
            <p class="pn-sub fs__mini">{{ $t('painel.forms.enderecoSub') }}</p>
          </div>
          <label
            class="fs__chave"
            :class="{ 'fs__chave--off': !campos.form_ativo }"
          >
            <q-toggle v-model="campos.form_ativo" color="positive" dense />
            <span>
              <strong>{{
                campos.form_ativo
                  ? $t('painel.forms.recebendo')
                  : $t('painel.forms.pausado')
              }}</strong>
              <em>{{
                campos.form_ativo
                  ? $t('painel.forms.chaveSubOn')
                  : $t('painel.forms.chaveSub')
              }}</em>
            </span>
          </label>
        </div>
        <q-input
          v-model="campos.slug"
          outlined
          :label="$t('painel.form.endereco')"
          :prefix="prefixo"
          :hint="$t('painel.form.enderecoDica')"
          maxlength="40"
          :rules="[validarSlug]"
          @update:model-value="v => (campos.slug = normalizarSlug(v))"
        >
          <template v-if="!campos.slug && sugestao" #after>
            <q-btn
              flat
              dense
              no-caps
              color="primary"
              :label="$t('painel.form.usar', { sugestao })"
              @click="campos.slug = sugestao"
            />
          </template>
        </q-input>
        <p
          v-if="auth.perfil.slug && campos.slug !== auth.perfil.slug"
          class="fs__aviso"
        >
          <q-icon name="warning_amber" size="16px" />
          {{ $t('painel.form.avisoTroca') }}
        </p>
      </section>

      <!-- ============ Os formulários ============ -->
      <section class="pn-card fs__lista-card">
        <div class="pn-card__head">
          <h2 class="pn-card__title">
            {{
              $t('painel.forms.seus', {
                n: abertos,
                total: todosFormularios.length
              })
            }}
          </h2>
          <span class="fs__legenda">
            <q-icon name="info_outline" size="16px" />
            {{ $t('painel.forms.legenda') }}
          </span>
        </div>

        <ul class="fs__lista">
          <li
            v-for="f in linhas"
            :key="f.id"
            class="fs__item"
            :class="{ 'fs__item--off': !f.aberto }"
          >
            <span class="fs__ic"><q-icon :name="f.icon" size="22px" /></span>

            <div class="fs__info">
              <div class="fs__nome">
                <strong>{{ tr(f.nome, locale) }}</strong>
                <span
                  class="fs__estado"
                  :class="f.aberto ? 'fs__estado--on' : 'fs__estado--off'"
                >
                  <q-icon :name="f.aberto ? 'lock_open' : 'lock'" size="13px" />
                  {{
                    f.aberto
                      ? $t('painel.forms.linkAberto')
                      : f.emPlanos.length
                        ? $t('painel.forms.soPlano')
                        : $t('painel.forms.fechado')
                  }}
                </span>
              </div>
              <p class="fs__resumo">{{ tr(f.resumo, locale) }}</p>
              <p class="fs__meta">
                <span>
                  <strong>{{ contagem[f.id]?.total ?? 0 }}</strong>
                  {{ $t('painel.forms.respostas', contagem[f.id]?.total ?? 0) }}
                </span>
                <span>
                  <strong>{{ contagem[f.id]?.mes ?? 0 }}</strong>
                  {{ $t('painel.forms.ultimos30') }}
                </span>
                <span v-if="f.etapas">
                  {{
                    $t('painel.forms.perguntasN', { n: perguntasDe(f).length })
                  }}
                  · {{ $t('painel.forms.minN', { n: f.minutos }) }}
                </span>
                <span v-if="f.emPlanos.length" class="fs__planos">
                  <q-icon name="sell" size="14px" />
                  {{ f.emPlanos.join(', ') }}
                </span>
                <router-link
                  v-if="ebookDoFormulario(f.id)"
                  :to="linkDoEbook(ebookDoFormulario(f.id))"
                  class="fs__guia"
                  :title="$t('painel.con.lerGuia')"
                >
                  <q-icon name="menu_book" size="14px" />
                  {{ $t('painel.con.lerGuia') }}
                </router-link>
              </p>
            </div>

            <div class="fs__acoes">
              <q-toggle
                v-if="f.id !== 'visagismo'"
                :model-value="campos.formularios.includes(f.id)"
                color="positive"
                :aria-label="
                  $t('painel.forms.abrirLink', { nome: tr(f.nome, locale) })
                "
                @update:model-value="v => alternar(f.id, v)"
              />
              <q-btn
                flat
                round
                dense
                icon="content_copy"
                :disable="!auth.perfil.slug"
                :aria-label="$t('painel.comum.copiar')"
                @click="copiar(f.id)"
              >
                <q-tooltip>{{ $t('painel.forms.copiarLink') }}</q-tooltip>
              </q-btn>
              <q-btn
                flat
                round
                dense
                icon="open_in_new"
                :disable="!auth.perfil.slug"
                :href="
                  auth.perfil.slug
                    ? linkDaFicha(auth.perfil.slug, f.id)
                    : undefined
                "
                target="_blank"
                rel="noopener"
                :aria-label="$t('painel.comum.abrir')"
              >
                <q-tooltip>{{ $t('painel.forms.abrir') }}</q-tooltip>
              </q-btn>
              <q-btn
                flat
                round
                dense
                :disable="!auth.perfil.slug"
                :href="auth.perfil.slug ? zap(f) : undefined"
                target="_blank"
                rel="noopener"
                :aria-label="$t('painel.form.mandar')"
              >
                <BrandIcon name="whatsapp" size="18px" />
                <q-tooltip>{{ $t('painel.forms.mandarZap') }}</q-tooltip>
              </q-btn>
              <q-btn
                flat
                round
                dense
                icon="list_alt"
                :to="{ path: '/painel/respostas', query: { tipo: f.id } }"
                :aria-label="$t('painel.forms.verRespostas')"
              >
                <q-tooltip>{{ $t('painel.forms.verRespostas') }}</q-tooltip>
              </q-btn>
            </div>

            <!-- O diagnóstico tem configuração própria. -->
            <div v-if="f.id === 'visagismo'" class="fs__extra">
              <button
                type="button"
                class="fs__expandir"
                :aria-expanded="diagAberto"
                @click="diagAberto = !diagAberto"
              >
                <q-icon
                  :name="diagAberto ? 'expand_less' : 'tune'"
                  size="18px"
                />
                {{ $t('painel.forms.configDiag') }}
              </button>
              <div v-show="diagAberto" class="fs__extra-in">
                <q-input
                  v-model="campos.mensagem"
                  outlined
                  type="textarea"
                  autogrow
                  :label="$t('painel.form.recado')"
                  :hint="$t('painel.form.recadoDica')"
                  maxlength="600"
                  counter
                  input-style="min-height: 70px"
                />
                <p class="fs__extra-t">{{ $t('painel.form.formatos') }}</p>
                <div class="fs__formatos">
                  <label
                    v-for="op in diagAtendimento"
                    :key="op.id"
                    class="fs__formato"
                    :class="{
                      'fs__formato--on': campos.atendimentos.includes(op.id)
                    }"
                  >
                    <q-checkbox
                      v-model="campos.atendimentos"
                      :val="op.id"
                      color="primary"
                      dense
                    />
                    <q-icon :name="op.icon" size="18px" />
                    <span>{{ $t(op.nameKey) }}</span>
                  </label>
                </div>
              </div>
            </div>
          </li>
        </ul>
      </section>

      <!-- ============ Avaliação ============ -->
      <section class="pn-card fs__aval">
        <span class="fs__ic"><q-icon name="star_rate" size="22px" /></span>
        <div class="fs__info">
          <strong>{{ $t('painel.forms.avalTitulo') }}</strong>
          <p class="fs__resumo">{{ $t('painel.forms.avalTexto') }}</p>
        </div>
        <q-btn
          outline
          no-caps
          color="primary"
          class="pn-btn"
          to="/painel/avaliacoes"
          :label="$t('painel.forms.avalIr')"
        />
      </section>
    </div>

    <transition name="fs-barra">
      <div
        v-if="mudou"
        class="fs__salvar"
        role="region"
        :aria-label="$t('painel.forms.naoSalvo')"
      >
        <span>{{ $t('painel.forms.naoSalvo') }}</span>
        <q-btn
          flat
          no-caps
          :label="$t('painel.forms.descartar')"
          @click="descartar"
        />
        <q-btn
          unelevated
          no-caps
          class="mv-cta fs__salvar-btn"
          :loading="salvando"
          @click="salvar"
        >
          <span>{{ $t('painel.form.salvar') }}</span>
        </q-btn>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { reactive, ref, computed, onMounted } from 'vue'
import { useQuasar, copyToClipboard } from 'quasar'
import { useI18n } from 'vue-i18n'
import { onBeforeRouteLeave } from 'vue-router'
import BrandIcon from '@/components/ui/BrandIcon.vue'
import { supabase } from '@/config/supabase.js'
import { useAuthStore } from '@/stores/auth.js'
import { diagAtendimento } from '@/data/diagnostico.js'
import { todosFormularios, perguntasDe, tr } from '@/data/formularios.js'
import { SITE_URL, linkDaFicha } from '@/config/site.js'
import { mensagemDeErro } from '@/utils/erros.js'
import { ebookDoFormulario, linkDoEbook } from '@/data/conhecimento/index.js'

const $q = useQuasar()
const { t, locale } = useI18n()
const auth = useAuthStore()

const RESERVADOS = [
  'painel',
  'entrar',
  'cadastro',
  'recuperar-senha',
  'redefinir-senha',
  'diagnostico',
  'avaliacao',
  'pedido',
  'admin',
  'api',
  'img',
  'assets',
  'icons',
  'metodo-vic',
  'termos',
  'privacidade',
  'ajuda'
]
const EDITAVEIS = [
  'slug',
  'form_ativo',
  'formularios',
  'mensagem',
  'atendimentos'
]

function copiaDoPerfil() {
  const p = auth.perfil
  return {
    slug: p.slug || '',
    form_ativo: p.form_ativo,
    formularios: [...(p.formularios || [])],
    mensagem: p.mensagem || '',
    atendimentos: [...(p.atendimentos || [])]
  }
}

const campos = reactive(copiaDoPerfil())
const salvando = ref(false)
const diagAberto = ref(false)
const planos = ref([])
const contagem = ref({})

const prefixo = `${SITE_URL.replace(/^https?:\/\//, '')}/`

const mudou = computed(() => {
  const original = copiaDoPerfil()
  return EDITAVEIS.some(
    k => JSON.stringify(campos[k]) !== JSON.stringify(original[k])
  )
})

const linhas = computed(() =>
  todosFormularios.map(f => ({
    ...f,
    aberto:
      campos.form_ativo &&
      (f.id === 'visagismo' || campos.formularios.includes(f.id)),
    emPlanos: planos.value
      .filter(p => p.ativo && p.formularios.includes(f.id))
      .map(p => p.nome)
  }))
)
const abertos = computed(() => linhas.value.filter(l => l.aberto).length)

function alternar(id, ligado) {
  const set = new Set(campos.formularios)
  if (ligado) set.add(id)
  else set.delete(id)
  // Mantém a ordem da lista.
  campos.formularios = todosFormularios.map(f => f.id).filter(x => set.has(x))
}

function normalizarSlug(texto) {
  return String(texto || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/-{2,}/g, '-')
    .replace(/^-/, '')
    .slice(0, 40)
}

const sugestao = computed(() =>
  normalizarSlug(auth.perfil.nome).replace(/-$/, '').slice(0, 40)
)

function validarSlug(v) {
  if (!v) return true
  if (RESERVADOS.includes(v)) return t('painel.forms.slugReservado')
  return (
    /^[a-z0-9][a-z0-9-]{1,38}[a-z0-9]$/.test(v) || t('painel.form.slugInvalido')
  )
}

function zap(f) {
  const link = linkDaFicha(auth.perfil.slug, f.id)
  return `https://wa.me/?text=${encodeURIComponent(
    t('painel.forms.msgZap', { nome: tr(f.nome, locale.value), link })
  )}`
}

async function copiar(id) {
  await copyToClipboard(linkDaFicha(auth.perfil.slug, id))
  const fechado = !linhas.value.find(l => l.id === id)?.aberto
  $q.notify({
    type: fechado ? 'warning' : 'positive',
    message: fechado
      ? t('painel.forms.copiadoFechado')
      : t('painel.form.linkCopiado')
  })
}

function descartar() {
  Object.assign(campos, copiaDoPerfil())
}

async function salvar() {
  if (validarSlug(campos.slug) !== true) {
    $q.notify({ type: 'warning', message: t('painel.form.confiraLink') })
    return
  }
  salvando.value = true
  try {
    await auth.atualizarPerfil({
      ...campos,
      slug: campos.slug || null,
      mensagem: campos.mensagem.trim()
    })
    Object.assign(campos, copiaDoPerfil())
    $q.notify({ type: 'positive', message: t('painel.form.salvo') })
  } catch (e) {
    const msg = String(e?.message || '')
    $q.notify({
      type: 'negative',
      message: msg.includes('perfis_slug_reservado')
        ? t('painel.forms.slugReservado')
        : msg.includes('pagina_incompleta')
          ? t('painel.forms.paginaNoAr')
          : mensagemDeErro(t, e, 'painel.comum.erroSalvar')
    })
  } finally {
    salvando.value = false
  }
}

onBeforeRouteLeave(() => {
  if (!mudou.value) return true
  return new Promise(resolve => {
    $q.dialog({
      title: t('painel.forms.sairTitulo'),
      message: t('painel.forms.sairTexto'),
      cancel: { label: t('painel.comum.cancelar'), flat: true, noCaps: true },
      ok: {
        label: t('painel.forms.sairSem'),
        color: 'negative',
        noCaps: true,
        unelevated: true
      },
      persistent: true
    })
      .onOk(() => resolve(true))
      .onCancel(() => resolve(false))
  })
})

onMounted(async () => {
  const [pl, rs] = await Promise.all([
    supabase
      .from('planos')
      .select('nome, ativo, formularios')
      .eq('barbeiro_id', auth.perfil.id)
      .order('ordem'),
    supabase
      .from('diagnosticos')
      .select('tipo, criado_em')
      .eq('barbeiro_id', auth.perfil.id)
      .limit(10000)
  ])
  planos.value = pl.data || []
  const limite = Date.now() - 30 * 864e5
  const c = {}
  for (const r of rs.data || []) {
    c[r.tipo] ??= { total: 0, mes: 0 }
    c[r.tipo].total += 1
    if (new Date(r.criado_em).getTime() >= limite) c[r.tipo].mes += 1
  }
  contagem.value = c
})
</script>

<style scoped>
.fs {
  max-width: 1040px;
  padding-bottom: 7rem;
}
.fs__col {
  display: grid;
  gap: 1rem;
}
.fs__col > .pn-card + .pn-card {
  margin-top: 0;
}
.fs__mini {
  margin-top: -0.6rem;
  margin-bottom: 1rem;
}
.fs__end-top {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 1rem;
  align-items: flex-start;
}
.fs__chave {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.7rem 1rem;
  border-radius: 14px;
  background: var(--ok-tint);
  cursor: pointer;
}
.fs__chave--off {
  background: var(--warn-tint);
}
.fs__chave span {
  display: grid;
}
.fs__chave strong {
  font-family: var(--font-heavy);
  font-size: 0.9rem;
}
.fs__chave em {
  font-style: normal;
  font-size: 0.78rem;
  color: var(--mv-muted);
}
.fs__aviso {
  display: flex;
  gap: 0.4rem;
  align-items: flex-start;
  margin: 0.4rem 0 0;
  font-size: 0.84rem;
  color: var(--warn);
}
.fs__legenda {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.8rem;
  color: var(--mv-muted);
}
.fs__lista {
  margin: 0;
  padding: 0;
  list-style: none;
}
.fs__item {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  gap: 0.5rem 1rem;
  align-items: start;
  padding: 1.1rem 0;
  border-top: 1px solid var(--mv-line);
}
.fs__item:first-child {
  border-top: 0;
  padding-top: 0.25rem;
}
.fs__ic {
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border-radius: 14px;
  background: var(--mv-ink);
  color: #fff;
  transition: background 0.2s;
}
.fs__item--off .fs__ic {
  background: var(--mv-surface-2);
  color: var(--mv-muted);
}
.fs__nome {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem 0.6rem;
}
.fs__nome strong {
  font-family: var(--font-heavy);
  font-weight: 750;
  font-size: 1.02rem;
}
.fs__estado {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  padding: 0.15rem 0.5rem;
  border-radius: 999px;
  font-family: var(--font-heavy);
  font-weight: 700;
  font-size: 0.7rem;
}
.fs__estado--on {
  background: var(--ok-tint);
  color: var(--ok);
}
.fs__estado--off {
  background: var(--mv-surface-2);
  color: var(--mv-muted);
}
.fs__resumo {
  margin: 0.3rem 0 0;
  font-size: 0.88rem;
  line-height: 1.5;
  color: var(--mv-muted);
  max-width: 64ch;
}
.fs__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem 1.1rem;
  margin: 0.55rem 0 0;
  font-size: 0.8rem;
  color: var(--mv-muted);
}
.fs__meta strong {
  font-family: var(--font-heavy);
  color: var(--mv-ink);
  font-variant-numeric: tabular-nums;
}
.fs__planos {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  color: var(--mv-green-deep);
}
.fs__guia {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  font-family: var(--font-heavy);
  font-weight: 700;
  color: var(--mv-ink);
  text-decoration: underline;
  text-decoration-color: var(--mv-line-strong);
  text-underline-offset: 3px;
}
.fs__guia:hover {
  text-decoration-color: currentColor;
}
.fs__acoes {
  display: flex;
  align-items: center;
  gap: 0.15rem;
  color: var(--mv-muted);
}
.fs__extra {
  grid-column: 2 / -1;
}
.fs__expandir {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.35rem 0.7rem;
  border: 1px solid var(--mv-line-strong);
  border-radius: 999px;
  background: #fff;
  font-family: var(--font-heavy);
  font-weight: 700;
  font-size: 0.8rem;
  color: var(--mv-ink);
  cursor: pointer;
}
.fs__expandir:hover {
  border-color: var(--mv-ink);
}
.fs__extra-in {
  display: grid;
  gap: 0.75rem;
  margin-top: 0.9rem;
  padding: 1rem;
  border-radius: 14px;
  background: var(--mv-surface);
}
.fs__extra-t {
  margin: 0.25rem 0 0;
  font-family: var(--font-heavy);
  font-weight: 700;
  font-size: 0.88rem;
}
.fs__formatos {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.fs__formato {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.45rem 0.8rem 0.45rem 0.5rem;
  border: 1px solid var(--mv-line-strong);
  border-radius: 999px;
  background: #fff;
  font-size: 0.85rem;
  cursor: pointer;
}
.fs__formato--on {
  border-color: var(--mv-ink);
}
.fs__aval {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  gap: 1rem;
  align-items: center;
}
.fs__aval .fs__ic {
  background: var(--mv-accent-tint);
  color: var(--mv-green-deep);
}
.fs__aval strong {
  font-family: var(--font-heavy);
  font-size: 1rem;
}
.fs__salvar {
  position: fixed;
  left: 50%;
  bottom: 1.25rem;
  z-index: var(--z-sticky);
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.6rem 0.6rem 0.6rem 1.25rem;
  border-radius: 999px;
  background: #0b0b0c;
  color: #fff;
  box-shadow: 0 20px 50px -15px rgba(0, 0, 0, 0.5);
  transform: translateX(-50%);
  font-weight: 600;
  font-size: 0.9rem;
  white-space: nowrap;
}
@media (min-width: 1024px) {
  .fs__salvar {
    left: calc(50% + 132px);
  }
}
.fs__salvar .q-btn--flat {
  color: rgba(255, 255, 255, 0.75);
}
.fs__salvar-btn {
  padding: 0.55rem 1.3rem;
  font-size: 0.85rem;
}
.fs-barra-enter-active,
.fs-barra-leave-active {
  transition:
    transform 0.35s var(--ease-out),
    opacity 0.35s var(--ease-out);
}
.fs-barra-enter-from,
.fs-barra-leave-to {
  opacity: 0;
  transform: translate(-50%, 20px);
}
@media (max-width: 640px) {
  .fs__item {
    grid-template-columns: auto minmax(0, 1fr);
  }
  .fs__acoes {
    grid-column: 1 / -1;
    justify-content: flex-end;
    border-top: 1px dashed var(--mv-line);
    padding-top: 0.4rem;
  }
  .fs__extra {
    grid-column: 1 / -1;
  }
  .fs__aval {
    grid-template-columns: auto 1fr;
  }
  .fs__aval .q-btn {
    grid-column: 1 / -1;
  }
  .fs__salvar {
    left: 1rem;
    right: 1rem;
    transform: none;
    justify-content: flex-end;
  }
  .fs__salvar > span {
    margin-right: auto;
  }
  .fs-barra-enter-from,
  .fs-barra-leave-to {
    transform: translateY(20px);
  }
}
@media (prefers-reduced-motion: reduce) {
  .fs-barra-enter-active,
  .fs-barra-leave-active {
    transition: opacity 0.2s;
  }
}
</style>
