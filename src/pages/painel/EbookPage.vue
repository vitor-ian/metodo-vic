<template>
  <div class="pn-page eb">
    <router-link :to="{ name: 'conhecimento' }" class="eb__voltar">
      <q-icon name="arrow_back" size="18px" />
      {{ $t('painel.con.titulo') }}
    </router-link>

    <div v-if="!ebook" class="pn-card pn-vazio">
      <q-icon name="menu_book" size="40px" />
      <strong>{{ $t('painel.con.naoEncontrado') }}</strong>
    </div>

    <template v-else>
      <!-- Capa e resumo -->
      <header class="eb-hero">
        <CapaEbook :ebook="ebook" class="eb-hero__capa" />
        <div class="eb-hero__info">
          <span class="eb-hero__rot">
            <span class="pn-chip">{{ $t('painel.con.ebook') }}</span>
            <span class="pn-chip pn-chip--marca">{{
              $t('painel.con.gratis')
            }}</span>
          </span>
          <h1 class="pn-title eb-hero__t">{{ ebook.titulo }}</h1>
          <p class="pn-sub eb-hero__sub">{{ ebook.subtitulo }}</p>
          <p class="eb-hero__meta">
            {{
              $t(
                'painel.con.capitulosN',
                { n: ebook.capitulos },
                ebook.capitulos
              )
            }}
            · {{ $t('painel.con.minLeitura', { n: ebook.minutos }) }}
          </p>
          <div class="eb-hero__prog">
            <q-linear-progress
              :value="lidos.length / ebook.capitulos"
              rounded
              size="6px"
              :color="terminou ? 'positive' : 'primary'"
              track-color="grey-3"
            />
            <span>
              {{
                terminou
                  ? $t('painel.con.lido')
                  : $t('painel.con.capsLidos', {
                      n: lidos.length,
                      total: ebook.capitulos
                    })
              }}
            </span>
          </div>
          <div class="eb-hero__acoes">
            <q-btn
              unelevated
              no-caps
              color="primary"
              class="pn-btn"
              icon-right="arrow_downward"
              :label="
                lidos.length && !terminou
                  ? $t('painel.con.continuar')
                  : terminou
                    ? $t('painel.con.lerDeNovo')
                    : $t('painel.con.comecarLeitura')
              "
              :disable="!conteudo"
              @click="irPara(pontoDePartida)"
            />
            <q-btn
              outline
              no-caps
              color="dark"
              class="pn-btn"
              icon="picture_as_pdf"
              :label="$t('painel.con.baixar')"
              :disable="!conteudo"
              @click="imprimir"
            />
          </div>
          <p v-if="locale !== 'pt-BR'" class="eb-hero__idioma">
            <q-icon name="translate" size="16px" />
            {{ $t('painel.con.soPt') }}
          </p>
        </div>
      </header>

      <div v-if="erro" class="pn-card pn-vazio">
        <q-icon name="cloud_off" size="36px" />
        <strong>{{ $t('painel.con.erroCarregar') }}</strong>
        <q-btn
          flat
          no-caps
          color="primary"
          :label="$t('painel.con.tentar')"
          @click="carregar"
        />
      </div>

      <div v-else-if="!conteudo" class="eb-corpo">
        <div />
        <div class="eb-art">
          <q-skeleton type="text" width="40%" height="40px" />
          <q-skeleton v-for="n in 6" :key="n" type="text" class="q-mt-sm" />
        </div>
      </div>

      <div v-else class="eb-corpo">
        <!-- Sumário -->
        <nav class="eb-toc" :aria-label="$t('painel.con.sumario')">
          <details class="eb-toc__box" :open="tocAberto">
            <summary class="eb-toc__t">
              {{ $t('painel.con.sumario') }}
              <q-icon name="expand_more" size="18px" class="eb-toc__seta" />
            </summary>
            <ol class="eb-toc__lista">
              <li v-for="(c, i) in conteudo.capitulos" :key="c.id">
                <a
                  :href="`#cap-${c.id}`"
                  class="eb-toc__link"
                  :class="{
                    'eb-toc__link--on': atual === c.id,
                    'eb-toc__link--lido': lidos.includes(c.id)
                  }"
                  :aria-current="atual === c.id ? 'location' : undefined"
                  @click.prevent="irPara(c.id)"
                >
                  <span class="eb-toc__n">
                    <q-icon
                      v-if="lidos.includes(c.id)"
                      name="check"
                      size="14px"
                    />
                    <template v-else>{{ i + 1 }}</template>
                  </span>
                  <span>{{ c.titulo }}</span>
                </a>
              </li>
            </ol>
          </details>
        </nav>

        <!-- Texto -->
        <article class="eb-art">
          <section
            v-for="(c, i) in conteudo.capitulos"
            :id="`cap-${c.id}`"
            :key="c.id"
            :data-cap="c.id"
            class="eb-cap"
          >
            <p class="eb-cap__n">
              {{ $t('painel.con.capituloN', { n: i + 1 }) }}
            </p>
            <h2 class="eb-cap__t">{{ c.titulo }}</h2>
            <BlocoConteudo v-for="(b, j) in c.blocos" :key="j" :bloco="b" />
            <span class="eb-cap__fim" :data-fim="c.id" aria-hidden="true" />
          </section>

          <footer class="eb-fim">
            <q-icon name="auto_stories" size="28px" class="eb-fim__ic" />
            <p class="eb-fim__t">{{ $t('painel.con.fimGuia') }}</p>
            <p class="eb-fim__sub">{{ $t('painel.con.fimGuiaSub') }}</p>
            <p class="eb-fim__outros">{{ $t('painel.con.outrosGuias') }}</p>
            <ul class="eb-fim__lista">
              <li v-for="e in outros" :key="e.id">
                <router-link
                  :to="{ name: 'ebook', params: { id: e.id } }"
                  class="eb-fim__livro"
                >
                  <CapaEbook :ebook="e" mini class="eb-fim__capa" />
                  <span>{{ e.titulo }}</span>
                </router-link>
              </li>
            </ul>
          </footer>
        </article>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useQuasar } from 'quasar'
import CapaEbook from '@/components/conhecimento/CapaEbook.vue'
import BlocoConteudo from '@/components/conhecimento/BlocoConteudo.vue'
import { EBOOKS, ebookPorId } from '@/data/conhecimento/index.js'
import { useProgresso } from '@/composables/useProgresso.js'

const route = useRoute()
const router = useRouter()
const { locale } = useI18n()
const $q = useQuasar()
const progresso = useProgresso()

const ebook = computed(() => ebookPorId[route.params.id] || null)
const conteudo = ref(null)
const erro = ref(false)
const atual = ref('')

const lidos = computed(() =>
  ebook.value ? progresso.capitulosLidos(ebook.value.id) : []
)
const terminou = computed(
  () => !!ebook.value && lidos.value.length >= ebook.value.capitulos
)
const outros = computed(() => EBOOKS.filter(e => e.id !== ebook.value?.id))
/** No celular o sumário começa fechado, para o texto aparecer logo. */
const tocAberto = computed(() => $q.screen.gt.sm)

/** Primeiro capítulo não lido (ou o primeiro, se já leu tudo). */
const pontoDePartida = computed(() => {
  const caps = conteudo.value?.capitulos || []
  return (caps.find(c => !lidos.value.includes(c.id)) || caps[0])?.id || ''
})

let espiao = null
let leitor = null

async function carregar() {
  conteudo.value = null
  erro.value = false
  if (!ebook.value) return
  try {
    const mod = await ebook.value.carregar()
    conteudo.value = mod.default
    await nextTick()
    observar()
    if (route.query.cap) irPara(String(route.query.cap), false)
  } catch {
    erro.value = true
  }
}

function irPara(id, suave = true) {
  const el = document.getElementById(`cap-${id}`)
  if (!el) return
  const reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  el.scrollIntoView({ behavior: suave && !reduz ? 'smooth' : 'auto' })
  if (route.query.cap !== id) {
    router.replace({ query: { ...route.query, cap: id } })
  }
}

/**
 * Dois observadores: um marca o capítulo da vez no sumário, o outro vê
 * quando o fim de um capítulo aparece na tela. O capítulo só conta como
 * lido se a pessoa passou por ele (foi o "da vez") e chegou ao fim: pular
 * direto para o capítulo seguinte não marca o anterior.
 */
const percorridos = new Set()
const fimVisivel = new Set()

function tentarMarcar(id) {
  if (ebook.value && percorridos.has(id) && fimVisivel.has(id)) {
    progresso.marcarCapitulo(ebook.value.id, id)
  }
}

function observar() {
  parar()
  if (!('IntersectionObserver' in window)) return
  espiao = new IntersectionObserver(
    entradas => {
      for (const e of entradas) {
        if (!e.isIntersecting) continue
        const id = e.target.dataset.cap
        atual.value = id
        percorridos.add(id)
        tentarMarcar(id)
      }
    },
    { rootMargin: '-25% 0px -65% 0px' }
  )
  leitor = new IntersectionObserver(entradas => {
    for (const e of entradas) {
      const id = e.target.dataset.fim
      if (e.isIntersecting) fimVisivel.add(id)
      else fimVisivel.delete(id)
      tentarMarcar(id)
    }
  })
  document.querySelectorAll('.eb-cap').forEach(el => espiao.observe(el))
  document.querySelectorAll('.eb-cap__fim').forEach(el => leitor.observe(el))
}

function parar() {
  espiao?.disconnect()
  leitor?.disconnect()
  espiao = leitor = null
  percorridos.clear()
  fimVisivel.clear()
}

/** "Baixar PDF": a impressão do navegador, com a folha de estilo de papel. */
function imprimir() {
  window.print()
}

watch(
  () => route.params.id,
  () => {
    atual.value = ''
    window.scrollTo({ top: 0 })
    carregar()
  }
)

onMounted(() => {
  document.body.classList.add('eb-imprimivel')
  carregar()
})
onBeforeUnmount(() => {
  document.body.classList.remove('eb-imprimivel')
  parar()
})
</script>

<style scoped>
.eb__voltar {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  margin-bottom: 1.25rem;
  font-family: var(--font-heavy);
  font-weight: 700;
  font-size: 0.88rem;
  color: var(--mv-muted);
  text-decoration: none;
}
.eb__voltar:hover {
  color: var(--mv-ink);
}

/* Capa e resumo */
.eb-hero {
  display: grid;
  grid-template-columns: minmax(150px, 220px) minmax(0, 1fr);
  align-items: center;
  gap: clamp(1.5rem, 4vw, 3rem);
  margin-bottom: clamp(2rem, 5vw, 3.5rem);
}
.eb-hero__capa {
  animation: eb-entra 0.7s var(--ease-out) both;
}
.eb-hero__rot {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}
.eb-hero__t {
  margin-top: 0.6rem;
  max-width: 18ch;
}
.eb-hero__sub {
  font-size: 1.02rem;
}
.eb-hero__meta {
  margin: 0.8rem 0 0;
  font-family: var(--font-heavy);
  font-weight: 650;
  font-size: 0.85rem;
  color: var(--mv-muted);
}
.eb-hero__prog {
  display: grid;
  grid-template-columns: minmax(120px, 260px) auto;
  align-items: center;
  gap: 0.75rem;
  margin-top: 0.9rem;
  font-size: 0.82rem;
  color: var(--mv-muted);
}
.eb-hero__acoes {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-top: 1.25rem;
}
.eb-hero__idioma {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  margin: 1rem 0 0;
  font-size: 0.84rem;
  color: var(--mv-muted);
}

/* Corpo: sumário + texto */
.eb-corpo {
  display: grid;
  grid-template-columns: 240px minmax(0, 1fr);
  align-items: start;
  gap: clamp(1.5rem, 4vw, 3.5rem);
}
.eb-toc {
  position: sticky;
  top: 1.5rem;
}
.eb-toc__box {
  border-radius: var(--pn-radius);
}
.eb-toc__t {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0.6rem;
  font-family: var(--font-heavy);
  font-weight: 750;
  font-size: 0.82rem;
  color: var(--mv-muted);
  cursor: pointer;
  list-style: none;
}
.eb-toc__t::-webkit-details-marker {
  display: none;
}
.eb-toc__seta {
  display: none;
}
@media (min-width: 1101px) {
  .eb-toc__t {
    pointer-events: none;
    cursor: default;
  }
}
.eb-toc__lista {
  display: grid;
  gap: 0.15rem;
  margin: 0;
  padding: 0;
  list-style: none;
}
.eb-toc__link {
  display: grid;
  grid-template-columns: 1.5rem minmax(0, 1fr);
  align-items: start;
  gap: 0.55rem;
  padding: 0.45rem 0.6rem;
  border-radius: 10px;
  font-size: 0.88rem;
  line-height: 1.35;
  color: var(--mv-muted);
  text-decoration: none;
  transition:
    background-color 0.2s var(--ease-out),
    color 0.2s var(--ease-out);
}
.eb-toc__link:hover {
  background: var(--mv-surface-2);
  color: var(--mv-ink);
}
.eb-toc__link:focus-visible {
  outline: 2px solid var(--mv-hl);
  outline-offset: 1px;
}
.eb-toc__link--on {
  background: var(--pn-sheet);
  color: var(--mv-ink);
  font-weight: 650;
  box-shadow: var(--pn-shadow);
}
.eb-toc__n {
  display: grid;
  place-items: center;
  width: 1.5rem;
  height: 1.5rem;
  border-radius: 50%;
  border: 1px solid var(--mv-line-strong);
  font-family: var(--font-heavy);
  font-weight: 700;
  font-size: 0.72rem;
}
.eb-toc__link--on .eb-toc__n {
  border-color: var(--mv-ink);
  background: var(--mv-ink);
  color: var(--pn-sheet);
}
.eb-toc__link--lido .eb-toc__n {
  border-color: var(--ok);
  background: var(--ok);
  color: #fff;
}

.eb-art {
  max-width: 70ch;
  padding: clamp(1.5rem, 4vw, 3rem);
  border-radius: var(--pn-radius);
  background: var(--pn-sheet);
  border: 1px solid var(--mv-line);
  box-shadow: var(--pn-shadow);
}
.eb-cap {
  scroll-margin-top: 1.5rem;
}
.eb-cap + .eb-cap {
  margin-top: 3.5rem;
  padding-top: 3rem;
  border-top: 1px solid var(--mv-line);
}
.eb-cap__n {
  margin: 0;
  font-family: var(--font-heavy);
  font-weight: 700;
  font-size: 0.8rem;
  color: var(--mv-hl);
}
.eb-cap__t {
  margin: 0.3rem 0 1.4rem;
  font-family: var(--font-display);
  font-weight: 400;
  font-size: clamp(1.7rem, 3.4vw, 2.3rem);
  line-height: 1.08;
  text-transform: uppercase;
  text-wrap: balance;
  color: var(--mv-ink);
}
.eb-cap__fim {
  display: block;
  height: 1px;
}

.eb-fim {
  margin-top: 3.5rem;
  padding-top: 2.5rem;
  border-top: 1px solid var(--mv-line);
  text-align: center;
}
.eb-fim__ic {
  color: var(--mv-hl);
}
.eb-fim__t {
  margin: 0.5rem 0 0;
  font-family: var(--font-display);
  font-size: 1.8rem;
  text-transform: uppercase;
  color: var(--mv-ink);
}
.eb-fim__sub {
  margin: 0.3rem 0 0;
  color: var(--mv-muted);
}
.eb-fim__outros {
  margin: 2rem 0 0.9rem;
  font-family: var(--font-heavy);
  font-weight: 700;
  font-size: 0.85rem;
  color: var(--mv-muted);
}
.eb-fim__lista {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
  gap: 1rem;
  margin: 0;
  padding: 0;
  list-style: none;
  text-align: left;
}
.eb-fim__livro {
  display: grid;
  gap: 0.45rem;
  font-family: var(--font-heavy);
  font-weight: 700;
  font-size: 0.8rem;
  line-height: 1.3;
  color: var(--mv-ink);
  text-decoration: none;
}
.eb-fim__capa {
  width: 72px;
  transition: transform 0.35s var(--ease-out);
}
.eb-fim__livro:hover .eb-fim__capa {
  transform: translateY(-4px);
}

@keyframes eb-entra {
  from {
    opacity: 0;
    transform: translateY(14px) rotate(-2deg);
  }
}

@media (max-width: 1100px) {
  .eb-corpo {
    grid-template-columns: minmax(0, 1fr);
  }
  .eb-toc {
    position: static;
  }
  .eb-toc__box {
    padding: 0.9rem 1rem;
    background: var(--pn-sheet);
    border: 1px solid var(--mv-line);
  }
  .eb-toc__t {
    margin: 0;
  }
  .eb-toc__box[open] .eb-toc__t {
    margin-bottom: 0.6rem;
  }
  .eb-toc__seta {
    display: inline-flex;
    transition: transform 0.2s var(--ease-out);
  }
  .eb-toc__box[open] .eb-toc__seta {
    transform: rotate(180deg);
  }
  .eb-art {
    max-width: none;
  }
}
@media (max-width: 1023px) {
  .eb-cap {
    scroll-margin-top: 4.5rem;
  }
}
@media (max-width: 600px) {
  .eb-hero {
    grid-template-columns: minmax(0, 1fr);
    gap: 1.25rem;
  }
  .eb-hero__capa {
    width: 120px;
  }
  .eb-hero__t {
    font-size: 1.8rem;
  }
  .eb-hero__acoes .q-btn {
    flex: 1 1 auto;
  }
  .eb-art {
    padding: 1.25rem 1.1rem;
    margin-inline: -0.25rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .eb-hero__capa {
    animation: none;
  }
  .eb-fim__capa,
  .eb-toc__link,
  .eb-toc__seta {
    transition: none;
  }
}
</style>

<style>
/* Impressão ("Baixar PDF"): só o texto do e-book, um capítulo por página. */
@media print {
  body.eb-imprimivel .q-drawer-container,
  body.eb-imprimivel .q-drawer,
  body.eb-imprimivel .q-header,
  body.eb-imprimivel .pn-pendente,
  body.eb-imprimivel .eb__voltar,
  body.eb-imprimivel .eb-hero__acoes,
  body.eb-imprimivel .eb-hero__prog,
  body.eb-imprimivel .eb-hero__idioma,
  body.eb-imprimivel .eb-toc,
  body.eb-imprimivel .eb-fim {
    display: none !important;
  }
  body.eb-imprimivel .q-page-container {
    padding: 0 !important;
  }
  body.eb-imprimivel,
  body.eb-imprimivel .q-layout {
    background: #fff !important;
    min-height: 0 !important;
  }
  body.eb-imprimivel .pn-page {
    padding: 0;
    max-width: none;
  }
  body.eb-imprimivel .eb-hero {
    grid-template-columns: 160px 1fr;
    break-after: page;
  }
  body.eb-imprimivel .eb-hero__capa {
    animation: none;
    print-color-adjust: exact;
    -webkit-print-color-adjust: exact;
  }
  body.eb-imprimivel .eb-corpo {
    display: block;
  }
  body.eb-imprimivel .eb-art {
    max-width: none;
    padding: 0;
    border: 0;
    box-shadow: none;
  }
  body.eb-imprimivel .eb-cap + .eb-cap {
    break-before: page;
    margin-top: 0;
    padding-top: 0;
    border-top: 0;
  }
  body.eb-imprimivel .eb-cap__t {
    break-after: avoid;
  }
}
</style>
