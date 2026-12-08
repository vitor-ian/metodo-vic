<template>
  <div class="pn-page ct">
    <header class="pn-head">
      <div>
        <h1 class="pn-title">{{ $t('painel.cat.titulo') }}</h1>
        <p class="pn-sub">{{ $t('painel.cat.sub') }}</p>
      </div>
      <q-btn
        unelevated
        no-caps
        color="primary"
        class="pn-btn"
        icon="add"
        :label="$t('painel.cat.novo')"
        @click="novo"
      />
    </header>

    <div class="ct__barra">
      <div class="pn-abas ct__abas" role="tablist">
        <button
          v-for="c in CATEGORIAS"
          :key="c.id"
          type="button"
          role="tab"
          :aria-selected="categoria === c.id"
          @click="categoria = c.id"
        >
          <q-icon :name="c.icon" size="17px" class="q-mr-xs" />
          {{ tr(c.t, locale) }}
          <span class="ct__n">{{ contagem[c.id] || 0 }}</span>
        </button>
      </div>
      <q-input
        v-model="busca"
        dense
        outlined
        clearable
        :placeholder="$t('painel.cat.busca')"
        class="ct__busca"
      >
        <template #prepend><q-icon name="search" /></template>
      </q-input>
      <q-select
        v-if="opcoesTipo.length"
        v-model="tipo"
        dense
        outlined
        emit-value
        map-options
        clearable
        :options="opcoesTipo"
        :label="$t('painel.ind.tipo')"
        class="ct__sel"
      />
      <q-select
        v-model="faixa"
        dense
        outlined
        emit-value
        map-options
        clearable
        :options="opcoesFaixa"
        :label="$t('painel.cat.faixa')"
        class="ct__sel"
      />
      <q-toggle
        v-model="soInativos"
        dense
        :label="$t('painel.cat.soInativos')"
      />
    </div>

    <div v-if="carregando" class="ct__grade">
      <q-skeleton v-for="n in 8" :key="n" height="250px" class="ct__esq" />
    </div>

    <div v-else-if="!filtrados.length" class="pn-card pn-vazio">
      <q-icon name="inventory_2" size="36px" />
      <strong>{{ $t('painel.cat.vazioTitulo') }}</strong>
      <p>{{ $t('painel.cat.vazioTexto') }}</p>
    </div>

    <div v-else class="ct__grade">
      <button
        v-for="item in filtrados"
        :key="item.id"
        type="button"
        class="ct__item"
        :class="{ 'ct__item--off': !item.ativo }"
        @click="editar(item)"
      >
        <span class="ct__img">
          <img
            v-if="item.imagem"
            :src="urlImagemCatalogo(item.imagem)"
            :alt="item.nome"
            loading="lazy"
          />
          <q-icon
            v-else
            :name="categoriaPorId[item.categoria].icon"
            size="34px"
          />
          <span v-if="!item.ativo" class="ct__off">{{
            $t('painel.cat.inativo')
          }}</span>
        </span>
        <span class="ct__info">
          <span v-if="item.marca" class="ct__marca">{{ item.marca }}</span>
          <strong>{{ item.nome }}</strong>
          <span class="ct__meta">
            <template v-if="item.tipo"
              >{{ rotuloTipo(item.tipo, locale) }} ·
            </template>
            {{ rotuloFaixa(item.faixa, locale) }}
          </span>
          <span
            v-if="formatarPreco(item.preco_centavos, locale)"
            class="ct__preco"
          >
            {{ formatarPreco(item.preco_centavos, locale) }}
            <small>{{ $t('painel.ind.precoMedio') }}</small>
          </span>
          <span class="ct__tags">
            <span v-for="tg in item.tags.slice(0, 4)" :key="tg">{{
              rotuloTag(tg, locale)
            }}</span>
            <span v-if="item.tags.length > 4">+{{ item.tags.length - 4 }}</span>
          </span>
        </span>
      </button>
    </div>

    <!-- Criar / editar -->
    <q-dialog v-model="edicao.aberta" persistent>
      <q-card class="ct-dlg">
        <div class="ct-dlg__head">
          <h2 class="pn-card__title">
            {{ edicao.id ? $t('painel.cat.editar') : $t('painel.cat.novo') }}
          </h2>
          <q-btn
            flat
            round
            dense
            icon="close"
            :aria-label="$t('painel.comum.fechar')"
            @click="edicao.aberta = false"
          />
        </div>

        <q-form class="ct-dlg__corpo" @submit.prevent="salvar">
          <div class="ct-dlg__topo">
            <div class="ct-dlg__foto">
              <div class="ct-dlg__img">
                <img
                  v-if="edicao.imagem"
                  :src="urlImagemCatalogo(edicao.imagem)"
                  alt=""
                />
                <q-icon
                  v-else
                  :name="categoriaPorId[edicao.categoria]?.icon"
                  size="40px"
                />
              </div>
              <q-btn
                outline
                no-caps
                dense
                color="primary"
                class="pn-btn"
                icon="upload"
                :loading="subindo"
                :label="$t('painel.cat.enviarFoto')"
                @click="entrada?.click()"
              />
              <q-btn
                v-if="edicao.imagem"
                flat
                no-caps
                dense
                :label="$t('painel.comum.remover')"
                @click="edicao.imagem = ''"
              />
              <input
                ref="entrada"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                hidden
                @change="subirFoto"
              />
            </div>
            <div class="ct-dlg__campos">
              <div class="pn-abas ct-dlg__cats" role="tablist">
                <button
                  v-for="c in CATEGORIAS"
                  :key="c.id"
                  type="button"
                  role="tab"
                  :aria-selected="edicao.categoria === c.id"
                  @click="trocarCategoria(c.id)"
                >
                  {{ tr(c.um, locale) }}
                </button>
              </div>
              <q-select
                v-if="opcoesTipoEdicao.length"
                v-model="edicao.tipo"
                outlined
                dense
                emit-value
                map-options
                :options="opcoesTipoEdicao"
                :label="$t('painel.ind.tipo')"
                :rules="[v => !!v || $t('painel.cat.obrigatorio')]"
              />
              <div class="ct-dlg__linha">
                <q-input
                  v-model="edicao.marca"
                  outlined
                  dense
                  maxlength="60"
                  :label="$t('painel.cat.marca')"
                />
                <q-input
                  v-model="edicao.nome"
                  outlined
                  dense
                  maxlength="120"
                  :label="$t('painel.cat.nome')"
                  :rules="[v => !!v?.trim() || $t('painel.cat.obrigatorio')]"
                />
              </div>
              <div class="ct-dlg__linha">
                <q-select
                  v-model="edicao.faixa"
                  outlined
                  dense
                  emit-value
                  map-options
                  :options="opcoesFaixa"
                  :label="$t('painel.cat.faixa')"
                />
                <q-input
                  v-model="edicao.preco"
                  outlined
                  dense
                  inputmode="decimal"
                  prefix="R$"
                  :label="$t('painel.cat.preco')"
                  :hint="$t('painel.cat.precoDica')"
                  :rules="[
                    v => !v || precoValido(v) || $t('painel.cat.precoInvalido')
                  ]"
                />
              </div>
            </div>
          </div>

          <q-input
            v-model="edicao.descricao"
            outlined
            dense
            autogrow
            maxlength="400"
            :label="$t('painel.cat.descricao')"
            :hint="$t('painel.cat.descricaoDica')"
          />
          <q-input
            v-model="edicao.link"
            outlined
            dense
            type="url"
            maxlength="400"
            :label="$t('painel.cat.link')"
            :rules="[
              v => !v || /^https:\/\//.test(v) || $t('painel.cat.linkInvalido')
            ]"
          />

          <div class="ct-dlg__tags">
            <p class="ct-dlg__tags-titulo">{{ $t('painel.cat.tags') }}</p>
            <p class="ct-dlg__tags-dica">{{ $t('painel.cat.tagsDica') }}</p>
            <div
              v-for="grupo in GRUPOS[edicao.categoria]"
              :key="grupo.id"
              class="ct-dlg__grupo"
            >
              <span class="ct-dlg__grupo-nome">{{ tr(grupo.t, locale) }}</span>
              <div class="ct-dlg__chips">
                <button
                  v-for="tg in grupo.tags"
                  :key="tg.id"
                  type="button"
                  class="ct-chip"
                  :aria-pressed="edicao.tags.includes(tg.id)"
                  @click="alternarTag(tg.id)"
                >
                  <q-icon
                    v-if="edicao.tags.includes(tg.id)"
                    name="check"
                    size="14px"
                  />
                  {{ tr(tg.t, locale) }}
                </button>
              </div>
            </div>
          </div>

          <q-toggle
            v-model="edicao.ativo"
            :label="
              edicao.ativo
                ? $t('painel.cat.ativoSim')
                : $t('painel.cat.ativoNao')
            "
          />

          <div class="ct-dlg__acoes">
            <q-btn
              v-if="edicao.id"
              flat
              no-caps
              color="negative"
              icon="delete_outline"
              :label="$t('painel.comum.apagar')"
              @click="apagar"
            />
            <q-space />
            <q-btn
              flat
              no-caps
              :label="$t('painel.comum.cancelar')"
              @click="edicao.aberta = false"
            />
            <q-btn
              unelevated
              no-caps
              color="primary"
              class="pn-btn"
              type="submit"
              :loading="salvando"
              :label="$t('painel.comum.salvar')"
            />
          </div>
        </q-form>
      </q-card>
    </q-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, watch } from 'vue'
import { useQuasar } from 'quasar'
import { useI18n } from 'vue-i18n'
import { supabase } from '@/config/supabase.js'
import { BUCKET_CATALOGO } from '@/config/site.js'
import {
  useCatalogo,
  recarregarCatalogo,
  urlImagemCatalogo
} from '@/composables/useCatalogo.js'
import { enviarImagemPublica } from '@/composables/usePagina.js'
import {
  CATEGORIAS,
  FAIXAS,
  GRUPOS,
  TIPOS,
  categoriaPorId,
  formatarPreco,
  rotuloFaixa,
  rotuloTag,
  rotuloTipo
} from '@/data/catalogo.js'
import { tr } from '@/data/formularios.js'
import { mensagemDeErro } from '@/utils/erros.js'

const $q = useQuasar()
const { t, locale } = useI18n()
const { itens } = useCatalogo()

const carregando = ref(true)
const categoria = ref('relogio')
const busca = ref('')
const tipo = ref(null)
const faixa = ref(null)
const soInativos = ref(false)
const salvando = ref(false)
const subindo = ref(false)
const entrada = ref(null)
const edicao = reactive({ aberta: false, tags: [] })

const opcoesDe = cat =>
  (TIPOS[cat] || []).map(x => ({ value: x.id, label: tr(x.t, locale.value) }))
const opcoesTipo = computed(() => opcoesDe(categoria.value))
const opcoesTipoEdicao = computed(() => opcoesDe(edicao.categoria))
watch(categoria, () => (tipo.value = null))

/** "1.299,90", "1299.9" ou "250" → centavos; null se vazio ou inválido. */
function precoEmCentavos(v) {
  const texto = String(v ?? '').trim()
  if (!texto) return null
  const limpo = /,\d{1,2}$/.test(texto)
    ? texto.replace(/\./g, '').replace(',', '.')
    : texto.replace(/,/g, '')
  const n = Number(limpo)
  return Number.isFinite(n) && n > 0 && n < 1e6 ? Math.round(n * 100) : null
}
const precoValido = v => precoEmCentavos(v) !== null
const precoEmTexto = c =>
  c ? (c / 100).toLocaleString('pt-BR', { maximumFractionDigits: 2 }) : ''
const opcoesFaixa = computed(() =>
  FAIXAS.map(x => ({ value: x.id, label: tr(x.t, locale.value) }))
)

const contagem = computed(() => {
  const n = {}
  for (const i of itens.value) n[i.categoria] = (n[i.categoria] || 0) + 1
  return n
})

const filtrados = computed(() => {
  const termo = String(busca.value || '')
    .trim()
    .toLowerCase()
  return itens.value.filter(
    i =>
      i.categoria === categoria.value &&
      (!soInativos.value || !i.ativo) &&
      (!tipo.value || i.tipo === tipo.value) &&
      (!faixa.value || i.faixa === faixa.value) &&
      (!termo ||
        `${i.marca} ${i.nome} ${i.descricao}`.toLowerCase().includes(termo))
  )
})

function novo() {
  Object.assign(edicao, {
    aberta: true,
    id: null,
    categoria: categoria.value,
    tipo: TIPOS[categoria.value] ? tipo.value || null : '',
    marca: '',
    nome: '',
    descricao: '',
    faixa: 'intermediario',
    preco: '',
    link: '',
    imagem: '',
    tags: [],
    ativo: true
  })
}

function editar(item) {
  Object.assign(edicao, {
    aberta: true,
    ...item,
    preco: precoEmTexto(item.preco_centavos),
    tags: [...(item.tags || [])]
  })
}

/** Trocar a categoria limpa as tags que não existem na nova. */
function trocarCategoria(id) {
  if (edicao.categoria === id) return
  const validas = new Set(GRUPOS[id].flatMap(g => g.tags.map(x => x.id)))
  edicao.categoria = id
  edicao.tags = edicao.tags.filter(x => validas.has(x))
  const tiposNovos = (TIPOS[id] || []).map(x => x.id)
  edicao.tipo = tiposNovos.length
    ? tiposNovos.includes(edicao.tipo)
      ? edicao.tipo
      : null
    : ''
}

function alternarTag(id) {
  edicao.tags = edicao.tags.includes(id)
    ? edicao.tags.filter(x => x !== id)
    : [...edicao.tags, id]
}

async function subirFoto(e) {
  const arquivo = e.target.files?.[0]
  e.target.value = ''
  if (!arquivo) return
  subindo.value = true
  try {
    edicao.imagem = await enviarImagemPublica(
      BUCKET_CATALOGO,
      edicao.categoria,
      arquivo,
      1000
    )
  } catch {
    $q.notify({ type: 'negative', message: t('painel.cat.erroFoto') })
  } finally {
    subindo.value = false
  }
}

async function salvar() {
  if (TIPOS[edicao.categoria] && !edicao.tipo) return
  if (edicao.preco && !precoValido(edicao.preco)) return
  salvando.value = true
  const linha = {
    categoria: edicao.categoria,
    tipo: TIPOS[edicao.categoria] ? edicao.tipo : '',
    marca: edicao.marca.trim(),
    nome: edicao.nome.trim(),
    descricao: edicao.descricao.trim(),
    faixa: edicao.faixa,
    preco_centavos: precoEmCentavos(edicao.preco),
    link: edicao.link.trim(),
    imagem: edicao.imagem || '',
    tags: edicao.tags,
    ativo: edicao.ativo
  }
  const consulta = edicao.id
    ? supabase.from('catalogo').update(linha).eq('id', edicao.id)
    : supabase.from('catalogo').insert(linha)
  const { error } = await consulta
  salvando.value = false
  if (error) {
    $q.notify({
      type: 'negative',
      message: mensagemDeErro(t, error, 'painel.comum.erroSalvar')
    })
    return
  }
  edicao.aberta = false
  categoria.value = linha.categoria
  $q.notify({ type: 'positive', message: t('painel.cat.salvo') })
  await recarregarCatalogo().catch(() => {})
}

function apagar() {
  $q.dialog({
    title: t('painel.cat.apagarTitulo'),
    message: t('painel.cat.apagarTexto', { nome: edicao.nome }),
    cancel: { flat: true, noCaps: true, label: t('painel.comum.cancelar') },
    ok: {
      unelevated: true,
      noCaps: true,
      color: 'negative',
      label: t('painel.comum.apagar')
    }
  }).onOk(async () => {
    const { error } = await supabase
      .from('catalogo')
      .delete()
      .eq('id', edicao.id)
    if (error) {
      $q.notify({ type: 'negative', message: t('painel.comum.erroSalvar') })
      return
    }
    edicao.aberta = false
    $q.notify({ type: 'positive', message: t('painel.cat.apagado') })
    await recarregarCatalogo().catch(() => {})
  })
}

onMounted(async () => {
  try {
    await recarregarCatalogo()
  } catch {
    $q.notify({ type: 'negative', message: t('painel.cat.erroCarregar') })
  } finally {
    carregando.value = false
  }
})
</script>

<style scoped lang="scss">
.ct__barra {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.6rem 0.75rem;
  margin-bottom: 1.25rem;
}
.ct__n {
  margin-left: 0.35rem;
  font-variant-numeric: tabular-nums;
  color: var(--mv-faint);
}
.ct__abas {
  max-width: 100%;
  overflow-x: auto;
  scrollbar-width: none;
}
.ct__abas button {
  white-space: nowrap;
}
.ct__busca {
  flex: 1 1 220px;
}
.ct__sel {
  min-width: 160px;
}
.ct__grade {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
  gap: 0.85rem;
}
.ct__esq {
  border-radius: 16px;
}
.ct__item {
  appearance: none;
  display: grid;
  grid-template-rows: auto 1fr;
  padding: 0;
  overflow: hidden;
  text-align: left;
  font: inherit;
  cursor: pointer;
  border: 1px solid var(--mv-line);
  border-radius: 16px;
  background: var(--pn-sheet);
  color: inherit;
  transition:
    border-color 0.2s var(--ease-out),
    box-shadow 0.2s var(--ease-out),
    transform 0.25s var(--ease-out);
}
.ct__item:hover {
  border-color: var(--mv-line-strong);
  box-shadow: var(--pn-shadow);
  transform: translateY(-2px);
}
.ct__item:focus-visible {
  outline: 2px solid var(--mv-hl);
  outline-offset: 2px;
}
.ct__item--off .ct__img,
.ct__item--off .ct__info {
  opacity: 0.55;
}
.ct__img {
  position: relative;
  aspect-ratio: 4 / 3;
  display: grid;
  place-items: center;
  background: var(--mv-surface-2);
  color: var(--mv-faint);
}
.ct__img:has(img) {
  background: #fff;
}
.ct__img img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
}
.ct__off {
  position: absolute;
  top: 0.5rem;
  left: 0.5rem;
  padding: 0.15rem 0.5rem;
  border-radius: 999px;
  background: var(--mv-ink);
  color: #fff;
  font-size: 0.7rem;
  font-weight: 700;
}
.ct__info {
  display: grid;
  align-content: start;
  gap: 0.2rem;
  padding: 0.8rem 0.9rem 0.95rem;
}
.ct__marca {
  font-family: var(--font-heavy);
  font-weight: 700;
  font-size: 0.7rem;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--mv-muted);
}
.ct__info strong {
  font-family: var(--font-heavy);
  font-weight: 750;
  line-height: 1.25;
  color: var(--mv-ink);
}
.ct__meta {
  font-size: 0.8rem;
  color: var(--mv-muted);
}
.ct__preco {
  font-family: var(--font-heavy);
  font-weight: 750;
  font-size: 0.9rem;
  color: var(--mv-ink);
  font-variant-numeric: tabular-nums;
}
.ct__preco small {
  margin-left: 0.25rem;
  font-family: var(--font-body);
  font-weight: 500;
  font-size: 0.7rem;
  color: var(--mv-muted);
}
.ct__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem;
  margin-top: 0.4rem;
}
.ct__tags span {
  padding: 0.1rem 0.45rem;
  border-radius: 999px;
  background: var(--mv-surface-2);
  font-size: 0.7rem;
  font-weight: 650;
  color: var(--pn-ink-soft);
}

.ct-dlg {
  width: min(720px, 96vw);
  max-height: 92vh;
  border-radius: 18px;
  display: flex;
  flex-direction: column;
}
.ct-dlg__head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1.1rem 1.25rem 0.25rem;
}
.ct-dlg__head .pn-card__title {
  margin: 0;
}
.ct-dlg__corpo {
  display: grid;
  gap: 0.9rem;
  padding: 0.75rem 1.25rem 1.25rem;
  overflow-y: auto;
}
.ct-dlg__topo {
  display: grid;
  grid-template-columns: 170px minmax(0, 1fr);
  gap: 1rem;
}
.ct-dlg__foto {
  display: grid;
  gap: 0.4rem;
  align-content: start;
}
.ct-dlg__img {
  aspect-ratio: 1;
  border-radius: 14px;
  overflow: hidden;
  display: grid;
  place-items: center;
  background: var(--mv-surface-2);
  color: var(--mv-faint);
}
.ct-dlg__img:has(img) {
  background: #fff;
  border: 1px solid var(--mv-line);
}
.ct-dlg__img img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
.ct-dlg__campos {
  display: grid;
  gap: 0.6rem;
  align-content: start;
}
.ct-dlg__cats {
  justify-self: start;
  flex-wrap: wrap;
}
.ct-dlg__linha {
  display: grid;
  grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
  gap: 0.6rem;
}
.ct-dlg__tags-titulo {
  margin: 0;
  font-family: var(--font-heavy);
  font-weight: 750;
  color: var(--mv-ink);
}
.ct-dlg__tags-dica {
  margin: 0.15rem 0 0.6rem;
  font-size: 0.84rem;
  color: var(--mv-muted);
}
.ct-dlg__grupo {
  display: grid;
  grid-template-columns: 7rem minmax(0, 1fr);
  gap: 0.6rem;
  align-items: start;
  padding: 0.5rem 0;
  border-top: 1px solid var(--mv-line);
}
.ct-dlg__grupo-nome {
  padding-top: 0.3rem;
  font-size: 0.8rem;
  font-weight: 700;
  color: var(--mv-muted);
}
.ct-dlg__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
}
.ct-chip {
  appearance: none;
  display: inline-flex;
  align-items: center;
  gap: 0.2rem;
  padding: 0.3rem 0.7rem;
  border: 1px solid var(--mv-line-strong);
  border-radius: 999px;
  background: transparent;
  font: inherit;
  font-size: 0.82rem;
  font-weight: 600;
  color: var(--pn-ink-soft);
  cursor: pointer;
  transition:
    background 0.15s var(--ease-out),
    border-color 0.15s var(--ease-out);
}
.ct-chip:hover {
  border-color: var(--mv-ink);
}
.ct-chip[aria-pressed='true'] {
  background: var(--mv-ink);
  border-color: var(--mv-ink);
  color: #fff;
}
.ct-chip:focus-visible {
  outline: 2px solid var(--mv-hl);
  outline-offset: 2px;
}
.ct-dlg__acoes {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding-top: 0.5rem;
}
@media (max-width: 600px) {
  .ct__grade {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.6rem;
  }
  .ct__img {
    aspect-ratio: 1;
  }
  .ct-dlg__topo,
  .ct-dlg__linha,
  .ct-dlg__grupo {
    grid-template-columns: 1fr;
  }
  .ct-dlg__foto {
    grid-template-columns: 96px auto auto;
    align-items: center;
  }
}
@media (prefers-reduced-motion: reduce) {
  .ct__item,
  .ct-chip {
    transition: none;
  }
  .ct__item:hover {
    transform: none;
  }
}
</style>
