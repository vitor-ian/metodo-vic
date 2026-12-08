<template>
  <div class="pn-page pg">
    <header class="pn-head">
      <div>
        <div class="pg__titulo-linha">
          <h1 class="pn-title">{{ $t('painel.pag.titulo') }}</h1>
          <span
            class="pn-status"
            :class="
              auth.perfil.pagina_ativa
                ? 'pn-status--pago'
                : 'pn-status--em_contato'
            "
          >
            {{
              auth.perfil.pagina_ativa
                ? $t('painel.pag.noAr')
                : $t('painel.pag.foraDoAr')
            }}
          </span>
        </div>
        <p class="pn-sub">{{ $t('painel.pag.sub') }}</p>
      </div>
      <div class="pg__topo-acoes">
        <q-btn
          outline
          no-caps
          class="pn-btn"
          color="primary"
          icon="visibility"
          :disable="!auth.perfil.slug"
          :href="auth.perfil.slug ? `/${auth.perfil.slug}` : undefined"
          target="_blank"
          :label="
            auth.perfil.pagina_ativa
              ? $t('painel.pag.ver')
              : $t('painel.pag.previa')
          "
        />
        <q-btn
          v-if="auth.perfil.pagina_ativa"
          unelevated
          no-caps
          class="pn-btn"
          color="primary"
          icon="content_copy"
          :label="$t('painel.pag.copiar')"
          @click="copiarLink"
        />
      </div>
    </header>

    <div class="pn-entra pg__col">
      <!-- ============ Publicar ============ -->
      <section
        class="pg__pub"
        :class="{ 'pg__pub--ok': auth.perfil.pagina_ativa }"
      >
        <div class="pg__pub-cab">
          <div>
            <h2>
              {{
                auth.perfil.pagina_ativa
                  ? $t('painel.pag.pubAtivaTitulo')
                  : $t('painel.pag.pubTitulo', {
                      n: feitas,
                      total: obrigatorias.length
                    })
              }}
            </h2>
            <p>
              {{
                auth.perfil.pagina_ativa
                  ? $t('painel.pag.pubAtivaTexto')
                  : $t('painel.pag.pubTexto')
              }}
            </p>
          </div>
          <q-btn
            v-if="!auth.perfil.pagina_ativa"
            unelevated
            no-caps
            class="pg__pub-btn"
            :disable="!pronta"
            :loading="publicando"
            icon="rocket_launch"
            :label="$t('painel.pag.publicar')"
            @click="publicar(true)"
          />
          <q-btn
            v-else
            flat
            no-caps
            class="pg__pub-off"
            :loading="publicando"
            :label="$t('painel.pag.tirar')"
            @click="publicar(false)"
          />
        </div>

        <ol class="pg__regua">
          <li
            v-for="p in lista"
            :key="p.id"
            :class="{ 'pg__passo--ok': p.ok, 'pg__passo--rec': !p.obrigatorio }"
          >
            <span class="pg__passo-ic">
              <q-icon
                :name="p.ok ? 'check' : p.obrigatorio ? 'priority_high' : 'add'"
                size="14px"
              />
            </span>
            <span class="pg__passo-t">
              <strong>{{ $t(`painel.pag.pend.${p.id}`) }}</strong>
              <em>{{
                p.ok
                  ? $t('painel.pag.feito')
                  : p.obrigatorio
                    ? $t('painel.pag.obrigatorio')
                    : $t('painel.pag.recomendado')
              }}</em>
            </span>
            <button
              v-if="!p.ok"
              type="button"
              class="pg__passo-ir"
              @click="resolver(p.id)"
            >
              {{ $t(`painel.pag.ir.${p.id}`) }}
            </button>
          </li>
        </ol>
      </section>

      <div class="pn-abas pg__abas" role="tablist">
        <button
          type="button"
          role="tab"
          :aria-selected="aba === 'apresentacao'"
          @click="aba = 'apresentacao'"
        >
          {{ $t('painel.pag.abaApresentacao') }}
        </button>
        <button
          type="button"
          role="tab"
          :aria-selected="aba === 'visual'"
          @click="abrirVisual"
        >
          {{ $t('painel.pag.abaVisual') }}
        </button>
        <button
          type="button"
          role="tab"
          :aria-selected="aba === 'conteudo'"
          @click="aba = 'conteudo'"
        >
          {{ $t('painel.pag.abaConteudo') }}
        </button>
        <button
          type="button"
          role="tab"
          :aria-selected="aba === 'planos'"
          @click="aba = 'planos'"
        >
          {{ $t('painel.pag.abaPlanos', { n: planos.length }) }}
        </button>
      </div>

      <!-- ============ Apresentação ============ -->
      <div v-show="aba !== 'planos'" class="pg__apres">
        <q-form class="pn-card pg__form" @submit="salvarPagina">
          <div v-show="aba === 'apresentacao'" class="pg__grupo">
            <div class="pg__foto">
              <div class="pg__foto-img">
                <img v-if="fotoUrl" :src="fotoUrl" alt="" />
                <q-icon v-else name="portrait" size="40px" />
              </div>
              <div>
                <strong>{{ $t('painel.pag.foto') }}</strong>
                <p>{{ $t('painel.pag.fotoDica') }}</p>
                <div class="pg__foto-acoes">
                  <q-btn
                    outline
                    no-caps
                    dense
                    color="primary"
                    class="pn-btn"
                    icon="upload"
                    :loading="subindoFoto"
                    :label="
                      pagina.foto
                        ? $t('painel.pag.trocarFoto')
                        : $t('painel.pag.enviarFoto')
                    "
                    @click="entradaFoto?.click()"
                  />
                  <q-btn
                    v-if="pagina.foto"
                    flat
                    no-caps
                    dense
                    class="pn-btn"
                    :label="$t('painel.comum.remover')"
                    @click="pagina.foto = ''"
                  />
                </div>
                <input
                  ref="entradaFoto"
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  hidden
                  @change="trocarFoto"
                />
              </div>
            </div>

            <q-input
              v-model="pagina.titulo"
              outlined
              :label="$t('painel.pag.campoTitulo')"
              :hint="$t('painel.pag.campoTituloDica')"
              maxlength="120"
              counter
            />
            <q-input
              v-model="pagina.subtitulo"
              outlined
              type="textarea"
              autogrow
              :label="$t('painel.pag.campoSub')"
              maxlength="280"
              counter
            />
            <q-input
              v-model="pagina.sobre"
              outlined
              type="textarea"
              autogrow
              :label="$t('painel.pag.campoSobre')"
              :hint="$t('painel.pag.campoSobreDica')"
              maxlength="2000"
              counter
              input-style="min-height: 110px"
            />
            <div class="pg__numeros">
              <q-input
                v-model.number="pagina.anos"
                outlined
                dense
                type="number"
                min="0"
                max="80"
                :label="$t('painel.pag.anos')"
              />
              <q-input
                v-model.number="pagina.atendidos"
                outlined
                dense
                type="number"
                min="0"
                max="100000"
                :label="$t('painel.pag.atendidos')"
              />
              <p class="pg__dica">{{ $t('painel.pag.numerosDica') }}</p>
            </div>

            <div class="pg__bloco">
              <p class="pg__bloco-t">{{ $t('painel.pag.diferenciais') }}</p>
              <div
                v-for="(d, i) in pagina.diferenciais"
                :key="i"
                class="pg__dif"
              >
                <q-input
                  v-model="d.titulo"
                  outlined
                  dense
                  :label="$t('painel.pag.difTitulo')"
                  maxlength="60"
                />
                <q-input
                  v-model="d.texto"
                  outlined
                  dense
                  :label="$t('painel.pag.difTexto')"
                  maxlength="200"
                />
                <q-btn
                  flat
                  round
                  dense
                  icon="close"
                  :aria-label="$t('painel.comum.remover')"
                  @click="pagina.diferenciais.splice(i, 1)"
                />
              </div>
              <q-btn
                v-if="pagina.diferenciais.length < 4"
                flat
                no-caps
                dense
                color="primary"
                icon="add"
                :label="$t('painel.pag.addDif')"
                @click="pagina.diferenciais.push({ titulo: '', texto: '' })"
              />
            </div>
          </div>

          <!-- ============ Visual ============ -->
          <div v-show="aba === 'visual'" class="pg__grupo">
            <div class="pg__bloco">
              <p class="pg__bloco-t">{{ $t('painel.pag.cor') }}</p>
              <div class="pg__cores" role="radiogroup">
                <button
                  v-for="c in CORES_PAGINA"
                  :key="c.id"
                  type="button"
                  role="radio"
                  class="pg__cor"
                  :class="{ 'pg__cor--on': pagina.cor === c.id }"
                  :aria-checked="pagina.cor === c.id"
                  @click="pagina.cor = c.id"
                >
                  <span :style="{ background: c.cor }" />
                  {{ $t(`painel.pag.cores.${c.id}`) }}
                </button>
                <label
                  class="pg__cor pg__cor--livre"
                  :class="{ 'pg__cor--on': corLivre }"
                >
                  <span
                    :style="{
                      background: corLivre ? pagina.cor : corEscolhida
                    }"
                  >
                    <input
                      type="color"
                      :value="corLivre ? pagina.cor : corEscolhida"
                      :aria-label="$t('painel.pag.corLivre')"
                      @input="e => (pagina.cor = e.target.value)"
                    />
                  </span>
                  {{ $t('painel.pag.corLivre') }}
                </label>
              </div>
              <div v-if="corLivre" class="pg__hex">
                <q-input
                  :model-value="pagina.cor"
                  outlined
                  dense
                  maxlength="7"
                  :label="$t('painel.pag.corHex')"
                  :rules="[
                    v =>
                      /^#[0-9a-fA-F]{6}$/.test(v) ||
                      $t('painel.pag.corHexInvalida')
                  ]"
                  @update:model-value="
                    v =>
                      (pagina.cor = String(v || '')
                        .trim()
                        .toLowerCase())
                  "
                />
                <p class="pg__dica">
                  {{
                    $t('painel.pag.corDica', {
                      tinta:
                        tintaSobre(pagina.cor) === '#ffffff'
                          ? $t('painel.pag.tintaBranca')
                          : $t('painel.pag.tintaEscura')
                    })
                  }}
                </p>
              </div>
            </div>

            <div class="pg__bloco">
              <p class="pg__bloco-t">{{ $t('painel.pag.fonte') }}</p>
              <div class="pg__opcoes pg__opcoes--fontes" role="radiogroup">
                <button
                  v-for="f in FONTES_PAGINA"
                  :key="f.id"
                  type="button"
                  role="radio"
                  class="pg__opcao"
                  :aria-checked="pagina.fonte === f.id"
                  @click="pagina.fonte = f.id"
                >
                  <span
                    class="pg__fonte-amostra"
                    :style="{
                      fontFamily: f.titulo,
                      fontWeight: f.peso,
                      letterSpacing: f.espaco,
                      textTransform: f.caixaAlta ? 'uppercase' : 'none'
                    }"
                    >{{ $t('painel.pag.fonteAmostra') }}</span
                  >
                  <strong>{{ $t(`painel.pag.fontes.${f.id}`) }}</strong>
                </button>
              </div>
            </div>

            <div class="pg__bloco pg__bloco--duplo">
              <div>
                <p class="pg__bloco-t">{{ $t('painel.pag.tema') }}</p>
                <div class="pg__opcoes" role="radiogroup">
                  <button
                    v-for="tm in ['escuro', 'claro']"
                    :key="tm"
                    type="button"
                    role="radio"
                    class="pg__opcao pg__opcao--tema"
                    :aria-checked="pagina.tema === tm"
                    @click="pagina.tema = tm"
                  >
                    <span class="pg__tema" :class="`pg__tema--${tm}`">
                      <i
                        :style="{
                          background: corDaPagina(pagina.cor).original
                        }"
                      />
                    </span>
                    <strong>{{ $t(`painel.pag.temas.${tm}`) }}</strong>
                  </button>
                </div>
              </div>
              <div>
                <p class="pg__bloco-t">{{ $t('painel.pag.botoes') }}</p>
                <div class="pg__opcoes" role="radiogroup">
                  <button
                    v-for="b in ['redondo', 'reto']"
                    :key="b"
                    type="button"
                    role="radio"
                    class="pg__opcao pg__opcao--tema"
                    :aria-checked="pagina.botoes === b"
                    @click="pagina.botoes = b"
                  >
                    <span class="pg__botao" :class="`pg__botao--${b}`" />
                    <strong>{{ $t(`painel.pag.formas.${b}`) }}</strong>
                  </button>
                </div>
              </div>
            </div>

            <div class="pg__bloco">
              <p class="pg__bloco-t">{{ $t('painel.pag.secoes') }}</p>
              <p class="pg__dica">{{ $t('painel.pag.secoesDica') }}</p>
              <div class="pg__secoes">
                <q-toggle
                  v-for="sc in SECOES_PAGINA"
                  :key="sc"
                  :model-value="pagina.secoes[sc] !== false"
                  color="primary"
                  :label="$t(`painel.pag.secao.${sc}`)"
                  @update:model-value="v => (pagina.secoes[sc] = v)"
                />
                <q-toggle
                  v-model="pagina.avaliacoes"
                  color="primary"
                  :label="$t('painel.pag.mostrarAval')"
                />
              </div>
            </div>
          </div>

          <!-- ============ Conteúdo ============ -->
          <div v-show="aba === 'conteudo'" class="pg__grupo">
            <div class="pg__bloco">
              <div class="pg__bloco-cab">
                <div>
                  <p class="pg__bloco-t">{{ $t('painel.pag.adTitulo') }}</p>
                  <p class="pg__dica">{{ $t('painel.pag.adDica') }}</p>
                </div>
                <q-btn
                  v-if="pagina.antes_depois.length < 8"
                  flat
                  no-caps
                  dense
                  color="primary"
                  icon="add"
                  :label="$t('painel.pag.adAdd')"
                  @click="
                    pagina.antes_depois.push({
                      antes: '',
                      depois: '',
                      legenda: ''
                    })
                  "
                />
              </div>
              <p v-if="!pagina.antes_depois.length" class="pg__vazio">
                {{ $t('painel.pag.adVazio') }}
              </p>
              <div
                v-for="(a, i) in pagina.antes_depois"
                :key="`ad-${i}`"
                class="pg__ad"
              >
                <button
                  v-for="lado in ['antes', 'depois']"
                  :key="lado"
                  type="button"
                  class="pg__ad-slot"
                  :aria-label="$t(`painel.pag.ad.${lado}`)"
                  @click="escolherImagem(a, lado)"
                >
                  <img v-if="a[lado]" :src="urlDaFoto(a[lado])" alt="" />
                  <q-spinner
                    v-else-if="subindoAd === `${i}-${lado}`"
                    size="22px"
                  />
                  <q-icon v-else name="add_photo_alternate" size="24px" />
                  <span>{{ $t(`painel.pag.ad.${lado}`) }}</span>
                </button>
                <q-input
                  v-model="a.legenda"
                  outlined
                  dense
                  maxlength="120"
                  class="pg__ad-legenda"
                  :label="$t('painel.pag.adLegenda')"
                />
                <q-btn
                  flat
                  round
                  dense
                  icon="close"
                  :aria-label="$t('painel.comum.remover')"
                  @click="pagina.antes_depois.splice(i, 1)"
                />
              </div>
              <input
                ref="entradaAd"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                hidden
                @change="subirImagemAd"
              />
            </div>

            <div class="pg__bloco">
              <div class="pg__bloco-cab">
                <div>
                  <p class="pg__bloco-t">{{ $t('painel.pag.depoTitulo') }}</p>
                  <p class="pg__dica">{{ $t('painel.pag.depoDica') }}</p>
                </div>
                <q-btn
                  v-if="pagina.depoimentos.length < 10"
                  flat
                  no-caps
                  dense
                  color="primary"
                  icon="add"
                  :label="$t('painel.pag.depoAdd')"
                  @click="
                    pagina.depoimentos.push({
                      nome: '',
                      detalhe: '',
                      texto: ''
                    })
                  "
                />
              </div>
              <div
                v-for="(d, i) in pagina.depoimentos"
                :key="`dp-${i}`"
                class="pg__item"
              >
                <div class="pg__item-linha">
                  <q-input
                    v-model="d.nome"
                    outlined
                    dense
                    maxlength="60"
                    :label="$t('painel.pag.depoNome')"
                  />
                  <q-input
                    v-model="d.detalhe"
                    outlined
                    dense
                    maxlength="60"
                    :label="$t('painel.pag.depoDetalhe')"
                  />
                  <q-btn
                    flat
                    round
                    dense
                    icon="close"
                    :aria-label="$t('painel.comum.remover')"
                    @click="pagina.depoimentos.splice(i, 1)"
                  />
                </div>
                <q-input
                  v-model="d.texto"
                  outlined
                  dense
                  type="textarea"
                  autogrow
                  maxlength="500"
                  :label="$t('painel.pag.depoTexto')"
                />
              </div>
            </div>

            <div class="pg__bloco">
              <div class="pg__bloco-cab">
                <div>
                  <p class="pg__bloco-t">{{ $t('painel.pag.faqTitulo') }}</p>
                  <p class="pg__dica">{{ $t('painel.pag.faqDica') }}</p>
                </div>
                <q-btn
                  v-if="pagina.faq.length < 10"
                  flat
                  no-caps
                  dense
                  color="primary"
                  icon="add"
                  :label="$t('painel.pag.faqAdd')"
                  @click="pagina.faq.push({ p: '', r: '' })"
                />
              </div>
              <div
                v-for="(f, i) in pagina.faq"
                :key="`fq-${i}`"
                class="pg__item"
              >
                <div class="pg__item-linha pg__item-linha--1">
                  <q-input
                    v-model="f.p"
                    outlined
                    dense
                    maxlength="160"
                    :label="$t('painel.pag.faqPergunta')"
                  />
                  <q-btn
                    flat
                    round
                    dense
                    icon="close"
                    :aria-label="$t('painel.comum.remover')"
                    @click="pagina.faq.splice(i, 1)"
                  />
                </div>
                <q-input
                  v-model="f.r"
                  outlined
                  dense
                  type="textarea"
                  autogrow
                  maxlength="700"
                  :label="$t('painel.pag.faqResposta')"
                />
              </div>
            </div>

            <div class="pg__bloco">
              <p class="pg__bloco-t">{{ $t('painel.pag.fechoTitulo') }}</p>
              <q-input
                v-model="pagina.fecho"
                outlined
                dense
                maxlength="120"
                :placeholder="$t('vitrine.fechoTitulo')"
                :hint="$t('painel.pag.fechoDica')"
              />
            </div>
          </div>

          <div class="pg__salvar">
            <q-btn
              type="submit"
              unelevated
              no-caps
              color="primary"
              class="pn-btn"
              :loading="salvando"
              :label="
                auth.perfil.pagina?.revisada
                  ? $t('painel.form.salvar')
                  : $t('painel.pag.salvarRevisar')
              "
            />
            <span v-if="!auth.perfil.pagina?.revisada" class="pg__nota">
              {{ $t('painel.pag.padraoNota') }}
            </span>
          </div>
        </q-form>

        <!-- Prévia viva do topo da página -->
        <aside
          v-show="aba !== 'conteudo'"
          class="pg__previa"
          :class="`pg__previa--${pagina.tema}`"
          :style="estiloDaVitrine(pagina)"
          aria-hidden="true"
        >
          <p class="pg__previa-r">{{ $t('painel.pag.previaRotulo') }}</p>
          <div class="pg__mini">
            <div class="pg__mini-bar">
              <span>{{ auth.perfil.nome }}</span>
              <i />
            </div>
            <div class="pg__mini-heroi">
              <div>
                <p class="pg__mini-h">{{ pagina.titulo || '—' }}</p>
                <p class="pg__mini-s">{{ pagina.subtitulo }}</p>
                <span class="pg__mini-btn">{{
                  $t('vitrine.verPlanos', {}, { locale: 'pt-BR' })
                }}</span>
              </div>
              <div class="pg__mini-foto">
                <img v-if="fotoUrl" :src="fotoUrl" alt="" />
                <span v-else>{{ iniciais }}</span>
              </div>
            </div>
            <div class="pg__mini-faixa">
              {{ $t('painel.pag.previaFaixa') }}
            </div>
          </div>
        </aside>
      </div>

      <!-- ============ Planos ============ -->
      <section v-show="aba === 'planos'" class="pn-card pg__planos">
        <div class="pn-card__head">
          <div>
            <h2 class="pn-card__title">{{ $t('painel.pag.planosTitulo') }}</h2>
            <p class="pn-sub pg__mini-sub">{{ $t('painel.pag.planosSub') }}</p>
          </div>
          <q-btn
            unelevated
            no-caps
            color="primary"
            class="pn-btn"
            icon="add"
            :disable="planos.length >= 8"
            :label="$t('painel.pag.novoPlano')"
            @click="editar(null)"
          />
        </div>

        <ul v-if="planos.length" class="pg__lista">
          <li
            v-for="(p, i) in planos"
            :key="p.id"
            class="pg__plano"
            :class="{ 'pg__plano--off': !p.ativo }"
          >
            <div class="pg__ordem">
              <q-btn
                flat
                round
                dense
                size="sm"
                icon="keyboard_arrow_up"
                :disable="i === 0"
                :aria-label="$t('painel.pag.subir')"
                @click="mover(i, -1)"
              />
              <q-btn
                flat
                round
                dense
                size="sm"
                icon="keyboard_arrow_down"
                :disable="i === planos.length - 1"
                :aria-label="$t('painel.pag.descer')"
                @click="mover(i, 1)"
              />
            </div>
            <div class="pg__plano-info">
              <div class="pg__plano-nome">
                <strong>{{ p.nome }}</strong>
                <span v-if="p.destaque" class="pn-chip pn-chip--marca">
                  <q-icon name="star" size="13px" />
                  {{ $t('painel.pag.destaque') }}
                </span>
                <span v-if="!p.ativo" class="pn-chip">{{
                  $t('painel.pag.oculto')
                }}</span>
              </div>
              <p class="pg__plano-forms">
                <span v-for="f in formsDe(p)" :key="f.id">
                  <q-icon :name="f.icon" size="14px" />
                  {{ tr(f.nome, locale) }}
                </span>
              </p>
            </div>
            <div class="pg__plano-preco">
              <strong>{{ moeda(p.preco_centavos, locale) }}</strong>
              <em v-if="p.parcelas > 1">{{
                $t('painel.pag.emAte', { n: p.parcelas })
              }}</em>
            </div>
            <div class="pg__plano-acoes">
              <q-toggle
                :model-value="p.ativo"
                color="positive"
                dense
                :aria-label="$t('painel.pag.mostrarPlano')"
                @update:model-value="v => atualizarPlano(p, { ativo: v })"
              />
              <q-btn
                flat
                round
                dense
                icon="edit"
                :aria-label="$t('painel.pag.editar')"
                @click="editar(p)"
              />
              <q-btn
                flat
                round
                dense
                icon="delete_outline"
                :aria-label="$t('painel.comum.apagar')"
                @click="apagar(p)"
              />
            </div>
          </li>
        </ul>
        <div v-else class="pn-vazio">
          <q-icon name="sell" size="32px" />
          <strong>{{ $t('painel.pag.semPlanos') }}</strong>
          <p>{{ $t('painel.pag.semPlanosTexto') }}</p>
        </div>

        <div
          class="pg__confirmar"
          :class="{ 'pg__confirmar--ok': auth.perfil.pagina?.planos_ok }"
        >
          <q-icon
            :name="auth.perfil.pagina?.planos_ok ? 'verified' : 'fact_check'"
            size="22px"
          />
          <span>
            <strong>{{
              auth.perfil.pagina?.planos_ok
                ? $t('painel.pag.confirmados')
                : $t('painel.pag.confirmarTitulo')
            }}</strong>
            <em>{{ $t('painel.pag.confirmarTexto') }}</em>
          </span>
          <q-btn
            v-if="!auth.perfil.pagina?.planos_ok"
            unelevated
            no-caps
            color="primary"
            class="pn-btn"
            :disable="!planos.some(p => p.ativo && p.preco_centavos > 0)"
            :loading="confirmando"
            :label="$t('painel.pag.confirmar')"
            @click="confirmarPlanos"
          />
        </div>
      </section>
    </div>

    <!-- ============ Editor de plano ============ -->
    <q-dialog v-model="editor.aberto" :maximized="$q.screen.lt.sm">
      <q-card class="pg__ed">
        <q-form @submit="salvarPlano">
          <q-card-section class="pg__ed-cab">
            <h2>{{
              editor.id
                ? $t('painel.pag.editarPlano')
                : $t('painel.pag.novoPlano')
            }}</h2>
            <q-btn
              v-close-popup
              flat
              round
              dense
              icon="close"
              :aria-label="$t('painel.comum.fechar')"
            />
          </q-card-section>
          <q-card-section class="pg__ed-corpo">
            <q-input
              v-model="editor.nome"
              outlined
              :label="$t('painel.pag.planoNome')"
              maxlength="80"
              :rules="[v => (v && v.trim().length > 1) || $t('form.required')]"
            />
            <q-input
              v-model="editor.descricao"
              outlined
              type="textarea"
              autogrow
              :label="$t('painel.pag.planoDesc')"
              maxlength="400"
              counter
            />
            <div class="pg__ed-linha">
              <q-input
                v-model="editor.preco"
                outlined
                inputmode="decimal"
                prefix="R$"
                :label="$t('painel.pag.planoPreco')"
                :rules="[
                  v => paraCentavos(v) > 0 || $t('painel.pag.precoInvalido')
                ]"
              />
              <q-select
                v-model="editor.parcelas"
                outlined
                emit-value
                map-options
                :options="
                  Array.from({ length: 12 }, (_, i) => ({
                    value: i + 1,
                    label: i
                      ? $t('painel.pag.ateN', { n: i + 1 })
                      : $t('painel.pag.aVista')
                  }))
                "
                :label="$t('painel.pag.planoParcelas')"
              />
            </div>

            <p class="pg__bloco-t">{{ $t('painel.pag.planoForms') }}</p>
            <div class="pg__ed-forms">
              <label
                v-for="f in todosFormularios"
                :key="f.id"
                class="pg__ed-form"
                :class="{
                  'pg__ed-form--on': editor.formularios.includes(f.id)
                }"
              >
                <q-checkbox
                  v-model="editor.formularios"
                  :val="f.id"
                  dense
                  color="primary"
                />
                <q-icon :name="f.icon" size="18px" />
                <span>{{ tr(f.nome, locale) }}</span>
              </label>
            </div>

            <p class="pg__bloco-t">{{ $t('painel.pag.planoItens') }}</p>
            <div v-for="(item, i) in editor.itens" :key="i" class="pg__ed-item">
              <q-input
                v-model="editor.itens[i]"
                outlined
                dense
                maxlength="100"
                :aria-label="$t('painel.pag.item', { n: i + 1 })"
              />
              <q-btn
                flat
                round
                dense
                icon="close"
                :aria-label="$t('painel.comum.remover')"
                @click="editor.itens.splice(i, 1)"
              />
            </div>
            <q-btn
              v-if="editor.itens.length < 12"
              flat
              no-caps
              dense
              color="primary"
              icon="add"
              :label="$t('painel.pag.addItem')"
              @click="editor.itens.push('')"
            />

            <div class="pg__ed-flags">
              <q-toggle
                v-model="editor.destaque"
                color="primary"
                :label="$t('painel.pag.flagDestaque')"
              />
              <q-toggle
                v-model="editor.ativo"
                color="positive"
                :label="$t('painel.pag.flagAtivo')"
              />
            </div>
          </q-card-section>
          <q-card-actions align="right" class="pg__ed-acoes">
            <q-btn
              v-close-popup
              flat
              no-caps
              :label="$t('painel.comum.cancelar')"
            />
            <q-btn
              type="submit"
              unelevated
              no-caps
              color="primary"
              class="pn-btn"
              :loading="editor.salvando"
              :label="$t('painel.comum.salvar')"
            />
          </q-card-actions>
        </q-form>
      </q-card>
    </q-dialog>
  </div>
</template>

<script setup>
import { reactive, ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useQuasar, copyToClipboard } from 'quasar'
import { useI18n } from 'vue-i18n'
import { supabase } from '@/config/supabase.js'
import { useAuthStore } from '@/stores/auth.js'
import { moeda, linkDaPagina } from '@/config/site.js'
import { todosFormularios, formulariosAtuais, tr } from '@/data/formularios.js'
import {
  CORES_PAGINA,
  FONTES_PAGINA,
  SECOES_PAGINA,
  carregarFonte,
  corDaPagina,
  estiloDaVitrine,
  paginaCompleta,
  urlDaFoto,
  enviarFotoDaPagina,
  pendencias,
  prontaParaAtivar
} from '@/composables/usePagina.js'
import { mensagemDeErro } from '@/utils/erros.js'
import { tintaSobre } from '@/utils/cor.js'

const $q = useQuasar()
const { t, locale } = useI18n()
const auth = useAuthStore()
const router = useRouter()

const aba = ref('apresentacao')
const planos = ref([])
const salvando = ref(false)
const publicando = ref(false)
const confirmando = ref(false)
const subindoFoto = ref(false)
const entradaFoto = ref(null)

// Começa do que está salvo ou do texto padrão (a página nasce pronta).
const pagina = reactive(copiaDaPagina())
function copiaDaPagina() {
  const p = paginaCompleta(t, auth.perfil)
  return {
    titulo: p.titulo,
    subtitulo: p.subtitulo,
    sobre: p.sobre,
    foto: p.foto || '',
    cor: p.cor || 'vinho',
    fonte: p.fonte || 'impacto',
    tema: p.tema || 'escuro',
    botoes: p.botoes || 'redondo',
    secoes: { ...p.secoes },
    avaliacoes: p.avaliacoes !== false,
    diferenciais: (p.diferenciais || []).map(d => ({ ...d })),
    antes_depois: (p.antes_depois || []).map(a => ({ ...a })),
    depoimentos: (p.depoimentos || []).map(d => ({ ...d })),
    faq: (p.faq || []).map(f => ({ ...f })),
    fecho: p.fecho || '',
    anos: p.anos || null,
    atendidos: p.atendidos || null
  }
}

/** Número inteiro entre 0 e `max`, ou nulo (o campo some da página). */
function limitar(v, max) {
  const n = Math.round(Number(v))
  return Number.isFinite(n) && n > 0 ? Math.min(n, max) : null
}

/** Cor fora dos tons prontos (hex livre). */
const corLivre = computed(() => !CORES_PAGINA.some(c => c.id === pagina.cor))
const corEscolhida = computed(() => corDaPagina(pagina.cor).original)

/** As fontes só baixam quando a aba Visual abre. */
function abrirVisual() {
  aba.value = 'visual'
  for (const f of FONTES_PAGINA) carregarFonte(f.id)
}
carregarFonte(pagina.fonte)

// ---- antes e depois: um input de arquivo para todos os quadros
const entradaAd = ref(null)
const subindoAd = ref('')
let alvoAd = null
function escolherImagem(item, lado) {
  alvoAd = { item, lado }
  entradaAd.value?.click()
}
async function subirImagemAd(ev) {
  const arquivo = ev.target.files?.[0]
  ev.target.value = ''
  if (!arquivo || !alvoAd) return
  const { item, lado } = alvoAd
  subindoAd.value = `${pagina.antes_depois.indexOf(item)}-${lado}`
  try {
    item[lado] = await enviarFotoDaPagina(auth.perfil.id, arquivo)
  } catch {
    $q.notify({ type: 'negative', message: t('painel.pag.fotoErro') })
  } finally {
    subindoAd.value = ''
  }
}

const fotoUrl = computed(() => urlDaFoto(pagina.foto))
const iniciais = computed(() =>
  String(auth.perfil.nome || 'MV')
    .split(/\s+/)
    .slice(0, 2)
    .map(p => p[0])
    .join('')
    .toUpperCase()
)

const lista = computed(() => pendencias(auth.perfil, planos.value))
const obrigatorias = computed(() => lista.value.filter(p => p.obrigatorio))
const feitas = computed(() => obrigatorias.value.filter(p => p.ok).length)
const pronta = computed(() => prontaParaAtivar(auth.perfil, planos.value))

function formsDe(p) {
  return formulariosAtuais(p.formularios)
}

/** Cada pendência leva para onde ela se resolve. */
function resolver(id) {
  if (id === 'link') router.push('/painel/formularios')
  else if (id === 'whatsapp' || id === 'instagram')
    router.push('/painel/perfil')
  else if (id === 'planos') aba.value = 'planos'
  else {
    aba.value = 'apresentacao'
    if (id === 'foto') entradaFoto.value?.click()
  }
}

async function copiarLink() {
  await copyToClipboard(linkDaPagina(auth.perfil.slug))
  $q.notify({ type: 'positive', message: t('painel.form.linkCopiado') })
}

async function trocarFoto(ev) {
  const arquivo = ev.target.files?.[0]
  ev.target.value = ''
  if (!arquivo) return
  subindoFoto.value = true
  try {
    pagina.foto = await enviarFotoDaPagina(auth.perfil.id, arquivo)
    $q.notify({ type: 'info', message: t('painel.pag.fotoSalvarAviso') })
  } catch {
    $q.notify({ type: 'negative', message: t('painel.pag.fotoErro') })
  } finally {
    subindoFoto.value = false
  }
}

async function salvarPagina() {
  salvando.value = true
  try {
    await auth.atualizarPerfil({
      pagina: {
        ...auth.perfil.pagina,
        titulo: pagina.titulo.trim(),
        subtitulo: pagina.subtitulo.trim(),
        sobre: pagina.sobre.trim(),
        foto: pagina.foto,
        cor: pagina.cor,
        fonte: pagina.fonte,
        tema: pagina.tema,
        botoes: pagina.botoes,
        secoes: pagina.secoes,
        avaliacoes: pagina.avaliacoes,
        diferenciais: pagina.diferenciais
          .map(d => ({ titulo: d.titulo.trim(), texto: d.texto.trim() }))
          .filter(d => d.titulo),
        antes_depois: pagina.antes_depois
          .filter(a => a.antes && a.depois)
          .map(a => ({
            antes: a.antes,
            depois: a.depois,
            legenda: (a.legenda || '').trim()
          })),
        depoimentos: pagina.depoimentos
          .map(d => ({
            nome: (d.nome || '').trim(),
            detalhe: (d.detalhe || '').trim(),
            texto: (d.texto || '').trim()
          }))
          .filter(d => d.texto),
        faq: pagina.faq
          .map(f => ({ p: (f.p || '').trim(), r: (f.r || '').trim() }))
          .filter(f => f.p && f.r),
        fecho: pagina.fecho.trim(),
        anos: limitar(pagina.anos, 80),
        atendidos: limitar(pagina.atendidos, 100000),
        revisada: true
      }
    })
    $q.notify({ type: 'positive', message: t('painel.pag.salva') })
  } catch (e) {
    $q.notify({
      type: 'negative',
      message: mensagemDeErro(t, e, 'painel.comum.erroSalvar')
    })
  } finally {
    salvando.value = false
  }
}

async function confirmarPlanos() {
  confirmando.value = true
  try {
    await auth.atualizarPerfil({
      pagina: { ...auth.perfil.pagina, planos_ok: true }
    })
  } catch (e) {
    $q.notify({
      type: 'negative',
      message: mensagemDeErro(t, e, 'painel.comum.erroSalvar')
    })
  } finally {
    confirmando.value = false
  }
}

async function publicar(ligar) {
  publicando.value = true
  try {
    await auth.atualizarPerfil({ pagina_ativa: ligar })
    if (ligar) {
      $q.dialog({
        title: t('painel.pag.publicadaTitulo'),
        message: t('painel.pag.publicadaTexto', {
          link: linkDaPagina(auth.perfil.slug)
        }),
        ok: {
          label: t('painel.pag.copiar'),
          unelevated: true,
          noCaps: true,
          color: 'primary'
        },
        cancel: { label: t('painel.comum.fechar'), flat: true, noCaps: true }
      }).onOk(copiarLink)
    }
  } catch (e) {
    const msg = String(e?.message || '')
    $q.notify({
      type: 'negative',
      message: msg.includes('pagina_incompleta')
        ? t('painel.pag.incompleta')
        : mensagemDeErro(t, e, 'painel.comum.erroSalvar')
    })
  } finally {
    publicando.value = false
  }
}

// ---------------------------------------------------------------- planos
async function carregarPlanos() {
  const { data, error } = await supabase
    .from('planos')
    .select('*')
    .eq('barbeiro_id', auth.perfil.id)
    .order('ordem')
    .order('criado_em')
  if (!error) planos.value = data
}

const editor = reactive({
  aberto: false,
  salvando: false,
  id: null,
  nome: '',
  descricao: '',
  preco: '',
  parcelas: 1,
  itens: [],
  formularios: [],
  destaque: false,
  ativo: true
})

function paraCentavos(v) {
  const limpo = String(v || '')
    .replace(/[^\d,.]/g, '')
    .replace(/\.(?=\d{3}(\D|$))/g, '')
    .replace(',', '.')
  const n = Math.round(Number(limpo) * 100)
  return Number.isFinite(n) ? n : 0
}

function editar(p) {
  Object.assign(editor, {
    aberto: true,
    salvando: false,
    id: p?.id || null,
    nome: p?.nome || '',
    descricao: p?.descricao || '',
    preco: p ? (p.preco_centavos / 100).toFixed(2).replace('.', ',') : '',
    parcelas: p?.parcelas || 1,
    itens: [...(p?.itens || [])],
    formularios: p
      ? formulariosAtuais(p.formularios).map(f => f.id)
      : ['visagismo'],
    destaque: !!p?.destaque,
    ativo: p ? p.ativo : true
  })
}

async function salvarPlano() {
  editor.salvando = true
  const campos = {
    nome: editor.nome.trim(),
    descricao: editor.descricao.trim(),
    preco_centavos: paraCentavos(editor.preco),
    parcelas: editor.parcelas,
    itens: editor.itens.map(i => i.trim()).filter(Boolean),
    formularios: todosFormularios
      .map(f => f.id)
      .filter(id => editor.formularios.includes(id)),
    destaque: editor.destaque,
    ativo: editor.ativo
  }
  try {
    // Um destaque por vez: marcar este tira dos outros.
    if (campos.destaque) {
      const outros = planos.value.filter(p => p.destaque && p.id !== editor.id)
      for (const o of outros) {
        await supabase.from('planos').update({ destaque: false }).eq('id', o.id)
      }
    }
    const { error } = editor.id
      ? await supabase.from('planos').update(campos).eq('id', editor.id)
      : await supabase.from('planos').insert({
          ...campos,
          barbeiro_id: auth.perfil.id,
          ordem: planos.value.length
        })
    if (error) throw error
    editor.aberto = false
    await carregarPlanos()
    $q.notify({ type: 'positive', message: t('painel.pag.planoSalvo') })
  } catch (e) {
    $q.notify({
      type: 'negative',
      message: String(e?.message).includes('limite_planos')
        ? t('painel.pag.limitePlanos')
        : mensagemDeErro(t, e, 'painel.comum.erroSalvar')
    })
  } finally {
    editor.salvando = false
  }
}

async function atualizarPlano(p, campos) {
  const antes = { ...p }
  Object.assign(p, campos)
  const { error } = await supabase.from('planos').update(campos).eq('id', p.id)
  if (error) {
    Object.assign(p, antes)
    $q.notify({ type: 'negative', message: t('painel.comum.erroSalvar') })
  }
}

async function mover(i, dir) {
  const lista = [...planos.value]
  const [item] = lista.splice(i, 1)
  lista.splice(i + dir, 0, item)
  planos.value = lista
  await Promise.all(
    lista.map((p, ordem) =>
      supabase.from('planos').update({ ordem }).eq('id', p.id)
    )
  )
}

function apagar(p) {
  $q.dialog({
    title: t('painel.pag.apagarTitulo'),
    message: t('painel.pag.apagarTexto', { nome: p.nome }),
    cancel: { label: t('painel.comum.cancelar'), flat: true, noCaps: true },
    ok: {
      label: t('painel.comum.apagar'),
      color: 'negative',
      unelevated: true,
      noCaps: true
    }
  }).onOk(async () => {
    const { error } = await supabase.from('planos').delete().eq('id', p.id)
    if (error) {
      $q.notify({ type: 'negative', message: t('painel.comum.erroSalvar') })
      return
    }
    await carregarPlanos()
  })
}

onMounted(carregarPlanos)
</script>

<style scoped>
.pg {
  max-width: 1180px;
}
.pg__titulo-linha {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
}
.pg__topo-acoes {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.pg__col {
  display: grid;
  gap: 1.25rem;
}

/* ---- publicar ---- */
.pg__pub {
  padding: clamp(1.25rem, 3vw, 1.75rem);
  border-radius: var(--pn-radius);
  background: #0b0b0c;
  color: #fff;
}
.pg__pub-cab {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 1rem 2rem;
  align-items: center;
}
.pg__pub h2 {
  margin: 0;
  font-family: var(--font-display);
  font-weight: 400;
  font-size: clamp(1.5rem, 3vw, 2rem);
  line-height: 1;
  text-transform: uppercase;
}
.pg__pub p {
  margin: 0.5rem 0 0;
  color: rgba(255, 255, 255, 0.7);
  max-width: 60ch;
}
.pg__pub-btn {
  background: var(--mv-green);
  color: #fff;
  border-radius: 999px;
  padding: 0.65rem 1.4rem;
  font-family: var(--font-heavy);
  font-weight: 800;
}
.pg__pub-btn.disabled {
  background: rgba(255, 255, 255, 0.12) !important;
  color: rgba(255, 255, 255, 0.6) !important;
  opacity: 1 !important;
}
.pg__pub-off {
  color: rgba(255, 255, 255, 0.75);
  font-weight: 700;
}
.pg__regua {
  display: grid;
  /* Seis etapas: 3 + 3 no desktop, 2 por linha no meio, 1 no celular. */
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0.6rem;
  margin: 1.5rem 0 0;
  padding: 1.25rem 0 0;
  list-style: none;
  border-top: 1px dashed rgba(255, 255, 255, 0.2);
}
.pg__regua li {
  display: grid;
  grid-template-columns: auto 1fr;
  gap: 0.25rem 0.6rem;
  align-items: start;
  padding: 0.75rem;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.06);
}
.pg__passo-ic {
  display: grid;
  place-items: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: #f5a524;
  color: #1d1300;
}
.pg__passo--rec .pg__passo-ic {
  background: rgba(255, 255, 255, 0.16);
  color: #fff;
}
.pg__passo--ok .pg__passo-ic {
  background: #2a9457;
  color: #fff;
}
.pg__passo-t {
  display: grid;
}
.pg__passo-t strong {
  font-size: 0.88rem;
}
.pg__passo-t em {
  font-style: normal;
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.6);
}
.pg__passo-ir {
  grid-column: 2;
  justify-self: start;
  margin-top: 0.25rem;
  padding: 0;
  border: 0;
  background: none;
  color: #fff;
  font-weight: 700;
  font-size: 0.8rem;
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
}
.pg__abas {
  justify-self: start;
}

@media (max-width: 900px) {
  .pg__regua {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 520px) {
  .pg__regua {
    grid-template-columns: minmax(0, 1fr);
  }
}

/* ---- apresentação ---- */
.pg__apres {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 380px;
  gap: 1.25rem;
  align-items: start;
}
.pg__form {
  display: grid;
  gap: 0.6rem;
}
.pg__foto {
  display: flex;
  gap: 1rem;
  align-items: center;
  padding-bottom: 1rem;
  margin-bottom: 0.4rem;
  border-bottom: 1px solid var(--mv-line);
}
.pg__foto-img {
  flex-shrink: 0;
  display: grid;
  place-items: center;
  width: 84px;
  height: 104px;
  border-radius: 12px;
  overflow: hidden;
  background: var(--mv-surface-2);
  color: var(--mv-faint);
}
.pg__foto-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.pg__foto strong {
  font-family: var(--font-heavy);
}
.pg__foto p {
  margin: 0.15rem 0 0.6rem;
  font-size: 0.84rem;
  color: var(--mv-muted);
}
.pg__foto-acoes {
  display: flex;
  gap: 0.4rem;
}
.pg__bloco {
  display: grid;
  gap: 0.5rem;
  margin-top: 0.5rem;
}
.pg__bloco-t {
  margin: 0.25rem 0 0;
  font-family: var(--font-heavy);
  font-weight: 750;
  font-size: 0.9rem;
}
.pg__dif {
  display: grid;
  grid-template-columns: 1fr 1.6fr auto;
  gap: 0.5rem;
  align-items: center;
}
.pg__cores {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.pg__cor {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.4rem 0.8rem 0.4rem 0.45rem;
  border: 1px solid var(--mv-line-strong);
  border-radius: 999px;
  background: #fff;
  font-size: 0.85rem;
  cursor: pointer;
}
.pg__cor span {
  width: 22px;
  height: 22px;
  border-radius: 50%;
}
.pg__cor--on {
  border-color: var(--mv-ink);
  box-shadow: inset 0 0 0 1px var(--mv-ink);
  font-weight: 700;
}
.pg__cor:focus-visible {
  outline: 2px solid var(--mv-hl);
  outline-offset: 2px;
}
.pg__salvar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem;
  margin-top: 0.75rem;
  padding-top: 1rem;
  border-top: 1px solid var(--mv-line);
}
.pg__nota {
  font-size: 0.82rem;
  color: var(--mv-muted);
}
.pg__previa {
  position: sticky;
  top: 1.5rem;
}
.pg__previa-r {
  margin: 0 0 0.5rem;
  font-family: var(--font-heavy);
  font-weight: 700;
  font-size: 0.8rem;
  color: var(--mv-muted);
}
.pg__mini {
  border-radius: 16px;
  overflow: hidden;
  background: var(--vt-bg);
  color: var(--vt-ink);
  box-shadow: var(--pn-shadow-hover);
  transition:
    background-color 0.3s,
    color 0.3s;
}
.pg__mini-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.6rem 0.9rem;
  border-bottom: 1px solid var(--vt-linha);
  font-family: var(--vt-titulo);
  font-weight: var(--vt-titulo-peso);
  text-transform: var(--vt-titulo-caixa);
  font-size: 0.85rem;
}
.pg__mini-bar i {
  width: 44px;
  height: 14px;
  border-radius: var(--vt-raio);
  background: var(--vt-cor);
}
.pg__mini-heroi {
  display: grid;
  grid-template-columns: 1fr 96px;
  gap: 0.9rem;
  align-items: end;
  padding: 1.2rem 0.9rem 1.3rem;
}
.pg__mini-h {
  margin: 0;
  font-family: var(--vt-titulo);
  font-weight: var(--vt-titulo-peso);
  letter-spacing: var(--vt-titulo-espaco);
  text-transform: var(--vt-titulo-caixa);
  font-size: 1.45rem;
  line-height: 1.02;
  overflow-wrap: anywhere;
}
.pg__mini-s {
  margin: 0.5rem 0 0;
  font-family: var(--vt-texto);
  font-size: 0.68rem;
  line-height: 1.45;
  color: var(--vt-soft);
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.pg__mini-btn {
  display: inline-block;
  margin-top: 0.75rem;
  padding: 0.3rem 0.7rem;
  border-radius: var(--vt-raio);
  background: var(--vt-cor);
  color: var(--vt-cor-tinta);
  font-family: var(--font-heavy);
  font-weight: 800;
  font-size: 0.62rem;
}
.pg__mini-foto {
  aspect-ratio: 4 / 5;
  border-radius: calc(var(--vt-raio-card) / 2);
  overflow: hidden;
  display: grid;
  place-items: center;
  background: var(--vt-sup);
  color: var(--vt-acc);
  font-family: var(--vt-titulo);
  font-size: 2rem;
}
.pg__mini-foto img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.pg__mini-faixa {
  padding: 0.45rem 0.9rem;
  background: var(--vt-cor);
  color: var(--vt-cor-tinta);
  font-family: var(--vt-titulo);
  font-weight: var(--vt-titulo-peso);
  text-transform: var(--vt-titulo-caixa);
  font-size: 0.72rem;
  white-space: nowrap;
  overflow: hidden;
}

/* ---- grupos do formulário (apresentação, visual, conteúdo) ---- */
.pg__grupo {
  display: grid;
  gap: 0.6rem;
}
.pg__bloco + .pg__bloco {
  margin-top: 1.1rem;
  padding-top: 1.1rem;
  border-top: 1px solid var(--mv-line);
}
.pg__bloco-cab {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: start;
  gap: 0.5rem 1rem;
}
@media (max-width: 600px) {
  .pg__bloco-cab {
    grid-template-columns: minmax(0, 1fr);
    justify-items: start;
  }
}
.pg__numeros {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 160px)) minmax(0, 1fr);
  gap: 0.6rem;
  align-items: center;
}
@media (max-width: 600px) {
  .pg__numeros {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .pg__numeros .pg__dica {
    grid-column: 1 / -1;
  }
}
.pg__dica {
  margin: 0.1rem 0 0.25rem;
  font-size: 0.84rem;
  line-height: 1.5;
  color: var(--mv-muted);
}
.pg__vazio {
  margin: 0;
  padding: 1rem;
  border: 1px dashed var(--mv-line-strong);
  border-radius: 12px;
  font-size: 0.88rem;
  color: var(--mv-muted);
  text-align: center;
}
.pg__cor--livre {
  position: relative;
}
.pg__cor--livre span {
  position: relative;
  overflow: hidden;
  background-image: conic-gradient(
    #e63946,
    #f4a261,
    #e9c46a,
    #2a9d8f,
    #457b9d,
    #8338ec,
    #e63946
  );
}
.pg__cor--livre input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
}
.pg__cor--livre:focus-within {
  outline: 2px solid var(--mv-hl);
  outline-offset: 2px;
}
.pg__hex {
  display: grid;
  grid-template-columns: 160px minmax(0, 1fr);
  gap: 0.75rem;
  align-items: start;
  margin-top: 0.4rem;
}
.pg__opcoes {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.pg__opcoes--fontes {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(132px, 1fr));
}
.pg__opcao {
  appearance: none;
  display: grid;
  gap: 0.35rem;
  justify-items: start;
  padding: 0.75rem 0.85rem;
  border: 1px solid var(--mv-line-strong);
  border-radius: 12px;
  background: #fff;
  font: inherit;
  text-align: left;
  cursor: pointer;
  transition:
    border-color 0.15s,
    box-shadow 0.15s;
}
.pg__opcao:hover {
  border-color: var(--mv-ink);
}
.pg__opcao[aria-checked='true'] {
  border-color: var(--mv-ink);
  box-shadow: inset 0 0 0 1px var(--mv-ink);
}
.pg__opcao:focus-visible {
  outline: 2px solid var(--mv-hl);
  outline-offset: 2px;
}
.pg__opcao strong {
  font-family: var(--font-heavy);
  font-weight: 700;
  font-size: 0.8rem;
  color: var(--mv-muted);
}
.pg__opcao[aria-checked='true'] strong {
  color: var(--mv-ink);
}
.pg__fonte-amostra {
  font-size: 1.6rem;
  line-height: 1.1;
  color: var(--mv-ink);
}
.pg__opcao--tema {
  grid-template-columns: auto auto;
  align-items: center;
  gap: 0.6rem;
}
.pg__tema {
  position: relative;
  width: 38px;
  height: 28px;
  border-radius: 6px;
  border: 1px solid var(--mv-line-strong);
}
.pg__tema--escuro {
  background: #0b0b0c;
}
.pg__tema--claro {
  background: #fff;
}
.pg__tema i {
  position: absolute;
  left: 6px;
  bottom: 6px;
  width: 16px;
  height: 6px;
  border-radius: 3px;
}
.pg__botao {
  width: 38px;
  height: 18px;
  background: var(--mv-ink);
}
.pg__botao--redondo {
  border-radius: 999px;
}
.pg__botao--reto {
  border-radius: 3px;
}
.pg__bloco--duplo {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1rem;
}
.pg__secoes {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 0.15rem 1rem;
}
.pg__ad {
  display: grid;
  grid-template-columns: 92px 92px minmax(0, 1fr) auto;
  gap: 0.6rem;
  align-items: center;
  padding: 0.6rem;
  border: 1px solid var(--mv-line);
  border-radius: 14px;
}
.pg__ad-slot {
  position: relative;
  aspect-ratio: 4 / 5;
  display: grid;
  place-items: center;
  align-content: center;
  gap: 0.2rem;
  padding: 0;
  overflow: hidden;
  border: 1px dashed var(--mv-line-strong);
  border-radius: 10px;
  background: var(--mv-surface);
  color: var(--mv-muted);
  font: inherit;
  font-size: 0.72rem;
  font-weight: 700;
  cursor: pointer;
}
.pg__ad-slot img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.pg__ad-slot img + span {
  position: absolute;
  left: 4px;
  bottom: 4px;
  padding: 0.05rem 0.4rem;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.7);
  color: #fff;
}
.pg__ad-slot:hover {
  border-color: var(--mv-ink);
}
.pg__ad-slot:focus-visible {
  outline: 2px solid var(--mv-hl);
  outline-offset: 2px;
}
.pg__item {
  display: grid;
  gap: 0.5rem;
  padding: 0.75rem;
  border: 1px solid var(--mv-line);
  border-radius: 14px;
}
.pg__item-linha {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) auto;
  gap: 0.5rem;
  align-items: center;
}
.pg__item-linha--1 {
  grid-template-columns: minmax(0, 1fr) auto;
}
@media (max-width: 600px) {
  .pg__ad {
    grid-template-columns: 1fr 1fr auto;
  }
  .pg__ad-legenda {
    grid-column: 1 / -1;
    grid-row: 2;
  }
  .pg__item-linha,
  .pg__bloco--duplo,
  .pg__hex {
    grid-template-columns: minmax(0, 1fr);
  }
}
@media (prefers-reduced-motion: reduce) {
  .pg__mini,
  .pg__opcao {
    transition: none;
  }
}
@media (max-width: 1100px) {
  .pg__apres {
    grid-template-columns: 1fr;
  }
  .pg__previa {
    position: static;
    order: -1;
    max-width: 420px;
  }
}
@media (max-width: 600px) {
  .pg__dif {
    grid-template-columns: 1fr auto;
  }
  .pg__dif .q-field:nth-child(2) {
    grid-column: 1;
  }
  .pg__dif .q-btn {
    grid-row: 1;
    grid-column: 2;
  }
}

/* ---- planos ---- */
.pg__mini-sub {
  margin-top: -0.6rem;
}
.pg__lista {
  margin: 0;
  padding: 0;
  list-style: none;
}
.pg__plano {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto auto;
  gap: 0.75rem 1.25rem;
  align-items: center;
  padding: 1rem 0;
  border-top: 1px solid var(--mv-line);
}
.pg__plano:first-child {
  border-top: 0;
}
.pg__plano--off {
  opacity: 0.6;
}
.pg__ordem {
  display: grid;
  color: var(--mv-muted);
}
.pg__plano-nome {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
}
.pg__plano-nome strong {
  font-family: var(--font-heavy);
  font-weight: 800;
  font-size: 1.02rem;
}
.pg__plano-forms {
  display: flex;
  flex-wrap: wrap;
  gap: 0.25rem 0.75rem;
  margin: 0.4rem 0 0;
  font-size: 0.8rem;
  color: var(--mv-muted);
}
.pg__plano-forms span {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
}
.pg__plano-preco {
  display: grid;
  text-align: right;
}
.pg__plano-preco strong {
  font-family: var(--font-display);
  font-weight: 400;
  font-size: 1.5rem;
  line-height: 1;
}
.pg__plano-preco em {
  font-style: normal;
  font-size: 0.75rem;
  color: var(--mv-muted);
}
.pg__plano-acoes {
  display: flex;
  align-items: center;
  gap: 0.2rem;
  color: var(--mv-muted);
}
.pg__confirmar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.75rem 1rem;
  margin-top: 1rem;
  padding: 1rem 1.1rem;
  border-radius: 14px;
  background: var(--warn-tint);
  color: var(--warn);
}
.pg__confirmar--ok {
  background: var(--ok-tint);
  color: var(--ok);
}
.pg__confirmar > span {
  flex: 1;
  min-width: 220px;
  display: grid;
}
.pg__confirmar strong {
  font-family: var(--font-heavy);
}
.pg__confirmar em {
  font-style: normal;
  font-size: 0.82rem;
  color: var(--mv-muted);
}
@media (max-width: 640px) {
  .pg__plano {
    grid-template-columns: auto minmax(0, 1fr);
  }
  .pg__plano-preco {
    grid-column: 2;
    text-align: left;
  }
  .pg__plano-acoes {
    grid-column: 1 / -1;
    justify-content: flex-end;
  }
}

/* ---- editor ---- */
.pg__ed {
  width: min(640px, 96vw);
  max-width: 640px !important;
  border-radius: 20px;
}
.pg__ed-cab {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 0;
}
.pg__ed-cab h2 {
  margin: 0;
  font-family: var(--font-display);
  font-weight: 400;
  font-size: 1.6rem;
  text-transform: uppercase;
}
.pg__ed-corpo {
  display: grid;
  gap: 0.5rem;
  max-height: 68vh;
  overflow-y: auto;
}
.pg__ed-linha {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0.75rem;
}
.pg__ed-forms {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 0.4rem;
}
.pg__ed-form {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.5rem 0.6rem;
  border: 1px solid var(--mv-line);
  border-radius: 12px;
  font-size: 0.86rem;
  cursor: pointer;
}
.pg__ed-form--on {
  border-color: var(--mv-ink);
  background: var(--mv-surface);
}
.pg__ed-item {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 0.4rem;
  align-items: center;
}
.pg__ed-flags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem 1.5rem;
  margin-top: 0.5rem;
}
.pg__ed-acoes {
  padding: 0.75rem 1rem 1rem;
}
@media (max-width: 600px) {
  .pg__ed {
    border-radius: 0;
  }
  .pg__ed-corpo {
    max-height: none;
  }
}
</style>
