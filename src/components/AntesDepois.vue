<template>
  <!-- Duas fotos sobrepostas; o controle deslizante revela o "depois".
       É um <input type="range">: teclado e leitor de tela funcionam. -->
  <figure class="ad" :style="{ '--ad-pos': `${pos}%` }">
    <div class="ad__palco">
      <img
        class="ad__img"
        :src="antes"
        :alt="`${rotuloAntes}: ${legenda}`"
        loading="lazy"
        draggable="false"
      />
      <img
        class="ad__img ad__img--depois"
        :src="depois"
        :alt="`${rotuloDepois}: ${legenda}`"
        loading="lazy"
        draggable="false"
      />
      <input
        v-model.number="pos"
        class="ad__range"
        type="range"
        min="0"
        max="100"
        step="1"
        :aria-label="`${rotuloAntes} / ${rotuloDepois}${legenda ? ` · ${legenda}` : ''}`"
      />
      <span class="ad__selo ad__selo--antes" aria-hidden="true">{{
        rotuloAntes
      }}</span>
      <span class="ad__selo ad__selo--depois" aria-hidden="true">{{
        rotuloDepois
      }}</span>
      <span class="ad__linha" aria-hidden="true">
        <span class="ad__puxador">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
            <path
              d="M9 6l-6 6 6 6M15 6l6 6-6 6"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </span>
      </span>
    </div>
    <figcaption v-if="legenda" class="ad__legenda">{{ legenda }}</figcaption>
  </figure>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  antes: { type: String, required: true },
  depois: { type: String, required: true },
  legenda: { type: String, default: '' },
  rotuloAntes: { type: String, default: 'Antes' },
  rotuloDepois: { type: String, default: 'Depois' }
})

const pos = ref(50)
</script>

<style scoped>
.ad {
  margin: 0;
}
.ad__palco {
  position: relative;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  border-radius: var(--vt-raio-card, 18px);
  background: var(--vt-sup, #1a1a1a);
  user-select: none;
  touch-action: pan-y;
}
.ad__img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
}
.ad__img--depois {
  clip-path: inset(0 0 0 var(--ad-pos));
}
.ad__selo {
  position: absolute;
  top: 0.9rem;
  padding: 0.3rem 0.7rem;
  border-radius: 999px;
  background: rgba(10, 10, 10, 0.72);
  color: #fff;
  font-family: var(--vt-texto, inherit);
  font-weight: 650;
  font-size: 0.75rem;
  letter-spacing: 0.02em;
  pointer-events: none;
}
.ad__selo--antes {
  left: 0.9rem;
}
.ad__selo--depois {
  right: 0.9rem;
  background: var(--vt-cor, #c43c58);
  color: var(--vt-cor-tinta, #fff);
}
.ad__linha {
  position: absolute;
  top: 0;
  bottom: 0;
  left: var(--ad-pos);
  width: 2px;
  margin-left: -1px;
  background: #fff;
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.15);
  pointer-events: none;
}
.ad__puxador {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 44px;
  height: 44px;
  margin: -22px 0 0 -22px;
  display: grid;
  place-items: center;
  border-radius: 999px;
  background: #fff;
  color: #111;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
  transition: transform 0.25s cubic-bezier(0.22, 1, 0.36, 1);
}
.ad__range {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: ew-resize;
  -webkit-appearance: none;
  appearance: none;
}
.ad__range:focus-visible ~ .ad__linha .ad__puxador,
.ad__palco:hover .ad__puxador {
  transform: scale(1.08);
}
.ad__range:focus-visible ~ .ad__linha .ad__puxador {
  outline: 3px solid var(--vt-cor, #c43c58);
  outline-offset: 3px;
}
.ad__legenda {
  margin-top: 0.8rem;
  font-size: 0.92rem;
  line-height: 1.45;
  color: var(--vt-soft, inherit);
}
@media (prefers-reduced-motion: reduce) {
  .ad__puxador {
    transition: none;
  }
}
</style>
