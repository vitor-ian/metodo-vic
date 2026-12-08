<template>
  <main
    class="vt"
    :class="[
      `vt--${pagina.tema || 'escuro'}`,
      `vt--f-${pagina.fonte || 'impacto'}`
    ]"
    :style="estilo"
  >
    <!-- ================= carregando / indisponível ================= -->
    <div v-if="estado === 'carregando'" class="vt__centro">
      <q-spinner size="36px" class="vt__spin" />
    </div>
    <div v-else-if="estado === 'indisponivel'" class="vt__centro vt__off">
      <img src="/img/logo-curso-metodo-vic.png" alt="Método VIC" width="200" />
      <h1 class="vt__h2">{{ $t('vitrine.offTitulo') }}</h1>
      <p>{{ $t('vitrine.offTexto') }}</p>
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
      <header class="vt__bar" :class="{ 'vt__bar--rolou': rolou }">
        <div class="vt__bar-in">
          <a href="#topo" class="vt__marca">{{ dados.nome }}</a>
          <nav class="vt__nav" :aria-label="$t('vitrine.nav')">
            <a href="#planos">{{ $t('vitrine.navPlanos') }}</a>
            <a v-if="temAntesDepois" href="#resultados">{{
              $t('vitrine.navResultados')
            }}</a>
            <a v-if="secao('como')" href="#como">{{ $t('vitrine.navComo') }}</a>
            <a v-if="temDepoimentos" href="#depoimentos">{{
              $t('vitrine.navDepoimentos')
            }}</a>
            <a v-if="temFaq" href="#duvidas">{{ $t('vitrine.navDuvidas') }}</a>
          </nav>
          <a href="#planos" class="vt__btn vt__btn--cor vt__btn--p">{{
            $t('vitrine.contratar')
          }}</a>
        </div>
      </header>

      <!-- ================= herói ================= -->
      <section id="topo" class="vt__heroi">
        <div class="vt__brilho" aria-hidden="true" />
        <div class="vt__wrap vt__heroi-in">
          <div class="vt__heroi-txt">
            <p class="vt__assina vt-in" style="--i: 0">
              <span class="vt__ponto" aria-hidden="true" />
              {{ $t('vitrine.assina', { nome: dados.nome }) }}
              <template v-if="dados.cidade"> · {{ dados.cidade }}</template>
            </p>
            <h1 class="vt__h1" :aria-label="pagina.titulo">
              <template v-for="(p, i) in palavrasTitulo" :key="i">
                <span
                  class="vt__palavra"
                  aria-hidden="true"
                  :style="{ '--i': i + 1 }"
                  >{{ p }}</span
                >{{ ' ' }}
              </template>
            </h1>
            <p
              class="vt__sub vt-in"
              :style="{ '--i': palavrasTitulo.length + 1 }"
            >
              {{ pagina.subtitulo }}
            </p>

            <div
              class="vt__acoes vt-in"
              :style="{ '--i': palavrasTitulo.length + 2 }"
            >
              <a href="#planos" class="vt__btn vt__btn--cor">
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
          </div>

          <figure class="vt__retrato vt-in" style="--i: 2">
            <div class="vt__retrato-moldura">
              <img v-if="foto" :src="foto" :alt="dados.nome" />
              <div v-else class="vt__mono" aria-hidden="true">
                {{ iniciais }}
              </div>
            </div>
            <figcaption class="vt__retrato-nome">
              <strong>{{ dados.nome }}</strong>
              <span>{{ $t('vitrine.cargo') }}</span>
            </figcaption>
            <p v-if="aval?.total" class="vt__flutua vt__flutua--nota">
              <q-icon name="star" size="18px" />
              <strong>{{ formatarNota(aval.media) }}</strong>
              <span>{{
                $t('vitrine.avaliacoesN', { n: aval.total }, aval.total)
              }}</span>
            </p>
            <p v-if="menorPreco !== null" class="vt__flutua vt__flutua--preco">
              <span>{{ $t('vitrine.aPartir') }}</span>
              <strong>{{ moeda(menorPreco) }}</strong>
            </p>
          </figure>
        </div>

        <div v-if="pedidosAnteriores.length" class="vt__wrap">
          <div class="vt__volta">
            <q-icon name="receipt_long" size="18px" />
            <span>{{
              $t('vitrine.voltaPedido', { plano: pedidosAnteriores[0].plano })
            }}</span>
            <router-link
              :to="`/pedido/${pedidosAnteriores[0].id}?t=${pedidosAnteriores[0].token}`"
              >{{ $t('vitrine.voltaLink') }}</router-link
            >
          </div>
        </div>
      </section>

      <!-- ================= faixa de serviços ================= -->
      <div class="vt__faixa" aria-hidden="true">
        <div class="vt__faixa-trilho">
          <span v-for="n in 2" :key="n" class="vt__faixa-grupo">
            <template v-for="s in servicos" :key="`${n}-${s}`">
              <span>{{ s }}</span>
              <span class="vt__faixa-sep">✦</span>
            </template>
          </span>
        </div>
      </div>

      <!-- ================= manifesto ================= -->
      <section v-if="secao('manifesto')" class="vt__manifesto">
        <div class="vt__wrap vt__manifesto-in">
          <blockquote class="vt__sobre vt-rev">
            <p>{{ pagina.sobre }}</p>
            <footer>{{ dados.nome }}</footer>
          </blockquote>
          <div class="vt__lado">
            <dl v-if="numeros.length" class="vt__numeros vt-rev">
              <div v-for="n in numeros" :key="n.id">
                <dt>{{ n.rotulo }}</dt>
                <dd>
                  <span :ref="el => registrarContador(el, n)">{{
                    n.texto
                  }}</span>
                </dd>
              </div>
            </dl>
            <ul class="vt__difs">
              <li v-for="(d, i) in pagina.diferenciais" :key="i" class="vt-rev">
                <span class="vt__dif-marca" aria-hidden="true" />
                <div>
                  <strong>{{ d.titulo }}</strong>
                  <span>{{ d.texto }}</span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <!-- ================= antes e depois ================= -->
      <section v-if="temAntesDepois" id="resultados" class="vt__ad vt-inv">
        <div class="vt__wrap">
          <header class="vt__cab vt-rev">
            <h2 class="vt__h2">{{ $t('vitrine.adTitulo') }}</h2>
            <p>{{ $t('vitrine.adSub') }}</p>
          </header>
          <div
            class="vt__ad-trilho"
            :class="{ 'vt__ad-trilho--poucos': antesDepois.length < 3 }"
          >
            <AntesDepois
              v-for="(a, i) in antesDepois"
              :key="i"
              class="vt__ad-item vt-rev"
              :antes="urlDaFoto(a.antes)"
              :depois="urlDaFoto(a.depois)"
              :legenda="a.legenda"
              :rotulo-antes="$t('vitrine.antes')"
              :rotulo-depois="$t('vitrine.depois')"
            />
          </div>
        </div>
      </section>

      <!-- ================= planos ================= -->
      <section id="planos" class="vt__planos">
        <div class="vt__wrap">
          <header class="vt__cab vt-rev">
            <h2 class="vt__h2">{{ $t('vitrine.planosTitulo') }}</h2>
            <p>{{ $t('vitrine.planosSub') }}</p>
          </header>

          <div v-if="!dados.planos.length" class="vt__vazio">
            {{ $t('vitrine.semPlanos') }}
          </div>

          <ol class="vt__carta" :class="`vt__carta--${dados.planos.length}`">
            <li
              v-for="p in dados.planos"
              :key="p.id"
              class="vt__plano vt-rev"
              :class="{ 'vt__plano--destaque': p.destaque }"
            >
              <p v-if="p.destaque" class="vt__selo">
                {{ $t('vitrine.maisEscolhido') }}
              </p>
              <h3 class="vt__plano-nome">{{ p.nome }}</h3>
              <p class="vt__plano-desc">{{ p.descricao }}</p>
              <div class="vt__plano-preco">
                <p class="vt__valor">{{ moeda(p.preco_centavos) }}</p>
                <p v-if="p.parcelas > 1" class="vt__parc">
                  {{
                    $t('vitrine.ate', {
                      n: p.parcelas,
                      valor: moeda(Math.ceil(p.preco_centavos / p.parcelas))
                    })
                  }}
                </p>
              </div>
              <ul class="vt__plano-forms">
                <li v-for="f in formsDe(p)" :key="f.id">
                  <q-icon :name="f.icon" size="15px" />
                  {{ tr(f.nome, 'pt-BR') }}
                </li>
              </ul>
              <ul class="vt__plano-itens">
                <li v-for="(item, i) in p.itens" :key="i">
                  <q-icon name="check" size="16px" />
                  {{ item }}
                </li>
              </ul>
              <button
                type="button"
                class="vt__btn vt__plano-btn"
                :class="p.destaque ? 'vt__btn--tinta' : 'vt__btn--cor'"
                :disabled="dados.previa"
                :title="dados.previa ? $t('vitrine.previaCompra') : undefined"
                @click="contratar(p)"
              >
                {{ $t('vitrine.escolher') }}
                <q-icon name="arrow_forward" size="18px" />
              </button>
            </li>
          </ol>
          <p class="vt__seguro">
            <q-icon name="lock" size="16px" />
            {{ $t('vitrine.seguro') }}
          </p>
        </div>
      </section>

      <!-- ================= como funciona (sequência de verdade) ============ -->
      <section v-if="secao('como')" id="como" class="vt__como vt-inv">
        <div class="vt__wrap">
          <h2 class="vt__h2 vt-rev">{{ $t('vitrine.comoTitulo') }}</h2>
          <ol class="vt__passos">
            <li v-for="n in 4" :key="n" class="vt-rev">
              <span class="vt__passo-n">{{ n }}</span>
              <strong>{{ $t(`vitrine.passo${n}`) }}</strong>
              <span>{{ $t(`vitrine.passo${n}Texto`) }}</span>
            </li>
          </ol>
        </div>
      </section>

      <!-- ================= depoimentos ================= -->
      <section v-if="temDepoimentos" id="depoimentos" class="vt__depo">
        <div class="vt__wrap">
          <header class="vt__cab vt__cab--linha vt-rev">
            <h2 class="vt__h2">{{ $t('vitrine.depoTitulo') }}</h2>
            <p v-if="aval?.total" class="vt__nota-geral">
              <span class="vt__nota-n">{{ formatarNota(aval.media) }}</span>
              <span>
                <span
                  class="vt__estrelas"
                  role="img"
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

          <figure class="vt__destaque vt-rev">
            <blockquote>“{{ depoimentos[atual].texto }}”</blockquote>
            <figcaption>
              <span class="vt__depo-avatar" aria-hidden="true">{{
                depoimentos[atual].nome.slice(0, 1)
              }}</span>
              <span>
                <strong>{{ depoimentos[atual].nome }}</strong>
                <span v-if="depoimentos[atual].detalhe">{{
                  depoimentos[atual].detalhe
                }}</span>
              </span>
            </figcaption>
          </figure>

          <div v-if="depoimentos.length > 1" class="vt__depo-nav">
            <button
              type="button"
              class="vt__seta"
              :aria-label="$t('vitrine.depoAnterior')"
              @click="passar(-1)"
            >
              <q-icon name="arrow_back" size="20px" />
            </button>
            <div class="vt__pontos" role="tablist">
              <button
                v-for="(d, i) in depoimentos"
                :key="i"
                type="button"
                role="tab"
                :aria-selected="atual === i"
                :aria-label="`${i + 1} · ${d.nome}`"
                @click="atual = i"
              />
            </div>
            <button
              type="button"
              class="vt__seta"
              :aria-label="$t('vitrine.depoProximo')"
              @click="passar(1)"
            >
              <q-icon name="arrow_forward" size="20px" />
            </button>
          </div>
        </div>
      </section>

      <!-- ================= perguntas ================= -->
      <section v-if="temFaq" id="duvidas" class="vt__faq">
        <div class="vt__wrap vt__faq-in">
          <h2 class="vt__h2 vt-rev">{{ $t('vitrine.faqTitulo') }}</h2>
          <div class="vt__faq-lista">
            <details
              v-for="(f, i) in faq"
              :key="i"
              class="vt__pergunta vt-rev"
              :open="i === 0"
            >
              <summary>
                <span>{{ f.p }}</span>
                <span class="vt__mais" aria-hidden="true" />
              </summary>
              <p>{{ f.r }}</p>
            </details>
          </div>
        </div>
      </section>

      <!-- ================= fecho ================= -->
      <section class="vt__fecho">
        <div class="vt__wrap vt__fecho-in">
          <h2 class="vt__fecho-h vt-rev">
            {{ pagina.fecho || $t('vitrine.fechoTitulo') }}
          </h2>
          <div class="vt__acoes vt-rev">
            <a href="#planos" class="vt__btn vt__btn--tinta">
              {{ $t('vitrine.verPlanos') }}
              <q-icon name="arrow_upward" size="18px" />
            </a>
            <a
              v-if="zap"
              :href="zap"
              target="_blank"
              rel="noopener"
              class="vt__btn vt__btn--linha-tinta"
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
          <a
            v-if="dados.instagram"
            :href="`https://instagram.com/${dados.instagram}`"
            target="_blank"
            rel="noopener"
            >@{{ dados.instagram }}</a
          >
          <span class="vt__metodo">
            {{ $t('vitrine.formado') }}
            <img src="/img/logo-curso-metodo-vic.png" alt="Método VIC" />
          </span>
        </div>
      </footer>

      <!-- Celular: atalho para os planos depois do herói. -->
      <div
        class="vt__movel"
        :class="{ 'vt__movel--on': mostrarMovel }"
        :aria-hidden="!mostrarMovel"
      >
        <span v-if="menorPreco !== null">
          <small>{{ $t('vitrine.aPartir') }}</small>
          <strong>{{ moeda(menorPreco) }}</strong>
        </span>
        <a
          href="#planos"
          class="vt__btn vt__btn--cor"
          :tabindex="mostrarMovel ? 0 : -1"
          >{{ $t('vitrine.verPlanos') }}</a
        >
      </div>

      <CheckoutDialog
        v-model="checkout.aberto"
        :plano="checkout.plano"
        :slug="slug"
        :barbeiro="dados.nome"
        :estilo="estilo"
      />
    </template>
  </main>
</template>

<script setup>
import { ref, reactive, computed, watch, onMounted, onBeforeUnmount } from 'vue'
import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import BrandIcon from '@/components/ui/BrandIcon.vue'
import CheckoutDialog from '@/components/CheckoutDialog.vue'
import AntesDepois from '@/components/AntesDepois.vue'
import { supabase } from '@/config/supabase.js'
import { moeda as moedaEm } from '@/config/site.js'
import { formulariosAtuais, todosFormularios, tr } from '@/data/formularios.js'
import {
  paginaCompleta,
  estiloDaVitrine,
  carregarFonte,
  secaoVisivel,
  urlDaFoto
} from '@/composables/usePagina.js'
import { linkWhatsapp } from '@/utils/whatsapp.js'
import { iniciais as iniciaisDe } from '@/utils/datas.js'

/**
 * A página do barbeiro é sempre em português: ela é dele, com o texto dele.
 * O idioma do resto do site volta ao sair daqui.
 */
const { t, locale } = useI18n()
const idiomaAnterior = locale.value
locale.value = 'pt-BR'

const route = useRoute()
const slug = String(route.params.slug || '').toLowerCase()

const estado = ref('carregando')
const dados = ref(null)
const rolou = ref(false)
const mostrarMovel = ref(false)
const checkout = reactive({ aberto: false, plano: null })
const pedidosAnteriores = ref([])
const atual = ref(0)
const ano = new Date().getFullYear()

const moeda = v => moedaEm(v, 'pt-BR')
const pagina = computed(() => paginaCompleta(t, dados.value || {}))
const estilo = computed(() => estiloDaVitrine(pagina.value))
const secao = id => secaoVisivel(pagina.value, id)
const foto = computed(() => urlDaFoto(pagina.value.foto))
const aval = computed(() => dados.value?.avaliacoes || null)
const iniciais = computed(() => iniciaisDe(dados.value?.nome || 'MV'))

const palavrasTitulo = computed(() =>
  String(pagina.value.titulo || '')
    .split(/\s+/)
    .filter(Boolean)
)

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

/** Serviços da faixa: os formulários que os planos ativos oferecem. */
const servicos = computed(() => {
  const ids = new Set(
    (dados.value?.planos || []).flatMap(p =>
      formulariosAtuais(p.formularios).map(f => f.id)
    )
  )
  const lista = todosFormularios
    .filter(f => !ids.size || ids.has(f.id))
    .map(f => tr(f.nome, 'pt-BR'))
  return lista.length ? lista : [t('vitrine.cargo')]
})

const antesDepois = computed(() =>
  (pagina.value.antes_depois || []).filter(a => a?.antes && a?.depois)
)
const temAntesDepois = computed(
  () => secao('antes_depois') && antesDepois.value.length > 0
)

/** Depoimentos escritos pelo barbeiro primeiro, depois as avaliações. */
const depoimentos = computed(() => {
  const proprios = (pagina.value.depoimentos || [])
    .filter(d => d?.texto?.trim())
    .map(d => ({
      nome: d.nome?.trim() || t('vitrine.cliente'),
      texto: d.texto.trim(),
      detalhe: d.detalhe?.trim() || ''
    }))
  const avaliacoes = (aval.value?.depoimentos || []).map(d => ({
    nome: d.nome || t('vitrine.cliente'),
    texto: d.comentario,
    detalhe: '★'.repeat(d.nota || 5)
  }))
  return [...proprios, ...avaliacoes]
})
const temDepoimentos = computed(
  () => secao('depoimentos') && depoimentos.value.length > 0
)

const faq = computed(() =>
  (pagina.value.faq || []).filter(f => f?.p?.trim() && f?.r?.trim())
)
const temFaq = computed(() => secao('faq') && faq.value.length > 0)

/** Números do manifesto: só os que existem. */
const numeros = computed(() => {
  const lista = []
  const inteiro = (id, valor, rotulo, sufixo = '') => {
    const n = Math.round(Number(valor) || 0)
    if (n > 0)
      lista.push({
        id,
        valor: n,
        sufixo,
        texto: `${n.toLocaleString('pt-BR')}${sufixo}`,
        rotulo
      })
  }
  inteiro('anos', pagina.value.anos, t('vitrine.anos'))
  inteiro('atendidos', pagina.value.atendidos, t('vitrine.atendimentos'), '+')
  if (aval.value?.total) {
    lista.push({
      id: 'nota',
      valor: Number(aval.value.media),
      decimais: 1,
      texto: formatarNota(aval.value.media),
      rotulo: t('vitrine.notaMedia')
    })
  }
  return lista
})

function formsDe(plano) {
  return formulariosAtuais(plano.formularios)
}

function formatarNota(n) {
  return Number(n || 0).toLocaleString('pt-BR', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1
  })
}

function contratar(plano) {
  if (dados.value.previa) return
  checkout.plano = plano
  checkout.aberto = true
}

function passar(d) {
  const n = depoimentos.value.length
  atual.value = (atual.value + d + n) % n
}

/* ---- números que contam até o valor quando aparecem ----
   O valor final já está no HTML; a contagem só acontece se der para ver. */
const reduzido =
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
let observador = null
const contados = new WeakSet()

function registrarContador(el, n) {
  if (!el || reduzido || contados.has(el) || !observador) return
  el.dataset.valor = n.valor
  el.dataset.decimais = n.decimais || 0
  el.dataset.sufixo = n.sufixo || ''
  observador.observe(el)
}

function contar(el) {
  contados.add(el)
  const fim = Number(el.dataset.valor)
  const dec = Number(el.dataset.decimais)
  const suf = el.dataset.sufixo
  const inicio = performance.now()
  const dur = 1400
  const passo = agora => {
    const p = Math.min(1, (agora - inicio) / dur)
    const e = 1 - Math.pow(1 - p, 4)
    el.textContent =
      (fim * e).toLocaleString('pt-BR', {
        minimumFractionDigits: dec,
        maximumFractionDigits: dec
      }) + (p === 1 ? suf : '')
    if (p < 1) requestAnimationFrame(passo)
  }
  requestAnimationFrame(passo)
}

/** Descrição e cartão de compartilhamento com o texto da página do barbeiro. */
function metaPagina(titulo, descricao) {
  const texto = String(descricao).replace(/\s+/g, ' ').trim().slice(0, 160)
  const definir = (atributo, chave, valor) => {
    let el = document.head.querySelector(`meta[${atributo}="${chave}"]`)
    if (!el) {
      el = document.createElement('meta')
      el.setAttribute(atributo, chave)
      document.head.appendChild(el)
    }
    el.setAttribute('content', valor)
  }
  if (texto) {
    definir('name', 'description', texto)
    definir('property', 'og:description', texto)
  }
  definir('property', 'og:title', titulo)
  definir('property', 'og:url', location.origin + location.pathname)
}

function aoRolar() {
  rolou.value = window.scrollY > 40
  mostrarMovel.value = window.scrollY > window.innerHeight * 0.85
}

watch(
  dados,
  () => {
    if (dados.value) {
      document.title = `${dados.value.nome} · ${pagina.value.titulo}`
      metaPagina(
        document.title,
        pagina.value.subtitulo || pagina.value.titulo || ''
      )
      carregarFonte(pagina.value.fonte)
    }
  },
  { immediate: true }
)

onMounted(async () => {
  window.addEventListener('scroll', aoRolar, { passive: true })
  if (!reduzido && 'IntersectionObserver' in window) {
    observador = new IntersectionObserver(
      entradas => {
        for (const e of entradas) {
          if (e.isIntersecting && !contados.has(e.target)) {
            observador.unobserve(e.target)
            contar(e.target)
          }
        }
      },
      { threshold: 0.6 }
    )
  }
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

onBeforeUnmount(() => {
  window.removeEventListener('scroll', aoRolar)
  observador?.disconnect()
  locale.value = idiomaAnterior
})
</script>

<style scoped>
/* =====================================================================
   Página do barbeiro. Cor, fontes e tema vêm de estiloDaVitrine()
   (--vt-*). Seções `.vt-inv` usam o tema oposto (--vti-*), para dar
   ritmo sem inventar cores novas.
   ===================================================================== */
.vt {
  --vt-ease: cubic-bezier(0.22, 1, 0.36, 1);
  display: block;
  min-height: 100vh;
  background: var(--vt-bg);
  color: var(--vt-ink);
  font-family: var(--vt-texto);
  overflow-x: clip;
}
.vt-inv {
  --vt-bg: var(--vti-bg);
  --vt-sup: var(--vti-sup);
  --vt-ink: var(--vti-ink);
  --vt-soft: var(--vti-soft);
  --vt-linha: var(--vti-linha);
  --vt-acc: var(--vti-acc);
  background: var(--vt-bg);
  color: var(--vt-ink);
}
.vt__wrap {
  width: 100%;
  max-width: 1200px;
  margin-inline: auto;
  padding-inline: clamp(1.25rem, 5vw, 3rem);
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
}
.vt--claro .vt__off img {
  filter: invert(1);
}
.vt__spin {
  color: var(--vt-acc);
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

/* ---- tipografia ---- */
.vt__h1,
.vt__h2,
.vt__fecho-h,
.vt__plano-nome,
.vt__marca {
  font-family: var(--vt-titulo);
  font-weight: var(--vt-titulo-peso);
  letter-spacing: var(--vt-titulo-espaco);
  line-height: var(--vt-titulo-altura);
  text-transform: var(--vt-titulo-caixa);
  text-wrap: balance;
}
.vt__h1 {
  margin: 0;
  font-size: clamp(2.7rem, 6.4vw, 5.6rem);
}
.vt__h2 {
  margin: 0;
  font-size: clamp(2.1rem, 4.4vw, 3.6rem);
}
/* Acentos e cedilha em maiúsculas precisam de respiro entre linhas. */
.vt--f-impacto .vt__h1,
.vt--f-impacto .vt__h2,
.vt--f-impacto .vt__fecho-h,
.vt--f-geometrica .vt__h1,
.vt--f-geometrica .vt__h2,
.vt--f-geometrica .vt__fecho-h {
  line-height: 1.12;
}

/* ---- botões ---- */
.vt__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.55rem;
  min-height: 52px;
  padding: 0.85rem 1.6rem;
  border: 1.5px solid transparent;
  border-radius: var(--vt-raio);
  font-family: var(--vt-texto);
  font-weight: 700;
  font-size: 0.98rem;
  text-decoration: none;
  cursor: pointer;
  transition:
    transform 0.35s var(--vt-ease),
    box-shadow 0.35s var(--vt-ease),
    background-color 0.2s,
    color 0.2s,
    border-color 0.2s;
}
.vt__btn:hover {
  transform: translateY(-2px);
}
.vt__btn:active {
  transform: translateY(0) scale(0.98);
}
.vt__btn:focus-visible {
  outline: 3px solid var(--vt-acc);
  outline-offset: 3px;
}
.vt__btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
  transform: none;
}
.vt__btn--p {
  min-height: 40px;
  padding: 0.5rem 1.1rem;
  font-size: 0.85rem;
}
.vt__btn--cor {
  background: var(--vt-cor);
  color: var(--vt-cor-tinta);
}
.vt__btn--cor:hover {
  box-shadow: 0 14px 34px -10px var(--vt-cor-brilho);
}
.vt__btn--linha {
  border-color: var(--vt-linha);
  color: var(--vt-ink);
}
.vt__btn--linha:hover {
  border-color: var(--vt-ink);
}
.vt__btn--tinta {
  background: var(--vt-cor-tinta);
  color: var(--vt-cor);
}
.vt__btn--linha-tinta {
  border-color: currentColor;
  color: var(--vt-cor-tinta);
}

/* ---- barra ---- */
.vt__bar {
  position: sticky;
  top: 0;
  z-index: var(--z-nav);
  transition:
    background-color 0.35s var(--vt-ease),
    box-shadow 0.35s var(--vt-ease);
}
.vt__bar--rolou {
  background: var(--vt-bg);
  box-shadow: 0 1px 0 var(--vt-linha);
}
.vt__bar-in {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  max-width: 1200px;
  margin-inline: auto;
  padding: 0.85rem clamp(1.25rem, 5vw, 3rem);
}
.vt__marca {
  min-width: 0;
  font-size: 1.3rem;
  line-height: 1.1;
  color: var(--vt-ink);
  text-decoration: none;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.vt__nav {
  display: flex;
  gap: 1.6rem;
  margin-left: auto;
}
.vt__nav a {
  position: relative;
  color: var(--vt-soft);
  text-decoration: none;
  font-weight: 600;
  font-size: 0.9rem;
  transition: color 0.2s;
}
.vt__nav a::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: -4px;
  height: 1.5px;
  background: currentColor;
  transform: scaleX(0);
  transform-origin: right;
  transition: transform 0.35s var(--vt-ease);
}
.vt__nav a:hover {
  color: var(--vt-ink);
}
.vt__nav a:hover::after {
  transform: scaleX(1);
  transform-origin: left;
}
.vt__bar .vt__btn {
  flex-shrink: 0;
}
@media (max-width: 900px) {
  .vt__nav {
    display: none;
  }
  .vt__bar .vt__btn {
    margin-left: auto;
  }
}

/* ---- herói ---- */
.vt__heroi {
  position: relative;
  padding: clamp(2.5rem, 6vw, 5rem) 0 clamp(3.5rem, 7vw, 6rem);
  isolation: isolate;
}
.vt__brilho {
  position: absolute;
  inset: -10% -10% auto auto;
  width: min(70vw, 900px);
  aspect-ratio: 1;
  background: radial-gradient(
    closest-side,
    var(--vt-cor-suave),
    transparent 72%
  );
  z-index: -1;
  pointer-events: none;
  animation: vt-flutua 14s ease-in-out infinite alternate;
}
@keyframes vt-flutua {
  to {
    transform: translate(-8%, 10%) scale(1.08);
  }
}
.vt__heroi-in {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 0.85fr);
  gap: clamp(2rem, 5vw, 5rem);
  align-items: center;
}
.vt__assina {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  margin: 0 0 1.5rem;
  font-weight: 600;
  font-size: 0.92rem;
  color: var(--vt-soft);
}
.vt__ponto {
  width: 8px;
  height: 8px;
  border-radius: 999px;
  background: var(--vt-acc);
  box-shadow: 0 0 0 0 var(--vt-cor-brilho);
  animation: vt-pulso 2.4s var(--vt-ease) infinite;
}
@keyframes vt-pulso {
  70% {
    box-shadow: 0 0 0 10px transparent;
  }
  100% {
    box-shadow: 0 0 0 0 transparent;
  }
}
.vt__palavra {
  display: inline-block;
  animation: vt-sobe 0.9s var(--vt-ease) both;
  animation-delay: calc(var(--i) * 70ms + 80ms);
}
.vt-in {
  animation: vt-sobe 0.9s var(--vt-ease) both;
  animation-delay: calc(var(--i) * 70ms + 80ms);
}
@keyframes vt-sobe {
  from {
    opacity: 0;
    transform: translateY(0.45em);
    filter: blur(6px);
  }
}
.vt__sub {
  margin: 1.5rem 0 0;
  max-width: 54ch;
  font-size: clamp(1.05rem, 1.5vw, 1.22rem);
  line-height: 1.6;
  color: var(--vt-soft);
  text-wrap: pretty;
}
.vt__acoes {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 2.25rem;
}

.vt__retrato {
  position: relative;
  margin: 0;
}
.vt__retrato-moldura {
  position: relative;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  border-radius: var(--vt-raio-card);
  background: var(--vt-sup);
}
.vt__retrato-moldura::after {
  content: '';
  position: absolute;
  inset: auto 0 0;
  height: 45%;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.55), transparent);
  pointer-events: none;
}
.vt__retrato img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  animation: vt-zoom 1.6s var(--vt-ease) both;
}
@keyframes vt-zoom {
  from {
    transform: scale(1.08);
  }
}
.vt__mono {
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
  font-family: var(--vt-titulo);
  font-weight: var(--vt-titulo-peso);
  font-size: clamp(4rem, 12vw, 9rem);
  color: var(--vt-acc);
  background:
    radial-gradient(circle at 30% 20%, var(--vt-cor-suave), transparent 60%),
    var(--vt-sup);
}
.vt__retrato-nome {
  position: absolute;
  left: 1.25rem;
  bottom: 1.1rem;
  z-index: 1;
  display: grid;
  color: #fff;
}
.vt__retrato-nome strong {
  font-weight: 700;
  font-size: 1.05rem;
}
.vt__retrato-nome span {
  font-size: 0.82rem;
  opacity: 0.85;
}
.vt__flutua {
  position: absolute;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 0.45rem;
  margin: 0;
  padding: 0.7rem 1rem;
  border-radius: 16px;
  background: var(--vti-bg);
  color: var(--vti-ink);
  box-shadow: 0 18px 40px -14px rgba(0, 0, 0, 0.45);
  font-size: 0.85rem;
  animation: vt-boia 6s ease-in-out infinite alternate;
}
.vt__flutua strong {
  font-weight: 800;
  font-size: 1.05rem;
}
.vt__flutua--nota {
  top: 1.5rem;
  left: -1.75rem;
}
.vt__flutua--nota .q-icon {
  color: #e2a400;
}
.vt__flutua--preco {
  right: -1.25rem;
  bottom: 4.5rem;
  flex-direction: column;
  align-items: flex-start;
  gap: 0;
  animation-delay: -3s;
}
.vt__flutua--preco span {
  font-size: 0.72rem;
  color: var(--vti-soft);
}
@keyframes vt-boia {
  to {
    transform: translateY(-10px);
  }
}
.vt__volta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
  margin-top: 2.5rem;
  padding: 0.85rem 1.1rem;
  border-radius: 14px;
  background: var(--vt-sup);
  font-size: 0.92rem;
}
.vt__volta a {
  color: var(--vt-acc);
  font-weight: 700;
}
@media (max-width: 860px) {
  .vt__heroi-in {
    grid-template-columns: minmax(0, 1fr);
  }
  .vt__retrato {
    order: -1;
    max-width: 420px;
    width: 100%;
  }
  .vt__retrato-moldura {
    aspect-ratio: 5 / 4;
  }
  .vt__flutua--nota {
    left: auto;
    right: 0.75rem;
    top: 0.75rem;
  }
  .vt__flutua--preco {
    display: none;
  }
}

/* ---- faixa de serviços ---- */
.vt__faixa {
  overflow: hidden;
  border-block: 1px solid var(--vt-linha);
  background: var(--vt-cor);
  color: var(--vt-cor-tinta);
}
.vt__faixa-trilho {
  display: flex;
  width: max-content;
  animation: vt-corre 38s linear infinite;
}
.vt__faixa-grupo {
  display: flex;
  align-items: center;
  gap: 1.75rem;
  padding: 1rem 0.875rem;
  font-family: var(--vt-titulo);
  font-weight: var(--vt-titulo-peso);
  text-transform: var(--vt-titulo-caixa);
  font-size: clamp(1.2rem, 2.2vw, 1.65rem);
  white-space: nowrap;
}
.vt__faixa-sep {
  font-size: 0.7em;
  opacity: 0.7;
}
@keyframes vt-corre {
  to {
    transform: translateX(-50%);
  }
}

/* ---- revelar ao rolar (só onde o navegador sabe ligar ao scroll) ----
   Sem suporte, tudo aparece normalmente. */
@supports (animation-timeline: view()) {
  .vt-rev {
    animation: vt-revela linear both;
    animation-timeline: view();
    animation-range: entry 0% entry 65%;
  }
  @keyframes vt-revela {
    from {
      opacity: 0;
      transform: translateY(48px);
    }
  }
}

/* ---- seções ---- */
.vt__manifesto,
.vt__ad,
.vt__planos,
.vt__como,
.vt__depo,
.vt__faq {
  padding: clamp(4.5rem, 9vw, 8rem) 0;
}
.vt__cab {
  display: grid;
  gap: 0.9rem;
  max-width: 720px;
  margin-bottom: clamp(2.25rem, 5vw, 3.75rem);
}
.vt__cab p {
  margin: 0;
  font-size: 1.08rem;
  line-height: 1.6;
  color: var(--vt-soft);
  max-width: 58ch;
}
.vt__cab--linha {
  max-width: none;
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.25rem 2rem;
}

/* manifesto */
.vt__manifesto-in {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
  gap: clamp(2.5rem, 6vw, 6rem);
  align-items: start;
}
.vt__sobre {
  margin: 0;
}
.vt__sobre p {
  margin: 0;
  font-family: var(--vt-titulo);
  font-weight: var(--vt-titulo-peso);
  letter-spacing: var(--vt-titulo-espaco);
  font-size: clamp(1.5rem, 2.7vw, 2.25rem);
  line-height: 1.3;
  text-wrap: pretty;
}
.vt--f-impacto .vt__sobre p,
.vt--f-geometrica .vt__sobre p {
  font-family: var(--vt-texto);
  font-weight: 500;
  letter-spacing: -0.02em;
}
.vt__sobre p::before {
  content: '“';
  display: block;
  margin-bottom: -0.15em;
  font-family: Georgia, serif;
  font-size: 4.5rem;
  line-height: 0.9;
  color: var(--vt-acc);
}
.vt__sobre footer {
  margin-top: 1.5rem;
  font-weight: 700;
  color: var(--vt-soft);
}
.vt__sobre footer::before {
  content: '— ';
}
.vt__lado {
  display: grid;
  gap: 2.5rem;
}
.vt__numeros {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 1.5rem;
  margin: 0;
  padding-bottom: 2rem;
  border-bottom: 1px solid var(--vt-linha);
}
.vt__numeros div {
  display: flex;
  flex-direction: column-reverse;
  gap: 0.3rem;
}
.vt__numeros dt {
  font-size: 0.88rem;
  color: var(--vt-soft);
}
.vt__numeros dd {
  margin: 0;
  font-family: var(--vt-titulo);
  font-weight: var(--vt-titulo-peso);
  font-size: clamp(2.6rem, 4.5vw, 3.6rem);
  line-height: 1;
  font-variant-numeric: tabular-nums;
  color: var(--vt-acc);
}
.vt__difs {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  gap: 1.6rem;
}
.vt__difs li {
  display: grid;
  grid-template-columns: 22px minmax(0, 1fr);
  gap: 1rem;
}
.vt__dif-marca {
  width: 22px;
  height: 22px;
  margin-top: 0.15rem;
  border-radius: 999px;
  border: 1.5px solid var(--vt-acc);
  background: radial-gradient(circle, var(--vt-acc) 0 4px, transparent 5px);
}
.vt__difs strong {
  display: block;
  font-weight: 700;
  font-size: 1.1rem;
}
.vt__difs span {
  display: block;
  margin-top: 0.3rem;
  line-height: 1.6;
  color: var(--vt-soft);
}
@media (max-width: 860px) {
  .vt__manifesto-in {
    grid-template-columns: minmax(0, 1fr);
  }
}

/* antes e depois */
.vt__ad-trilho {
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(280px, 31%);
  gap: 1.25rem;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  padding-bottom: 1rem;
  scrollbar-width: thin;
}
.vt__ad-trilho--poucos {
  grid-auto-flow: row;
  grid-template-columns: repeat(auto-fit, minmax(280px, 420px));
  overflow: visible;
}
.vt__ad-item {
  scroll-snap-align: start;
}
@media (max-width: 620px) {
  .vt__ad-trilho {
    grid-auto-columns: 84%;
  }
  .vt__ad-trilho--poucos {
    grid-template-columns: minmax(0, 1fr);
  }
}

/* planos */
.vt__vazio {
  padding: 2rem;
  border-radius: var(--vt-raio-card);
  background: var(--vt-sup);
  color: var(--vt-soft);
}
.vt__carta {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.25rem;
  align-items: stretch;
}
.vt__carta--1 {
  max-width: 460px;
}
.vt__plano {
  position: relative;
  display: flex;
  flex-direction: column;
  padding: clamp(1.6rem, 3vw, 2.2rem);
  border: 1px solid var(--vt-linha);
  border-radius: var(--vt-raio-card);
  background: var(--vt-sup);
  transition:
    transform 0.45s var(--vt-ease),
    box-shadow 0.45s var(--vt-ease),
    border-color 0.3s;
}
.vt__plano:hover {
  transform: translateY(-6px);
  border-color: var(--vt-acc);
  box-shadow: 0 30px 60px -30px rgba(0, 0, 0, 0.55);
}
.vt__plano--destaque {
  background: var(--vt-cor);
  border-color: transparent;
  color: var(--vt-cor-tinta);
  --vt-soft: color-mix(in srgb, var(--vt-cor-tinta) 78%, transparent);
  --vt-linha: color-mix(in srgb, var(--vt-cor-tinta) 22%, transparent);
  --vt-acc: var(--vt-cor-tinta);
}
.vt__plano--destaque:hover {
  border-color: transparent;
  box-shadow: 0 30px 70px -26px var(--vt-cor-brilho);
}
.vt__selo {
  align-self: flex-start;
  margin: 0 0 1rem;
  padding: 0.3rem 0.75rem;
  border-radius: 999px;
  background: var(--vt-cor-tinta);
  color: var(--vt-cor);
  font-weight: 800;
  font-size: 0.75rem;
}
.vt__plano-nome {
  margin: 0;
  font-size: clamp(1.7rem, 2.6vw, 2.15rem);
}
.vt__plano-desc {
  margin: 0.7rem 0 0;
  line-height: 1.55;
  color: var(--vt-soft);
}
.vt__plano-preco {
  margin: 1.5rem 0 0;
  padding: 1.25rem 0;
  border-block: 1px solid var(--vt-linha);
}
.vt__valor {
  margin: 0;
  font-family: var(--vt-titulo);
  font-weight: var(--vt-titulo-peso);
  font-size: clamp(2.3rem, 3.6vw, 2.9rem);
  line-height: 1;
  letter-spacing: var(--vt-titulo-espaco);
  font-variant-numeric: tabular-nums;
}
.vt__parc {
  margin: 0.45rem 0 0;
  font-size: 0.88rem;
  color: var(--vt-soft);
}
.vt__plano-forms {
  list-style: none;
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin: 1.25rem 0 0;
  padding: 0;
}
.vt__plano-forms li {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.3rem 0.65rem;
  border: 1px solid var(--vt-linha);
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 600;
}
.vt__plano-itens {
  list-style: none;
  margin: 1.25rem 0 1.75rem;
  padding: 0;
  display: grid;
  align-content: start;
  gap: 0.65rem;
  flex: 1;
}
.vt__plano-itens li {
  display: grid;
  grid-template-columns: 18px minmax(0, 1fr);
  gap: 0.6rem;
  line-height: 1.45;
  font-size: 0.95rem;
}
.vt__plano-itens .q-icon {
  margin-top: 0.15rem;
  color: var(--vt-acc);
}
.vt__plano-btn {
  width: 100%;
}
.vt__seguro {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  margin: 1.75rem 0 0;
  font-size: 0.88rem;
  color: var(--vt-soft);
}

/* como funciona */
.vt__passos {
  list-style: none;
  margin: clamp(2.25rem, 5vw, 3.5rem) 0 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1.5rem;
  counter-reset: passo;
}
.vt__passos li {
  position: relative;
  display: grid;
  align-content: start;
  gap: 0.6rem;
  padding-top: 1.5rem;
  border-top: 1px solid var(--vt-linha);
}
.vt__passos li::before {
  content: '';
  position: absolute;
  top: -1px;
  left: 0;
  width: 100%;
  height: 2px;
  background: var(--vt-acc);
  transform-origin: left;
  transform: scaleX(0.18);
  transition: transform 0.8s var(--vt-ease);
}
.vt__passos li:hover::before {
  transform: scaleX(1);
}
.vt__passo-n {
  font-family: var(--vt-titulo);
  font-weight: var(--vt-titulo-peso);
  font-size: 3rem;
  line-height: 1;
  color: var(--vt-acc);
}
.vt__passos strong {
  font-weight: 700;
  font-size: 1.12rem;
}
.vt__passos span:last-child {
  line-height: 1.6;
  color: var(--vt-soft);
}
@media (max-width: 900px) {
  .vt__passos {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 520px) {
  .vt__passos {
    grid-template-columns: minmax(0, 1fr);
  }
}

/* depoimentos */
.vt__nota-geral {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  margin: 0;
  color: var(--vt-soft);
  font-size: 0.92rem;
}
.vt__nota-n {
  font-family: var(--vt-titulo);
  font-weight: var(--vt-titulo-peso);
  font-size: 3rem;
  line-height: 1;
  color: var(--vt-ink);
}
.vt__estrelas {
  display: flex;
  color: #e2a400;
}
.vt__destaque {
  margin: 0;
  max-width: 980px;
}
.vt__destaque blockquote {
  margin: 0;
  font-family: var(--vt-titulo);
  font-weight: var(--vt-titulo-peso);
  letter-spacing: var(--vt-titulo-espaco);
  font-size: clamp(1.6rem, 3.4vw, 2.8rem);
  line-height: 1.2;
  text-wrap: balance;
  animation: vt-troca 0.6s var(--vt-ease);
}
.vt--f-impacto .vt__destaque blockquote,
.vt--f-geometrica .vt__destaque blockquote {
  font-family: var(--vt-texto);
  font-weight: 500;
  letter-spacing: -0.025em;
}
@keyframes vt-troca {
  from {
    opacity: 0;
    transform: translateY(14px);
  }
}
.vt__destaque figcaption {
  display: flex;
  align-items: center;
  gap: 0.85rem;
  margin-top: 2rem;
}
.vt__depo-avatar {
  width: 46px;
  height: 46px;
  display: grid;
  place-items: center;
  border-radius: 999px;
  background: var(--vt-cor);
  color: var(--vt-cor-tinta);
  font-weight: 800;
  font-size: 1.1rem;
  text-transform: uppercase;
}
.vt__destaque figcaption > span:last-child {
  display: grid;
}
.vt__destaque figcaption strong {
  font-weight: 700;
}
.vt__destaque figcaption span span {
  font-size: 0.88rem;
  color: var(--vt-soft);
}
.vt__depo-nav {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-top: 2.5rem;
}
.vt__seta {
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  border: 1.5px solid var(--vt-linha);
  border-radius: 999px;
  background: transparent;
  color: var(--vt-ink);
  cursor: pointer;
  transition:
    border-color 0.2s,
    background-color 0.2s,
    color 0.2s;
}
.vt__seta:hover {
  border-color: var(--vt-cor);
  background: var(--vt-cor);
  color: var(--vt-cor-tinta);
}
.vt__seta:focus-visible,
.vt__pontos button:focus-visible {
  outline: 3px solid var(--vt-acc);
  outline-offset: 2px;
}
.vt__pontos {
  display: flex;
  gap: 0.4rem;
}
.vt__pontos button {
  width: 8px;
  height: 8px;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: var(--vt-linha);
  cursor: pointer;
  transition:
    width 0.4s var(--vt-ease),
    background-color 0.2s;
}
.vt__pontos button[aria-selected='true'] {
  width: 28px;
  background: var(--vt-acc);
}

/* perguntas */
.vt__faq {
  border-top: 1px solid var(--vt-linha);
}
.vt__faq-in {
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
  gap: clamp(2rem, 5vw, 5rem);
  align-items: start;
}
.vt__faq-lista {
  border-top: 1px solid var(--vt-linha);
}
.vt__pergunta {
  border-bottom: 1px solid var(--vt-linha);
}
.vt__pergunta summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  padding: 1.35rem 0;
  font-weight: 650;
  font-size: 1.08rem;
  cursor: pointer;
  list-style: none;
}
.vt__pergunta summary::-webkit-details-marker {
  display: none;
}
.vt__pergunta summary:focus-visible {
  outline: 3px solid var(--vt-acc);
  outline-offset: 4px;
}
.vt__mais {
  position: relative;
  flex: none;
  width: 30px;
  height: 30px;
  border: 1.5px solid var(--vt-linha);
  border-radius: 999px;
  transition:
    transform 0.4s var(--vt-ease),
    background-color 0.2s;
}
.vt__mais::before,
.vt__mais::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 11px;
  height: 1.5px;
  margin: -0.75px 0 0 -5.5px;
  background: currentColor;
}
.vt__mais::after {
  transform: rotate(90deg);
  transition: transform 0.4s var(--vt-ease);
}
.vt__pergunta[open] .vt__mais {
  background: var(--vt-cor);
  border-color: var(--vt-cor);
  color: var(--vt-cor-tinta);
  transform: rotate(180deg);
}
.vt__pergunta[open] .vt__mais::after {
  transform: rotate(0deg);
}
.vt__pergunta p {
  margin: 0;
  padding: 0 3rem 1.5rem 0;
  max-width: 68ch;
  line-height: 1.7;
  color: var(--vt-soft);
  animation: vt-troca 0.5s var(--vt-ease);
}
@media (max-width: 860px) {
  .vt__faq-in {
    grid-template-columns: minmax(0, 1fr);
  }
  .vt__pergunta p {
    padding-right: 0;
  }
}

/* fecho: a cor toma a tela */
.vt__fecho {
  padding: clamp(5rem, 11vw, 9rem) 0;
  background: var(--vt-cor);
  color: var(--vt-cor-tinta);
}
.vt__fecho-in {
  display: grid;
  justify-items: start;
  gap: 2.25rem;
}
.vt__fecho-h {
  margin: 0;
  max-width: 16ch;
  font-size: clamp(2.5rem, 6.2vw, 5.4rem);
}
.vt--f-impacto .vt__fecho-h {
  max-width: 18ch;
}
.vt__fecho .vt__btn--tinta:hover {
  box-shadow: 0 16px 40px -14px rgba(0, 0, 0, 0.45);
}

/* rodapé */
.vt__rodape {
  padding: 2.25rem 0 calc(2.25rem + env(safe-area-inset-bottom));
  border-top: 1px solid var(--vt-linha);
  font-size: 0.88rem;
  color: var(--vt-soft);
}
.vt__rodape-in {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
}
.vt__rodape a {
  color: var(--vt-ink);
  font-weight: 650;
  text-decoration: none;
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
.vt--claro .vt__metodo img {
  filter: invert(1);
}

/* atalho no celular */
.vt__movel {
  display: none;
}
@media (max-width: 720px) {
  .vt__movel {
    position: fixed;
    left: 0.75rem;
    right: 0.75rem;
    bottom: calc(0.75rem + env(safe-area-inset-bottom));
    z-index: var(--z-sticky);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    padding: 0.6rem 0.6rem 0.6rem 1.1rem;
    border-radius: 20px;
    background: var(--vti-bg);
    color: var(--vti-ink);
    box-shadow: 0 18px 40px -12px rgba(0, 0, 0, 0.5);
    transform: translateY(140%);
    transition: transform 0.5s var(--vt-ease);
  }
  .vt__movel--on {
    transform: translateY(0);
  }
  .vt__movel span {
    display: grid;
    line-height: 1.15;
  }
  .vt__movel small {
    font-size: 0.72rem;
    color: var(--vti-soft);
  }
  .vt__movel strong {
    font-size: 1.1rem;
    font-weight: 800;
  }
  .vt__movel .vt__btn {
    min-height: 44px;
    padding: 0.6rem 1.2rem;
  }
  .vt__rodape {
    padding-bottom: 6.5rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .vt__palavra,
  .vt-in,
  .vt-rev,
  .vt__retrato img,
  .vt__destaque blockquote,
  .vt__pergunta p {
    animation: none;
  }
  .vt__brilho,
  .vt__ponto,
  .vt__flutua,
  .vt__faixa-trilho {
    animation: none;
  }
  .vt__btn,
  .vt__plano,
  .vt__movel,
  .vt__passos li::before,
  .vt__nav a::after {
    transition: none;
  }
  .vt__btn:hover,
  .vt__plano:hover {
    transform: none;
  }
}
</style>
