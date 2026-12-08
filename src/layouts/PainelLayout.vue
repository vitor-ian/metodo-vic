<template>
  <q-layout view="lHh LpR lFf" class="pn">
    <!-- No celular a barra de cima abre o menu; no desktop o menu fica fixo. -->
    <q-header class="pn-top lt-md">
      <q-toolbar>
        <q-btn
          flat
          round
          dense
          icon="menu"
          :aria-label="$t('painel.menu.abrir')"
          @click="menu = !menu"
        />
        <img
          class="pn-top__logo"
          src="/img/logo-curso-metodo-vic.png"
          alt="Método VIC"
        />
      </q-toolbar>
    </q-header>

    <q-drawer
      v-model="menu"
      show-if-above
      :width="264"
      :breakpoint="1023"
      class="pn-side"
    >
      <div class="pn-side__in">
        <router-link
          to="/painel"
          class="pn-side__brand"
          :aria-label="$t('painel.menu.inicio')"
        >
          <img src="/img/logo-curso-metodo-vic.png" alt="Método VIC" />
        </router-link>

        <nav class="pn-side__nav" :aria-label="$t('painel.menu.nav')">
          <div v-for="grupo in grupos" :key="grupo.id" class="pn-side__grupo">
            <p v-if="grupo.label" class="pn-side__grupo-t">
              {{ $t(grupo.label) }}
            </p>
            <router-link
              v-for="item in grupo.itens"
              :key="item.to"
              :to="item.to"
              class="pn-side__link"
              :class="{ 'pn-side__link--on': ativoNoMenu(item) }"
              :aria-current="ativoNoMenu(item) ? 'page' : undefined"
            >
              <q-icon :name="item.icon" size="20px" />
              <span>{{ $t(item.label) }}</span>
              <span v-if="item.badge" class="pn-side__badge">{{
                item.badge
              }}</span>
              <span
                v-else-if="item.alerta"
                class="pn-side__ponto"
                :title="$t(item.alerta)"
              />
            </router-link>
          </div>
        </nav>

        <div class="pn-side__foot">
          <LanguageSwitcher class="pn-side__lang" />
          <router-link to="/painel/perfil" class="pn-side__user">
            <span class="pn-side__avatar">
              <img v-if="foto" :src="foto" alt="" />
              <template v-else>{{ iniciais }}</template>
            </span>
            <span class="pn-side__who">
              <strong>{{ auth.perfil?.nome || auth.perfil?.email }}</strong>
              <em>{{
                auth.ehAdmin
                  ? $t('painel.menu.papelAdmin')
                  : $t('painel.menu.papelBarbeiro')
              }}</em>
            </span>
            <q-icon name="chevron_right" size="18px" class="pn-side__seta" />
          </router-link>
          <q-btn
            flat
            no-caps
            dense
            class="pn-side__sair"
            icon="logout"
            :label="$t('painel.menu.sair')"
            @click="sair"
          />
        </div>
      </div>
    </q-drawer>

    <q-page-container class="pn-main">
      <div v-if="!auth.perfil" class="pn-page">
        <div class="pn-card pn-aviso">
          <q-icon name="cloud_off" size="28px" />
          <div>
            <strong>{{ $t('painel.menu.erroPerfilTitulo') }}</strong>
            <p>{{ $t('painel.menu.erroPerfilTexto') }}</p>
          </div>
        </div>
      </div>

      <template v-else>
        <div
          v-if="!auth.ativo && auth.perfil.recusado_em"
          class="pn-pendente pn-pendente--recusado"
        >
          <q-icon name="block" size="20px" />
          <span>
            <strong>{{ $t('painel.menu.recusadoTitulo') }}</strong>
            {{ $t('painel.menu.recusadoTexto') }}
          </span>
        </div>
        <div v-else-if="!auth.ativo" class="pn-pendente">
          <q-icon name="hourglass_top" size="20px" />
          <span>
            <strong>{{ $t('painel.menu.pendenteTitulo') }}</strong>
            {{ $t('painel.menu.pendenteTexto') }}
          </span>
        </div>
        <router-view />
      </template>
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import LanguageSwitcher from '@/components/LanguageSwitcher.vue'
import { supabase } from '@/config/supabase.js'
import { useAuthStore } from '@/stores/auth.js'
import { urlDaFoto } from '@/composables/usePagina.js'

const auth = useAuthStore()
const route = useRoute()
const router = useRouter()
const { t, locale } = useI18n()

const menu = ref(false)
const pendentes = ref(0)

const foto = computed(() => urlDaFoto(auth.perfil?.pagina?.foto))

/** Menu por tarefa: acompanhar, vender e configurar. */
const grupos = computed(() => [
  {
    id: 'acompanhar',
    itens: [
      {
        to: '/painel',
        label: 'painel.menu.dashboard',
        icon: 'space_dashboard'
      },
      {
        to: '/painel/respostas',
        label: 'painel.menu.respostas',
        icon: 'assignment_ind',
        prefixos: [
          '/painel/respostas',
          '/painel/diagnosticos',
          '/painel/fichas'
        ]
      },
      {
        to: '/painel/clientes',
        label: 'painel.menu.clientes',
        icon: 'contacts'
      },
      {
        to: '/painel/avaliacoes',
        label: 'painel.menu.avaliacoes',
        icon: 'star_rate'
      }
    ]
  },
  {
    id: 'vender',
    label: 'painel.menu.grupoVender',
    itens: [
      {
        to: '/painel/pagina',
        label: 'painel.menu.pagina',
        icon: 'storefront',
        alerta: auth.perfil?.pagina_ativa ? '' : 'painel.menu.paginaOff'
      },
      { to: '/painel/vendas', label: 'painel.menu.vendas', icon: 'payments' }
    ]
  },
  {
    id: 'aprender',
    label: 'painel.menu.grupoAprender',
    itens: [
      {
        to: '/painel/conhecimento',
        label: 'painel.menu.conhecimento',
        icon: 'school'
      }
    ]
  },
  {
    id: 'configurar',
    label: 'painel.menu.grupoConfigurar',
    itens: [
      {
        to: '/painel/formularios',
        label: 'painel.menu.formularios',
        icon: 'dynamic_form'
      },
      ...(auth.ehAdmin
        ? [
            {
              to: '/painel/barbeiros',
              label: 'painel.menu.barbeiros',
              icon: 'groups',
              badge: pendentes.value || ''
            },
            {
              to: '/painel/catalogo',
              label: 'painel.menu.catalogo',
              icon: 'inventory_2'
            }
          ]
        : [])
    ]
  }
])

function ativoNoMenu(item) {
  if (item.to === '/painel') return route.path === '/painel'
  const prefixos = item.prefixos || [item.to]
  return prefixos.some(p => route.path.startsWith(p))
}

const iniciais = computed(() => {
  const nome = (auth.perfil?.nome || auth.perfil?.email || '?').trim()
  return nome
    .split(/\s+/)
    .slice(0, 2)
    .map(p => p[0])
    .join('')
    .toUpperCase()
})

async function sair() {
  await auth.sair()
  router.replace('/entrar')
}

watch(locale, () => (document.title = t('painel.titulo')), { immediate: true })

onMounted(async () => {
  if (auth.ehAdmin) {
    const { count } = await supabase
      .from('perfis')
      .select('id', { count: 'exact', head: true })
      .eq('ativo', false)
      .is('recusado_em', null)
    pendentes.value = count || 0
  }
})
</script>

<style scoped>
.pn {
  background: var(--pn-bg);
}
.pn-top {
  background: #0a0a0a;
  color: #fff;
}
.pn-top__logo {
  height: 26px;
  width: auto;
  margin-left: 0.5rem;
}
.pn-side__in {
  display: flex;
  flex-direction: column;
  min-height: 100%;
  background: #0a0a0a;
  padding: 1.6rem 0.9rem 1rem;
  color: #fff;
}
.pn-side__brand {
  display: block;
  padding: 0 0.7rem 1.9rem;
}
.pn-side__brand img {
  height: 42px;
  width: auto;
}
.pn-side__nav {
  display: grid;
  gap: 1.35rem;
}
.pn-side__grupo {
  display: grid;
  gap: 0.15rem;
}
.pn-side__grupo-t {
  margin: 0 0 0.35rem;
  padding-inline: 0.8rem;
  font-family: var(--font-heavy);
  font-weight: 650;
  font-size: 0.72rem;
  color: rgba(255, 255, 255, 0.5);
}
.pn-side__link {
  position: relative;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.62rem 0.8rem;
  border-radius: 10px;
  color: rgba(255, 255, 255, 0.68);
  font-family: var(--font-heavy);
  font-weight: 600;
  font-size: 0.92rem;
  text-decoration: none;
  transition:
    background 0.2s var(--ease-out),
    color 0.2s var(--ease-out);
}
.pn-side__link:hover {
  background: rgba(255, 255, 255, 0.06);
  color: #fff;
}
.pn-side__link:focus-visible {
  outline: 2px solid var(--mv-green-bright);
  outline-offset: 1px;
}
.pn-side__link--on {
  background: rgba(255, 255, 255, 0.1);
  color: #fff;
}
.pn-side__link--on .q-icon {
  color: var(--mv-green-bright);
}
.pn-side__badge {
  margin-left: auto;
  min-width: 20px;
  padding: 0.1rem 0.4rem;
  border-radius: 999px;
  background: var(--mv-green);
  color: #fff;
  font-size: 0.7rem;
  font-weight: 800;
  text-align: center;
}
.pn-side__ponto {
  margin-left: auto;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #f5a524;
  box-shadow: 0 0 0 3px rgba(245, 165, 36, 0.2);
}
.pn-side__foot {
  margin-top: auto;
  padding-top: 1rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  display: grid;
  gap: 0.6rem;
}
.pn-side__lang {
  justify-self: start;
}
.pn-side__user {
  display: flex;
  align-items: center;
  gap: 0.65rem;
  min-width: 0;
  padding: 0.45rem;
  margin-inline: -0.45rem;
  border-radius: 12px;
  color: #fff;
  text-decoration: none;
  transition: background 0.2s var(--ease-out);
}
.pn-side__user:hover,
.pn-side__user.router-link-active {
  background: rgba(255, 255, 255, 0.07);
}
.pn-side__avatar {
  flex-shrink: 0;
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.1);
  font-family: var(--font-heavy);
  font-weight: 800;
  font-size: 0.8rem;
}
.pn-side__avatar img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}
.pn-side__who {
  min-width: 0;
  display: grid;
  flex: 1;
}
.pn-side__who strong {
  font-size: 0.88rem;
  font-weight: 700;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.pn-side__who em {
  font-style: normal;
  font-size: 0.74rem;
  color: rgba(255, 255, 255, 0.55);
}
.pn-side__seta {
  color: rgba(255, 255, 255, 0.4);
}
.pn-side__sair {
  justify-self: start;
  color: rgba(255, 255, 255, 0.6);
  font-weight: 600;
}
.pn-side__sair:hover {
  color: #fff;
}
.pn-aviso {
  display: flex;
  gap: 1rem;
  align-items: flex-start;
  color: var(--mv-muted);
}
.pn-aviso strong {
  color: var(--mv-ink);
}
.pn-aviso p {
  margin: 0.25rem 0 0;
}
.pn-pendente {
  display: flex;
  gap: 0.6rem;
  align-items: flex-start;
  padding: 0.8rem clamp(1rem, 3vw, 2.5rem);
  background: var(--warn-tint);
  color: var(--warn);
  font-size: 0.9rem;
}
.pn-pendente--recusado {
  background: var(--bad-tint);
  color: var(--bad);
}
.pn-pendente strong {
  margin-right: 0.25rem;
}
@media (prefers-reduced-motion: reduce) {
  .pn-side__link,
  .pn-side__user {
    transition: none;
  }
}
</style>
