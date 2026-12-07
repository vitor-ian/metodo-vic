<template>
  <main class="vt" :style="estiloCor">
    <!-- ================= carregando / indisponível ================= -->
    <div v-if="estado === 'carregando'" class="vt__centro">
      <q-spinner size="36px" class="vt__spin" />
    </div>
    <div v-else-if="estado === 'indisponivel'" class="vt__centro vt__off">
      <img src="/img/logo-curso-metodo-vic.png" alt="Método VIC" width="200" />
      <h1 class="mv-display mv-h2">{{ $t('vitrine.offTitulo') }}</h1>
      <p class="mv-body">{{ $t('vitrine.offTexto') }}</p>
    </div>

    <template v-else>
      <!-- Prévia: só o barbeiro vê, antes de ativar. -->
      <div v-if="dados.previa" class="vt__previa" role="status">
        <q-icon name="visibility" size="18px" />
        <span>{{ $t('vitrine.previa') }}</span>
        <router-link to="/painel/pagina">{{
          $t('vitrine.previaLink')
        }}</router-link>
      </div>

      <!-- ================= barra ================= -->
      <header class="vt__bar" :class="{ 'vt__bar--solida': rolou }">
        <div class="vt__bar-in">
          <a href="#topo" class="vt__marca">{{ dados.nome }}</a>
          <nav class="vt__nav" :aria-label="$t('vitrine.nav')">
            <a href="#planos">{{ $t('vitrine.navPlanos') }}</a>
            <a href="#como">{{ $t('vitrine.navComo') }}</a>
            <a v-if="depoimentos.length" href="#depoimentos">{{
              $t('vitrine.navDepoimentos')
            }}</a>
          </nav>
          <LanguageSwitcher class="vt__lang" />
          <a href="#planos" class="vt__bar-cta">{{
            $t('vitrine.contratar')
          }}</a>
        </div>
      </header>

      <!-- ================= herói ================= -->
      <section id="topo" class="vt__heroi">
        <div class="vt__heroi-in">
          <div class="vt__heroi-txt">
            <p class="vt__assina">
              <span class="vt__ponto" aria-hidden="true" />
              {{ $t('vitrine.assina', { nome: dados.nome }) }}
              <template v-if="dados.cidade"> · {{ dados.cidade }}</template>
            </p>
            <h1 class="vt__h1">{{ pagina.titulo }}</h1>
            <p class="vt__sub">{{ pagina.subtitulo }}</p>

            <div class="vt__heroi-acoes">
              <a href="#planos" class="vt__btn vt__btn--cheio">
                {{ $t('vitrine.verPlanos') }}
                <q-icon name="arrow_downward" size="18px" />
              </a>
              <a
                v-if="zap"
                :href="zap"
                target="_blank"
                rel="noopener"
                class="vt__btn vt__btn--linha"
              >
                <BrandIcon name="whatsapp" size="18px" />
                {{ $t('vitrine.conversar') }}
              </a>
            </div>

            <dl class="vt__fatos">
              <div v-if="menorPreco !== null">
                <dt>{{ $t('vitrine.aPartir') }}</dt>
                <dd>{{ moeda(menorPreco, locale) }}</dd>
              </div>
              <div v-if="aval?.total">
                <dt>{{
                  $t('vitrine.avaliacoesN', { n: aval.total }, aval.total)
                }}</dt>
                <dd>
                  <q-icon name="star" size="22px" class="vt__estrela" />
                  {{ formatarNota(aval.media) }}
                </dd>
              </div>
              <div v-if="dados.instagram">
                <dt>Instagram</dt>
                <dd>
                  <a
                    :href="`https://instagram.com/${dados.instagram}`"
                    target="_blank"
                    rel="noopener"
                    >@{{ dados.instagram }}</a
                  >
                </dd>
              </div>
            </dl>
          </div>

          <figure class="vt__retrato">
            <img v-if="foto" :src="foto" :alt="dados.nome" />
            <div v-else class="vt__mono" aria-hidden="true">
              {{ iniciais }}
            </div>
            <figcaption>
              <strong>{{ dados.nome }}</strong>
              <span>{{ $t('vitrine.cargo') }}</span>
            </figcaption>
          </figure>
        </div>

        <div v-if="pedidosAnteriores.length" class="vt__volta">
          <q-icon name="receipt_long" size="18px" />
          <span>{{
            $t('vitrine.voltaPedido', { plano: pedidosAnteriores[0].plano })
          }}</span>
          <router-link
            :to="`/pedido/${pedidosAnteriores[0].id}?t=${pedidosAnteriores[0].token}`"
            >{{ $t('vitrine.voltaLink') }}</router-link
          >
        </div>
      </section>

      <!-- ================= manifesto ================= -->
      <section class="vt__manifesto">
        <div class="vt__wrap vt__manifesto-in">
          <blockquote class="vt__sobre">
            <p>{{ pagina.sobre }}</p>
            <footer>— {{ dados.nome }}</footer>
          </blockquote>
          <ul class="vt__difs">
            <li v-for="(d, i) in pagina.diferenciais" :key="i">
              <strong>{{ d.titulo }}</strong>
              <span>{{ d.texto }}</span>
            </li>
          </ul>
        </div>
      </section>

      <!-- ================= planos (carta) ================= -->
      <section id="planos" class="vt__planos">
        <div class="vt__wrap">
          <header class="vt__sec-head">
            <h2 class="vt__h2">{{ $t('vitrine.planosTitulo') }}</h2>
            <p>{{ $t('vitrine.planosSub') }}</p>
          </header>

          <div v-if="!dados.planos.length" class="vt__vazio">
            {{ $t('vitrine.semPlanos') }}
          </div>

          <ol class="vt__carta">
            <li
              v-for="p in dados.planos"
              :key="p.id"
              class="vt__plano"
              :class="{ 'vt__plano--destaque': p.destaque }"
            >
              <div class="vt__plano-cab">
                <p v-if="p.destaque" class="vt__selo">
                  {{ $t('vitrine.maisEscolhido') }}
                </p>
                <h3 class="vt__plano-nome">{{ p.nome }}</h3>
                <p class="vt__plano-desc">{{ p.descricao }}</p>
                <ul class="vt__plano-forms">
                  <li v-for="f in formsDe(p)" :key="f.id">
                    <q-icon :name="f.icon" size="15px" />
                    {{ tr(f.nome, locale) }}
                  </li>
                </ul>
              </div>
              <ul class="vt__plano-itens">
                <li v-for="(item, i) in p.itens" :key="i">
                  <q-icon name="check" size="16px" />
                  {{ item }}
                </li>
              </ul>
              <div class="vt__plano-preco">
                <p class="vt__valor">{{ moeda(p.preco_centavos, locale) }}</p>
                <p v-if="p.parcelas > 1" class="vt__parc">
                  {{
                    $t('vitrine.ate', {
                      n: p.parcelas,
                      valor: moeda(
                        Math.ceil(p.preco_centavos / p.parcelas),
                        locale
                      )
                    })
                  }}
                </p>
                <button
                  type="button"
                  class="vt__btn"
                  :class="p.destaque ? 'vt__btn--cheio' : 'vt__btn--escuro'"
                  :disabled="dados.previa"
                  :title="dados.previa ? $t('vitrine.previaCompra') : undefined"
                  @click="contratar(p)"
                >
                  {{ $t('vitrine.escolher') }}
                  <q-icon name="arrow_forward" size="18px" />
                </button>
              </div>
            </li>
          </ol>
          <p class="vt__seguro">
            <q-icon name="lock" size="16px" />
            {{ $t('vitrine.seguro') }}
          </p>
        </div>
      </section>

      <!-- ================= como funciona (sequência de verdade) ============ -->
      <section id="como" class="vt__como">
        <div class="vt__wrap">
          <h2 class="vt__h2">{{ $t('vitrine.comoTitulo') }}</h2>
          <ol class="vt__passos">
            <li v-for="n in 4" :key="n">
              <span class="vt__passo-n">{{ n }}</span>
              <strong>{{ $t(`vitrine.passo${n}`) }}</strong>
              <span>{{ $t(`vitrine.passo${n}Texto`) }}</span>
            </li>
          </ol>
        </div>
      </section>

      <!-- ================= depoimentos ================= -->
      <section v-if="depoimentos.length" id="depoimentos" class="vt__depo">
        <div class="vt__wrap">
          <header class="vt__sec-head">
            <h2 class="vt__h2">{{ $t('vitrine.depoTitulo') }}</h2>
            <p class="vt__nota-geral">
              <span class="vt__nota-n">{{ formatarNota(aval.media) }}</span>
              <span>
                <span
                  class="vt__estrelas"
                  :aria-label="
                    $t('vitrine.notaAria', { n: formatarNota(aval.media) })
                  "
                >
                  <q-icon
                    v-for="n in 5"
                    :key="n"
                    :name="
                      n <= Math.round(aval.media) ? 'star' : 'star_outline'
                    "
                    size="18px"
                  />
                </span>
                {{ $t('vitrine.avaliacoesN', { n: aval.total }, aval.total) }}
              </span>
            </p>
          </header>
          <div class="vt__quotes">
            <figure v-for="(d, i) in depoimentos" :key="i" class="vt__quote">
              <blockquote>“{{ d.comentario }}”</blockquote>
              <figcaption>
                <span class="vt__estrelas vt__estrelas--p">
                  <q-icon
                    v-for="n in d.nota"
                    :key="n"
                    name="star"
                    size="14px"
                  />
                </span>
                {{ d.nome || $t('vitrine.cliente') }}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <!-- ================= fecho ================= -->
      <section class="vt__fecho">
        <div class="vt__wrap vt__fecho-in">
          <h2 class="vt__h2">{{ $t('vitrine.fechoTitulo') }}</h2>
          <div class="vt__heroi-acoes">
            <a href="#planos" class="vt__btn vt__btn--cheio">
              {{ $t('vitrine.verPlanos') }}
            </a>
            <a
              v-if="zap"
              :href="zap"
              target="_blank"
              rel="noopener"
              class="vt__btn vt__btn--linha"
            >
              <BrandIcon name="whatsapp" size="18px" />
              {{ $t('vitrine.conversar') }}
            </a>
          </div>
        </div>
      </section>

      <footer class="vt__rodape">
        <div class="vt__wrap vt__rodape-in">
          <span>© {{ ano }} {{ dados.nome }}</span>
          <LanguageSwitcher class="vt__lang-rodape" />
          <span class="vt__metodo">
            {{ $t('vitrine.formado') }}
            <img src="/img/logo-curso-metodo-vic.png" alt="Método VIC" />
          </span>
        </div>
      </footer>

      <CheckoutDialog
        v-model="checkout.aberto"
        :plano="checkout.plano"
        :slug="slug"
        :barbeiro="dados.nome"
        :estilo="estiloCor"
      />
    </template>
  </main>
</template>

<script setup>
import { ref, reactive, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import LanguageSwitcher from '@/components/LanguageSwitcher.vue'
import BrandIcon from '@/components/ui/BrandIcon.vue'
import CheckoutDialog from '@/components/CheckoutDialog.vue'
import { supabase } from '@/config/supabase.js'
import { moeda } from '@/config/site.js'
import { formularioPorId, tr } from '@/data/formularios.js'
import {
  paginaCompleta,
  estiloDaCor,
  urlDaFoto
} from '@/composables/usePagina.js'
import { linkWhatsapp } from '@/utils/whatsapp.js'

const { t, locale } = useI18n()
const route = useRoute()
const slug = String(route.params.slug || '').toLowerCase()

const estado = ref('carregando')
const dados = ref(null)
const rolou = ref(false)
const checkout = reactive({ aberto: false, plano: null })
const pedidosAnteriores = ref([])
const ano = new Date().getFullYear()

const pagina = computed(() => paginaCompleta(t, dados.value || {}))
const estiloCor = computed(() => estiloDaCor(pagina.value.cor))
const foto = computed(() => urlDaFoto(pagina.value.foto))
const aval = computed(() => dados.value?.avaliacoes || null)
const depoimentos = computed(() => aval.value?.depoimentos || [])
const menorPreco = computed(() => {
  const precos = (dados.value?.planos || []).map(p => p.preco_centavos)
  return precos.length ? Math.min(...precos) : null
})
const zap = computed(() =>
  dados.value?.whatsapp
    ? linkWhatsapp(
        dados.value.whatsapp,
        t('vitrine.zapTexto', { nome: dados.value.nome })
      )
    : ''
)
const iniciais = computed(() =>
  String(dados.value?.nome || 'MV')
    .split(/\s+/)
    .slice(0, 2)
    .map(p => p[0])
    .join('')
    .toUpperCase()
)

function formsDe(plano) {
  return (plano.formularios || [])
    .map(id => formularioPorId[id])
    .filter(Boolean)
}

function formatarNota(n) {
  return Number(n || 0).toLocaleString(locale.value, {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1
  })
}

function contratar(plano) {
  if (dados.value.previa) return
  checkout.plano = plano
  checkout.aberto = true
}

function aoRolar() {
  rolou.value = window.scrollY > 40
}

watch(
  [locale, dados],
  () => {
    if (dados.value) {
      document.title = `${dados.value.nome} · ${pagina.value.titulo}`
    }
  },
  { immediate: true }
)

onMounted(async () => {
  window.addEventListener('scroll', aoRolar, { passive: true })
  try {
    pedidosAnteriores.value = JSON.parse(
      localStorage.getItem(`mv-pedidos-${slug}`) || '[]'
    )
  } catch {
    pedidosAnteriores.value = []
  }
  const { data, error } = await supabase.rpc('vitrine_publica', {
    p_slug: slug
  })
  if (error || !data) {
    estado.value = 'indisponivel'
    return
  }
  dados.value = data
  estado.value = 'pronta'
})

onBeforeUnmount(() => window.removeEventListener('scroll', aoRolar))
</script>

<style scoped>
.vt {
  --vt-noite: #0b0b0c;
  --vt-papel: #ffffff;
  --vt-pedra: #f2f1f1;
  display: block;
  min-height: 100vh;
  background: var(--vt-papel);
  color: var(--mv-ink);
}
.vt__wrap {
  width: 100%;
  max-width: 1180px;
  margin-inline: auto;
  padding-inline: clamp(1.25rem, 5vw, 2.75rem);
}
.vt__centro {
  min-height: 100vh;
  display: grid;
  place-content: center;
  justify-items: center;
  gap: 1rem;
  padding: 2rem;
  text-align: center;
}
.vt__off img {
  margin-bottom: 1rem;
  filter: invert(1);
}
.vt__spin {
  color: var(--mv-hl);
}
.vt__previa {
  position: sticky;
  top: 0;
  z-index: calc(var(--z-nav) + 1);
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 1rem;
  background: #f5a524;
  color: #1d1300;
  font-weight: 600;
  font-size: 0.88rem;
  text-align: center;
}
.vt__previa a {
  color: inherit;
  font-weight: 800;
}

/* ---- barra ---- */
.vt__bar {
  position: sticky;
  top: 0;
  z-index: var(--z-nav);
  color: #fff;
  transition:
    background 0.3s var(--ease-out),
    box-shadow 0.3s var(--ease-out);
  background: var(--vt-noite);
}
.vt__bar--solida {
  box-shadow: 0 1px 0 rgba(255, 255, 255, 0.08);
}
.vt__bar-in {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  max-width: 1180px;
  margin-inline: auto;
  padding: 0.9rem clamp(1.25rem, 5vw, 2.75rem);
}
.vt__marca {
  font-family: var(--font-display);
  font-size: 1.35rem;
  line-height: 1;
  text-transform: uppercase;
  color: #fff;
  text-decoration: none;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.vt__nav {
  display: flex;
  gap: 1.5rem;
  margin-left: auto;
}
.vt__nav a {
  color: rgba(255, 255, 255, 0.72);
  text-decoration: none;
  font-family: var(--font-heavy);
  font-weight: 600;
  font-size: 0.9rem;
  transition: color 0.2s;
}
.vt__nav a:hover {
  color: #fff;
}
.vt__lang {
  flex-shrink: 0;
}
.vt__bar-cta {
  flex-shrink: 0;
  padding: 0.55rem 1.1rem;
  border-radius: 999px;
  background: var(--mv-green);
  color: #fff;
  font-family: var(--font-heavy);
  font-weight: 750;
  font-size: 0.85rem;
  text-decoration: none;
  transition: background 0.2s;
}
.vt__bar-cta:hover {
  background: var(--mv-green-bright);
}
@media (max-width: 860px) {
  .vt__nav {
    display: none;
  }
  .vt__lang {
    margin-left: auto;
  }
}
/* No celular o seletor de idioma desce para o rodapé: na barra ele
   espremia o nome do visagista. */
.vt__lang-rodape {
  display: none;
}
@media (max-width: 620px) {
  .vt__lang {
    display: none;
  }
  .vt__bar-cta {
    margin-left: auto;
  }
  .vt__lang-rodape {
    display: inline-flex;
  }
}

/* ---- herói ---- */
.vt__heroi {
  position: relative;
  background: var(--vt-noite);
  color: #fff;
  overflow: hidden;
}
.vt__heroi-in {
  display: grid;
  grid-template-columns: 1.25fr 0.75fr;
  gap: clamp(2rem, 6vw, 5rem);
  align-items: end;
  max-width: 1180px;
  margin-inline: auto;
  padding: clamp(3rem, 9vw, 6.5rem) clamp(1.25rem, 5vw, 2.75rem)
    clamp(3rem, 7vw, 5rem);
}
.vt__assina {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0 0 1.5rem;
  font-family: var(--font-heavy);
  font-weight: 600;
  font-size: 0.92rem;
  color: rgba(255, 255, 255, 0.72);
}
.vt__ponto {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--mv-green-bright);
}
.vt__h1 {
  margin: 0;
  font-family: var(--font-display);
  font-weight: 400;
  font-size: clamp(2.8rem, 8vw, 5.6rem);
  /* Folga para til e cedilha em maiúsculas (INTENÇÃO, AÇÃO). */
  line-height: 1.1;
  letter-spacing: 0;
  text-transform: uppercase;
  text-wrap: balance;
  overflow-wrap: anywhere;
  animation: vt-sobe 0.9s var(--ease-out) both;
}
.vt__sub {
  margin: 1.5rem 0 0;
  max-width: 52ch;
  font-size: clamp(1.05rem, 2vw, 1.25rem);
  line-height: 1.6;
  color: rgba(255, 255, 255, 0.78);
  text-wrap: pretty;
  animation: vt-sobe 0.9s 0.08s var(--ease-out) both;
}
.vt__heroi-acoes {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 2.25rem;
}
.vt__btn {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  min-height: 52px;
  padding: 0.85rem 1.6rem;
  border-radius: 999px;
  border: 1px solid transparent;
  font-family: var(--font-heavy);
  font-weight: 800;
  font-size: 0.98rem;
  letter-spacing: 0.01em;
  text-decoration: none;
  cursor: pointer;
  transition:
    background 0.25s var(--ease-out),
    color 0.25s var(--ease-out),
    border-color 0.25s var(--ease-out),
    transform 0.25s var(--ease-out);
}
.vt__btn:hover:not(:disabled) {
  transform: translateY(-2px);
}
.vt__btn:focus-visible {
  outline: 2px solid var(--mv-green-bright);
  outline-offset: 3px;
}
.vt__btn:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.vt__btn--cheio {
  background: var(--mv-green);
  color: #fff;
}
.vt__btn--cheio:hover:not(:disabled) {
  background: var(--mv-green-bright);
}
.vt__btn--linha {
  border-color: rgba(255, 255, 255, 0.3);
  color: #fff;
}
.vt__btn--linha:hover {
  border-color: #fff;
}
.vt__btn--escuro {
  background: var(--mv-ink);
  color: #fff;
}
.vt__btn--escuro:hover:not(:disabled) {
  background: #2a2d31;
}
.vt__fatos {
  display: flex;
  flex-wrap: wrap;
  gap: 1.25rem 2.5rem;
  margin: 3rem 0 0;
  padding-top: 1.5rem;
  border-top: 1px solid rgba(255, 255, 255, 0.14);
}
.vt__fatos div {
  display: grid;
  gap: 0.2rem;
}
.vt__fatos dt {
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.6);
}
.vt__fatos dd {
  display: flex;
  align-items: center;
  gap: 0.3rem;
  margin: 0;
  font-family: var(--font-display);
  font-size: 1.7rem;
  line-height: 1;
}
.vt__fatos dd a {
  font-family: var(--font-heavy);
  font-weight: 700;
  font-size: 1rem;
  color: #fff;
}
.vt__estrela {
  color: #f5b93a;
}
.vt__retrato {
  position: relative;
  margin: 0;
  animation: vt-revela 1.1s 0.1s var(--ease-out) both;
}
.vt__retrato img,
.vt__mono {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 5;
  object-fit: cover;
  border-radius: 4px;
}
.vt__mono {
  display: grid;
  place-items: center;
  background: var(--mv-green);
  font-family: var(--font-display);
  font-size: clamp(5rem, 14vw, 9rem);
  color: rgba(255, 255, 255, 0.92);
}
.vt__retrato figcaption {
  display: grid;
  gap: 0.15rem;
  margin-top: 0.9rem;
  padding-left: 0.9rem;
  border-left: 1px solid var(--mv-green-bright);
}
.vt__retrato figcaption strong {
  font-family: var(--font-heavy);
  font-size: 0.95rem;
}
.vt__retrato figcaption span {
  font-size: 0.82rem;
  color: rgba(255, 255, 255, 0.6);
}
.vt__volta {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
  padding: 0.8rem 1rem;
  background: rgba(255, 255, 255, 0.06);
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.85);
}
.vt__volta a {
  color: #fff;
  font-weight: 800;
}
@keyframes vt-sobe {
  from {
    opacity: 0;
    transform: translateY(22px);
  }
}
@keyframes vt-revela {
  from {
    clip-path: inset(100% 0 0 0);
  }
  to {
    clip-path: inset(0 0 0 0);
  }
}
@media (max-width: 860px) {
  .vt__heroi-in {
    grid-template-columns: 1fr;
    align-items: start;
  }
  /* No celular o retrato vira uma assinatura compacta acima do título, em
     vez de um bloco que ocupa a primeira tela inteira. */
  .vt__retrato {
    order: -1;
    display: flex;
    align-items: center;
    gap: 0.9rem;
    max-width: none;
  }
  .vt__retrato img,
  .vt__mono {
    width: 64px;
    height: 64px;
    flex-shrink: 0;
    aspect-ratio: 1;
    font-size: 1.6rem;
  }
  .vt__retrato figcaption {
    margin: 0;
    padding: 0;
    border: 0;
  }
}

/* ---- títulos de seção ---- */
.vt__h2 {
  margin: 0;
  font-family: var(--font-display);
  font-weight: 400;
  font-size: clamp(2.2rem, 5.5vw, 3.8rem);
  line-height: 1.06;
  text-transform: uppercase;
  text-wrap: balance;
}
.vt__sec-head {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-end;
  gap: 1rem 3rem;
  margin-bottom: clamp(2rem, 4vw, 3rem);
}
.vt__sec-head p {
  margin: 0;
  max-width: 44ch;
  color: var(--mv-muted);
  line-height: 1.6;
}

/* ---- manifesto ---- */
.vt__manifesto {
  padding-block: clamp(4rem, 10vw, 7.5rem);
}
.vt__manifesto-in {
  display: grid;
  grid-template-columns: 1.2fr 0.8fr;
  gap: clamp(2.5rem, 7vw, 6rem);
  align-items: start;
}
.vt__sobre {
  margin: 0;
}
.vt__sobre p {
  margin: 0;
  font-family: var(--font-heavy);
  font-weight: 500;
  font-size: clamp(1.3rem, 2.8vw, 1.9rem);
  line-height: 1.4;
  letter-spacing: -0.015em;
  color: var(--mv-ink);
  text-wrap: pretty;
  white-space: pre-line;
}
.vt__sobre footer {
  margin-top: 1.5rem;
  font-family: var(--font-heavy);
  font-weight: 700;
  color: var(--mv-hl);
}
.vt__difs {
  margin: 0;
  padding: 0;
  list-style: none;
}
.vt__difs li {
  display: grid;
  gap: 0.3rem;
  padding: 1.25rem 0;
  border-top: 1px solid var(--mv-line-strong);
}
.vt__difs li:last-child {
  border-bottom: 1px solid var(--mv-line-strong);
}
.vt__difs strong {
  font-family: var(--font-heavy);
  font-weight: 800;
  font-size: 1.05rem;
}
.vt__difs span {
  color: var(--mv-muted);
  line-height: 1.55;
}
@media (max-width: 860px) {
  .vt__manifesto-in {
    grid-template-columns: 1fr;
  }
}

/* ---- planos: carta de serviços ---- */
.vt__planos {
  padding-block: clamp(4rem, 10vw, 7rem);
  background: var(--vt-pedra);
}
.vt__vazio {
  padding: 2rem;
  text-align: center;
  color: var(--mv-muted);
}
.vt__carta {
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 0.75rem;
}
.vt__plano {
  display: grid;
  grid-template-columns: 1.15fr 1fr auto;
  gap: clamp(1.25rem, 3vw, 2.5rem);
  align-items: start;
  padding: clamp(1.5rem, 3vw, 2.25rem);
  border-radius: 20px;
  background: #fff;
  transition:
    transform 0.35s var(--ease-out),
    box-shadow 0.35s var(--ease-out);
}
.vt__plano:hover {
  transform: translateY(-3px);
  box-shadow: 0 24px 50px -30px rgba(0, 0, 0, 0.3);
}
.vt__plano--destaque {
  background: var(--vt-noite);
  color: #fff;
}
.vt__selo {
  display: inline-block;
  margin: 0 0 0.75rem;
  padding: 0.3rem 0.7rem;
  border-radius: 999px;
  background: var(--mv-green);
  color: #fff;
  font-family: var(--font-heavy);
  font-weight: 750;
  font-size: 0.75rem;
}
.vt__plano-nome {
  margin: 0;
  font-family: var(--font-display);
  font-weight: 400;
  font-size: clamp(1.8rem, 3.6vw, 2.5rem);
  line-height: 1;
  text-transform: uppercase;
}
.vt__plano-desc {
  margin: 0.75rem 0 0;
  line-height: 1.55;
  color: var(--mv-muted);
  max-width: 44ch;
}
.vt__plano--destaque .vt__plano-desc {
  color: rgba(255, 255, 255, 0.72);
}
.vt__plano-forms {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin: 1.1rem 0 0;
  padding: 0;
  list-style: none;
}
.vt__plano-forms li {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.25rem 0.6rem;
  border-radius: 999px;
  background: var(--vt-pedra);
  font-size: 0.76rem;
  font-weight: 600;
}
.vt__plano--destaque .vt__plano-forms li {
  background: rgba(255, 255, 255, 0.1);
}
.vt__plano-itens {
  display: grid;
  gap: 0.6rem;
  margin: 0;
  padding: 0;
  list-style: none;
}
.vt__plano-itens li {
  display: flex;
  gap: 0.55rem;
  line-height: 1.45;
  font-size: 0.95rem;
}
.vt__plano-itens .q-icon {
  flex-shrink: 0;
  margin-top: 0.15rem;
  color: var(--mv-hl);
}
.vt__plano--destaque .vt__plano-itens .q-icon {
  color: var(--mv-green-bright);
}
.vt__plano-preco {
  display: grid;
  justify-items: end;
  text-align: right;
  min-width: 190px;
}
.vt__valor {
  margin: 0;
  font-family: var(--font-display);
  font-size: clamp(2.2rem, 4.2vw, 3rem);
  line-height: 1;
  white-space: nowrap;
}
.vt__parc {
  margin: 0.35rem 0 0;
  font-size: 0.85rem;
  color: var(--mv-muted);
}
.vt__plano--destaque .vt__parc {
  color: rgba(255, 255, 255, 0.65);
}
.vt__plano-preco .vt__btn {
  margin-top: 1.25rem;
}
.vt__seguro {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  margin: 1.75rem 0 0;
  font-size: 0.85rem;
  color: var(--mv-muted);
}
@media (max-width: 960px) {
  .vt__plano {
    grid-template-columns: 1fr 1fr;
  }
  .vt__plano-preco {
    grid-column: 1 / -1;
    grid-template-columns: 1fr auto;
    align-items: center;
    justify-items: start;
    text-align: left;
    padding-top: 1.25rem;
    border-top: 1px solid var(--mv-line);
  }
  .vt__plano--destaque .vt__plano-preco {
    border-top-color: rgba(255, 255, 255, 0.12);
  }
  .vt__plano-preco .vt__btn {
    grid-row: 1 / span 2;
    grid-column: 2;
    margin-top: 0;
  }
}
@media (max-width: 620px) {
  .vt__plano {
    grid-template-columns: 1fr;
  }
  .vt__plano-preco {
    grid-template-columns: 1fr;
  }
  .vt__plano-preco .vt__btn {
    grid-row: auto;
    grid-column: auto;
    margin-top: 1rem;
    justify-content: center;
    width: 100%;
  }
}

/* ---- como funciona ---- */
.vt__como {
  padding-block: clamp(4rem, 10vw, 7rem);
}
.vt__passos {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: clamp(1.5rem, 3vw, 2.5rem);
  margin: clamp(2rem, 4vw, 3rem) 0 0;
  padding: 0;
  list-style: none;
  counter-reset: passo;
}
.vt__passos li {
  display: grid;
  align-content: start;
  gap: 0.5rem;
  padding-top: 1.25rem;
  border-top: 2px solid var(--mv-ink);
}
.vt__passo-n {
  font-family: var(--font-display);
  font-size: 2.6rem;
  line-height: 1;
  color: var(--mv-hl);
}
.vt__passos strong {
  font-family: var(--font-heavy);
  font-weight: 800;
  font-size: 1.08rem;
}
.vt__passos li > span:last-child {
  color: var(--mv-muted);
  line-height: 1.55;
  font-size: 0.95rem;
}
@media (max-width: 860px) {
  .vt__passos {
    grid-template-columns: 1fr 1fr;
  }
}
@media (max-width: 520px) {
  .vt__passos {
    grid-template-columns: 1fr;
  }
}

/* ---- depoimentos ---- */
.vt__depo {
  padding-block: clamp(4rem, 10vw, 7rem);
  background: var(--vt-pedra);
}
.vt__nota-geral {
  display: flex;
  align-items: center;
  gap: 0.9rem;
}
.vt__nota-n {
  font-family: var(--font-display);
  font-size: 3.4rem;
  line-height: 1;
  color: var(--mv-ink);
}
.vt__nota-geral > span:last-child {
  display: grid;
  gap: 0.2rem;
  font-size: 0.88rem;
}
.vt__estrelas {
  display: inline-flex;
  color: #d99a1e;
}
.vt__quotes {
  columns: 3 280px;
  column-gap: 1rem;
}
.vt__quote {
  break-inside: avoid;
  margin: 0 0 1rem;
  padding: 1.5rem;
  border-radius: 18px;
  background: #fff;
}
.vt__quote blockquote {
  margin: 0;
  font-size: 1.02rem;
  line-height: 1.6;
  color: var(--mv-ink);
}
.vt__quote figcaption {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 1rem;
  font-family: var(--font-heavy);
  font-weight: 700;
  font-size: 0.88rem;
}

/* ---- fecho e rodapé ---- */
.vt__fecho {
  padding-block: clamp(4rem, 10vw, 7rem);
  background: var(--mv-green);
  color: #fff;
}
.vt__fecho-in {
  display: grid;
  justify-items: start;
}
.vt__fecho .vt__h2 {
  max-width: 16ch;
}
.vt__fecho .vt__btn--cheio {
  background: #fff;
  color: var(--mv-ink);
}
.vt__fecho .vt__btn--cheio:hover {
  background: var(--vt-pedra);
}
.vt__fecho .vt__btn--linha {
  border-color: rgba(255, 255, 255, 0.5);
}
.vt__rodape {
  padding-block: 1.75rem;
  background: var(--vt-noite);
  color: rgba(255, 255, 255, 0.62);
  font-size: 0.85rem;
}
.vt__rodape-in {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}
.vt__metodo {
  display: inline-flex;
  align-items: center;
  gap: 0.6rem;
}
.vt__metodo img {
  height: 26px;
  width: auto;
}
@media (prefers-reduced-motion: reduce) {
  .vt__h1,
  .vt__sub,
  .vt__retrato {
    animation: none;
  }
  .vt__btn,
  .vt__plano,
  .vt__bar {
    transition: none;
  }
  .vt__btn:hover:not(:disabled),
  .vt__plano:hover {
    transform: none;
  }
}
</style>
