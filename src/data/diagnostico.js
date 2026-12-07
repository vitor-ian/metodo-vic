/**
 * Diagnóstico da consultoria visagista (/diagnostico/:slug).
 *
 * Como no resto do site, aqui vive só a estrutura (ordem, pesos, imagens e as
 * chaves de i18n); o texto fica nos catálogos de src/i18n.
 *
 * O roteiro é o mesmo que o Max aplica no atendimento: escuta ativa, um
 * questionário de tendência comportamental e a escolha do estilo desejado.
 */

/**
 * Etapa 1 — perguntas abertas da escuta ativa, na ordem do roteiro.
 *
 * A chave é o que fica gravado em cada resposta (e o banco só aceita
 * `diag.eN`), por isso a numeração não segue a ordem da tela: as perguntas
 * novas ganharam números novos e as antigas mantiveram os delas. Assim um
 * diagnóstico antigo continua mostrando cada resposta na pergunta certa.
 */
export const diagEscuta = [
  'diag.e9', // idade
  'diag.e10', // estado civil e há quanto tempo
  'diag.e11', // filhos
  'diag.e6', // profissão
  'diag.e1', // o que levou à consultoria
  'diag.e2', // mensagem pela imagem
  'diag.e3', // expectativa
  'diag.e4', // o que incomoda
  'diag.e5', // o que gosta
  'diag.e7', // rotina
  'diag.e8' // uma palavra
]

/** Perguntas de resposta curta: campo de uma linha em vez de caixa de texto. */
export const diagEscutaCurtas = new Set([
  'diag.e9',
  'diag.e10',
  'diag.e11',
  'diag.e6',
  'diag.e8'
])

/**
 * Respostas de um toque para algumas perguntas da escuta: no celular, digitar
 * onze respostas cansa. O toque acrescenta o texto (ou tira, se já estiver
 * lá) e a pessoa completa com as próprias palavras. Em `substituir`, a
 * pergunta pede uma palavra só, então o toque troca a resposta inteira; em
 * `unica`, troca só a opção do grupo e mantém o resto ("Casado(a), há 5 anos").
 */
export const diagEscutaSugestoes = {
  'diag.e10': {
    chaves: [
      'diag.sE10a',
      'diag.sE10b',
      'diag.sE10c',
      'diag.sE10d',
      'diag.sE10e'
    ],
    unica: true
  },
  'diag.e11': {
    chaves: ['diag.sE11a'],
    unica: true
  },
  'diag.e1': {
    chaves: ['diag.sE1a', 'diag.sE1b', 'diag.sE1c', 'diag.sE1d', 'diag.sE1e']
  },
  'diag.e2': {
    chaves: [
      'diag.sE2a',
      'diag.sE2b',
      'diag.sE2c',
      'diag.sE2d',
      'diag.sE2e',
      'diag.sE2f'
    ]
  },
  'diag.e3': {
    chaves: ['diag.sE3a', 'diag.sE3b', 'diag.sE3c', 'diag.sE3d']
  },
  'diag.e8': {
    chaves: ['diag.sE8a', 'diag.sE8b', 'diag.sE8c', 'diag.sE8d', 'diag.sE8e'],
    substituir: true
  }
}

/**
 * Etapa 2 — 12 perguntas de tendência comportamental.
 *
 * `letras` é a tendência de cada alternativa, na ordem em que ela aparece na
 * tela (a, b, c, d). A ordem gira a cada pergunta de propósito: se a primeira
 * alternativa fosse sempre "D", quem responde pega o padrão e o resultado
 * vira a escolha da posição, não da frase.
 */
export const diagQuestions = [
  { key: 'diag.q1', letras: ['D', 'I', 'S', 'C'] },
  { key: 'diag.q2', letras: ['I', 'S', 'C', 'D'] },
  { key: 'diag.q3', letras: ['S', 'C', 'D', 'I'] },
  { key: 'diag.q4', letras: ['C', 'D', 'I', 'S'] },
  { key: 'diag.q5', letras: ['D', 'I', 'S', 'C'] },
  { key: 'diag.q6', letras: ['I', 'S', 'C', 'D'] },
  { key: 'diag.q7', letras: ['S', 'C', 'D', 'I'] },
  { key: 'diag.q8', letras: ['C', 'D', 'I', 'S'] },
  { key: 'diag.q9', letras: ['D', 'I', 'S', 'C'] },
  { key: 'diag.q10', letras: ['I', 'S', 'C', 'D'] },
  { key: 'diag.q11', letras: ['S', 'C', 'D', 'I'] },
  { key: 'diag.q12', letras: ['C', 'D', 'I', 'S'] }
]

/** Letras das alternativas, na tela. */
export const diagAlternativas = ['a', 'b', 'c', 'd']

/** Ordem fixa das tendências no resultado. */
export const diagOrdem = ['D', 'I', 'S', 'C']

export const diagPerfis = {
  D: {
    nameKey: 'diag.profD',
    descKey: 'diag.profDDesc',
    reflKey: 'diag.profDRefl'
  },
  I: {
    nameKey: 'diag.profI',
    descKey: 'diag.profIDesc',
    reflKey: 'diag.profIRefl'
  },
  S: {
    nameKey: 'diag.profS',
    descKey: 'diag.profSDesc',
    reflKey: 'diag.profSRefl'
  },
  C: {
    nameKey: 'diag.profC',
    descKey: 'diag.profCDesc',
    reflKey: 'diag.profCRefl'
  }
}

/** Etapa 3 — os 7 estilos universais do Método VIC. */
export const diagEstilos = [
  {
    id: 'natural',
    img: '/img/estilos/natural.webp',
    nameKey: 'diag.st1',
    descKey: 'diag.st1Desc'
  },
  {
    id: 'tradicional',
    img: '/img/estilos/tradicional.webp',
    nameKey: 'diag.st2',
    descKey: 'diag.st2Desc'
  },
  {
    id: 'elegante',
    img: '/img/estilos/elegante.webp',
    nameKey: 'diag.st3',
    descKey: 'diag.st3Desc'
  },
  {
    id: 'criativo',
    img: '/img/estilos/criativo.webp',
    nameKey: 'diag.st4',
    descKey: 'diag.st4Desc'
  },
  {
    id: 'romantico',
    img: '/img/estilos/romantico.webp',
    nameKey: 'diag.st5',
    descKey: 'diag.st5Desc'
  },
  {
    id: 'sexy',
    img: '/img/estilos/sexy.webp',
    nameKey: 'diag.st6',
    descKey: 'diag.st6Desc'
  },
  {
    id: 'dramatico',
    img: '/img/estilos/dramatico.webp',
    nameKey: 'diag.st7',
    descKey: 'diag.st7Desc'
  }
]

/**
 * Fechamento — onde a consultoria acontece. Cada barbeiro escolhe no painel
 * quais destes formatos oferece; o formulário mostra só os dele.
 */
export const diagAtendimento = [
  {
    id: 'pres-espaco',
    icon: 'storefront',
    nameKey: 'diag.at1',
    descKey: 'diag.at1Desc'
  },
  {
    id: 'pres-casa',
    icon: 'home',
    nameKey: 'diag.at2',
    descKey: 'diag.at2Desc'
  },
  {
    id: 'hibrida-casa',
    icon: 'home_work',
    nameKey: 'diag.at3',
    descKey: 'diag.at3Desc'
  },
  {
    id: 'hibrida-espaco',
    icon: 'devices',
    nameKey: 'diag.at4',
    descKey: 'diag.at4Desc'
  },
  {
    id: 'online',
    icon: 'videocam',
    nameKey: 'diag.at5',
    descKey: 'diag.at5Desc'
  }
]

/** Idiomas do formulário (o seletor do cabeçalho). */
export const locales = [
  { code: 'pt-BR', label: 'PT', name: 'Português' },
  { code: 'en-US', label: 'EN', name: 'English' },
  { code: 'es', label: 'ES', name: 'Español' }
]

/**
 * Passo 2 — as seis fotos da consultoria. O `id` é o nome do arquivo no
 * bucket (<id>.jpg), a imagem é o guia de enquadramento de cada ângulo e a
 * instrução é o que a câmera guiada mostra na hora de tirar.
 */
export const diagAngulos = [
  {
    id: 'frente',
    img: '/img/angulos/frente.webp',
    nameKey: 'envio.angFrente',
    instrKey: 'envio.instrFrente'
  },
  {
    id: 'perfil-direito',
    img: '/img/angulos/perfil-direito.webp',
    nameKey: 'envio.angPerfilDireito',
    instrKey: 'envio.instrPerfilDireito'
  },
  {
    id: 'perfil-esquerdo',
    img: '/img/angulos/perfil-esquerdo.webp',
    nameKey: 'envio.angPerfilEsquerdo',
    instrKey: 'envio.instrPerfilEsquerdo'
  },
  {
    id: '45-esquerdo',
    img: '/img/angulos/45-esquerdo.webp',
    nameKey: 'envio.ang45Esquerdo',
    instrKey: 'envio.instr45Esquerdo'
  },
  {
    id: '45-direito',
    img: '/img/angulos/45-direito.webp',
    nameKey: 'envio.ang45Direito',
    instrKey: 'envio.instr45Direito'
  },
  {
    id: 'costas',
    img: '/img/angulos/costas.webp',
    nameKey: 'envio.angCostas',
    instrKey: 'envio.instrCostas'
  }
]

/** Orientações do passo 2, na ordem em que aparecem. */
export const diagRegrasFoto = [
  { icon: 'crop_portrait', key: 'envio.regra1' },
  { icon: 'wb_sunny', key: 'envio.regra2' },
  { icon: 'checkroom', key: 'envio.regra3' },
  { icon: 'contrast', key: 'envio.regra4' },
  { icon: 'wallpaper', key: 'envio.regra5' }
]

/** Passo 3 — até quantas referências o cliente pode mandar. */
export const MAX_REFERENCIAS = 6
