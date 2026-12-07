<template>
  <fieldset
    class="pq"
    :class="{ 'pq--erro': erro }"
    :aria-describedby="erro ? `${uid}-erro` : undefined"
  >
    <legend class="pq__t">
      <span class="pq__n">{{ numero }}</span>
      <span>
        {{ texto }}
        <em v-if="pergunta.opcional" class="pq__opc">{{
          $t('servico.opcional')
        }}</em>
      </span>
    </legend>
    <p v-if="ajuda" class="pq__ajuda">{{ ajuda }}</p>

    <!-- Uma ou várias opções: chips; com cor, amostra; com imagem, cartão. -->
    <template v-if="['unica', 'multipla', 'cores'].includes(pergunta.tipo)">
      <div
        class="pq__ops"
        :class="{
          'pq__ops--img': temImagem,
          'pq__ops--cor': pergunta.tipo === 'cores'
        }"
        :role="pergunta.tipo === 'unica' ? 'radiogroup' : 'group'"
      >
        <button
          v-for="o in opcoes"
          :key="o.id"
          type="button"
          class="pq__op"
          :class="{
            'pq__op--on': marcada(o.id),
            'pq__op--img': o.img,
            'pq__op--amostra': pergunta.tipo === 'cores'
          }"
          :role="pergunta.tipo === 'unica' ? 'radio' : 'checkbox'"
          :aria-checked="marcada(o.id)"
          :disabled="bloqueada(o.id)"
          @click="alternar(o.id)"
        >
          <img v-if="o.img" :src="o.img" alt="" loading="lazy" />
          <span
            v-if="o.cor"
            class="pq__cor"
            :style="{ background: o.cor }"
            aria-hidden="true"
          />
          <span class="pq__op-t">{{ nomeOpcao(o) }}</span>
          <q-icon
            v-if="marcada(o.id) && !o.img"
            name="check"
            size="16px"
            class="pq__check"
          />
        </button>
      </div>
      <p v-if="pergunta.max && varias" class="pq__conta">
        {{
          $t('servico.escolhidas', {
            n: (modelValue || []).length,
            max: pergunta.max
          })
        }}
      </p>
    </template>

    <!-- Escala de 1 a 5 com as duas pontas escritas. -->
    <div v-else-if="pergunta.tipo === 'escala'" class="pq__escala">
      <div class="pq__escala-b" role="radiogroup">
        <button
          v-for="n in 5"
          :key="n"
          type="button"
          role="radio"
          :aria-checked="modelValue === n"
          :aria-label="`${n}`"
          :class="{ 'pq__esc--on': modelValue === n }"
          @click="emit('update:modelValue', n)"
        >
          {{ n }}
        </button>
      </div>
      <div class="pq__escala-r">
        <span>{{ rotulo(0) }}</span>
        <span>{{ rotulo(1) }}</span>
      </div>
    </div>

    <div
      v-else-if="pergunta.tipo === 'sim_nao'"
      class="pq__ops"
      role="radiogroup"
    >
      <button
        v-for="op in [true, false]"
        :key="String(op)"
        type="button"
        role="radio"
        class="pq__op"
        :class="{ 'pq__op--on': modelValue === op }"
        :aria-checked="modelValue === op"
        @click="emit('update:modelValue', op)"
      >
        <span class="pq__op-t">{{
          op ? $t('servico.sim') : $t('servico.nao')
        }}</span>
      </button>
    </div>

    <q-input
      v-else
      :model-value="modelValue"
      outlined
      no-error-icon
      :type="pergunta.tipo === 'texto' ? 'textarea' : 'text'"
      :autogrow="pergunta.tipo === 'texto'"
      :maxlength="pergunta.tipo === 'texto' ? 2000 : 200"
      :placeholder="$t('diag.answerHint')"
      :aria-label="texto"
      input-style="max-height: 160px"
      @update:model-value="v => emit('update:modelValue', v)"
    />

    <p v-if="erro" :id="`${uid}-erro`" class="pq__erro" role="alert">
      <q-icon name="error_outline" size="16px" />
      {{ $t('form.required') }}
    </p>
  </fieldset>
</template>

<script setup>
import { computed, useId } from 'vue'
import { useI18n } from 'vue-i18n'
import { tr } from '@/data/formularios.js'
import { opcoesDe } from '@/composables/useFicha.js'

/**
 * Uma pergunta de formulário de serviço. O valor depende do tipo: id da
 * opção (unica), lista de ids (multipla, cores), 1–5 (escala), true/false
 * (sim_nao) ou texto.
 */
const props = defineProps({
  pergunta: { type: Object, required: true },
  modelValue: { type: [String, Number, Boolean, Array], default: null },
  numero: { type: Number, default: 1 },
  erro: { type: Boolean, default: false }
})
const emit = defineEmits(['update:modelValue'])
const { t, locale } = useI18n()
const uid = useId()

const texto = computed(() => tr(props.pergunta.t, locale.value))
const ajuda = computed(() =>
  props.pergunta.ajuda ? tr(props.pergunta.ajuda, locale.value) : ''
)
const opcoes = computed(() => opcoesDe(props.pergunta))
const temImagem = computed(() => opcoes.value.some(o => o.img))
const varias = computed(() =>
  ['multipla', 'cores'].includes(props.pergunta.tipo)
)

function nomeOpcao(o) {
  return o.k ? t(o.k) : tr(o.t, locale.value)
}

function rotulo(i) {
  const r = props.pergunta.rotulos?.[i]
  return r ? tr(r, locale.value) : ''
}

function marcada(id) {
  return varias.value
    ? (props.modelValue || []).includes(id)
    : props.modelValue === id
}

/** No limite de escolhas, as que não estão marcadas ficam desligadas. */
function bloqueada(id) {
  const max = props.pergunta.max
  return (
    varias.value &&
    !!max &&
    !marcada(id) &&
    (props.modelValue || []).length >= max
  )
}

function alternar(id) {
  if (!varias.value) {
    emit('update:modelValue', id)
    return
  }
  const atual = [...(props.modelValue || [])]
  const i = atual.indexOf(id)
  if (i >= 0) atual.splice(i, 1)
  else atual.push(id)
  emit('update:modelValue', atual)
}
</script>

<style scoped>
.pq {
  margin: 0;
  padding: 0;
  border: 0;
  min-width: 0;
}
.pq__t {
  display: flex;
  gap: 0.75rem;
  align-items: baseline;
  padding: 0;
  font-family: var(--font-heavy);
  font-weight: 700;
  font-size: clamp(1.02rem, 2.2vw, 1.15rem);
  line-height: 1.35;
  color: var(--mv-ink);
  text-wrap: pretty;
}
.pq__n {
  flex-shrink: 0;
  min-width: 1.6rem;
  font-family: var(--font-display);
  font-weight: 400;
  font-size: 1.05rem;
  color: var(--mv-hl);
  font-variant-numeric: tabular-nums;
}
.pq__opc {
  margin-left: 0.35rem;
  font-style: normal;
  font-weight: 600;
  font-size: 0.78rem;
  color: var(--mv-faint);
}
.pq__ajuda {
  margin: 0.35rem 0 0 2.35rem;
  font-size: 0.88rem;
  color: var(--mv-muted);
}
.pq__ops {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.9rem;
}
.pq__ops--img {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(118px, 1fr));
  gap: 0.6rem;
}
.pq__op {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  min-height: 46px;
  padding: 0.55rem 0.95rem;
  border: 1px solid var(--mv-line-strong);
  border-radius: 12px;
  background: #fff;
  color: var(--mv-ink);
  font-family: var(--font-body);
  font-size: 0.95rem;
  font-weight: 500;
  text-align: left;
  cursor: pointer;
  transition:
    border-color 0.18s var(--ease-out),
    background 0.18s var(--ease-out),
    box-shadow 0.18s var(--ease-out),
    transform 0.18s var(--ease-out);
}
.pq__op:hover:not(:disabled) {
  border-color: var(--mv-ink);
}
.pq__op:active:not(:disabled) {
  transform: scale(0.98);
}
.pq__op:focus-visible {
  outline: 2px solid var(--mv-hl);
  outline-offset: 2px;
}
.pq__op:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}
.pq__op--on {
  border-color: var(--mv-ink);
  background: var(--mv-ink);
  color: #fff;
}
.pq__op--on:hover:not(:disabled) {
  border-color: var(--mv-ink);
}
.pq__op--amostra.pq__op--on,
.pq__op:has(.pq__cor).pq__op--on {
  background: #fff;
  color: var(--mv-ink);
  box-shadow: inset 0 0 0 1px var(--mv-ink);
}
.pq__cor {
  flex-shrink: 0;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.14);
}
.pq__check {
  margin-left: 0.1rem;
}
.pq__op--amostra .pq__check,
.pq__op:has(.pq__cor) .pq__check {
  color: var(--mv-hl);
}
/* Opção com imagem: cartão com a foto e o nome embaixo. */
.pq__op--img {
  display: grid;
  gap: 0;
  padding: 0;
  overflow: hidden;
  border-radius: 14px;
  align-items: stretch;
}
.pq__op--img img {
  width: 100%;
  aspect-ratio: 3 / 4;
  object-fit: cover;
  display: block;
  transition: transform 0.4s var(--ease-out);
}
.pq__op--img:hover img {
  transform: scale(1.03);
}
.pq__op--img .pq__op-t {
  padding: 0.55rem 0.7rem;
  font-weight: 600;
  font-size: 0.88rem;
}
.pq__op--img.pq__op--on {
  box-shadow: 0 0 0 2px var(--mv-hl);
  border-color: var(--mv-hl);
  background: var(--mv-ink);
}
.pq__conta {
  margin: 0.5rem 0 0;
  font-size: 0.8rem;
  color: var(--mv-faint);
}
.pq__escala {
  margin-top: 0.9rem;
  max-width: 460px;
}
.pq__escala-b {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 0.4rem;
}
.pq__escala-b button {
  height: 50px;
  border: 1px solid var(--mv-line-strong);
  border-radius: 12px;
  background: #fff;
  font-family: var(--font-display);
  font-size: 1.25rem;
  color: var(--mv-ink);
  cursor: pointer;
  transition:
    background 0.18s var(--ease-out),
    color 0.18s var(--ease-out),
    border-color 0.18s var(--ease-out);
}
.pq__escala-b button:hover {
  border-color: var(--mv-ink);
}
.pq__escala-b button:focus-visible {
  outline: 2px solid var(--mv-hl);
  outline-offset: 2px;
}
.pq__escala-b .pq__esc--on {
  background: var(--mv-hl);
  border-color: var(--mv-hl);
  color: #fff;
}
.pq__escala-r {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  margin-top: 0.45rem;
  font-size: 0.8rem;
  color: var(--mv-muted);
}
.pq__escala-r span:last-child {
  text-align: right;
}
.pq :deep(.q-field) {
  margin-top: 0.8rem;
}
.pq__erro {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  margin: 0.6rem 0 0;
  color: var(--bad);
  font-size: 0.85rem;
  font-weight: 600;
}
.pq--erro .pq__op,
.pq--erro .pq__escala-b button {
  border-color: rgba(179, 38, 30, 0.5);
}
@media (prefers-reduced-motion: reduce) {
  .pq__op,
  .pq__op--img img,
  .pq__escala-b button {
    transition: none;
  }
}
</style>
