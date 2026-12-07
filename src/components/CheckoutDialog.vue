<template>
  <q-dialog
    :model-value="modelValue"
    :maximized="$q.screen.lt.sm"
    :persistent="fase === 'processando'"
    transition-show="slide-up"
    transition-hide="slide-down"
    @update:model-value="v => emit('update:modelValue', v)"
  >
    <div class="ck" :style="estilo">
      <!-- Resumo do plano: fica visível a compra inteira. -->
      <aside class="ck__resumo">
        <div class="ck__resumo-top">
          <p class="ck__de">{{ $t('vitrine.ck.com', { nome: barbeiro }) }}</p>
          <q-btn
            v-if="fase !== 'processando'"
            flat
            round
            dense
            icon="close"
            class="ck__fechar lt-sm"
            :aria-label="$t('vitrine.ck.fechar')"
            @click="emit('update:modelValue', false)"
          />
        </div>
        <h2 class="ck__plano">{{ plano?.nome }}</h2>
        <p class="ck__preco">
          {{ moeda(plano?.preco_centavos || 0, locale) }}
        </p>
        <p v-if="(plano?.parcelas || 1) > 1" class="ck__parc">
          {{
            $t('vitrine.ate', {
              n: plano.parcelas,
              valor: moeda(
                Math.ceil(plano.preco_centavos / plano.parcelas),
                locale
              )
            })
          }}
        </p>
        <ul class="ck__forms">
          <li v-for="f in formsDoPlano" :key="f.id">
            <q-icon :name="f.icon" size="16px" />
            {{ tr(f.nome, locale) }}
          </li>
        </ul>
        <p class="ck__demo">
          <q-icon name="science" size="16px" />
          {{ $t('vitrine.ck.demo') }}
        </p>
      </aside>

      <section class="ck__corpo">
        <q-btn
          v-if="fase !== 'processando'"
          flat
          round
          dense
          icon="close"
          class="ck__fechar gt-xs"
          :aria-label="$t('vitrine.ck.fechar')"
          @click="emit('update:modelValue', false)"
        />

        <!-- ============ 1 · dados ============ -->
        <q-form
          v-if="fase === 'dados'"
          class="ck__passo"
          greedy
          @submit="fase = 'pagamento'"
        >
          <p class="ck__etapa">{{ $t('vitrine.ck.etapa', { n: 1 }) }}</p>
          <h3 class="ck__t">{{ $t('vitrine.ck.dadosTitulo') }}</h3>
          <q-input
            v-model="dados.nome"
            outlined
            no-error-icon
            autocomplete="name"
            :label="$t('vitrine.ck.nome')"
            :rules="[v => (v && v.trim().length > 1) || $t('form.required')]"
            lazy-rules
          />
          <q-input
            v-model="dados.whatsapp"
            outlined
            no-error-icon
            inputmode="tel"
            autocomplete="tel"
            :label="$t('form.whatsappLabel')"
            :rules="[
              v =>
                (v && v.replace(/\D/g, '').length >= 10) ||
                $t('form.whatsappInvalid')
            ]"
            lazy-rules
          />
          <q-input
            v-model="dados.email"
            outlined
            no-error-icon
            type="email"
            autocomplete="email"
            :label="$t('vitrine.ck.email')"
            :rules="[
              v =>
                !v ||
                /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v) ||
                $t('vitrine.ck.emailInvalido')
            ]"
            lazy-rules
          />
          <q-btn type="submit" unelevated no-caps class="mv-cta ck__ir">
            <span>{{ $t('vitrine.ck.irPagamento') }}</span>
            <q-icon name="arrow_forward" size="20px" />
          </q-btn>
        </q-form>

        <!-- ============ 2 · pagamento ============ -->
        <div v-else-if="fase === 'pagamento'" class="ck__passo">
          <p class="ck__etapa">{{ $t('vitrine.ck.etapa', { n: 2 }) }}</p>
          <h3 class="ck__t">{{ $t('vitrine.ck.pagTitulo') }}</h3>

          <div class="pn-abas ck__metodos" role="tablist">
            <button
              v-for="m in ['pix', 'cartao']"
              :key="m"
              type="button"
              role="tab"
              :aria-selected="metodo === m"
              @click="metodo = m"
            >
              <q-icon
                :name="m === 'pix' ? 'qr_code_2' : 'credit_card'"
                size="18px"
              />
              {{ $t(`vitrine.ck.${m}`) }}
            </button>
          </div>

          <div v-if="metodo === 'pix'" class="ck__pix">
            <svg
              class="ck__qr"
              viewBox="0 0 29 29"
              role="img"
              :aria-label="$t('vitrine.ck.qrAlt')"
              shape-rendering="crispEdges"
            >
              <rect width="29" height="29" fill="#fff" />
              <rect
                v-for="(c, i) in qr"
                :key="i"
                :x="c[0]"
                :y="c[1]"
                width="1"
                height="1"
                fill="#0b0c0e"
              />
            </svg>
            <div class="ck__pix-txt">
              <p>{{ $t('vitrine.ck.pixTexto') }}</p>
              <q-input
                :model-value="copiaECola"
                outlined
                dense
                readonly
                :label="$t('vitrine.ck.copiaECola')"
              >
                <template #append>
                  <q-btn
                    flat
                    dense
                    no-caps
                    icon="content_copy"
                    :aria-label="$t('painel.comum.copiar')"
                    @click="copiarPix"
                  />
                </template>
              </q-input>
            </div>
          </div>

          <q-form
            v-else
            ref="formCartao"
            class="ck__cartao"
            greedy
            @submit.prevent
          >
            <q-input
              v-model="cartao.numero"
              outlined
              no-error-icon
              inputmode="numeric"
              autocomplete="cc-number"
              :label="$t('vitrine.ck.numero')"
              maxlength="23"
              :rules="[v => luhn(v) || $t('vitrine.ck.numeroInvalido')]"
              lazy-rules
              @update:model-value="v => (cartao.numero = formatarNumero(v))"
            >
              <template #append>
                <span v-if="bandeira" class="ck__band">{{ bandeira }}</span>
              </template>
            </q-input>
            <q-input
              v-model="cartao.nome"
              outlined
              no-error-icon
              autocomplete="cc-name"
              :label="$t('vitrine.ck.nomeCartao')"
              :rules="[v => (v && v.trim().length > 2) || $t('form.required')]"
              lazy-rules
            />
            <div class="ck__linha">
              <q-input
                v-model="cartao.validade"
                outlined
                no-error-icon
                inputmode="numeric"
                autocomplete="cc-exp"
                :label="$t('vitrine.ck.validade')"
                placeholder="MM/AA"
                maxlength="5"
                :rules="[
                  v => validadeOk(v) || $t('vitrine.ck.validadeInvalida')
                ]"
                lazy-rules
                @update:model-value="
                  v => (cartao.validade = formatarValidade(v))
                "
              />
              <q-input
                v-model="cartao.cvv"
                outlined
                no-error-icon
                inputmode="numeric"
                autocomplete="cc-csc"
                label="CVV"
                maxlength="4"
                :rules="[
                  v => /^\d{3,4}$/.test(v || '') || $t('vitrine.ck.cvvInvalido')
                ]"
                lazy-rules
              />
            </div>
            <q-select
              v-model="parcelas"
              outlined
              emit-value
              map-options
              :options="opcoesParcelas"
              :label="$t('vitrine.ck.parcelas')"
            />
            <p class="ck__teste">{{ $t('vitrine.ck.cartaoTeste') }}</p>
          </q-form>

          <p v-if="erro" class="ck__erro" role="alert">
            <q-icon name="error_outline" size="18px" />
            {{ erro }}
          </p>

          <div class="ck__acoes">
            <q-btn flat no-caps class="ck__voltar" @click="fase = 'dados'">
              <q-icon name="arrow_back" size="18px" />
              <span>{{ $t('diag.back') }}</span>
            </q-btn>
            <q-btn unelevated no-caps class="mv-cta" @click="pagar">
              <q-icon name="lock" size="18px" />
              <span>{{
                metodo === 'pix'
                  ? $t('vitrine.ck.simularPix')
                  : $t('vitrine.ck.pagar', {
                      valor: moeda(plano?.preco_centavos || 0, locale)
                    })
              }}</span>
            </q-btn>
          </div>
        </div>

        <!-- ============ processando ============ -->
        <div v-else-if="fase === 'processando'" class="ck__passo ck__proc">
          <q-spinner size="44px" class="ck__spin" />
          <p>{{ $t('vitrine.ck.processando') }}</p>
        </div>

        <!-- ============ aprovado ============ -->
        <div v-else-if="fase === 'aprovado'" class="ck__passo ck__ok">
          <span class="ck__selo"><q-icon name="check" size="32px" /></span>
          <h3 class="ck__t">{{ $t('vitrine.ck.aprovado') }}</h3>
          <p>{{ $t('vitrine.ck.aprovadoTexto') }}</p>
          <q-btn
            unelevated
            no-caps
            class="mv-cta"
            :to="`/pedido/${ids.id}?t=${ids.token}`"
          >
            <span>{{ $t('vitrine.ck.responder') }}</span>
            <q-icon name="arrow_forward" size="20px" />
          </q-btn>
        </div>
      </section>
    </div>
  </q-dialog>
</template>

<script setup>
import { ref, reactive, computed, watch } from 'vue'
import { useQuasar, copyToClipboard } from 'quasar'
import { useI18n } from 'vue-i18n'
import { supabase } from '@/config/supabase.js'
import { moeda } from '@/config/site.js'
import { formularioPorId, tr } from '@/data/formularios.js'

/**
 * Checkout da página do barbeiro. O pagamento é FICTÍCIO: nada sai do
 * aparelho além dos 4 últimos dígitos e da bandeira, e o pedido nasce pago
 * (ver criar_pedido na migration). O cartão com final 0002 é recusado, para
 * testar a tela de erro.
 */
const props = defineProps({
  modelValue: { type: Boolean, default: false },
  plano: { type: Object, default: null },
  slug: { type: String, required: true },
  barbeiro: { type: String, default: '' },
  estilo: { type: Object, default: () => ({}) }
})
const emit = defineEmits(['update:modelValue', 'pago'])
const $q = useQuasar()
const { t, locale } = useI18n()

const fase = ref('dados')
const metodo = ref('pix')
const parcelas = ref(1)
const erro = ref('')
const formCartao = ref(null)
const dados = reactive({ nome: '', whatsapp: '', email: '' })
const cartao = reactive({ numero: '', nome: '', validade: '', cvv: '' })
const ids = reactive({ id: '', token: '' })

const DADOS = 'mv-comprador'

function novoUuid() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID()
  const b = globalThis.crypto.getRandomValues(new Uint8Array(16))
  b[6] = (b[6] & 0x0f) | 0x40
  b[8] = (b[8] & 0x3f) | 0x80
  const h = [...b].map(x => x.toString(16).padStart(2, '0')).join('')
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`
}

// Cada abertura é uma compra nova; o mesmo id é reaproveitado se a rede
// falhar no meio e a pessoa tentar de novo.
watch(
  () => props.modelValue,
  aberto => {
    if (!aberto) return
    fase.value = 'dados'
    erro.value = ''
    parcelas.value = 1
    ids.id = novoUuid()
    ids.token = novoUuid()
    try {
      Object.assign(dados, JSON.parse(localStorage.getItem(DADOS) || '{}'))
    } catch {
      // sem dados guardados
    }
  }
)

const formsDoPlano = computed(() =>
  (props.plano?.formularios || [])
    .map(id => formularioPorId[id])
    .filter(Boolean)
)

const opcoesParcelas = computed(() => {
  const total = props.plano?.preco_centavos || 0
  return Array.from({ length: props.plano?.parcelas || 1 }, (_, i) => ({
    value: i + 1,
    label:
      i === 0
        ? t('vitrine.ck.aVista', { valor: moeda(total, locale.value) })
        : t('vitrine.ck.vezes', {
            n: i + 1,
            valor: moeda(Math.ceil(total / (i + 1)), locale.value)
          })
  }))
})

/** QR de mentira, mas com cara de QR: os três cantos e um miolo estável. */
const qr = computed(() => {
  const celulas = []
  const marca = (x0, y0) => {
    for (let y = 0; y < 7; y++)
      for (let x = 0; x < 7; x++) {
        const borda = x === 0 || y === 0 || x === 6 || y === 6
        const miolo = x >= 2 && x <= 4 && y >= 2 && y <= 4
        if (borda || miolo) celulas.push([x0 + x, y0 + y])
      }
  }
  marca(1, 1)
  marca(21, 1)
  marca(1, 21)
  let s = [...(ids.id || 'pix')].reduce((a, c) => a + c.charCodeAt(0), 7)
  for (let y = 1; y < 28; y++)
    for (let x = 1; x < 28; x++) {
      const canto = (x < 9 && y < 9) || (x > 19 && y < 9) || (x < 9 && y > 19)
      if (canto) continue
      s = (s * 9301 + 49297) % 233280
      if (s / 233280 > 0.52) celulas.push([x, y])
    }
  return celulas
})

const copiaECola = computed(
  () =>
    `00020126580014BR.GOV.BCB.PIX0136${ids.id}5204000053039865406${(
      (props.plano?.preco_centavos || 0) / 100
    ).toFixed(2)}5802BR5913METODO VIC DEMO6009SAO PAULO6304DEMO`
)

async function copiarPix() {
  await copyToClipboard(copiaECola.value)
  $q.notify({ type: 'positive', message: t('vitrine.ck.pixCopiado') })
}

function digitos(v) {
  return String(v || '').replace(/\D/g, '')
}

function formatarNumero(v) {
  return digitos(v)
    .slice(0, 19)
    .replace(/(\d{4})(?=\d)/g, '$1 ')
}

function formatarValidade(v) {
  const d = digitos(v).slice(0, 4)
  return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d
}

function luhn(v) {
  const d = digitos(v)
  if (d.length < 13) return false
  let soma = 0
  for (let i = 0; i < d.length; i++) {
    let n = Number(d[d.length - 1 - i])
    if (i % 2) {
      n *= 2
      if (n > 9) n -= 9
    }
    soma += n
  }
  return soma % 10 === 0
}

function validadeOk(v) {
  const m = /^(\d{2})\/(\d{2})$/.exec(v || '')
  if (!m) return false
  const mes = Number(m[1])
  const ano = 2000 + Number(m[2])
  if (mes < 1 || mes > 12) return false
  const hoje = new Date()
  return (
    ano > hoje.getFullYear() ||
    (ano === hoje.getFullYear() && mes >= hoje.getMonth() + 1)
  )
}

const bandeira = computed(() => {
  const d = digitos(cartao.numero)
  // Elo e Hipercard antes: alguns prefixos deles começam com 4 ou 5.
  if (
    /^(4011|4312|4389|4514|4576|5041|5066|5067|509|6277|6362|6363|650|6516|6550)/.test(
      d
    )
  )
    return 'Elo'
  if (/^(606282|3841)/.test(d)) return 'Hipercard'
  if (d.startsWith('4')) return 'Visa'
  if (/^(5[1-5]|2[2-7])/.test(d)) return 'Mastercard'
  if (/^3[47]/.test(d)) return 'Amex'
  return ''
})

async function pagar() {
  erro.value = ''
  if (metodo.value === 'cartao') {
    const ok = await formCartao.value?.validate()
    if (!ok) return
  }
  fase.value = 'processando'
  try {
    localStorage.setItem(DADOS, JSON.stringify(dados))
  } catch {
    // sem storage
  }
  // Um respiro para a tela de processamento ser lida (é um pagamento).
  const espera = new Promise(r => setTimeout(r, 1400))
  try {
    const d = digitos(cartao.numero)
    const { error } = await supabase.rpc('criar_pedido', {
      p_slug: props.slug,
      p_dados: {
        id: ids.id,
        token: ids.token,
        plano: props.plano.id,
        nome: dados.nome.trim(),
        whatsapp: dados.whatsapp.trim(),
        email: dados.email.trim(),
        metodo: metodo.value,
        parcelas: metodo.value === 'cartao' ? parcelas.value : 1,
        cartao_final: metodo.value === 'cartao' ? d.slice(-4) : '',
        cartao_bandeira: metodo.value === 'cartao' ? bandeira.value : '',
        idioma: locale.value
      }
    })
    await espera
    if (error) throw error
    guardarPedido()
    fase.value = 'aprovado'
    emit('pago', { ...ids })
  } catch (e) {
    await espera
    const msg = String(e?.message || '')
    fase.value = 'pagamento'
    erro.value = msg.includes('pagamento_recusado')
      ? t('vitrine.ck.recusado')
      : msg.includes('muitos_envios')
        ? t('servico.erroMuitos')
        : msg.includes('plano_indisponivel') ||
            msg.includes('pagina_indisponivel')
          ? t('vitrine.ck.indisponivel')
          : t('vitrine.ck.erro')
    // Um id novo para a próxima tentativa: a recusa não gravou nada.
    ids.id = novoUuid()
  }
}

/** O aparelho lembra dos pedidos: a página mostra "continuar" na volta. */
function guardarPedido() {
  try {
    const chave = `mv-pedidos-${props.slug}`
    const lista = JSON.parse(localStorage.getItem(chave) || '[]')
    lista.unshift({ id: ids.id, token: ids.token, plano: props.plano.nome })
    localStorage.setItem(chave, JSON.stringify(lista.slice(0, 5)))
  } catch {
    // sem storage
  }
}
</script>

<style scoped>
.ck {
  display: grid;
  grid-template-columns: minmax(240px, 0.9fr) 1.4fr;
  width: min(920px, 96vw);
  max-width: 920px !important;
  max-height: 92vh;
  border-radius: 22px;
  overflow: hidden;
  background: #fff;
  box-shadow: 0 40px 120px -30px rgba(0, 0, 0, 0.55);
}
.ck__resumo {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 2rem 1.75rem;
  background: #0b0b0c;
  color: #fff;
}
.ck__resumo-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.ck__de {
  margin: 0;
  font-family: var(--font-heavy);
  font-weight: 650;
  font-size: 0.82rem;
  color: rgba(255, 255, 255, 0.62);
}
.ck__plano {
  margin: 0.5rem 0 0;
  font-family: var(--font-display);
  font-weight: 400;
  font-size: clamp(1.7rem, 4vw, 2.2rem);
  line-height: 1;
  text-transform: uppercase;
}
.ck__preco {
  margin: 0.9rem 0 0;
  font-family: var(--font-display);
  font-size: 2.4rem;
  line-height: 1;
  color: #fff;
}
.ck__parc {
  margin: 0.2rem 0 0;
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.66);
}
.ck__forms {
  display: grid;
  gap: 0.45rem;
  margin: 1.5rem 0 0;
  padding: 1.25rem 0 0;
  list-style: none;
  border-top: 1px solid rgba(255, 255, 255, 0.12);
  font-size: 0.88rem;
  color: rgba(255, 255, 255, 0.86);
}
.ck__forms li {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}
.ck__forms .q-icon {
  color: var(--mv-green-bright);
}
.ck__demo {
  display: flex;
  align-items: flex-start;
  gap: 0.45rem;
  margin: auto 0 0;
  padding-top: 1.5rem;
  font-size: 0.78rem;
  line-height: 1.45;
  color: rgba(255, 255, 255, 0.55);
}
.ck__corpo {
  position: relative;
  padding: 2rem clamp(1.25rem, 3vw, 2.25rem);
  overflow-y: auto;
}
.ck__fechar {
  position: absolute;
  top: 0.9rem;
  right: 0.9rem;
  color: var(--mv-muted);
}
.ck__resumo .ck__fechar {
  position: static;
  color: #fff;
}
.ck__passo {
  display: grid;
  gap: 0.35rem;
}
.ck__etapa {
  margin: 0;
  font-family: var(--font-heavy);
  font-weight: 700;
  font-size: 0.8rem;
  color: var(--mv-hl);
}
.ck__t {
  margin: 0.2rem 0 1rem;
  font-family: var(--font-heavy);
  font-weight: 800;
  font-size: 1.4rem;
  letter-spacing: -0.01em;
  color: var(--mv-ink);
}
.ck__ir {
  justify-self: start;
  margin-top: 0.5rem;
}
.ck__metodos {
  justify-self: start;
  margin-bottom: 1.25rem;
}
.ck__metodos button {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
}
.ck__pix {
  display: grid;
  grid-template-columns: 160px 1fr;
  gap: 1.25rem;
  align-items: center;
}
.ck__qr {
  width: 160px;
  height: 160px;
  border-radius: 12px;
  border: 1px solid var(--mv-line);
  padding: 6px;
  background: #fff;
}
.ck__pix-txt p {
  margin: 0 0 0.8rem;
  font-size: 0.92rem;
  color: var(--mv-muted);
}
.ck__cartao {
  display: grid;
  gap: 0.2rem;
}
.ck__linha {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
}
.ck__band {
  font-family: var(--font-heavy);
  font-weight: 800;
  font-size: 0.78rem;
  color: var(--mv-ink);
}
.ck__teste {
  margin: 0.4rem 0 0;
  font-size: 0.8rem;
  color: var(--mv-muted);
}
.ck__erro {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  margin: 1rem 0 0;
  padding: 0.75rem 0.9rem;
  border-radius: 12px;
  background: var(--bad-tint);
  color: var(--bad);
  font-weight: 600;
  font-size: 0.9rem;
}
.ck__acoes {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 0.75rem;
  margin-top: 1.5rem;
}
.ck__acoes :deep(.q-btn__content) {
  gap: 0.5rem;
}
.ck__voltar {
  color: var(--mv-muted);
  font-weight: 700;
}
.ck__proc,
.ck__ok {
  justify-items: center;
  text-align: center;
  padding: 3rem 0;
}
.ck__proc p,
.ck__ok p {
  margin: 0.75rem 0 1.25rem;
  color: var(--mv-muted);
  max-width: 36ch;
}
.ck__spin {
  color: var(--mv-hl);
}
.ck__selo {
  display: grid;
  place-items: center;
  width: 64px;
  height: 64px;
  margin-bottom: 0.75rem;
  border-radius: 50%;
  background: var(--ok);
  color: #fff;
  animation: ck-selo 0.6s var(--ease-out) both;
}
@keyframes ck-selo {
  from {
    transform: scale(0.5);
    opacity: 0;
  }
}
@media (max-width: 760px) {
  .ck {
    grid-template-columns: 1fr;
    width: 100%;
    max-height: none;
    border-radius: 0;
    min-height: 100%;
    align-content: start;
  }
  .ck__resumo {
    padding: 1.25rem 1.25rem 1.5rem;
  }
  .ck__forms {
    display: none;
  }
  .ck__demo {
    padding-top: 0.9rem;
  }
  .ck__preco {
    font-size: 2rem;
  }
  .ck__pix {
    grid-template-columns: 1fr;
    justify-items: center;
  }
}
@media (prefers-reduced-motion: reduce) {
  .ck__selo {
    animation: none;
  }
}
</style>
