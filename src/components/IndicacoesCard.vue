<template>
  <section class="pn-card ind">
    <div class="pn-card__head">
      <div>
        <h2 class="pn-card__title">{{ $t('painel.ind.titulo') }}</h2>
        <p class="ind__sub">
          {{ $t('painel.ind.sub', { nome: primeiroNome }) }}
        </p>
      </div>
      <div v-if="temAlgo" class="ind__acoes">
        <q-btn
          v-if="linkWhats"
          unelevated
          no-caps
          class="pn-btn ind__whats"
          :href="linkWhats"
          target="_blank"
          rel="noopener"
        >
          <BrandIcon name="whatsapp" size="17px" />
          <span class="q-ml-sm">{{ $t('painel.ind.enviar') }}</span>
        </q-btn>
        <q-btn
          flat
          no-caps
          dense
          color="primary"
          icon="content_copy"
          :label="$t('painel.ind.copiar')"
          @click="copiar"
        />
        <q-btn
          flat
          no-caps
          dense
          color="primary"
          icon="restart_alt"
          :label="$t('painel.ind.recalcular')"
          @click="refazer"
        />
      </div>
    </div>

    <div v-if="carregando" class="ind__carregando">
      <q-skeleton v-for="n in 3" :key="n" height="148px" class="ind__esq" />
    </div>

    <div v-else-if="!catalogo.length" class="pn-vazio">
      <q-icon name="inventory_2" size="32px" />
      <strong>{{ $t('painel.ind.vazioTitulo') }}</strong>
      <p>{{ $t('painel.ind.vazioTexto') }}</p>
    </div>

    <template v-else>
      <div v-for="cat in categorias" :key="cat.id" class="ind__cat">
        <h3 class="ind__cat-titulo">
          <q-icon :name="cat.icon" size="18px" />
          {{ tr(cat.t, locale) }}
        </h3>
        <ol class="ind__lista">
          <li
            v-for="(item, i) in escolhidos[cat.id]"
            :key="`${cat.id}-${i}-${item.id}`"
            class="ind__item"
          >
            <div class="ind__img" :class="{ 'ind__img--vazia': !item.imagem }">
              <img
                v-if="item.imagem"
                :src="urlImagemCatalogo(item.imagem)"
                :alt="item.nome"
                loading="lazy"
              />
              <q-icon v-else :name="cat.icon" size="28px" />
              <span class="ind__pos">{{ i + 1 }}</span>
            </div>
            <div class="ind__info">
              <span v-if="item.marca" class="ind__marca">{{ item.marca }}</span>
              <strong class="ind__nome">{{ item.nome }}</strong>
              <span class="ind__meta">
                <template v-if="item.tipo">
                  {{ rotuloTipo(item.tipo, locale) }} ·
                </template>
                {{ rotuloFaixa(item.faixa, locale) }}
              </span>
              <span v-if="formatarPreco(item.preco, locale)" class="ind__preco">
                {{ formatarPreco(item.preco, locale) }}
                <small>{{ $t('painel.ind.precoMedio') }}</small>
              </span>
              <span v-if="motivosTexto(item)" class="ind__motivo">
                <q-icon name="check" size="14px" />
                {{ motivosTexto(item) }}
              </span>
            </div>
            <div class="ind__item-acoes">
              <q-btn
                v-if="item.link"
                flat
                round
                dense
                size="sm"
                icon="open_in_new"
                :href="item.link"
                target="_blank"
                rel="noopener"
                :aria-label="$t('painel.ind.ver')"
              />
              <q-btn
                outline
                no-caps
                dense
                size="sm"
                class="pn-btn ind__trocar"
                color="primary"
                :label="$t('painel.ind.trocar')"
                @click="abrirTroca(cat.id, i)"
              />
            </div>
          </li>
        </ol>
      </div>
    </template>

    <!-- Escolher outro item: o catálogo inteiro, do mais indicado ao menos -->
    <q-dialog v-model="troca.aberto">
      <q-card class="ind-dlg">
        <div class="ind-dlg__head">
          <div>
            <h2 class="pn-card__title">
              {{
                $t('painel.ind.escolher', {
                  categoria: tr(categoriaPorId[troca.categoria]?.um, locale)
                })
              }}
            </h2>
            <p class="ind__sub">{{ $t('painel.ind.escolherSub') }}</p>
          </div>
          <q-btn
            v-close-popup
            flat
            round
            dense
            icon="close"
            :aria-label="$t('painel.comum.fechar')"
          />
        </div>
        <div class="ind-dlg__filtros">
          <q-input
            v-model="troca.busca"
            dense
            outlined
            clearable
            autofocus
            :placeholder="$t('painel.ind.busca')"
            class="col"
          >
            <template #prepend><q-icon name="search" /></template>
          </q-input>
          <q-select
            v-if="opcoesTipo.length"
            v-model="troca.tipo"
            dense
            outlined
            emit-value
            map-options
            clearable
            :options="opcoesTipo"
            :label="$t('painel.ind.tipo')"
            class="ind-dlg__tipo"
          />
        </div>
        <q-list class="ind-dlg__lista" separator>
          <q-item
            v-for="r in rankingFiltrado"
            :key="r.item.id"
            clickable
            :active="idsAtuais.has(r.item.id)"
            active-class="ind-dlg__atual"
            @click="escolher(r)"
          >
            <q-item-section avatar>
              <div class="ind-dlg__thumb">
                <img
                  v-if="r.item.imagem"
                  :src="urlImagemCatalogo(r.item.imagem)"
                  alt=""
                  loading="lazy"
                />
                <q-icon
                  v-else
                  :name="categoriaPorId[troca.categoria]?.icon"
                  size="20px"
                />
              </div>
            </q-item-section>
            <q-item-section>
              <q-item-label class="ind-dlg__nome">
                <span v-if="r.item.marca" class="ind__marca">
                  {{ r.item.marca }}
                </span>
                {{ r.item.nome }}
              </q-item-label>
              <q-item-label caption>
                <template v-if="r.item.tipo">
                  {{ rotuloTipo(r.item.tipo, locale) }} ·
                </template>
                {{ rotuloFaixa(r.item.faixa, locale) }}
                <template v-if="formatarPreco(r.item.preco_centavos, locale)">
                  · {{ formatarPreco(r.item.preco_centavos, locale) }}
                </template>
                <template v-if="motivosNovos(r.item, r.motivos).length">
                  ·
                  {{
                    motivosNovos(r.item, r.motivos)
                      .map(m => rotuloTag(m, locale))
                      .join(', ')
                  }}
                </template>
              </q-item-label>
            </q-item-section>
            <q-item-section side>
              <span
                class="ind-dlg__afinidade"
                :title="$t('painel.ind.afinidade')"
              >
                <span
                  v-for="n in 4"
                  :key="n"
                  :class="{ on: n <= nivel(r.pontos) }"
                />
              </span>
              <span v-if="idsAtuais.has(r.item.id)" class="ind-dlg__ja">
                {{ $t('painel.ind.atual') }}
              </span>
            </q-item-section>
          </q-item>
          <q-item v-if="!rankingFiltrado.length">
            <q-item-section class="text-center pn-sub">
              {{ $t('painel.ind.nada') }}
            </q-item-section>
          </q-item>
        </q-list>
      </q-card>
    </q-dialog>
  </section>
</template>

<script setup>
import { ref, reactive, computed, onMounted, watch } from 'vue'
import { useQuasar, copyToClipboard } from 'quasar'
import { useI18n } from 'vue-i18n'
import BrandIcon from '@/components/ui/BrandIcon.vue'
import { supabase } from '@/config/supabase.js'
import { useCatalogo, urlImagemCatalogo } from '@/composables/useCatalogo.js'
import { fichasDoCliente } from '@/composables/useClientes.js'
import {
  CATEGORIAS,
  CATEGORIAS_DO_FORM,
  TIPOS,
  categoriaPorId,
  formatarPreco,
  indicar,
  preferenciasDe,
  ranquear,
  resumoItem,
  rotuloFaixa,
  rotuloTag,
  rotuloTipo
} from '@/data/catalogo.js'
import { tr } from '@/data/formularios.js'
import { linkWhatsapp } from '@/utils/whatsapp.js'

const props = defineProps({
  /**
   * A linha de `diagnosticos`: visagismo (beleza), vestimenta (roupas e
   * sapatos), acessórios ou perfumes.
   */
  ficha: { type: Object, required: true }
})
const emit = defineEmits(['salvo'])

const $q = useQuasar()
const { t, locale } = useI18n()
const { itens: catalogo, pronto } = useCatalogo()

const carregando = ref(true)
const pref = ref({})
const escolhidos = reactive({})
const troca = reactive({
  aberto: false,
  categoria: '',
  indice: 0,
  busca: '',
  tipo: null
})

const categorias = computed(() =>
  (CATEGORIAS_DO_FORM[props.ficha.tipo || 'visagismo'] || []).map(
    id => categoriaPorId[id]
  )
)
const temAlgo = computed(() =>
  categorias.value.some(c => escolhidos[c.id]?.length)
)
const primeiroNome = computed(() => props.ficha.nome?.split(' ')[0] || '')

const opcoesTipo = computed(() =>
  (TIPOS[troca.categoria] || []).map(x => ({
    value: x.id,
    label: tr(x.t, locale.value)
  }))
)

/** Motivos que não repetem o que a linha de cima já diz (tipo e faixa). */
const motivosNovos = (item, motivos) =>
  (motivos || []).filter(
    m => m !== `faixa:${item.faixa}` && m !== `tipo:${item.tipo}`
  )

function motivosTexto(item) {
  return motivosNovos(item, item.motivos)
    .slice(0, 3)
    .map(m => rotuloTag(m, locale.value))
    .join(' · ')
}

/** 0–4 tracinhos de afinidade, a partir dos pontos. */
function nivel(p) {
  if (p >= 12) return 4
  if (p >= 8) return 3
  if (p >= 4) return 2
  if (p > 0) return 1
  return 0
}

const ranking = computed(() =>
  troca.categoria ? ranquear(catalogo.value, troca.categoria, pref.value) : []
)
const rankingFiltrado = computed(() => {
  const b = (troca.busca || '').trim().toLowerCase()
  return ranking.value.filter(
    r =>
      (!troca.tipo || r.item.tipo === troca.tipo) &&
      (!b || `${r.item.marca} ${r.item.nome}`.toLowerCase().includes(b))
  )
})
const idsAtuais = computed(
  () => new Set((escolhidos[troca.categoria] || []).map(i => i.id))
)

function calcular(categoria) {
  return indicar(catalogo.value, categoria, pref.value).map(r =>
    resumoItem(r.item, r.motivos)
  )
}

async function salvar(mensagem) {
  const indicacoes = { ...props.ficha.indicacoes }
  for (const c of categorias.value) indicacoes[c.id] = escolhidos[c.id] || []
  indicacoes.em = new Date().toISOString()
  const { data, error } = await supabase
    .from('diagnosticos')
    .update({ indicacoes })
    .eq('id', props.ficha.id)
    .select('indicacoes')
    .single()
  if (error) {
    $q.notify({ type: 'negative', message: t('painel.ind.erro') })
    return
  }
  emit('salvo', data.indicacoes)
  if (mensagem) $q.notify({ type: 'positive', message: mensagem })
}

async function iniciar() {
  carregando.value = true
  try {
    const [, fichas] = await Promise.all([
      pronto(),
      fichasDoCliente(
        props.ficha.barbeiro_id,
        props.ficha.whatsapp,
        'id, tipo, dados, estilo, escuta, criado_em'
      ).catch(() => [props.ficha])
    ])
    pref.value = preferenciasDe(fichas.length ? fichas : [props.ficha])
    const salvas = props.ficha.indicacoes || {}
    let mudou = false
    for (const c of categorias.value) {
      if (Array.isArray(salvas[c.id]) && salvas[c.id].length) {
        escolhidos[c.id] = salvas[c.id]
      } else {
        escolhidos[c.id] = calcular(c.id)
        if (escolhidos[c.id].length) mudou = true
      }
    }
    // Primeira vez que a ficha é aberta: as indicações ficam gravadas, para
    // não mudarem sozinhas quando o catálogo mudar.
    if (mudou) await salvar()
  } catch {
    $q.notify({ type: 'warning', message: t('painel.ind.erroCarregar') })
  } finally {
    carregando.value = false
  }
}

function abrirTroca(categoria, indice) {
  Object.assign(troca, {
    aberto: true,
    categoria,
    indice,
    busca: '',
    tipo: null
  })
}

function escolher(r) {
  const lista = [...(escolhidos[troca.categoria] || [])]
  const repetido = lista.findIndex(i => i.id === r.item.id)
  if (repetido === troca.indice) {
    troca.aberto = false
    return
  }
  // Se o item já estava em outra posição, os dois trocam de lugar.
  if (repetido >= 0) lista[repetido] = lista[troca.indice]
  lista[troca.indice] = resumoItem(r.item, r.motivos)
  escolhidos[troca.categoria] = lista
  troca.aberto = false
  salvar(t('painel.ind.trocado'))
}

function refazer() {
  $q.dialog({
    title: t('painel.ind.recalcularTitulo'),
    message: t('painel.ind.recalcularTexto'),
    cancel: { flat: true, noCaps: true, label: t('painel.comum.cancelar') },
    ok: { unelevated: true, noCaps: true, label: t('painel.ind.recalcular') }
  }).onOk(() => {
    for (const c of categorias.value) escolhidos[c.id] = calcular(c.id)
    salvar(t('painel.ind.refeito'))
  })
}

/** Texto da lista no idioma em que o cliente respondeu. */
function textoLista(idioma) {
  const linhas = [
    t('painel.ind.waMsg', { nome: primeiroNome.value }, { locale: idioma }),
    ''
  ]
  for (const c of categorias.value) {
    const lista = escolhidos[c.id] || []
    if (!lista.length) continue
    linhas.push(`*${tr(c.t, idioma)}*`)
    lista.forEach((i, n) => {
      const nome = [i.marca, i.nome].filter(Boolean).join(' ')
      const preco = formatarPreco(i.preco, idioma)
      const sobre = preco
        ? ` (${t('painel.ind.precoMedioCurto', { valor: preco }, { locale: idioma })})`
        : ''
      linhas.push(`${n + 1}. ${nome}${sobre}${i.link ? ` — ${i.link}` : ''}`)
    })
    linhas.push('')
  }
  return linhas.join('\n').trim()
}

const linkWhats = computed(() =>
  props.ficha.whatsapp
    ? linkWhatsapp(
        props.ficha.whatsapp,
        textoLista(props.ficha.idioma || 'pt-BR')
      )
    : ''
)

async function copiar() {
  await copyToClipboard(textoLista(locale.value))
  $q.notify({ type: 'positive', message: t('painel.ind.copiado') })
}

onMounted(iniciar)
watch(
  () => props.ficha.id,
  (novo, antigo) => {
    if (novo !== antigo) iniciar()
  }
)
</script>

<style scoped lang="scss">
.ind__sub {
  margin: 0.25rem 0 0;
  color: var(--mv-muted);
  font-size: 0.88rem;
  line-height: 1.5;
  max-width: 60ch;
}
.ind__acoes {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.25rem 0.5rem;
}
.ind__whats {
  background: #128c4a;
  color: #fff;
}
.ind__carregando {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.75rem;
}
.ind__esq {
  border-radius: 14px;
}
.ind__cat + .ind__cat {
  margin-top: 1.5rem;
}
.ind__cat-titulo {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  margin: 0 0 0.75rem;
  font-family: var(--font-heavy);
  font-weight: 700;
  font-size: 0.92rem;
  color: var(--pn-ink-soft);
}
.ind__lista {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.75rem;
}
.ind__item {
  display: grid;
  grid-template-rows: auto 1fr auto;
  gap: 0.7rem;
  padding: 0.75rem;
  border: 1px solid var(--mv-line);
  border-radius: 14px;
  background: var(--mv-surface);
  transition:
    border-color 0.2s var(--ease-out),
    transform 0.3s var(--ease-out);
}
.ind__item:hover {
  border-color: var(--mv-line-strong);
  transform: translateY(-2px);
}
.ind__img {
  position: relative;
  aspect-ratio: 4 / 3;
  border-radius: 10px;
  overflow: hidden;
  background: var(--mv-surface-2);
  display: grid;
  place-items: center;
  color: var(--mv-faint);
}
.ind__img img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
  background: #fff;
}
.ind__img:not(.ind__img--vazia) {
  background: #fff;
}
.ind__pos {
  position: absolute;
  top: 0.45rem;
  left: 0.45rem;
  min-width: 1.6rem;
  height: 1.6rem;
  display: grid;
  place-items: center;
  border-radius: 999px;
  background: var(--mv-ink);
  color: #fff;
  font-family: var(--font-display);
  font-size: 0.85rem;
}
.ind__info {
  display: grid;
  align-content: start;
  gap: 0.15rem;
  min-width: 0;
}
.ind__marca {
  font-family: var(--font-heavy);
  font-weight: 700;
  font-size: 0.72rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--mv-muted);
}
.ind__nome {
  font-family: var(--font-heavy);
  font-weight: 750;
  font-size: 0.98rem;
  line-height: 1.25;
  color: var(--mv-ink);
}
.ind__meta {
  font-size: 0.8rem;
  color: var(--mv-muted);
}
.ind__preco {
  margin-top: 0.2rem;
  font-family: var(--font-heavy);
  font-weight: 750;
  font-size: 0.92rem;
  color: var(--mv-ink);
  font-variant-numeric: tabular-nums;
}
.ind__preco small {
  margin-left: 0.25rem;
  font-family: var(--font-body);
  font-weight: 500;
  font-size: 0.72rem;
  color: var(--mv-muted);
}
.ind__motivo {
  display: flex;
  gap: 0.25rem;
  align-items: flex-start;
  margin-top: 0.35rem;
  font-size: 0.78rem;
  line-height: 1.4;
  color: var(--ok);
}
.ind__motivo .q-icon {
  margin-top: 1px;
}
.ind__item-acoes {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 0.25rem;
}
.ind__trocar {
  padding-inline: 0.6rem;
}

.ind-dlg {
  width: min(640px, 94vw);
  max-height: 86vh;
  display: flex;
  flex-direction: column;
  border-radius: 18px;
}
.ind-dlg__head {
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  padding: 1.25rem 1.25rem 0.5rem;
}
.ind-dlg__head .pn-card__title {
  margin: 0;
}
.ind-dlg__filtros {
  display: flex;
  gap: 0.5rem;
  padding: 0.5rem 1.25rem 0.75rem;
}
.ind-dlg__tipo {
  min-width: 170px;
}
.ind-dlg__lista {
  overflow-y: auto;
  border-top: 1px solid var(--mv-line);
}
.ind-dlg__thumb {
  width: 44px;
  height: 44px;
  border-radius: 9px;
  overflow: hidden;
  background: var(--mv-surface-2);
  display: grid;
  place-items: center;
  color: var(--mv-faint);
}
.ind-dlg__thumb img {
  width: 100%;
  height: 100%;
  object-fit: contain;
  background: #fff;
}
.ind-dlg__nome {
  font-weight: 650;
  color: var(--mv-ink);
}
.ind-dlg__nome .ind__marca {
  margin-right: 0.3rem;
}
.ind-dlg__atual {
  background: var(--mv-accent-tint);
}
.ind-dlg__afinidade {
  display: inline-flex;
  gap: 3px;
}
.ind-dlg__afinidade span {
  width: 6px;
  height: 14px;
  border-radius: 2px;
  background: var(--mv-line-strong);
}
.ind-dlg__afinidade span.on {
  background: var(--mv-green-deep);
}
.ind-dlg__ja {
  margin-top: 0.25rem;
  font-size: 0.7rem;
  font-weight: 700;
  color: var(--mv-green-deep);
}

@media (max-width: 900px) {
  .ind__lista,
  .ind__carregando {
    grid-template-columns: 1fr;
  }
  .ind__item {
    grid-template-columns: 96px minmax(0, 1fr);
    grid-template-rows: auto auto;
  }
  .ind__img {
    grid-row: span 2;
    aspect-ratio: 1;
  }
  .ind__item-acoes {
    justify-content: flex-start;
  }
}
@media (prefers-reduced-motion: reduce) {
  .ind__item {
    transition: none;
  }
  .ind__item:hover {
    transform: none;
  }
}
</style>
