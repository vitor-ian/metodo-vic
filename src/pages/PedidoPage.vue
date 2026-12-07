<template>
  <main class="pd" :style="estiloCor">
    <header class="pd__bar">
      <div class="pd__bar-in">
        <img
          src="/img/logo-curso-metodo-vic.png"
          :alt="$t('logoAlt')"
          class="pd__logo"
          width="240"
          height="58"
        />
        <LanguageSwitcher class="pd__lang" />
      </div>
    </header>

    <div class="pd__wrap">
      <div v-if="estado === 'carregando'" class="pd__centro">
        <q-spinner size="34px" class="pd__spin" />
      </div>

      <section v-else-if="estado === 'erro'" class="pd__centro">
        <h1 class="mv-display mv-h2">{{ $t('pedido.erroTitulo') }}</h1>
        <p class="mv-body">{{ $t('pedido.erroTexto') }}</p>
      </section>

      <template v-else>
        <section class="pd__topo">
          <p
            class="pd__status"
            :class="`pd__status--${pedido.status}`"
            role="status"
          >
            <q-icon
              :name="pedido.status === 'pago' ? 'check_circle' : 'cancel'"
              size="18px"
            />
            {{ $t(`pedido.status.${pedido.status}`) }}
          </p>
          <h1 class="mv-display mv-h1 pd__titulo">
            {{
              faltam
                ? $t('pedido.titulo', { nome: primeiroNome })
                : $t('pedido.tituloFim', { nome: primeiroNome })
            }}
          </h1>
          <p class="mv-lead">
            {{
              faltam
                ? $t(
                    'pedido.lead',
                    { n: faltam, barbeiro: pedido.barbeiro.nome },
                    faltam
                  )
                : $t('pedido.leadFim', { barbeiro: pedido.barbeiro.nome })
            }}
          </p>
        </section>

        <div class="pd__grade">
          <!-- Formulários do plano: o próximo a responder em destaque. -->
          <section class="pd__forms" :aria-label="$t('pedido.formsAria')">
            <div class="pd__prog">
              <span>{{
                $t('pedido.progresso', {
                  n: respondidos,
                  total: pedido.formularios.length
                })
              }}</span>
              <span class="pd__prog-barra" aria-hidden="true">
                <span
                  :style="{
                    transform: `scaleX(${respondidos / (pedido.formularios.length || 1)})`
                  }"
                />
              </span>
            </div>

            <ol class="pd__lista">
              <li
                v-for="f in formularios"
                :key="f.tipo"
                class="pd__form"
                :class="{
                  'pd__form--ok': f.respondido_em,
                  'pd__form--prox': f.tipo === proximo?.tipo
                }"
              >
                <span class="pd__form-ic">
                  <q-icon
                    :name="f.respondido_em ? 'check' : f.def.icon"
                    size="22px"
                  />
                </span>
                <span class="pd__form-txt">
                  <strong>{{ tr(f.def.nome, locale) }}</strong>
                  <em v-if="f.respondido_em">{{
                    $t('pedido.respondidoEm', { data: data(f.respondido_em) })
                  }}</em>
                  <em v-else>{{
                    $t('pedido.minutos', { n: f.def.minutos })
                  }}</em>
                </span>
                <q-btn
                  v-if="!f.respondido_em && pedido.status === 'pago'"
                  unelevated
                  no-caps
                  :class="
                    f.tipo === proximo?.tipo
                      ? 'mv-cta pd__ir'
                      : 'pd__ir pd__ir--sec'
                  "
                  :href="link(f.tipo)"
                >
                  <span>{{ $t('pedido.responder') }}</span>
                  <q-icon name="arrow_forward" size="18px" />
                </q-btn>
                <span v-else-if="f.respondido_em" class="pd__feito">{{
                  $t('pedido.feito')
                }}</span>
              </li>
            </ol>
          </section>

          <!-- Recibo -->
          <aside class="pd__recibo">
            <h2>{{ $t('pedido.recibo') }}</h2>
            <dl>
              <div>
                <dt>{{ $t('pedido.plano') }}</dt>
                <dd>{{ pedido.plano }}</dd>
              </div>
              <div>
                <dt>{{ $t('pedido.valor') }}</dt>
                <dd>{{ moeda(pedido.valor_centavos, locale) }}</dd>
              </div>
              <div>
                <dt>{{ $t('pedido.pagamento') }}</dt>
                <dd>
                  {{
                    pedido.metodo === 'pix'
                      ? 'Pix'
                      : $t('pedido.cartao', {
                          final: pedido.cartao_final,
                          n: pedido.parcelas
                        })
                  }}
                </dd>
              </div>
              <div>
                <dt>{{ $t('pedido.data') }}</dt>
                <dd>{{ data(pedido.criado_em) }}</dd>
              </div>
              <div>
                <dt>{{ $t('pedido.numero') }}</dt>
                <dd class="pd__num">{{
                  pedido.id.slice(0, 8).toUpperCase()
                }}</dd>
              </div>
            </dl>
            <p v-if="pedido.simulado" class="pd__demo">
              <q-icon name="science" size="16px" />
              {{ $t('vitrine.ck.demo') }}
            </p>
            <div class="pd__contato">
              <q-btn
                v-if="zap"
                outline
                no-caps
                class="pd__zap"
                :href="zap"
                target="_blank"
                rel="noopener"
              >
                <BrandIcon name="whatsapp" size="18px" />
                <span>{{
                  $t('pedido.falar', { nome: pedido.barbeiro.nome })
                }}</span>
              </q-btn>
              <q-btn
                flat
                no-caps
                icon="bookmark_add"
                class="pd__guardar"
                :label="$t('pedido.guardar')"
                @click="copiarLink"
              />
            </div>
          </aside>
        </div>
      </template>
    </div>
  </main>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useQuasar, copyToClipboard } from 'quasar'
import LanguageSwitcher from '@/components/LanguageSwitcher.vue'
import BrandIcon from '@/components/ui/BrandIcon.vue'
import { supabase } from '@/config/supabase.js'
import { moeda, linkDaFicha } from '@/config/site.js'
import { formularioPorId, tr } from '@/data/formularios.js'
import { estiloDaCor } from '@/composables/usePagina.js'
import { linkWhatsapp } from '@/utils/whatsapp.js'

const { t, locale } = useI18n()
const $q = useQuasar()
const route = useRoute()
const id = String(route.params.id || '')
const token = String(route.query.t || '')

const estado = ref('carregando')
const pedido = ref(null)

const estiloCor = computed(() => estiloDaCor(pedido.value?.cor))
const formularios = computed(() =>
  (pedido.value?.formularios || [])
    .map(f => ({ ...f, def: formularioPorId[f.tipo] }))
    .filter(f => f.def)
)
const respondidos = computed(
  () => formularios.value.filter(f => f.respondido_em).length
)
const faltam = computed(() => formularios.value.length - respondidos.value)
const proximo = computed(() => formularios.value.find(f => !f.respondido_em))
const primeiroNome = computed(
  () => String(pedido.value?.nome || '').split(/\s+/)[0]
)
const zap = computed(() =>
  pedido.value?.barbeiro?.whatsapp
    ? linkWhatsapp(
        pedido.value.barbeiro.whatsapp,
        t('pedido.zapTexto', {
          plano: pedido.value.plano,
          numero: pedido.value.id.slice(0, 8).toUpperCase()
        })
      )
    : ''
)

function link(tipo) {
  return linkDaFicha(pedido.value.barbeiro.slug, tipo, { id, token })
}

function data(iso) {
  return new Date(iso).toLocaleDateString(locale.value, {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  })
}

async function copiarLink() {
  await copyToClipboard(window.location.href)
  $q.notify({ type: 'positive', message: t('pedido.linkCopiado') })
}

watch(locale, () => (document.title = t('pedido.metaTitulo')), {
  immediate: true
})

onMounted(async () => {
  if (!token) {
    estado.value = 'erro'
    return
  }
  const { data: res, error } = await supabase.rpc('pedido_publico', {
    p_id: id,
    p_token: token
  })
  if (error || !res) {
    estado.value = 'erro'
    return
  }
  pedido.value = res
  estado.value = 'pronto'
})
</script>

<style scoped>
.pd {
  display: block;
  min-height: 100vh;
  background: #f3f2f2;
  padding-bottom: 4rem;
}
.pd__bar {
  background: #0b0b0c;
}
.pd__bar-in {
  display: flex;
  align-items: center;
  max-width: 1080px;
  margin-inline: auto;
  padding: 0.85rem clamp(1.25rem, 5vw, 2.5rem);
}
.pd__logo {
  height: 32px;
  width: auto;
}
.pd__lang {
  margin-left: auto;
}
.pd__wrap {
  max-width: 1080px;
  margin-inline: auto;
  padding: clamp(2rem, 6vw, 4rem) clamp(1.25rem, 5vw, 2.5rem) 0;
}
.pd__centro {
  display: grid;
  justify-items: center;
  gap: 1rem;
  padding-top: 12vh;
  text-align: center;
}
.pd__spin {
  color: var(--mv-hl);
}
.pd__status {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  margin: 0 0 1.25rem;
  padding: 0.35rem 0.8rem 0.35rem 0.6rem;
  border-radius: 999px;
  font-family: var(--font-heavy);
  font-weight: 750;
  font-size: 0.82rem;
}
.pd__status--pago {
  background: var(--ok-tint);
  color: var(--ok);
}
.pd__status--cancelado,
.pd__status--reembolsado {
  background: var(--bad-tint);
  color: var(--bad);
}
.pd__titulo {
  margin: 0 0 1rem;
  max-width: 14ch;
}
.pd__topo .mv-lead {
  margin: 0;
}
.pd__grade {
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: 1.5rem;
  align-items: start;
  margin-top: clamp(2rem, 5vw, 3rem);
}
.pd__forms,
.pd__recibo {
  border-radius: 20px;
  background: #fff;
  padding: clamp(1.25rem, 3vw, 1.75rem);
  box-shadow: var(--pn-shadow);
}
.pd__prog {
  display: grid;
  gap: 0.6rem;
  margin-bottom: 1rem;
  font-family: var(--font-heavy);
  font-weight: 700;
  font-size: 0.88rem;
  color: var(--mv-muted);
}
.pd__prog-barra {
  display: block;
  height: 6px;
  border-radius: 999px;
  background: var(--mv-surface-2);
  overflow: hidden;
}
.pd__prog-barra span {
  display: block;
  height: 100%;
  background: var(--mv-green);
  transform-origin: left;
  transition: transform 0.8s var(--ease-out);
}
.pd__lista {
  margin: 0;
  padding: 0;
  list-style: none;
}
.pd__form {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 0;
  border-top: 1px solid var(--mv-line);
}
.pd__form-ic {
  flex-shrink: 0;
  display: grid;
  place-items: center;
  width: 46px;
  height: 46px;
  border-radius: 14px;
  background: var(--mv-surface-2);
  color: var(--mv-ink);
}
.pd__form--prox .pd__form-ic {
  background: var(--mv-ink);
  color: #fff;
}
.pd__form--ok .pd__form-ic {
  background: var(--ok-tint);
  color: var(--ok);
}
.pd__form-txt {
  flex: 1;
  min-width: 0;
  display: grid;
  gap: 0.15rem;
}
.pd__form-txt strong {
  font-family: var(--font-heavy);
  font-weight: 750;
  font-size: 1rem;
}
.pd__form-txt em {
  font-style: normal;
  font-size: 0.84rem;
  color: var(--mv-muted);
}
.pd__ir {
  flex-shrink: 0;
  padding: 0.6rem 1.1rem;
  font-size: 0.88rem;
}
.pd__ir :deep(.q-btn__content) {
  gap: 0.4rem;
}
.pd__ir--sec {
  background: var(--mv-surface-2);
  color: var(--mv-ink);
  font-family: var(--font-heavy);
  font-weight: 750;
  border-radius: 999px;
}
.pd__feito {
  font-family: var(--font-heavy);
  font-weight: 700;
  font-size: 0.82rem;
  color: var(--ok);
}
.pd__recibo h2 {
  margin: 0 0 1rem;
  font-family: var(--font-display);
  font-weight: 400;
  font-size: 1.6rem;
  text-transform: uppercase;
}
.pd__recibo dl {
  margin: 0;
  display: grid;
}
.pd__recibo dl div {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  padding: 0.7rem 0;
  border-top: 1px dashed var(--mv-line-strong);
  font-size: 0.92rem;
}
.pd__recibo dt {
  color: var(--mv-muted);
}
.pd__recibo dd {
  margin: 0;
  font-weight: 650;
  text-align: right;
}
.pd__num {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  letter-spacing: 0.05em;
}
.pd__demo {
  display: flex;
  gap: 0.4rem;
  align-items: flex-start;
  margin: 1rem 0 0;
  padding: 0.7rem 0.8rem;
  border-radius: 12px;
  background: var(--warn-tint);
  color: var(--warn);
  font-size: 0.8rem;
  line-height: 1.4;
}
.pd__contato {
  display: grid;
  gap: 0.5rem;
  margin-top: 1.25rem;
}
.pd__zap {
  border-radius: 999px;
  font-family: var(--font-heavy);
  font-weight: 750;
}
.pd__zap :deep(.q-btn__content) {
  gap: 0.5rem;
}
.pd__guardar {
  color: var(--mv-muted);
  font-weight: 650;
}
@media (max-width: 820px) {
  .pd__grade {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 520px) {
  .pd__form {
    flex-wrap: wrap;
  }
  .pd__ir {
    width: 100%;
    justify-content: center;
  }
}
@media (prefers-reduced-motion: reduce) {
  .pd__prog-barra span {
    transition: none;
  }
}
</style>
