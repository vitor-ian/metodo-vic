<template>
  <p v-if="bloco.t === 'p'" class="bc-p"><TextoRico :x="bloco.x" /></p>

  <h3 v-else-if="bloco.t === 'h'" class="bc-h">{{ bloco.x }}</h3>

  <component
    :is="bloco.ordenada ? 'ol' : 'ul'"
    v-else-if="bloco.t === 'lista'"
    class="bc-lista"
    :class="{ 'bc-lista--num': bloco.ordenada }"
  >
    <li v-for="(item, i) in bloco.itens" :key="i">
      <TextoRico :x="item" />
    </li>
  </component>

  <aside
    v-else-if="bloco.t === 'dica' || bloco.t === 'atencao'"
    class="bc-nota"
    :class="`bc-nota--${bloco.t}`"
  >
    <q-icon
      :name="bloco.t === 'dica' ? 'lightbulb' : 'error_outline'"
      size="20px"
      class="bc-nota__ic"
    />
    <div>
      <strong v-if="bloco.titulo" class="bc-nota__t">{{ bloco.titulo }}</strong>
      <p><TextoRico :x="bloco.x" /></p>
    </div>
  </aside>

  <div v-else-if="bloco.t === 'tabela'" class="bc-tabela" tabindex="0">
    <table>
      <thead>
        <tr>
          <th v-for="(c, i) in bloco.cab" :key="i" scope="col">{{ c }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(linha, i) in bloco.linhas" :key="i">
          <template v-for="(cel, j) in linha" :key="j">
            <th v-if="j === 0" scope="row">{{ cel }}</th>
            <td v-else><TextoRico :x="cel" /></td>
          </template>
        </tr>
      </tbody>
    </table>
  </div>

  <figure v-else-if="bloco.t === 'pergunta' && pq" class="bc-perg">
    <figcaption class="bc-perg__rot">
      <q-icon :name="pq.icon" size="15px" />
      {{ emPt('painel.con.noFormulario') }}
    </figcaption>
    <p class="bc-perg__t">{{ pq.texto }}</p>
    <ul v-if="pq.opcoes.length" class="bc-perg__ops">
      <li v-for="o in pq.opcoes" :key="o.id">
        <span
          v-if="o.cor"
          class="bc-perg__cor"
          :style="{ background: o.cor }"
        />
        {{ o.nome }}
      </li>
    </ul>
    <p v-else-if="pq.forma" class="bc-perg__forma">{{ pq.forma }}</p>
    <p class="bc-perg__ler"><TextoRico :x="bloco.x" /></p>
  </figure>

  <div v-else-if="bloco.t === 'exemplo'" class="bc-ex">
    <p class="bc-ex__t">{{ bloco.titulo }}</p>
    <dl>
      <div
        v-for="([rot, txt], i) in bloco.linhas"
        :key="i"
        class="bc-ex__linha"
      >
        <dt>{{ rot }}</dt>
        <dd><TextoRico :x="txt" /></dd>
      </div>
    </dl>
  </div>

  <figure v-else-if="bloco.t === 'cores'" class="bc-cores">
    <ul>
      <li v-for="c in amostras" :key="c.id">
        <span class="bc-cores__amostra" :style="{ background: c.cor }" />
        {{ c.nome }}
      </li>
    </ul>
    <figcaption v-if="bloco.legenda">{{ bloco.legenda }}</figcaption>
  </figure>
</template>

<script setup>
/**
 * Um bloco de e-book ou de aula (ver src/data/conhecimento/blocos.js).
 * O conteúdo é escrito em português, então as perguntas citadas também
 * aparecem em português, qualquer que seja o idioma do painel.
 */
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import TextoRico from './TextoRico.vue'
import {
  PALETA,
  formularioPorId,
  perguntasDe,
  tr,
  visagismo
} from '@/data/formularios.js'

const props = defineProps({ bloco: { type: Object, required: true } })
const { t } = useI18n()

const PT = 'pt-BR'
const emPt = (chave, params = {}) => t(chave, params, { locale: PT })

const pq = computed(() => {
  if (props.bloco.t !== 'pergunta') return null
  const ref = props.bloco.ref
  if (ref.startsWith('diag.')) {
    return {
      icon: visagismo.icon,
      texto: emPt(ref),
      opcoes: [],
      forma: emPt('painel.con.formaAberta')
    }
  }
  const [formId, id] = ref.split('.')
  const form = formularioPorId[formId]
  const p = perguntasDe(form).find(x => x.id === id)
  if (!p) return null
  const forma = {
    texto: emPt('painel.con.formaAberta'),
    curta: emPt('painel.con.formaAberta'),
    cores: emPt('painel.con.formaCores', { n: p.max || PALETA.length }),
    sim_nao: emPt('painel.con.formaSimNao'),
    escala: p.rotulos
      ? emPt('painel.con.formaEscala', {
          a: tr(p.rotulos[0], PT),
          b: tr(p.rotulos[1], PT)
        })
      : ''
  }[p.tipo]
  return {
    icon: form.icon,
    texto: tr(p.t, PT),
    opcoes: (p.opcoes || []).map(o => ({
      id: o.id,
      nome: tr(o.t, PT),
      cor: o.cor || ''
    })),
    forma: forma || ''
  }
})

const amostras = computed(() =>
  props.bloco.t === 'cores'
    ? props.bloco.ids
        .map(id => PALETA.find(c => c.id === id))
        .filter(Boolean)
        .map(c => ({ id: c.id, cor: c.cor, nome: tr(c.t, PT) }))
    : []
)
</script>

<style scoped>
.bc-p {
  margin: 0 0 1.1em;
  font-size: 1.04rem;
  line-height: 1.72;
  color: var(--pn-ink-soft);
  text-wrap: pretty;
}
.bc-p :deep(strong),
.bc-lista :deep(strong),
.bc-nota :deep(strong),
.bc-ex :deep(strong) {
  color: var(--mv-ink);
  font-weight: 700;
}
.bc-h {
  margin: 2.2rem 0 0.8rem;
  font-family: var(--font-heavy);
  font-weight: 750;
  font-size: 1.2rem;
  letter-spacing: -0.01em;
  color: var(--mv-ink);
  text-wrap: balance;
}

.bc-lista {
  margin: 0 0 1.3em;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 0.6rem;
}
.bc-lista li {
  position: relative;
  padding-left: 1.6rem;
  font-size: 1.02rem;
  line-height: 1.65;
  color: var(--pn-ink-soft);
}
.bc-lista li::before {
  content: '';
  position: absolute;
  left: 0.35rem;
  top: 0.7em;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--mv-hl);
}
.bc-lista--num {
  counter-reset: bc;
}
.bc-lista--num li {
  padding-left: 2.3rem;
  counter-increment: bc;
}
.bc-lista--num li::before {
  content: counter(bc);
  left: 0;
  top: 0.1em;
  width: 1.6rem;
  height: 1.6rem;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: var(--mv-ink);
  color: var(--pn-sheet);
  font-family: var(--font-heavy);
  font-weight: 750;
  font-size: 0.78rem;
}

.bc-nota {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  gap: 0.75rem;
  margin: 1.6rem 0;
  padding: 1rem 1.15rem;
  border-radius: var(--pn-radius-sm);
}
.bc-nota p {
  margin: 0;
  font-size: 0.98rem;
  line-height: 1.62;
}
.bc-nota__t {
  display: block;
  margin-bottom: 0.2rem;
  font-family: var(--font-heavy);
  font-weight: 750;
  font-size: 0.92rem;
}
.bc-nota--dica {
  background: var(--mv-accent-tint);
  color: var(--pn-ink-soft);
}
.bc-nota--dica .bc-nota__ic,
.bc-nota--dica .bc-nota__t {
  color: var(--mv-green-deep);
}
.bc-nota--atencao {
  background: var(--warn-tint);
  color: var(--pn-ink-soft);
}
.bc-nota--atencao .bc-nota__ic,
.bc-nota--atencao .bc-nota__t {
  color: var(--warn);
}

.bc-tabela {
  margin: 1.4rem 0 1.8rem;
  overflow-x: auto;
  border: 1px solid var(--mv-line);
  border-radius: var(--pn-radius-sm);
}
.bc-tabela:focus-visible {
  outline: 2px solid var(--mv-hl);
  outline-offset: 2px;
}
.bc-tabela table {
  width: 100%;
  min-width: 520px;
  border-collapse: collapse;
  font-size: 0.92rem;
  line-height: 1.5;
}
.bc-tabela thead th {
  padding: 0.7rem 0.9rem;
  background: var(--mv-ink);
  color: var(--pn-sheet);
  font-family: var(--font-heavy);
  font-weight: 700;
  font-size: 0.8rem;
  text-align: left;
}
.bc-tabela tbody th,
.bc-tabela td {
  padding: 0.75rem 0.9rem;
  vertical-align: top;
  text-align: left;
  border-top: 1px solid var(--mv-line);
}
.bc-tabela tbody th {
  font-family: var(--font-heavy);
  font-weight: 700;
  color: var(--mv-ink);
  white-space: nowrap;
}
.bc-tabela td {
  color: var(--pn-ink-soft);
}
.bc-tabela tbody tr:nth-child(even) {
  background: var(--mv-surface);
}

.bc-perg {
  margin: 1.4rem 0;
  padding: 1rem 1.15rem 1.1rem;
  border: 1px solid var(--mv-line-strong);
  border-radius: var(--pn-radius-sm);
  background: var(--pn-sheet);
}
.bc-perg__rot {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-family: var(--font-heavy);
  font-weight: 700;
  font-size: 0.74rem;
  color: var(--mv-muted);
}
.bc-perg__t {
  margin: 0.35rem 0 0.6rem;
  font-family: var(--font-heavy);
  font-weight: 750;
  font-size: 1.02rem;
  line-height: 1.4;
  color: var(--mv-ink);
}
.bc-perg__ops {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
  margin: 0 0 0.85rem;
  padding: 0;
  list-style: none;
}
.bc-perg__ops li {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.2rem 0.6rem;
  border-radius: 999px;
  background: var(--mv-surface-2);
  font-size: 0.8rem;
  color: var(--pn-ink-soft);
}
.bc-perg__cor {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.15);
}
.bc-perg__forma {
  margin: 0 0 0.85rem;
  font-size: 0.82rem;
  color: var(--mv-muted);
}
.bc-perg__ler {
  margin: 0;
  padding-top: 0.8rem;
  border-top: 1px dashed var(--mv-line-strong);
  font-size: 0.98rem;
  line-height: 1.65;
  color: var(--pn-ink-soft);
}

.bc-ex {
  margin: 1.6rem 0;
  padding: 1.1rem 1.2rem;
  border-radius: var(--pn-radius-sm);
  background: var(--mv-ink);
  color: #e9eaec;
}
.bc-ex__t {
  margin: 0 0 0.8rem;
  font-family: var(--font-display);
  font-size: 1.35rem;
  text-transform: uppercase;
  letter-spacing: 0.01em;
  color: #fff;
}
.bc-ex dl {
  margin: 0;
}
.bc-ex__linha {
  display: grid;
  grid-template-columns: 9rem minmax(0, 1fr);
  gap: 0.25rem 1rem;
  padding: 0.6rem 0;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
}
.bc-ex dt {
  font-family: var(--font-heavy);
  font-weight: 700;
  font-size: 0.85rem;
  color: #f0a3b3;
}
.bc-ex dd {
  margin: 0;
  font-size: 0.95rem;
  line-height: 1.6;
}
.bc-ex :deep(strong) {
  color: #fff;
}

.bc-cores {
  margin: 1.2rem 0;
}
.bc-cores ul {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin: 0;
  padding: 0;
  list-style: none;
}
.bc-cores li {
  display: grid;
  justify-items: center;
  gap: 0.3rem;
  width: 4.4rem;
  font-size: 0.75rem;
  text-align: center;
  color: var(--mv-muted);
}
.bc-cores__amostra {
  width: 3.2rem;
  height: 3.2rem;
  border-radius: 12px;
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.12);
}
.bc-cores figcaption {
  margin-top: 0.5rem;
  font-size: 0.85rem;
  color: var(--mv-muted);
}

@media (max-width: 600px) {
  .bc-ex dl {
    margin: 0;
  }
  .bc-ex__linha {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media print {
  .bc-tabela {
    overflow: visible;
  }
  .bc-tabela table {
    min-width: 0;
  }
  .bc-perg,
  .bc-nota,
  .bc-ex,
  .bc-tabela tr {
    break-inside: avoid;
  }
  .bc-ex {
    background: #fff;
    color: #111;
    border: 1px solid #999;
  }
  .bc-ex__t,
  .bc-ex :deep(strong) {
    color: #111;
  }
  .bc-ex dt {
    color: #6e1f33;
  }
}
</style>
