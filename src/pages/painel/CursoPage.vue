<template>
  <div class="pn-page cu">
    <router-link :to="{ name: 'conhecimento' }" class="cu__voltar">
      <q-icon name="arrow_back" size="18px" />
      {{ $t('painel.con.titulo') }}
    </router-link>

    <div v-if="!curso" class="pn-card pn-vazio">
      <q-icon name="school" size="40px" />
      <strong>{{ $t('painel.con.naoEncontrado') }}</strong>
    </div>

    <template v-else>
      <header class="cu-cab">
        <span class="cu-cab__ic"
          ><q-icon :name="curso.icon" size="26px"
        /></span>
        <div class="cu-cab__info">
          <span class="cu-cab__rot">
            <span class="pn-chip">{{ $t('painel.con.curso') }}</span>
            <span class="pn-chip pn-chip--marca">{{
              $t('painel.con.gratis')
            }}</span>
          </span>
          <h1 class="pn-title cu-cab__t">{{ curso.titulo }}</h1>
          <p class="pn-sub">{{ curso.resumo }}</p>
        </div>
        <div class="cu-cab__prog">
          <q-circular-progress
            :value="pct"
            size="64px"
            :thickness="0.14"
            :color="completo ? 'positive' : 'primary'"
            track-color="grey-3"
            show-value
            class="cu-cab__anel"
          >
            {{ pct }}%
          </q-circular-progress>
          <span>
            {{
              $t('painel.con.aulasFeitas', {
                n: feitas.length,
                total: curso.aulas
              })
            }}
          </span>
        </div>
      </header>

      <p v-if="locale !== 'pt-BR'" class="cu__idioma">
        <q-icon name="translate" size="16px" />
        {{ $t('painel.con.soPt') }}
      </p>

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

      <div v-else-if="!conteudo" class="pn-card">
        <q-skeleton type="text" width="40%" height="40px" />
        <q-skeleton v-for="n in 5" :key="n" type="text" class="q-mt-sm" />
      </div>

      <div v-else class="cu-corpo">
        <!-- Aulas -->
        <nav class="cu-aulas" :aria-label="$t('painel.con.aulas')">
          <ol>
            <li v-for="(a, i) in conteudo.aulas" :key="a.id">
              <router-link
                :to="{ name: 'curso', params: { id: curso.id, aula: a.id } }"
                class="cu-aulas__item"
                :class="{
                  'cu-aulas__item--on': aula?.id === a.id,
                  'cu-aulas__item--feita': feitas.includes(a.id)
                }"
                :aria-current="aula?.id === a.id ? 'step' : undefined"
              >
                <span class="cu-aulas__n">
                  <q-icon
                    v-if="feitas.includes(a.id)"
                    name="check"
                    size="15px"
                  />
                  <template v-else>{{ i + 1 }}</template>
                </span>
                <span class="cu-aulas__t">
                  {{ a.titulo }}
                  <small>{{
                    $t('painel.con.minAula', { n: a.minutos })
                  }}</small>
                </span>
              </router-link>
            </li>
          </ol>
        </nav>

        <!-- A aula -->
        <article v-if="aula" :key="aula.id" class="cu-aula">
          <div v-if="completo && mostrarParabens" class="cu-fim" role="status">
            <q-icon name="workspace_premium" size="34px" />
            <div>
              <strong>{{ $t('painel.con.cursoConcluido') }}</strong>
              <p>
                {{ $t('painel.con.cursoConcluidoSub', { n: curso.aulas }) }}
              </p>
            </div>
            <q-btn
              flat
              no-caps
              color="white"
              class="pn-btn"
              :label="$t('painel.con.verOutros')"
              :to="{ name: 'conhecimento' }"
            />
          </div>

          <p class="cu-aula__n">
            {{ $t('painel.con.aulaN', { n: indice + 1, total: curso.aulas }) }}
            · {{ $t('painel.con.minAula', { n: aula.minutos }) }}
          </p>
          <h2 class="cu-aula__t">{{ aula.titulo }}</h2>

          <BlocoConteudo v-for="(b, j) in aula.blocos" :key="j" :bloco="b" />

          <!-- Teste rápido -->
          <section
            v-if="aula.quiz.length"
            class="cu-quiz"
            aria-labelledby="cu-quiz-t"
          >
            <h3 id="cu-quiz-t" class="cu-quiz__t">
              <q-icon name="quiz" size="20px" />
              {{ $t('painel.con.quiz') }}
            </h3>
            <p class="cu-quiz__sub">{{ $t('painel.con.quizSub') }}</p>
            <fieldset v-for="(pq, qi) in aula.quiz" :key="qi" class="cu-q">
              <legend class="cu-q__p">{{ pq.p }}</legend>
              <div class="cu-q__ops">
                <button
                  v-for="(op, oi) in pq.opcoes"
                  :key="oi"
                  type="button"
                  class="cu-q__op"
                  :class="classeOpcao(qi, oi, pq)"
                  :aria-pressed="respostas[qi] === oi"
                  :disabled="respostas[qi] === pq.certa"
                  @click="responder(qi, oi)"
                >
                  <span class="cu-q__marca" aria-hidden="true">
                    <q-icon
                      v-if="respostas[qi] === oi"
                      :name="oi === pq.certa ? 'check' : 'close'"
                      size="14px"
                    />
                  </span>
                  {{ op }}
                </button>
              </div>
              <p
                v-if="respostas[qi] !== undefined"
                class="cu-q__fb"
                :class="
                  respostas[qi] === pq.certa ? 'cu-q__fb--ok' : 'cu-q__fb--nao'
                "
                aria-live="polite"
              >
                <strong>{{
                  respostas[qi] === pq.certa
                    ? $t('painel.con.certo')
                    : $t('painel.con.errado')
                }}</strong>
                {{
                  respostas[qi] === pq.certa
                    ? pq.explica
                    : $t('painel.con.tenteOutra')
                }}
              </p>
            </fieldset>
          </section>

          <footer class="cu-aula__pe">
            <q-btn
              v-if="indice > 0"
              flat
              no-caps
              class="pn-btn"
              icon="arrow_back"
              :label="$t('painel.con.anterior')"
              :to="{
                name: 'curso',
                params: { id: curso.id, aula: conteudo.aulas[indice - 1].id }
              }"
            />
            <span v-else />
            <q-btn
              unelevated
              no-caps
              color="primary"
              class="pn-btn"
              :icon-right="ultima ? 'check' : 'arrow_forward'"
              :label="
                ultima
                  ? $t('painel.con.concluirCurso')
                  : $t('painel.con.concluirAula')
              "
              @click="concluir"
            />
          </footer>
        </article>
      </div>
    </template>
  </div>
</template>

<script setup>
import { ref, reactive, computed, watch, nextTick } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import BlocoConteudo from '@/components/conhecimento/BlocoConteudo.vue'
import { cursoPorId } from '@/data/conhecimento/index.js'
import { useProgresso } from '@/composables/useProgresso.js'

const route = useRoute()
const router = useRouter()
const { locale } = useI18n()
const progresso = useProgresso()

const curso = computed(() => cursoPorId[route.params.id] || null)
const conteudo = ref(null)
const erro = ref(false)
const respostas = reactive({})
const mostrarParabens = ref(false)

const feitas = computed(() =>
  curso.value ? progresso.aulasFeitas(curso.value.id) : []
)
const completo = computed(
  () => !!curso.value && feitas.value.length >= curso.value.aulas
)
const pct = computed(() =>
  curso.value ? progresso.porcento(feitas.value.length, curso.value.aulas) : 0
)

const indice = computed(() => {
  const aulas = conteudo.value?.aulas || []
  const i = aulas.findIndex(a => a.id === route.params.aula)
  return i < 0 ? 0 : i
})
const aula = computed(() => conteudo.value?.aulas[indice.value] || null)
const ultima = computed(
  () => !!conteudo.value && indice.value === conteudo.value.aulas.length - 1
)

async function carregar() {
  conteudo.value = null
  erro.value = false
  if (!curso.value) return
  try {
    conteudo.value = (await curso.value.carregar()).default
    // Sem aula no endereço: a primeira que falta (ou a primeira).
    if (!route.params.aula) {
      const proxima =
        conteudo.value.aulas.find(a => !feitas.value.includes(a.id)) ||
        conteudo.value.aulas[0]
      router.replace({
        name: 'curso',
        params: { id: curso.value.id, aula: proxima.id }
      })
    }
  } catch {
    erro.value = true
  }
}

function responder(qi, oi) {
  respostas[qi] = oi
}

function classeOpcao(qi, oi, pq) {
  if (respostas[qi] !== oi) return ''
  return oi === pq.certa ? 'cu-q__op--ok' : 'cu-q__op--nao'
}

function concluir() {
  progresso.concluirAula(curso.value.id, aula.value.id)
  if (ultima.value) {
    // Pulou alguma aula: leva para a primeira que falta.
    const falta = conteudo.value.aulas.find(a => !feitas.value.includes(a.id))
    if (falta) {
      router.push({
        name: 'curso',
        params: { id: curso.value.id, aula: falta.id }
      })
      return
    }
    mostrarParabens.value = true
    window.scrollTo({ top: 0, behavior: 'smooth' })
    return
  }
  router.push({
    name: 'curso',
    params: {
      id: curso.value.id,
      aula: conteudo.value.aulas[indice.value + 1].id
    }
  })
}

watch(() => route.params.id, carregar, { immediate: true })
/** No celular as aulas viram uma faixa que rola de lado: mostra a da vez. */
async function mostrarAulaAtual() {
  await nextTick()
  const faixa = document.querySelector('.cu-aulas ol')
  const item = document.querySelector('.cu-aulas__item--on')
  if (!faixa || !item || faixa.scrollWidth <= faixa.clientWidth) return
  faixa.scrollLeft = item.parentElement.offsetLeft - faixa.offsetLeft - 8
}

watch(
  () => route.params.aula,
  (nova, velha) => {
    for (const k of Object.keys(respostas)) delete respostas[k]
    if (velha) {
      mostrarParabens.value = false
      window.scrollTo({ top: 0 })
    }
    mostrarAulaAtual()
  }
)
watch(conteudo, mostrarAulaAtual)
</script>

<style scoped>
.cu__voltar {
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
.cu__voltar:hover {
  color: var(--mv-ink);
}
.cu__idioma {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  margin: -0.75rem 0 1.25rem;
  font-size: 0.84rem;
  color: var(--mv-muted);
}

.cu-cab {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 1.25rem;
  margin-bottom: 2rem;
}
.cu-cab__ic {
  display: grid;
  place-items: center;
  width: 60px;
  height: 60px;
  border-radius: 16px;
  background: var(--mv-ink);
  color: #fff;
}
.cu-cab__rot {
  display: flex;
  gap: 0.4rem;
}
.cu-cab__t {
  margin-top: 0.5rem;
}
.cu-cab__prog {
  display: grid;
  justify-items: center;
  gap: 0.35rem;
  font-size: 0.78rem;
  color: var(--mv-muted);
  text-align: center;
}
.cu-cab__anel {
  font-family: var(--font-heavy);
  font-weight: 750;
  font-size: 0.85rem;
  color: var(--mv-ink);
}

.cu-corpo {
  display: grid;
  grid-template-columns: 280px minmax(0, 1fr);
  align-items: start;
  gap: clamp(1.25rem, 3vw, 2.5rem);
}
.cu-aulas {
  position: sticky;
  top: 1.5rem;
}
.cu-aulas ol {
  display: grid;
  gap: 0.35rem;
  margin: 0;
  padding: 0;
  list-style: none;
}
.cu-aulas__item {
  display: grid;
  grid-template-columns: 2rem minmax(0, 1fr);
  align-items: center;
  gap: 0.7rem;
  padding: 0.7rem 0.8rem;
  border-radius: 12px;
  border: 1px solid transparent;
  color: var(--pn-ink-soft);
  text-decoration: none;
  transition:
    background-color 0.2s var(--ease-out),
    border-color 0.2s var(--ease-out);
}
.cu-aulas__item:hover {
  background: var(--mv-surface-2);
}
.cu-aulas__item:focus-visible {
  outline: 2px solid var(--mv-hl);
  outline-offset: 1px;
}
.cu-aulas__item--on {
  background: var(--pn-sheet);
  border-color: var(--mv-line);
  box-shadow: var(--pn-shadow);
}
.cu-aulas__n {
  display: grid;
  place-items: center;
  width: 2rem;
  height: 2rem;
  border-radius: 50%;
  border: 1px solid var(--mv-line-strong);
  font-family: var(--font-heavy);
  font-weight: 750;
  font-size: 0.82rem;
}
.cu-aulas__item--on .cu-aulas__n {
  background: var(--mv-ink);
  border-color: var(--mv-ink);
  color: #fff;
}
.cu-aulas__item--feita .cu-aulas__n {
  background: var(--ok);
  border-color: var(--ok);
  color: #fff;
}
.cu-aulas__t {
  display: grid;
  font-family: var(--font-heavy);
  font-weight: 700;
  font-size: 0.9rem;
  line-height: 1.3;
}
.cu-aulas__t small {
  margin-top: 0.15rem;
  font-family: var(--font-body);
  font-weight: 400;
  font-size: 0.76rem;
  color: var(--mv-muted);
}

.cu-aula {
  max-width: 72ch;
  padding: clamp(1.4rem, 3.5vw, 2.6rem);
  border-radius: var(--pn-radius);
  background: var(--pn-sheet);
  border: 1px solid var(--mv-line);
  box-shadow: var(--pn-shadow);
  animation: cu-entra 0.45s var(--ease-out) both;
}
.cu-aula__n {
  margin: 0;
  font-family: var(--font-heavy);
  font-weight: 700;
  font-size: 0.8rem;
  color: var(--mv-hl);
}
.cu-aula__t {
  margin: 0.3rem 0 1.3rem;
  font-family: var(--font-display);
  font-weight: 400;
  font-size: clamp(1.7rem, 3.2vw, 2.2rem);
  line-height: 1.08;
  text-transform: uppercase;
  text-wrap: balance;
  color: var(--mv-ink);
}

.cu-fim {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 1rem;
  margin-bottom: 2rem;
  padding: 1.1rem 1.25rem;
  border-radius: var(--pn-radius-sm);
  background: var(--ok);
  color: #fff;
}
.cu-fim strong {
  font-family: var(--font-heavy);
  font-weight: 750;
  font-size: 1.05rem;
}
.cu-fim p {
  margin: 0.15rem 0 0;
  font-size: 0.9rem;
  opacity: 0.92;
}

/* Teste rápido */
.cu-quiz {
  margin-top: 2.5rem;
  padding-top: 2rem;
  border-top: 1px solid var(--mv-line);
}
.cu-quiz__t {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  margin: 0;
  font-family: var(--font-heavy);
  font-weight: 750;
  font-size: 1.15rem;
  color: var(--mv-ink);
}
.cu-quiz__sub {
  margin: 0.25rem 0 1.25rem;
  font-size: 0.88rem;
  color: var(--mv-muted);
}
.cu-q {
  margin: 0 0 1.4rem;
  padding: 0;
  border: 0;
}
.cu-q__p {
  margin-bottom: 0.6rem;
  font-family: var(--font-heavy);
  font-weight: 700;
  font-size: 0.98rem;
  line-height: 1.4;
  color: var(--mv-ink);
}
.cu-q__ops {
  display: grid;
  gap: 0.45rem;
}
.cu-q__op {
  appearance: none;
  display: grid;
  grid-template-columns: 1.3rem minmax(0, 1fr);
  align-items: center;
  gap: 0.65rem;
  padding: 0.7rem 0.9rem;
  border: 1px solid var(--mv-line-strong);
  border-radius: 10px;
  background: var(--pn-sheet);
  font: inherit;
  font-size: 0.94rem;
  line-height: 1.4;
  text-align: left;
  color: var(--pn-ink-soft);
  cursor: pointer;
  transition:
    border-color 0.2s var(--ease-out),
    background-color 0.2s var(--ease-out);
}
.cu-q__op:hover:not(:disabled) {
  border-color: var(--mv-ink);
}
.cu-q__op:focus-visible {
  outline: 2px solid var(--mv-hl);
  outline-offset: 2px;
}
.cu-q__op:disabled {
  cursor: default;
}
.cu-q__marca {
  display: grid;
  place-items: center;
  width: 1.3rem;
  height: 1.3rem;
  border-radius: 50%;
  border: 1.5px solid var(--mv-line-strong);
  color: #fff;
}
.cu-q__op--ok {
  border-color: var(--ok);
  background: var(--ok-tint);
  color: var(--mv-ink);
}
.cu-q__op--ok .cu-q__marca {
  border-color: var(--ok);
  background: var(--ok);
}
.cu-q__op--nao {
  border-color: var(--bad);
  background: var(--bad-tint);
}
.cu-q__op--nao .cu-q__marca {
  border-color: var(--bad);
  background: var(--bad);
}
.cu-q__fb {
  margin: 0.55rem 0 0;
  font-size: 0.9rem;
  line-height: 1.55;
}
.cu-q__fb--ok {
  color: var(--ok);
}
.cu-q__fb--nao {
  color: var(--bad);
}

.cu-aula__pe {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-top: 2rem;
  padding-top: 1.4rem;
  border-top: 1px solid var(--mv-line);
}

@keyframes cu-entra {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
}

@media (max-width: 1023px) {
  .cu-corpo {
    grid-template-columns: minmax(0, 1fr);
  }
  .cu-aulas {
    position: static;
  }
  .cu-aulas ol {
    grid-auto-flow: column;
    grid-auto-columns: minmax(200px, 1fr);
    overflow-x: auto;
    padding-bottom: 0.4rem;
    scroll-snap-type: x mandatory;
  }
  .cu-aulas li {
    scroll-snap-align: start;
  }
  .cu-aula {
    max-width: none;
  }
}
@media (max-width: 600px) {
  .cu-cab {
    grid-template-columns: auto minmax(0, 1fr);
  }
  .cu-cab__prog {
    grid-column: 1 / -1;
    grid-template-columns: auto 1fr;
    justify-items: start;
    align-items: center;
    text-align: left;
  }
  .cu-cab__ic {
    align-self: start;
  }
  .cu-fim {
    grid-template-columns: auto minmax(0, 1fr);
  }
  .cu-fim .q-btn {
    grid-column: 1 / -1;
  }
  .cu-aula__pe .q-btn {
    flex: 1 1 auto;
  }
}

@media (prefers-reduced-motion: reduce) {
  .cu-aula {
    animation: none;
  }
  .cu-aulas__item,
  .cu-q__op {
    transition: none;
  }
}
</style>
