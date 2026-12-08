<template>
  <router-link v-if="ebook" :to="linkDoEbook(ebook)" class="pn-card gf">
    <CapaEbook :ebook="ebook" mini class="gf__capa" />
    <span class="gf__info">
      <span class="gf__rot">
        {{ $t('painel.con.guiaForm') }}
        <span class="pn-chip pn-chip--marca">{{
          $t('painel.con.gratis')
        }}</span>
      </span>
      <strong class="gf__t">{{ ebook.titulo }}</strong>
      <span class="gf__sub">{{ $t('painel.con.guiaFormSub') }}</span>
      <span class="gf__meta">
        <q-linear-progress
          v-if="lidos"
          :value="lidos / ebook.capitulos"
          rounded
          size="4px"
          color="primary"
          track-color="grey-3"
          class="gf__barra"
        />
        {{
          lidos
            ? $t('painel.con.capsLidos', { n: lidos, total: ebook.capitulos })
            : $t('painel.con.minLeitura', { n: ebook.minutos })
        }}
      </span>
    </span>
    <q-icon name="arrow_forward" size="18px" class="gf__seta" />
  </router-link>
</template>

<script setup>
/**
 * Atalho para o e-book que explica um formulário, nas telas de resposta.
 */
import { computed } from 'vue'
import CapaEbook from './CapaEbook.vue'
import { ebookDoFormulario, linkDoEbook } from '@/data/conhecimento/index.js'
import { useProgresso } from '@/composables/useProgresso.js'

const props = defineProps({ tipo: { type: String, required: true } })

const ebook = computed(() => ebookDoFormulario(props.tipo))
const progresso = useProgresso()
const lidos = computed(() =>
  ebook.value ? progresso.capitulosLidos(ebook.value.id).length : 0
)
</script>

<style scoped>
.gf {
  display: grid;
  grid-template-columns: 64px minmax(0, 1fr) auto;
  align-items: center;
  gap: 1rem;
  text-decoration: none;
  color: inherit;
  transition:
    border-color 0.2s var(--ease-out),
    box-shadow 0.2s var(--ease-out);
}
.gf:hover {
  border-color: var(--mv-line-strong);
  box-shadow: var(--pn-shadow-hover);
}
.gf:focus-visible {
  outline: 2px solid var(--mv-hl);
  outline-offset: 2px;
}
.gf__capa {
  width: 64px;
}
.gf__info {
  display: grid;
  gap: 0.2rem;
  min-width: 0;
}
.gf__rot {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;
  font-family: var(--font-heavy);
  font-weight: 700;
  font-size: 0.76rem;
  color: var(--mv-muted);
}
.gf__rot .pn-chip {
  padding: 0.1rem 0.45rem;
  font-size: 0.68rem;
}
.gf__t {
  font-family: var(--font-heavy);
  font-weight: 750;
  font-size: 1rem;
  color: var(--mv-ink);
}
.gf__sub {
  font-size: 0.84rem;
  line-height: 1.45;
  color: var(--mv-muted);
}
.gf__meta {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.25rem;
  font-size: 0.76rem;
  color: var(--mv-muted);
}
.gf__barra {
  width: 64px;
}
.gf__seta {
  color: var(--mv-faint);
  transition: transform 0.25s var(--ease-out);
}
.gf:hover .gf__seta {
  transform: translateX(3px);
  color: var(--mv-ink);
}
@media (prefers-reduced-motion: reduce) {
  .gf__seta {
    transition: none;
  }
}
</style>
