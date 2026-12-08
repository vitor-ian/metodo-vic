<template>
  <div class="pn-page co">
    <header class="pn-head">
      <div>
        <h1 class="pn-title">{{ $t('painel.con.titulo') }}</h1>
        <p class="pn-sub">{{ $t('painel.con.sub') }}</p>
      </div>
      <span class="co__gratis">
        <q-icon name="volunteer_activism" size="18px" />
        {{ $t('painel.con.tudoGratis') }}
      </span>
    </header>

    <p v-if="locale !== 'pt-BR'" class="co__idioma">
      <q-icon name="translate" size="16px" />
      {{ $t('painel.con.soPt') }}
    </p>

    <!-- Atalho para o que ficou pela metade -->
    <router-link v-if="continuar" :to="continuar.to" class="co-cont">
      <CapaEbook
        v-if="continuar.ebook"
        :ebook="continuar.ebook"
        mini
        class="co-cont__capa"
      />
      <span v-else class="co-cont__ic">
        <q-icon :name="continuar.icon" size="26px" />
      </span>
      <span class="co-cont__info">
        <span class="co-cont__rot">{{ $t('painel.con.continue') }}</span>
        <strong>{{ continuar.titulo }}</strong>
        <span class="co-cont__prog">
          <q-linear-progress
            :value="continuar.pct / 100"
            rounded
            size="5px"
            color="primary"
            track-color="grey-3"
          />
          <span>{{ continuar.texto }}</span>
        </span>
      </span>
      <span class="co-cont__cta">
        {{ $t('painel.con.continuar') }}
        <q-icon name="arrow_forward" size="18px" />
      </span>
    </router-link>

    <!-- Cursos -->
    <section class="co-sec" aria-labelledby="co-cursos">
      <div class="co-sec__cab">
        <h2 id="co-cursos" class="co-sec__t">
          {{ $t('painel.con.cursos') }}
        </h2>
        <p class="co-sec__sub">{{ $t('painel.con.cursosSub') }}</p>
      </div>
      <div class="co-cursos">
        <router-link
          v-for="c in cursos"
          :key="c.id"
          :to="{ name: 'curso', params: { id: c.id } }"
          class="co-curso"
        >
          <span class="co-curso__topo">
            <span class="co-curso__ic">
              <q-icon :name="c.icon" size="22px" />
            </span>
            <span v-if="c.feitas >= c.aulas" class="co-curso__ok">
              <q-icon name="check_circle" size="16px" />
              {{ $t('painel.con.concluido') }}
            </span>
          </span>
          <strong class="co-curso__t">{{ c.titulo }}</strong>
          <span class="co-curso__resumo">{{ c.resumo }}</span>
          <span class="co-curso__meta">
            {{ $t('painel.con.aulasN', { n: c.aulas }, c.aulas) }} ·
            {{ $t('painel.con.minTotal', { n: c.minutos }) }}
          </span>
          <span class="co-curso__pe">
            <span class="co-curso__barra" aria-hidden="true">
              <span :style="{ width: `${c.pct}%` }" />
            </span>
            <span class="co-curso__cta">
              {{
                c.feitas >= c.aulas
                  ? $t('painel.con.rever')
                  : c.feitas
                    ? $t('painel.con.continuar')
                    : $t('painel.con.comecar')
              }}
              <q-icon name="arrow_forward" size="16px" />
            </span>
          </span>
          <span class="sr-only">
            {{ $t('painel.con.aulasFeitas', { n: c.feitas, total: c.aulas }) }}
          </span>
        </router-link>
      </div>
    </section>

    <!-- E-books -->
    <section class="co-sec" aria-labelledby="co-ebooks">
      <div class="co-sec__cab">
        <h2 id="co-ebooks" class="co-sec__t">
          {{ $t('painel.con.ebooks') }}
        </h2>
        <p class="co-sec__sub">{{ $t('painel.con.ebooksSub') }}</p>
      </div>
      <ul class="co-estante">
        <li v-for="e in ebooks" :key="e.id">
          <router-link
            :to="{ name: 'ebook', params: { id: e.id } }"
            class="co-livro"
          >
            <CapaEbook :ebook="e" class="co-livro__capa" />
            <strong class="co-livro__t">{{ e.titulo }}</strong>
            <span class="co-livro__meta">
              {{ $t('painel.con.capitulosN', { n: e.capitulos }, e.capitulos) }}
              · {{ $t('painel.con.minLeitura', { n: e.minutos }) }}
            </span>
            <span v-if="e.lidos" class="co-livro__prog">
              <q-linear-progress
                :value="e.lidos / e.capitulos"
                rounded
                size="4px"
                :color="e.lidos >= e.capitulos ? 'positive' : 'primary'"
                track-color="grey-3"
              />
              {{
                e.lidos >= e.capitulos
                  ? $t('painel.con.lido')
                  : $t('painel.con.capsLidos', {
                      n: e.lidos,
                      total: e.capitulos
                    })
              }}
            </span>
          </router-link>
        </li>
      </ul>
    </section>

    <p class="co__nota">
      <q-icon name="devices" size="16px" />
      {{ $t('painel.con.noAparelho') }}
    </p>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import CapaEbook from '@/components/conhecimento/CapaEbook.vue'
import {
  EBOOKS,
  CURSOS,
  ebookPorId,
  cursoPorId
} from '@/data/conhecimento/index.js'
import { useProgresso } from '@/composables/useProgresso.js'

const { t, locale } = useI18n()
const progresso = useProgresso()

const cursos = computed(() =>
  CURSOS.map(c => {
    const feitas = progresso.aulasFeitas(c.id).length
    return { ...c, feitas, pct: progresso.porcento(feitas, c.aulas) }
  })
)

const ebooks = computed(() =>
  EBOOKS.map(e => ({ ...e, lidos: progresso.capitulosLidos(e.id).length }))
)

const continuar = computed(() => {
  const x = progresso.emAndamento(EBOOKS, CURSOS)
  if (!x) return null
  if (x.tipo === 'ebook') {
    const e = ebookPorId[x.id]
    const n = progresso.capitulosLidos(e.id).length
    return {
      ebook: e,
      titulo: e.titulo,
      pct: progresso.porcento(n, e.capitulos),
      texto: t('painel.con.capsLidos', { n, total: e.capitulos }),
      to: {
        name: 'ebook',
        params: { id: e.id },
        query: { cap: progresso.ultimoDoEbook(e.id) || undefined }
      }
    }
  }
  const c = cursoPorId[x.id]
  const n = progresso.aulasFeitas(c.id).length
  return {
    icon: c.icon,
    titulo: c.titulo,
    pct: progresso.porcento(n, c.aulas),
    texto: t('painel.con.aulasFeitas', { n, total: c.aulas }),
    to: { name: 'curso', params: { id: c.id } }
  }
})
</script>

<style scoped>
.co__gratis {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.45rem 0.85rem;
  border-radius: 999px;
  background: var(--ok-tint);
  color: var(--ok);
  font-family: var(--font-heavy);
  font-weight: 750;
  font-size: 0.82rem;
}
.co__idioma,
.co__nota {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  margin: 0 0 1.25rem;
  font-size: 0.85rem;
  color: var(--mv-muted);
}
.co__nota {
  margin: 2.5rem 0 0;
}

/* Continue de onde parou */
.co-cont {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
  gap: 1.1rem;
  margin-bottom: 2.25rem;
  padding: 1rem 1.25rem;
  border-radius: var(--pn-radius);
  background: var(--pn-sheet);
  border: 1px solid var(--mv-line);
  box-shadow: var(--pn-shadow);
  color: inherit;
  text-decoration: none;
  transition: box-shadow 0.2s var(--ease-out);
}
.co-cont:hover {
  box-shadow: var(--pn-shadow-hover);
}
.co-cont:focus-visible {
  outline: 2px solid var(--mv-hl);
  outline-offset: 2px;
}
.co-cont__capa {
  width: 52px;
}
.co-cont__ic {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  border-radius: 14px;
  background: var(--mv-ink);
  color: #fff;
}
.co-cont__info {
  display: grid;
  gap: 0.2rem;
  min-width: 0;
}
.co-cont__rot {
  font-family: var(--font-heavy);
  font-weight: 700;
  font-size: 0.76rem;
  color: var(--mv-muted);
}
.co-cont__info strong {
  font-family: var(--font-heavy);
  font-weight: 750;
  font-size: 1.05rem;
  color: var(--mv-ink);
}
.co-cont__prog {
  display: grid;
  grid-template-columns: minmax(80px, 180px) auto;
  align-items: center;
  gap: 0.6rem;
  font-size: 0.78rem;
  color: var(--mv-muted);
}
.co-cont__cta {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-family: var(--font-heavy);
  font-weight: 750;
  font-size: 0.9rem;
  color: var(--mv-green-deep);
}

/* Seções */
.co-sec + .co-sec {
  margin-top: clamp(2.25rem, 5vw, 3.5rem);
}
.co-sec__cab {
  margin-bottom: 1.1rem;
}
.co-sec__t {
  margin: 0;
  font-family: var(--font-display);
  font-weight: 400;
  font-size: clamp(1.5rem, 2.6vw, 1.9rem);
  line-height: 1.1;
  text-transform: uppercase;
  color: var(--mv-ink);
}
.co-sec__sub {
  margin: 0.35rem 0 0;
  max-width: 62ch;
  font-size: 0.92rem;
  line-height: 1.55;
  color: var(--mv-muted);
}

/* Cursos */
.co-cursos {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1rem;
}
.co-curso {
  position: relative;
  display: grid;
  grid-template-rows: auto auto 1fr auto auto;
  gap: 0.55rem;
  padding: 1.4rem 1.4rem 1.2rem;
  border-radius: var(--pn-radius);
  background:
    radial-gradient(
      120% 90% at 100% 0%,
      rgba(196, 60, 88, 0.32),
      transparent 55%
    ),
    var(--mv-ink);
  color: #c9ccd1;
  text-decoration: none;
  overflow: hidden;
  transition:
    transform 0.35s var(--ease-out),
    box-shadow 0.35s var(--ease-out);
}
.co-curso:hover {
  transform: translateY(-3px);
  box-shadow: 0 24px 40px -22px rgba(0, 0, 0, 0.6);
}
.co-curso:focus-visible {
  outline: 2px solid var(--mv-hl);
  outline-offset: 3px;
}
.co-curso__topo {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.co-curso__ic {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.08);
  color: #fff;
}
.co-curso__ok {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-family: var(--font-heavy);
  font-weight: 700;
  font-size: 0.78rem;
  color: #8fdcab;
}
.co-curso__t {
  margin-top: 0.4rem;
  font-family: var(--font-display);
  font-weight: 400;
  font-size: clamp(1.45rem, 2.4vw, 1.75rem);
  line-height: 1.05;
  text-transform: uppercase;
  color: #fff;
  text-wrap: balance;
}
.co-curso__resumo {
  font-size: 0.92rem;
  line-height: 1.55;
  max-width: 46ch;
}
.co-curso__meta {
  font-family: var(--font-heavy);
  font-weight: 650;
  font-size: 0.8rem;
  color: #9ba0a7;
}
.co-curso__pe {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 1rem;
  margin-top: 0.6rem;
  padding-top: 0.9rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}
.co-curso__barra {
  height: 4px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.12);
  overflow: hidden;
}
.co-curso__barra span {
  display: block;
  height: 100%;
  border-radius: inherit;
  background: var(--mv-green-bright);
}
.co-curso__cta {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-family: var(--font-heavy);
  font-weight: 750;
  font-size: 0.88rem;
  color: #fff;
}
.co-curso__cta .q-icon {
  transition: transform 0.25s var(--ease-out);
}
.co-curso:hover .co-curso__cta .q-icon {
  transform: translateX(3px);
}

/* Estante de e-books */
.co-estante {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(168px, 1fr));
  gap: 1.75rem 1.25rem;
  margin: 0;
  padding: 0;
  list-style: none;
}
.co-livro {
  display: grid;
  gap: 0.35rem;
  color: inherit;
  text-decoration: none;
}
.co-livro__capa {
  margin-bottom: 0.45rem;
  transition:
    transform 0.4s var(--ease-out),
    box-shadow 0.4s var(--ease-out);
}
.co-livro:hover .co-livro__capa {
  transform: translateY(-6px) rotate(-1deg);
  box-shadow: 0 28px 40px -22px rgba(0, 0, 0, 0.6);
}
.co-livro:focus-visible {
  outline: none;
}
.co-livro:focus-visible .co-livro__capa {
  outline: 2px solid var(--mv-hl);
  outline-offset: 3px;
}
.co-livro__t {
  font-family: var(--font-heavy);
  font-weight: 750;
  font-size: 0.95rem;
  line-height: 1.3;
  color: var(--mv-ink);
  text-wrap: balance;
}
.co-livro__meta {
  font-size: 0.8rem;
  color: var(--mv-muted);
}
.co-livro__prog {
  display: grid;
  gap: 0.3rem;
  margin-top: 0.2rem;
  font-size: 0.76rem;
  color: var(--mv-muted);
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
}

@media (max-width: 600px) {
  .co-cont {
    grid-template-columns: auto minmax(0, 1fr);
  }
  .co-cont__cta {
    display: none;
  }
  .co-estante {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 1.5rem 0.9rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .co-curso,
  .co-livro__capa,
  .co-curso__cta .q-icon {
    transition: none;
  }
  .co-curso:hover,
  .co-livro:hover .co-livro__capa {
    transform: none;
  }
}
</style>
