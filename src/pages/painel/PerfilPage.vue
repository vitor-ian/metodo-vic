<template>
  <div class="pn-page pf">
    <header class="pn-head">
      <div>
        <h1 class="pn-title">{{ $t('painel.perfil.titulo') }}</h1>
        <p class="pn-sub">{{ $t('painel.perfil.sub') }}</p>
      </div>
    </header>

    <div class="pn-entra pf__col">
      <q-form class="pn-card" @submit="salvar">
        <h2 class="pn-card__title">{{ $t('painel.form.comoVe') }}</h2>
        <div class="pf__grid">
          <q-input
            v-model="campos.nome"
            outlined
            :label="$t('painel.form.seuNome')"
            :hint="$t('painel.perfil.nomeDica')"
            maxlength="120"
          />
          <q-input
            v-model="campos.whatsapp"
            outlined
            :label="$t('painel.form.whatsapp')"
            inputmode="tel"
            :hint="$t('painel.perfil.whatsappDica')"
            maxlength="40"
          />
          <q-input
            v-model="campos.cidade"
            outlined
            :label="$t('painel.form.cidade')"
            maxlength="80"
          />
          <q-input
            v-model="campos.instagram"
            outlined
            :label="$t('painel.form.instagram')"
            prefix="@"
            maxlength="60"
            @update:model-value="
              v => (campos.instagram = String(v || '').replace(/^@+/, ''))
            "
          />
        </div>
        <div class="pf__acoes">
          <q-btn
            type="submit"
            unelevated
            no-caps
            color="primary"
            class="pn-btn"
            :loading="salvando"
            :disable="!mudou"
            :label="$t('painel.form.salvar')"
          />
          <span v-if="!mudou" class="pf__salvo">
            <q-icon name="check" size="16px" />
            {{ $t('painel.form.tudoSalvo') }}
          </span>
        </div>
      </q-form>

      <section class="pn-card">
        <h2 class="pn-card__title">{{ $t('painel.form.conta') }}</h2>
        <i18n-t
          scope="global"
          keypath="painel.form.emailAcesso"
          tag="p"
          class="pn-sub pf__email"
        >
          <template #email>
            <strong>{{ auth.perfil.email }}</strong>
          </template>
        </i18n-t>
        <q-form class="pf__grid" @submit="trocarSenha">
          <q-input
            v-model="senha"
            outlined
            type="password"
            :label="$t('painel.auth.novaSenha')"
            autocomplete="new-password"
            :rules="[v => !v || v.length >= 8 || $t('painel.auth.senhaMin')]"
            lazy-rules
          />
          <q-input
            v-model="senha2"
            outlined
            type="password"
            :label="$t('painel.form.confirmeNova')"
            autocomplete="new-password"
            :rules="[v => v === senha || $t('painel.auth.senhasDiferentes')]"
            lazy-rules
          />
          <div>
            <q-btn
              type="submit"
              outline
              no-caps
              color="primary"
              class="pn-btn"
              :label="$t('painel.form.trocarSenha')"
              :disable="!senha"
              :loading="trocandoSenha"
            />
          </div>
        </q-form>
      </section>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref, computed } from 'vue'
import { useQuasar } from 'quasar'
import { useI18n } from 'vue-i18n'
import { supabase } from '@/config/supabase.js'
import { useAuthStore } from '@/stores/auth.js'
import { mensagemDeErro } from '@/utils/erros.js'

const $q = useQuasar()
const { t } = useI18n()
const auth = useAuthStore()

const CAMPOS = ['nome', 'whatsapp', 'cidade', 'instagram']
const copia = () =>
  Object.fromEntries(CAMPOS.map(k => [k, auth.perfil[k] || '']))

const campos = reactive(copia())
const salvando = ref(false)
const senha = ref('')
const senha2 = ref('')
const trocandoSenha = ref(false)

const mudou = computed(() => {
  const o = copia()
  return CAMPOS.some(k => campos[k] !== o[k])
})

async function salvar() {
  salvando.value = true
  try {
    await auth.atualizarPerfil(
      Object.fromEntries(CAMPOS.map(k => [k, campos[k].trim()]))
    )
    Object.assign(campos, copia())
    $q.notify({ type: 'positive', message: t('painel.form.salvo') })
  } catch (e) {
    const msg = String(e?.message || '')
    $q.notify({
      type: 'negative',
      message: msg.includes('pagina_incompleta')
        ? t('painel.perfil.whatsappNoAr')
        : mensagemDeErro(t, e, 'painel.comum.erroSalvar')
    })
  } finally {
    salvando.value = false
  }
}

async function trocarSenha() {
  trocandoSenha.value = true
  try {
    const { error } = await supabase.auth.updateUser({ password: senha.value })
    if (error) throw error
    senha.value = ''
    senha2.value = ''
    $q.notify({ type: 'positive', message: t('painel.auth.senhaAtualizada') })
  } catch (e) {
    $q.notify({ type: 'negative', message: mensagemDeErro(t, e) })
  } finally {
    trocandoSenha.value = false
  }
}
</script>

<style scoped>
.pf {
  max-width: 880px;
}
.pf__col {
  display: grid;
  gap: 1rem;
}
.pf__col > .pn-card + .pn-card {
  margin-top: 0;
}
.pf__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 0.75rem 1rem;
}
.pf__acoes {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-top: 1.25rem;
}
.pf__salvo {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  font-size: 0.85rem;
  color: var(--ok);
}
.pf__email {
  margin: -0.5rem 0 1rem;
}
</style>
