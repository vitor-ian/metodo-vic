/**
 * Áreas:
 *  - /:slug — a página do barbeiro, com os planos e o checkout (fictício).
 *  - /:slug/:tipo — os formulários de serviço (coloração, vestimenta...).
 *    /:slug/estilo e /:slug/paleta, de antes da união, levam à coloração.
 *  - /pedido/:id?t= — o pedido do cliente e os formulários do plano.
 *  - /diagnostico/:slug — o diagnóstico visagista, pelo link do barbeiro.
 *    Público, sem cabeçalho do painel.
 *  - /avaliacao/:slug — a avaliação pós-atendimento, mandada à parte depois
 *    do atendimento (com `?d=<id>` quando sai da ficha do diagnóstico).
 *  - /entrar, /cadastro, /recuperar-senha, /redefinir-senha — acesso.
 *  - /painel — barbeiro vê os próprios diagnósticos; admin vê todos e
 *    gerencia os barbeiros (`meta.admin`).
 */
const routes = [
  { path: '/', redirect: '/painel' },

  {
    path: '/diagnostico/:slug',
    component: () => import('@/pages/DiagnosticoPage.vue')
  },

  {
    path: '/avaliacao/:slug',
    component: () => import('@/pages/AvaliacaoPage.vue')
  },

  {
    path: '/pedido/:id',
    component: () => import('@/pages/PedidoPage.vue')
  },

  {
    path: '/',
    component: () => import('@/layouts/AuthLayout.vue'),
    meta: { publica: true },
    children: [
      {
        path: 'entrar',
        component: () => import('@/pages/LoginPage.vue'),
        meta: { soDeslogado: true }
      },
      {
        path: 'cadastro',
        component: () => import('@/pages/CadastroPage.vue'),
        meta: { soDeslogado: true }
      },
      {
        path: 'recuperar-senha',
        component: () => import('@/pages/RecuperarSenhaPage.vue')
      },
      {
        path: 'redefinir-senha',
        component: () => import('@/pages/RedefinirSenhaPage.vue')
      }
    ]
  },

  {
    path: '/painel',
    component: () => import('@/layouts/PainelLayout.vue'),
    meta: { login: true },
    children: [
      {
        path: '',
        name: 'dashboard',
        component: () => import('@/pages/painel/DashboardPage.vue')
      },
      {
        path: 'respostas',
        name: 'diagnosticos',
        component: () => import('@/pages/painel/DiagnosticosPage.vue')
      },
      {
        path: 'diagnosticos/:id',
        name: 'diagnostico',
        component: () => import('@/pages/painel/DiagnosticoDetalhePage.vue')
      },
      {
        path: 'fichas/:id',
        name: 'ficha',
        component: () => import('@/pages/painel/FichaDetalhePage.vue')
      },
      {
        path: 'formularios',
        name: 'formularios',
        component: () => import('@/pages/painel/FormulariosPage.vue')
      },
      // Endereço antigo da configuração do link.
      { path: 'formulario', redirect: '/painel/formularios' },
      {
        path: 'pagina',
        name: 'pagina',
        component: () => import('@/pages/painel/PaginaPage.vue')
      },
      {
        path: 'vendas',
        name: 'vendas',
        component: () => import('@/pages/painel/VendasPage.vue')
      },
      {
        path: 'perfil',
        name: 'perfil',
        component: () => import('@/pages/painel/PerfilPage.vue')
      },
      {
        path: 'avaliacoes',
        name: 'avaliacoes',
        component: () => import('@/pages/painel/AvaliacoesPage.vue')
      },
      {
        path: 'clientes',
        name: 'clientes',
        component: () => import('@/pages/painel/ClientesPage.vue')
      },
      {
        path: 'clientes/:chave',
        name: 'cliente',
        component: () => import('@/pages/painel/ClienteDetalhePage.vue')
      },
      {
        path: 'conhecimento',
        name: 'conhecimento',
        component: () => import('@/pages/painel/ConhecimentoPage.vue')
      },
      {
        path: 'conhecimento/ebooks/:id',
        name: 'ebook',
        component: () => import('@/pages/painel/EbookPage.vue')
      },
      {
        path: 'conhecimento/cursos/:id/:aula?',
        name: 'curso',
        component: () => import('@/pages/painel/CursoPage.vue')
      },
      {
        path: 'catalogo',
        name: 'catalogo',
        component: () => import('@/pages/painel/CatalogoPage.vue'),
        meta: { admin: true }
      },
      {
        path: 'barbeiros',
        name: 'barbeiros',
        component: () => import('@/pages/painel/BarbeirosPage.vue'),
        meta: { admin: true }
      }
    ]
  },

  // Depois de todas as rotas fixas: o vue-router dá prioridade ao caminho
  // estático, e os endereços reservados não viram slug (ver a migration).
  {
    path: '/:slug([a-z0-9][a-z0-9-]{1,38}[a-z0-9])',
    component: () => import('@/pages/VitrinePage.vue'),
    // A página do barbeiro é a única que deve aparecer na busca.
    meta: { indexavel: true }
  },
  {
    path: '/:slug([a-z0-9][a-z0-9-]{1,38}[a-z0-9])/:tipo(estilo|paleta)',
    redirect: to => ({
      path: `/${to.params.slug}/coloracao`,
      query: to.query
    })
  },
  {
    path: '/:slug([a-z0-9][a-z0-9-]{1,38}[a-z0-9])/:tipo(coloracao|vestimenta|acessorios|perfumes)',
    component: () => import('@/pages/FichaPage.vue')
  },

  {
    path: '/:catchAll(.*)*',
    component: () => import('@/pages/ErrorNotFound.vue')
  }
]

export default routes
