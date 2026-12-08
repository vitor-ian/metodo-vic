<template>
  <div
    class="capa"
    :class="{ 'capa--mini': mini }"
    :style="{ '--capa': ebook.capa }"
    aria-hidden="true"
  >
    <span class="capa__marca">Método VIC</span>
    <q-icon :name="ebook.icon" class="capa__icone" />
    <span class="capa__tipo">Guia</span>
    <span class="capa__titulo">{{ tituloCurto }}</span>
  </div>
</template>

<script setup>
/**
 * Capa tipográfica de um e-book: cor própria, ícone do formulário e o
 * título. Decorativa (o título de verdade vem ao lado, em texto).
 */
import { computed } from 'vue'

const props = defineProps({
  ebook: { type: Object, required: true },
  mini: { type: Boolean, default: false }
})

/** "Guia de acessórios" → "Acessórios": a palavra "Guia" já está na capa. */
const tituloCurto = computed(() =>
  props.ebook.titulo.replace(/^Guia (do |da |de |dos |das )?/i, '')
)
</script>

<style scoped>
.capa {
  position: relative;
  display: grid;
  grid-template-rows: auto 1fr auto auto;
  aspect-ratio: 3 / 4;
  padding: 1.1rem 1.1rem 1.2rem;
  overflow: hidden;
  border-radius: 6px 14px 14px 6px;
  background:
    linear-gradient(
      90deg,
      rgba(0, 0, 0, 0.28) 0,
      rgba(0, 0, 0, 0.08) 7px,
      rgba(255, 255, 255, 0.06) 9px,
      transparent 14px
    ),
    var(--capa);
  color: #fff;
  box-shadow:
    0 1px 0 rgba(255, 255, 255, 0.12) inset,
    0 18px 36px -18px rgba(0, 0, 0, 0.55);
  container-type: inline-size;
}
.capa__marca {
  font-family: var(--font-heavy);
  font-weight: 750;
  font-size: max(0.62rem, 6cqi);
  letter-spacing: 0.14em;
  text-transform: uppercase;
  opacity: 0.75;
}
.capa__icone {
  position: absolute;
  right: -12%;
  top: 18%;
  font-size: 78cqi;
  opacity: 0.13;
}
.capa__tipo {
  align-self: end;
  font-family: var(--font-heavy);
  font-weight: 700;
  font-size: max(0.7rem, 7cqi);
  color: rgba(255, 255, 255, 0.78);
}
.capa__titulo {
  margin-top: 0.15rem;
  font-family: var(--font-display);
  font-size: max(1.05rem, 15cqi);
  line-height: 0.98;
  text-transform: uppercase;
  text-wrap: balance;
  overflow-wrap: anywhere;
}
.capa--mini {
  padding: 0.55rem 0.55rem 0.6rem;
  border-radius: 3px 8px 8px 3px;
}
.capa--mini .capa__marca,
.capa--mini .capa__tipo {
  display: none;
}
.capa--mini .capa__titulo {
  font-size: 17cqi;
  align-self: end;
  grid-row: 4;
}
</style>
