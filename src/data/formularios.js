/**
 * Formulários de serviço do Método VIC (/<slug>/<tipo>).
 *
 * O diagnóstico visagista tem roteiro próprio (src/data/diagnostico.js). Aqui
 * ficam os outros quatro: coloração e estilo, vestimenta, acessórios e
 * perfumes. Estilo e paleta já foram formulários separados; hoje as perguntas
 * deles fazem parte da coloração, e os objetos antigos ficam só para exibir
 * respostas antigas no painel. Para mudar uma pergunta, edite o texto aqui: cada uma traz os três
 * idiomas juntos, na ordem [pt-BR, en-US, es].
 *
 * Os `id` (de pergunta e de opção) vão para o banco junto com o texto, então
 * não troque o id de uma pergunta que já recebeu respostas. Para mudar o
 * sentido, crie outra.
 *
 * Tipos de pergunta:
 *   unica     uma opção (com `cor` ou `img`, a opção vira amostra)
 *   multipla  várias opções (`max` limita)
 *   cores     várias cores da PALETA (`max` limita)
 *   escala    1 a 5, com `rotulos` [ponta baixa, ponta alta]
 *   sim_nao   sim ou não
 *   curta     uma linha de texto
 *   texto     resposta aberta
 * Toda pergunta é obrigatória, a não ser com `opcional: true`.
 */

/** [pt-BR, en-US, es] → o texto no idioma. */
export function tr(texto, locale) {
  if (!Array.isArray(texto)) return String(texto || '')
  if (locale === 'en-US') return texto[1] || texto[0]
  if (locale === 'es') return texto[2] || texto[0]
  return texto[0]
}

/** Opções compactas: [id, pt, en, es, extra?] → { id, t, ...extra } */
const op = lista =>
  lista.map(([id, pt, en, es, extra]) => ({ id, t: [pt, en, es], ...extra }))

/** Amostras de cor usadas nas perguntas do tipo `cores`. */
export const PALETA = op([
  ['preto', 'Preto', 'Black', 'Negro', { cor: '#141414' }],
  ['branco', 'Branco', 'White', 'Blanco', { cor: '#f7f7f5' }],
  ['cinza', 'Cinza', 'Grey', 'Gris', { cor: '#8a8f96' }],
  ['marinho', 'Azul-marinho', 'Navy', 'Azul marino', { cor: '#1f2f4f' }],
  ['azul', 'Azul', 'Blue', 'Azul', { cor: '#2f6fb5' }],
  ['azul_claro', 'Azul-claro', 'Light blue', 'Celeste', { cor: '#9cc2e5' }],
  ['turquesa', 'Turquesa', 'Turquoise', 'Turquesa', { cor: '#2aa79b' }],
  ['verde', 'Verde', 'Green', 'Verde', { cor: '#2e7d4f' }],
  ['oliva', 'Verde-oliva', 'Olive', 'Verde oliva', { cor: '#6b6b3a' }],
  ['amarelo', 'Amarelo', 'Yellow', 'Amarillo', { cor: '#f0cf45' }],
  ['mostarda', 'Mostarda', 'Mustard', 'Mostaza', { cor: '#c49a22' }],
  ['laranja', 'Laranja', 'Orange', 'Naranja', { cor: '#e07a2e' }],
  ['terracota', 'Terracota', 'Terracotta', 'Terracota', { cor: '#b5562f' }],
  ['vermelho', 'Vermelho', 'Red', 'Rojo', { cor: '#c62828' }],
  ['vinho', 'Vinho', 'Burgundy', 'Burdeos', { cor: '#6e1f2f' }],
  ['rosa', 'Rosa', 'Pink', 'Rosa', { cor: '#e48aa6' }],
  ['lilas', 'Lilás', 'Lilac', 'Lila', { cor: '#b39ddb' }],
  ['roxo', 'Roxo', 'Purple', 'Morado', { cor: '#5b3a8a' }],
  ['bege', 'Bege', 'Beige', 'Beige', { cor: '#d8c3a5' }],
  ['marrom', 'Marrom', 'Brown', 'Marrón', { cor: '#6b4428' }]
])

const OCASIOES = op([
  ['trabalho', 'Trabalho', 'Work', 'Trabajo'],
  [
    'reunioes',
    'Reuniões importantes',
    'Important meetings',
    'Reuniones importantes'
  ],
  ['eventos', 'Eventos sociais', 'Social events', 'Eventos sociales'],
  ['encontros', 'Encontros', 'Dates', 'Citas'],
  ['fim_semana', 'Fim de semana', 'Weekends', 'Fin de semana'],
  ['viagens', 'Viagens', 'Travel', 'Viajes'],
  ['esporte', 'Academia e esporte', 'Gym and sports', 'Gimnasio y deporte']
])

/**
 * Formulários como foram escritos. `fotos` são pedidas depois das respostas
 * (chave `foto-<id>` no bucket).
 */
const brutos = [
  {
    id: 'coloracao',
    icon: 'palette',
    minutos: 6,
    nome: [
      'Análise de coloração e estilo',
      'Color and style analysis',
      'Análisis de colorimetría y estilo'
    ],
    resumo: [
      'Seus tons naturais de pele, olhos e cabelo para descobrir as cores que iluminam o seu rosto.',
      'Your natural skin, eye and hair tones, to find the colors that light up your face.',
      'Tus tonos naturales de piel, ojos y cabello para descubrir los colores que iluminan tu rostro.'
    ],
    etapas: [
      {
        titulo: [
          'Seus tons naturais',
          'Your natural tones',
          'Tus tonos naturales'
        ],
        perguntas: [
          {
            id: 'pele',
            tipo: 'unica',
            t: [
              'Qual tom mais se aproxima da sua pele?',
              'Which tone is closest to your skin?',
              '¿Qué tono se parece más a tu piel?'
            ],
            opcoes: op([
              [
                'muito_clara',
                'Muito clara',
                'Very fair',
                'Muy clara',
                { cor: '#f3d9c6' }
              ],
              ['clara', 'Clara', 'Fair', 'Clara', { cor: '#e6bfa0' }],
              ['media', 'Média', 'Medium', 'Media', { cor: '#c99470' }],
              ['morena', 'Morena', 'Tan', 'Morena', { cor: '#9c6a45' }],
              ['negra', 'Negra', 'Deep', 'Oscura', { cor: '#5e3b25' }]
            ])
          },
          {
            id: 'olhos',
            tipo: 'unica',
            t: [
              'E a cor dos seus olhos?',
              'And your eye color?',
              '¿Y el color de tus ojos?'
            ],
            opcoes: op([
              ['preto', 'Preto', 'Black', 'Negro', { cor: '#1b1410' }],
              [
                'castanho_escuro',
                'Castanho-escuro',
                'Dark brown',
                'Café oscuro',
                { cor: '#3f2a1c' }
              ],
              [
                'mel',
                'Castanho-claro ou mel',
                'Light brown or hazel',
                'Café claro o miel',
                { cor: '#8a5a2b' }
              ],
              ['verde', 'Verde', 'Green', 'Verde', { cor: '#5f7d4a' }],
              ['azul', 'Azul', 'Blue', 'Azul', { cor: '#5b84b1' }],
              ['cinza', 'Cinza', 'Grey', 'Gris', { cor: '#8b949b' }]
            ])
          },
          {
            id: 'cabelo',
            tipo: 'unica',
            t: [
              'Cor natural do cabelo (sem tintura)',
              'Natural hair color (no dye)',
              'Color natural del cabello (sin tinte)'
            ],
            opcoes: op([
              ['preto', 'Preto', 'Black', 'Negro', { cor: '#121212' }],
              [
                'castanho_escuro',
                'Castanho-escuro',
                'Dark brown',
                'Castaño oscuro',
                { cor: '#3b2a20' }
              ],
              [
                'castanho_claro',
                'Castanho-claro',
                'Light brown',
                'Castaño claro',
                { cor: '#7a5434' }
              ],
              ['loiro', 'Loiro', 'Blond', 'Rubio', { cor: '#c9a66b' }],
              ['ruivo', 'Ruivo', 'Red', 'Pelirrojo', { cor: '#a5482a' }],
              [
                'grisalho',
                'Grisalho ou branco',
                'Grey or white',
                'Canoso o blanco',
                { cor: '#b9b9b6' }
              ]
            ])
          },
          {
            id: 'sol',
            tipo: 'unica',
            t: [
              'Como sua pele reage ao sol?',
              'How does your skin react to the sun?',
              '¿Cómo reacciona tu piel al sol?'
            ],
            opcoes: op([
              [
                'queima',
                'Queimo fácil e quase não bronzeio',
                'I burn easily and barely tan',
                'Me quemo fácil y casi no me bronceo'
              ],
              [
                'queima_bronzeia',
                'Queimo e depois bronzeio',
                'I burn, then tan',
                'Me quemo y luego me bronceo'
              ],
              [
                'bronzeia',
                'Bronzeio com facilidade',
                'I tan easily',
                'Me bronceo con facilidad'
              ],
              [
                'nunca',
                'Quase nunca queimo',
                'I rarely burn',
                'Casi nunca me quemo'
              ]
            ])
          },
          {
            id: 'veias',
            tipo: 'unica',
            t: [
              'Olhe a parte de dentro do pulso, na luz do dia. As veias parecem…',
              'Look at the inside of your wrist in daylight. Your veins look…',
              'Mira la parte interna de tu muñeca con luz natural. Las venas parecen…'
            ],
            opcoes: op([
              [
                'azul',
                'Azuladas ou arroxeadas',
                'Bluish or purple',
                'Azuladas o moradas'
              ],
              ['verde', 'Esverdeadas', 'Greenish', 'Verdosas'],
              [
                'misto',
                'Difícil dizer, um pouco das duas',
                'Hard to tell, a bit of both',
                'Difícil de decir, un poco de ambas'
              ]
            ])
          },
          {
            id: 'metal',
            tipo: 'unica',
            t: [
              'Qual metal fica melhor em você?',
              'Which metal suits you best?',
              '¿Qué metal te queda mejor?'
            ],
            opcoes: op([
              ['prata', 'Prateado', 'Silver', 'Plateado'],
              ['dourado', 'Dourado', 'Gold', 'Dorado'],
              ['ambos', 'Os dois', 'Both', 'Ambos'],
              ['nao_sei', 'Não sei dizer', "I'm not sure", 'No sé']
            ])
          }
        ]
      },
      {
        titulo: [
          'Cores e estilo hoje',
          'Colors and style today',
          'Colores y estilo hoy'
        ],
        perguntas: [
          {
            id: 'elogios',
            tipo: 'cores',
            max: 5,
            t: [
              'Com quais cores você costuma ser elogiado?',
              'Which colors do you usually get compliments in?',
              '¿Con qué colores sueles recibir elogios?'
            ],
            ajuda: ['Escolha até 5.', 'Pick up to 5.', 'Elige hasta 5.']
          },
          {
            id: 'evita',
            tipo: 'cores',
            max: 5,
            opcional: true,
            t: [
              'Quais cores você evita ou sente que não combinam com você?',
              "Which colors do you avoid or feel don't suit you?",
              '¿Qué colores evitas o sientes que no te quedan?'
            ]
          },
          {
            id: 'estilo_hoje',
            tipo: 'texto',
            t: [
              'Como você descreveria seu jeito de se vestir hoje?',
              'How would you describe the way you dress today?',
              '¿Cómo describirías tu forma de vestir hoy?'
            ]
          },
          {
            id: 'objetivo',
            tipo: 'texto',
            t: [
              'O que você espera que as cores certas façam pela sua imagem?',
              'What do you hope the right colors will do for your image?',
              '¿Qué esperas que los colores correctos hagan por tu imagen?'
            ]
          }
        ]
      }
    ],
    fotos: [
      {
        id: 'foto-rosto',
        t: ['Rosto de frente', 'Face, front', 'Rostro de frente'],
        instr: [
          'Luz do dia, sem filtro e sem maquiagem. Rosto inteiro e cabelo aparecendo.',
          'Daylight, no filter, no makeup. Whole face and hair in frame.',
          'Luz del día, sin filtro ni maquillaje. Rostro completo y cabello visibles.'
        ]
      },
      {
        id: 'foto-olhos',
        t: ['Olhos de perto', 'Eyes, close-up', 'Ojos de cerca'],
        instr: [
          'Bem de perto, olhando para a janela, para a cor da íris aparecer.',
          'Close up, facing a window, so the iris color shows.',
          'Muy de cerca, mirando hacia la ventana, para que se vea el color del iris.'
        ]
      },
      {
        id: 'foto-pulso',
        t: [
          'Parte de dentro do pulso',
          'Inside of the wrist',
          'Parte interna de la muñeca'
        ],
        instr: [
          'Pulso virado para cima, na luz do dia, para ver a cor das veias.',
          'Wrist facing up, in daylight, to show the vein color.',
          'Muñeca hacia arriba, con luz del día, para ver el color de las venas.'
        ]
      }
    ]
  },

  {
    id: 'estilo',
    icon: 'style',
    minutos: 5,
    nome: ['Estilo', 'Style', 'Estilo'],
    resumo: [
      'O que você quer comunicar, onde você vive o seu dia e quanto quer mudar.',
      'What you want to convey, where you spend your days and how much you want to change.',
      'Lo que quieres comunicar, dónde pasas tu día y cuánto quieres cambiar.'
    ],
    etapas: [
      {
        titulo: [
          'O que você quer transmitir',
          'What you want to convey',
          'Lo que quieres transmitir'
        ],
        perguntas: [
          {
            id: 'palavras',
            tipo: 'multipla',
            max: 3,
            t: [
              'Escolha até 3 palavras que a sua imagem deve transmitir',
              'Pick up to 3 words your image should convey',
              'Elige hasta 3 palabras que tu imagen debe transmitir'
            ],
            opcoes: op([
              ['confianca', 'Confiança', 'Confidence', 'Confianza'],
              ['elegancia', 'Elegância', 'Elegance', 'Elegancia'],
              ['modernidade', 'Modernidade', 'Modernity', 'Modernidad'],
              ['autoridade', 'Autoridade', 'Authority', 'Autoridad'],
              ['criatividade', 'Criatividade', 'Creativity', 'Creatividad'],
              ['simplicidade', 'Simplicidade', 'Simplicity', 'Simplicidad'],
              ['ousadia', 'Ousadia', 'Boldness', 'Audacia'],
              [
                'sofisticacao',
                'Sofisticação',
                'Sophistication',
                'Sofisticación'
              ],
              ['proximidade', 'Proximidade', 'Approachability', 'Cercanía'],
              ['discricao', 'Discrição', 'Discretion', 'Discreción']
            ])
          },
          {
            id: 'estilos',
            tipo: 'multipla',
            max: 2,
            t: [
              'Com quais estilos você mais se identifica?',
              'Which styles do you identify with most?',
              '¿Con qué estilos te identificas más?'
            ],
            ajuda: ['Escolha até 2.', 'Pick up to 2.', 'Elige hasta 2.'],
            opcoes: [
              {
                id: 'natural',
                k: 'diag.st1',
                img: '/img/estilos/natural.webp'
              },
              {
                id: 'tradicional',
                k: 'diag.st2',
                img: '/img/estilos/tradicional.webp'
              },
              {
                id: 'elegante',
                k: 'diag.st3',
                img: '/img/estilos/elegante.webp'
              },
              {
                id: 'criativo',
                k: 'diag.st4',
                img: '/img/estilos/criativo.webp'
              },
              {
                id: 'romantico',
                k: 'diag.st5',
                img: '/img/estilos/romantico.webp'
              },
              { id: 'sexy', k: 'diag.st6', img: '/img/estilos/sexy.webp' },
              {
                id: 'dramatico',
                k: 'diag.st7',
                img: '/img/estilos/dramatico.webp'
              }
            ]
          },
          {
            id: 'referencias',
            tipo: 'texto',
            opcional: true,
            t: [
              'Quem você admira pelo estilo? Pessoas, marcas, personagens…',
              'Whose style do you admire? People, brands, characters…',
              '¿A quién admiras por su estilo? Personas, marcas, personajes…'
            ]
          }
        ]
      },
      {
        titulo: ['Sua rotina', 'Your routine', 'Tu rutina'],
        perguntas: [
          {
            id: 'ambiente',
            tipo: 'unica',
            t: [
              'Onde você passa a maior parte do seu dia?',
              'Where do you spend most of your day?',
              '¿Dónde pasas la mayor parte de tu día?'
            ],
            opcoes: op([
              [
                'corporativo',
                'Escritório ou ambiente corporativo',
                'Office or corporate setting',
                'Oficina o entorno corporativo'
              ],
              [
                'publico',
                'Atendendo o público',
                'Serving the public',
                'Atendiendo al público'
              ],
              ['casa', 'Home office', 'Working from home', 'Teletrabajo'],
              [
                'externo',
                'Na rua, em campo ou em obra',
                'Out in the field',
                'En la calle o en terreno'
              ],
              [
                'criativo',
                'Ambiente criativo e informal',
                'Creative, informal setting',
                'Entorno creativo e informal'
              ]
            ])
          },
          {
            id: 'ocasioes',
            tipo: 'multipla',
            t: [
              'Para quais ocasiões você mais precisa se vestir bem?',
              'Which occasions do you most need to dress well for?',
              '¿Para qué ocasiones más necesitas vestirte bien?'
            ],
            opcoes: OCASIOES
          },
          {
            id: 'conforto',
            tipo: 'escala',
            t: [
              'Conforto ou impacto?',
              'Comfort or impact?',
              '¿Comodidad o impacto?'
            ],
            rotulos: [
              [
                'Conforto acima de tudo',
                'Comfort above all',
                'Comodidad ante todo'
              ],
              ['Impacto acima de tudo', 'Impact above all', 'Impacto ante todo']
            ]
          },
          {
            id: 'mudanca',
            tipo: 'escala',
            t: [
              'Quanto você está disposto a mudar?',
              'How much are you willing to change?',
              '¿Cuánto estás dispuesto a cambiar?'
            ],
            rotulos: [
              ['Ajustes sutis', 'Subtle tweaks', 'Ajustes sutiles'],
              ['Mudança total', 'A total change', 'Cambio total']
            ]
          },
          {
            id: 'nunca',
            tipo: 'texto',
            opcional: true,
            t: [
              'Tem algo que você não usaria de jeito nenhum?',
              'Is there anything you would never wear?',
              '¿Hay algo que no usarías de ninguna manera?'
            ]
          }
        ]
      }
    ]
  },

  {
    id: 'paleta',
    icon: 'format_color_fill',
    minutos: 4,
    nome: ['Paleta de cores', 'Color palette', 'Paleta de colores'],
    resumo: [
      'As cores que você já usa, as que quer usar e como prefere combiná-las.',
      'The colors you already wear, the ones you want to wear, and how you like to combine them.',
      'Los colores que ya usas, los que quieres usar y cómo prefieres combinarlos.'
    ],
    etapas: [
      {
        titulo: ['Suas cores', 'Your colors', 'Tus colores'],
        perguntas: [
          {
            id: 'usa',
            tipo: 'cores',
            t: [
              'Quais cores mais aparecem no seu guarda-roupa hoje?',
              'Which colors show up most in your wardrobe today?',
              '¿Qué colores aparecen más en tu armario hoy?'
            ]
          },
          {
            id: 'quer',
            tipo: 'cores',
            max: 5,
            t: [
              'Quais cores você gostaria de usar mais?',
              'Which colors would you like to wear more?',
              '¿Qué colores te gustaría usar más?'
            ],
            ajuda: ['Escolha até 5.', 'Pick up to 5.', 'Elige hasta 5.']
          },
          {
            id: 'neutros',
            tipo: 'multipla',
            t: [
              'Quais neutros você usa como base?',
              'Which neutrals do you use as a base?',
              '¿Qué neutros usas como base?'
            ],
            opcoes: op([
              ['preto', 'Preto', 'Black', 'Negro', { cor: '#141414' }],
              ['branco', 'Branco', 'White', 'Blanco', { cor: '#f7f7f5' }],
              ['cinza', 'Cinza', 'Grey', 'Gris', { cor: '#8a8f96' }],
              [
                'marinho',
                'Azul-marinho',
                'Navy',
                'Azul marino',
                { cor: '#1f2f4f' }
              ],
              [
                'bege',
                'Bege ou areia',
                'Beige or sand',
                'Beige o arena',
                { cor: '#d8c3a5' }
              ],
              ['marrom', 'Marrom', 'Brown', 'Marrón', { cor: '#6b4428' }],
              [
                'oliva',
                'Verde-oliva',
                'Olive',
                'Verde oliva',
                { cor: '#6b6b3a' }
              ]
            ])
          }
        ]
      },
      {
        titulo: ['Como você combina', 'How you combine', 'Cómo combinas'],
        perguntas: [
          {
            id: 'contraste',
            tipo: 'unica',
            t: [
              'Você prefere combinações…',
              'You prefer combinations that are…',
              'Prefieres combinaciones…'
            ],
            opcoes: op([
              [
                'tom_sobre_tom',
                'Tom sobre tom, discretas',
                'Tone on tone, subtle',
                'Tono sobre tono, discretas'
              ],
              [
                'medio',
                'Com algum contraste',
                'Somewhat contrasting',
                'Con algo de contraste'
              ],
              ['alto', 'Bem contrastantes', 'High contrast', 'Muy contrastadas']
            ])
          },
          {
            id: 'estampas',
            tipo: 'unica',
            t: ['E as estampas?', 'What about prints?', '¿Y los estampados?'],
            opcoes: op([
              ['liso', 'Prefiro liso', 'I prefer plain', 'Prefiero liso'],
              [
                'discretas',
                'Estampas discretas',
                'Subtle prints',
                'Estampados discretos'
              ],
              [
                'marcantes',
                'Gosto de estampas marcantes',
                'I like bold prints',
                'Me gustan los estampados llamativos'
              ]
            ])
          },
          {
            id: 'obrigatoria',
            tipo: 'curta',
            opcional: true,
            t: [
              'Alguma cor obrigatória no trabalho (uniforme, cor da marca)?',
              'Any required color at work (uniform, brand color)?',
              '¿Algún color obligatorio en el trabajo (uniforme, color de marca)?'
            ]
          },
          {
            id: 'sentir',
            tipo: 'texto',
            t: [
              'Como você quer se sentir usando as cores certas?',
              'How do you want to feel wearing the right colors?',
              '¿Cómo quieres sentirte usando los colores correctos?'
            ]
          }
        ]
      }
    ],
    fotos: [
      {
        id: 'foto-rosto',
        t: ['Rosto de frente', 'Face, front', 'Rostro de frente'],
        instr: [
          'Luz do dia, sem filtro. Se puder, com uma camiseta branca.',
          'Daylight, no filter. A white T-shirt helps, if you can.',
          'Luz del día, sin filtro. Si puedes, con una camiseta blanca.'
        ]
      }
    ]
  },

  {
    id: 'vestimenta',
    icon: 'checkroom',
    minutos: 6,
    nome: ['Vestimenta completa', 'Complete wardrobe', 'Vestimenta completa'],
    resumo: [
      'Seu corpo, seu caimento preferido, as peças que você usa e o que falta no guarda-roupa.',
      'Your body, your preferred fit, the pieces you wear and what your wardrobe is missing.',
      'Tu cuerpo, el calce que prefieres, las prendas que usas y lo que le falta a tu armario.'
    ],
    etapas: [
      {
        titulo: ['Seu corpo', 'Your body', 'Tu cuerpo'],
        perguntas: [
          {
            id: 'medidas',
            tipo: 'curta',
            t: [
              'Sua altura e seu peso aproximados',
              'Your approximate height and weight',
              'Tu altura y peso aproximados'
            ],
            ajuda: [
              'Ex.: 1,78 m e 82 kg',
              'E.g. 5\'10" and 180 lb',
              'Ej.: 1,78 m y 82 kg'
            ]
          },
          {
            id: 'tamanhos',
            tipo: 'curta',
            t: [
              'Tamanhos que você costuma usar (camisa, calça, sapato)',
              'Sizes you usually wear (shirt, trousers, shoes)',
              'Tallas que sueles usar (camisa, pantalón, zapato)'
            ],
            ajuda: ['Ex.: M, 42, 41', 'E.g. M, 32, 9', 'Ej.: M, 42, 41']
          },
          {
            id: 'valorizar',
            tipo: 'multipla',
            t: [
              'O que você gostaria de valorizar?',
              'What would you like to highlight?',
              '¿Qué te gustaría resaltar?'
            ],
            opcoes: op([
              ['ombros', 'Ombros', 'Shoulders', 'Hombros'],
              ['bracos', 'Braços', 'Arms', 'Brazos'],
              ['peito', 'Peito', 'Chest', 'Pecho'],
              ['pernas', 'Pernas', 'Legs', 'Piernas'],
              ['altura', 'Altura', 'Height', 'Altura'],
              [
                'nada',
                'Nada em especial',
                'Nothing in particular',
                'Nada en especial'
              ]
            ])
          },
          {
            id: 'disfarcar',
            tipo: 'multipla',
            opcional: true,
            t: [
              'E o que prefere disfarçar?',
              'And what would you rather downplay?',
              '¿Y qué prefieres disimular?'
            ],
            opcoes: op([
              ['barriga', 'Barriga', 'Belly', 'Barriga'],
              ['quadril', 'Quadril', 'Hips', 'Cadera'],
              ['bracos_finos', 'Braços finos', 'Thin arms', 'Brazos delgados'],
              ['pernas_finas', 'Pernas finas', 'Thin legs', 'Piernas delgadas'],
              ['baixo', 'Baixa estatura', 'Short stature', 'Baja estatura'],
              ['alto', 'Altura demais', 'Very tall', 'Demasiada altura'],
              ['nada', 'Nada', 'Nothing', 'Nada']
            ])
          },
          {
            id: 'caimento',
            tipo: 'unica',
            t: [
              'Como você gosta do caimento das roupas?',
              'How do you like your clothes to fit?',
              '¿Cómo te gusta que te queden las prendas?'
            ],
            opcoes: op([
              ['justo', 'Mais justo', 'Slim', 'Más ajustado'],
              [
                'ajustado',
                'Ajustado, sem apertar',
                'Tailored, not tight',
                'Entallado, sin apretar'
              ],
              ['solto', 'Mais solto', 'Relaxed', 'Más holgado']
            ])
          }
        ]
      },
      {
        titulo: ['Seu guarda-roupa', 'Your wardrobe', 'Tu armario'],
        perguntas: [
          {
            id: 'pecas',
            tipo: 'multipla',
            t: [
              'Quais peças você mais usa?',
              'Which pieces do you wear most?',
              '¿Qué prendas usas más?'
            ],
            opcoes: op([
              ['camiseta', 'Camiseta', 'T-shirt', 'Camiseta'],
              ['camisa', 'Camisa social', 'Dress shirt', 'Camisa de vestir'],
              ['polo', 'Camisa polo', 'Polo shirt', 'Polo'],
              ['jeans', 'Jeans', 'Jeans', 'Jeans'],
              [
                'alfaiataria',
                'Calça de alfaiataria',
                'Tailored trousers',
                'Pantalón de vestir'
              ],
              ['bermuda', 'Bermuda', 'Shorts', 'Bermuda'],
              ['blazer', 'Blazer ou terno', 'Blazer or suit', 'Blazer o traje'],
              [
                'jaqueta',
                'Jaqueta ou moletom',
                'Jacket or hoodie',
                'Chaqueta o sudadera'
              ],
              ['tenis', 'Tênis', 'Sneakers', 'Zapatillas'],
              ['sapato', 'Sapato social', 'Dress shoes', 'Zapatos de vestir']
            ])
          },
          {
            id: 'ocasiao_dificil',
            tipo: 'texto',
            t: [
              'Em qual ocasião você fica sem saber o que vestir?',
              'Which occasion leaves you unsure what to wear?',
              '¿En qué ocasión no sabes qué ponerte?'
            ]
          },
          {
            id: 'investimento',
            tipo: 'unica',
            t: [
              'Quanto você pretende investir em roupas nos próximos meses?',
              'How much do you plan to spend on clothes in the coming months?',
              '¿Cuánto planeas invertir en ropa en los próximos meses?'
            ],
            opcoes: op([
              [
                'basico',
                'Pouco: só peças-chave',
                'A little: key pieces only',
                'Poco: solo prendas clave'
              ],
              [
                'moderado',
                'Moderado: renovar boa parte',
                'Moderate: refresh a good part',
                'Moderado: renovar buena parte'
              ],
              [
                'alto',
                'Alto: guarda-roupa novo',
                'High: a new wardrobe',
                'Alto: armario nuevo'
              ],
              [
                'nao_dizer',
                'Prefiro não dizer',
                "I'd rather not say",
                'Prefiero no decirlo'
              ]
            ])
          },
          {
            id: 'compras',
            tipo: 'unica',
            t: [
              'Onde você costuma comprar?',
              'Where do you usually shop?',
              '¿Dónde sueles comprar?'
            ],
            opcoes: op([
              ['loja', 'Em lojas físicas', 'In stores', 'En tiendas físicas'],
              ['online', 'Pela internet', 'Online', 'Por internet'],
              ['ambos', 'Dos dois jeitos', 'Both', 'De las dos formas'],
              [
                'outro',
                'Alguém compra por mim',
                'Someone shops for me',
                'Alguien compra por mí'
              ]
            ])
          }
        ]
      }
    ],
    fotos: [
      {
        id: 'foto-corpo-frente',
        t: [
          'Corpo inteiro, de frente',
          'Full body, front',
          'Cuerpo entero, de frente'
        ],
        instr: [
          'Da cabeça aos pés, roupa justa ou do dia a dia, braços soltos.',
          'Head to toe, fitted or everyday clothes, arms relaxed.',
          'De pies a cabeza, ropa ajustada o del día a día, brazos sueltos.'
        ]
      },
      {
        id: 'foto-corpo-lado',
        t: [
          'Corpo inteiro, de lado',
          'Full body, side',
          'Cuerpo entero, de lado'
        ],
        instr: [
          'De perfil, postura natural, da cabeça aos pés.',
          'In profile, natural posture, head to toe.',
          'De perfil, postura natural, de pies a cabeza.'
        ]
      }
    ]
  },

  {
    id: 'acessorios',
    icon: 'watch',
    minutos: 5,
    nome: ['Acessórios', 'Accessories', 'Accesorios'],
    resumo: [
      'Relógio, óculos, metais e o quanto você quer que os detalhes apareçam.',
      'Watch, glasses, metals and how much you want the details to stand out.',
      'Reloj, gafas, metales y cuánto quieres que destaquen los detalles.'
    ],
    etapas: [
      {
        titulo: ['O que você usa', 'What you wear', 'Lo que usas'],
        perguntas: [
          {
            id: 'usa',
            tipo: 'multipla',
            t: [
              'Quais acessórios você usa hoje?',
              'Which accessories do you wear today?',
              '¿Qué accesorios usas hoy?'
            ],
            opcoes: op([
              ['relogio', 'Relógio', 'Watch', 'Reloj'],
              [
                'oculos_grau',
                'Óculos de grau',
                'Prescription glasses',
                'Gafas graduadas'
              ],
              ['oculos_sol', 'Óculos de sol', 'Sunglasses', 'Gafas de sol'],
              ['anel', 'Anel ou aliança', 'Ring', 'Anillo o alianza'],
              [
                'corrente',
                'Corrente ou colar',
                'Chain or necklace',
                'Cadena o collar'
              ],
              ['pulseira', 'Pulseira', 'Bracelet', 'Pulsera'],
              ['bone', 'Boné ou chapéu', 'Cap or hat', 'Gorra o sombrero'],
              ['cinto', 'Cinto', 'Belt', 'Cinturón'],
              [
                'bolsa',
                'Mochila ou bolsa',
                'Backpack or bag',
                'Mochila o bolso'
              ],
              ['nenhum', 'Nenhum', 'None', 'Ninguno']
            ])
          },
          {
            id: 'metal',
            tipo: 'unica',
            t: ['Metal preferido', 'Preferred metal', 'Metal preferido'],
            opcoes: op([
              ['prata', 'Prateado', 'Silver', 'Plateado', { cor: '#c0c3c7' }],
              ['dourado', 'Dourado', 'Gold', 'Dorado', { cor: '#c9a646' }],
              [
                'preto',
                'Preto ou fosco',
                'Black or matte',
                'Negro o mate',
                { cor: '#2a2a2a' }
              ],
              ['misto', 'Misturo', 'I mix them', 'Los mezclo'],
              ['nenhum', 'Não uso metal', "I don't wear metal", 'No uso metal']
            ])
          },
          {
            id: 'relogio',
            tipo: 'unica',
            t: [
              'Seu relógio é mais…',
              'Your watch is more…',
              'Tu reloj es más…'
            ],
            opcoes: op([
              ['classico', 'Clássico', 'Classic', 'Clásico'],
              ['esportivo', 'Esportivo', 'Sporty', 'Deportivo'],
              ['smart', 'Smartwatch', 'Smartwatch', 'Reloj inteligente'],
              [
                'nenhum',
                'Não uso relógio',
                "I don't wear a watch",
                'No uso reloj'
              ]
            ])
          },
          {
            id: 'oculos',
            tipo: 'unica',
            t: ['E óculos?', 'And glasses?', '¿Y gafas?'],
            opcoes: op([
              [
                'sempre',
                'De grau, o tempo todo',
                'Prescription, all the time',
                'Graduadas, todo el tiempo'
              ],
              ['leitura', 'Só para ler', 'Only for reading', 'Solo para leer'],
              ['sol', 'Só de sol', 'Sunglasses only', 'Solo de sol'],
              ['nao', 'Não uso', "I don't wear glasses", 'No uso']
            ])
          },
          {
            id: 'punho',
            tipo: 'unica',
            t: ['Seu punho é…', 'Your wrist is…', 'Tu muñeca es…'],
            ajuda: [
              'Ajuda a acertar o tamanho da caixa do relógio.',
              'It helps get the watch case size right.',
              'Ayuda a acertar el tamaño de la caja del reloj.'
            ],
            opcoes: op([
              ['fino', 'Fino', 'Slim', 'Delgada'],
              ['medio', 'Médio', 'Medium', 'Media'],
              ['largo', 'Largo', 'Broad', 'Ancha'],
              ['nao_sei', 'Não sei dizer', "I'm not sure", 'No sé']
            ])
          }
        ]
      },
      {
        titulo: [
          'O que você procura',
          "What you're looking for",
          'Lo que buscas'
        ],
        perguntas: [
          {
            id: 'quer',
            tipo: 'multipla',
            t: [
              'Quais acessórios você quer começar a usar ou trocar?',
              'Which accessories do you want to start wearing or replace?',
              '¿Qué accesorios quieres empezar a usar o cambiar?'
            ],
            opcoes: op([
              ['relogio', 'Relógio', 'Watch', 'Reloj'],
              [
                'oculos_grau',
                'Óculos de grau',
                'Prescription glasses',
                'Gafas graduadas'
              ],
              ['oculos_sol', 'Óculos de sol', 'Sunglasses', 'Gafas de sol'],
              ['anel', 'Anel', 'Ring', 'Anillo'],
              ['corrente', 'Corrente', 'Chain', 'Cadena'],
              ['pulseira', 'Pulseira', 'Bracelet', 'Pulsera'],
              ['cinto', 'Cinto', 'Belt', 'Cinturón'],
              ['carteira', 'Carteira', 'Wallet', 'Billetera'],
              ['bone', 'Boné ou chapéu', 'Cap or hat', 'Gorra o sombrero'],
              [
                'mochila',
                'Mochila ou bolsa',
                'Backpack or bag',
                'Mochila o bolso'
              ]
            ])
          },
          {
            id: 'estilo_geral',
            tipo: 'multipla',
            max: 2,
            t: [
              'Qual estilo de acessório tem mais a ver com você?',
              'Which accessory style suits you best?',
              '¿Qué estilo de accesorio va más contigo?'
            ],
            ajuda: ['Escolha até 2.', 'Pick up to 2.', 'Elige hasta 2.'],
            opcoes: op([
              ['classico', 'Clássico', 'Classic', 'Clásico'],
              ['casual', 'Casual', 'Casual', 'Casual'],
              ['esportivo', 'Esportivo', 'Sporty', 'Deportivo'],
              ['minimalista', 'Minimalista', 'Minimalist', 'Minimalista'],
              ['ousado', 'Ousado', 'Bold', 'Atrevido'],
              ['vintage', 'Vintage', 'Vintage', 'Vintage']
            ])
          },
          {
            id: 'relogio_estilo',
            tipo: 'multipla',
            max: 3,
            opcional: true,
            t: [
              'Se for um relógio, de qual tipo?',
              'If it is a watch, which kind?',
              'Si es un reloj, ¿de qué tipo?'
            ],
            ajuda: ['Escolha até 3.', 'Pick up to 3.', 'Elige hasta 3.'],
            opcoes: op([
              [
                'classico',
                'Social, clássico',
                'Dress, classic',
                'De vestir, clásico'
              ],
              ['minimalista', 'Minimalista', 'Minimalist', 'Minimalista'],
              ['esportivo', 'Esportivo', 'Sporty', 'Deportivo'],
              ['mergulho', 'Mergulhador', 'Diver', 'Buceo'],
              ['cronografo', 'Cronógrafo', 'Chronograph', 'Cronógrafo'],
              [
                'aviador',
                'Aviador ou militar',
                'Pilot or field',
                'Aviador o militar'
              ],
              ['vintage', 'Vintage, retrô', 'Vintage, retro', 'Vintage, retro'],
              ['smart', 'Smartwatch', 'Smartwatch', 'Reloj inteligente']
            ])
          },
          {
            id: 'pulseira',
            tipo: 'multipla',
            opcional: true,
            t: [
              'Pulseira de relógio que você prefere',
              'Preferred watch strap',
              'Correa de reloj que prefieres'
            ],
            opcoes: op([
              ['couro', 'Couro', 'Leather', 'Cuero'],
              ['aco', 'Aço', 'Steel', 'Acero'],
              ['borracha', 'Borracha', 'Rubber', 'Caucho'],
              ['tecido', 'Tecido ou nylon', 'Fabric or nylon', 'Tela o nailon']
            ])
          },
          {
            id: 'investimento',
            tipo: 'unica',
            t: [
              'Quanto você pensa em investir em cada peça?',
              'How much are you thinking of spending per piece?',
              '¿Cuánto piensas invertir en cada pieza?'
            ],
            opcoes: op([
              ['acessivel', 'Acessível', 'Affordable', 'Accesible'],
              ['intermediario', 'Intermediário', 'Mid-range', 'Intermedio'],
              ['premium', 'Premium', 'Premium', 'Premium'],
              ['luxo', 'Luxo', 'Luxury', 'Lujo'],
              [
                'indiferente',
                'Sem preferência',
                'No preference',
                'Sin preferencia'
              ]
            ])
          }
        ]
      },
      {
        titulo: ['Presença', 'Presence', 'Presencia'],
        perguntas: [
          {
            id: 'presenca',
            tipo: 'escala',
            t: [
              'Acessórios discretos ou marcantes?',
              'Subtle or statement accessories?',
              '¿Accesorios discretos o llamativos?'
            ],
            rotulos: [
              ['Quase invisíveis', 'Barely there', 'Casi invisibles'],
              ['Marcantes', 'Statement', 'Llamativos']
            ]
          },
          {
            id: 'ocasioes',
            tipo: 'multipla',
            t: [
              'Em quais ocasiões você quer caprichar nos detalhes?',
              'For which occasions do you want to get the details right?',
              '¿En qué ocasiones quieres cuidar los detalles?'
            ],
            opcoes: OCASIOES
          },
          {
            id: 'duvida',
            tipo: 'texto',
            opcional: true,
            t: [
              'Algum acessório que você quer começar a usar, ou tem dúvida se combina?',
              "Any accessory you'd like to start wearing, or aren't sure suits you?",
              '¿Algún accesorio que quieras empezar a usar o no sabes si te queda?'
            ]
          }
        ]
      }
    ]
  },

  {
    id: 'perfumes',
    icon: 'spa',
    minutos: 3,
    nome: ['Perfumes', 'Fragrances', 'Perfumes'],
    resumo: [
      'Os aromas que te atraem, quando você usa e a presença que quer deixar.',
      'The scents you like, when you wear them and the presence you want to leave.',
      'Los aromas que te atraen, cuándo los usas y la presencia que quieres dejar.'
    ],
    etapas: [
      {
        titulo: ['Seu gosto', 'Your taste', 'Tu gusto'],
        perguntas: [
          {
            id: 'frequencia',
            tipo: 'unica',
            t: [
              'Com que frequência você usa perfume?',
              'How often do you wear fragrance?',
              '¿Con qué frecuencia usas perfume?'
            ],
            opcoes: op([
              ['diario', 'Todo dia', 'Every day', 'Todos los días'],
              [
                'especial',
                'Em ocasiões especiais',
                'On special occasions',
                'En ocasiones especiales'
              ],
              ['raro', 'Raramente', 'Rarely', 'Rara vez'],
              [
                'nunca',
                'Ainda não uso',
                "I don't wear any yet",
                'Todavía no uso'
              ]
            ])
          },
          {
            id: 'atuais',
            tipo: 'texto',
            opcional: true,
            t: [
              'Quais perfumes você usa ou já usou e gostou?',
              'Which fragrances do you wear, or have worn and liked?',
              '¿Qué perfumes usas o has usado y te gustaron?'
            ]
          },
          {
            id: 'familias',
            tipo: 'multipla',
            max: 3,
            t: [
              'Quais aromas te atraem?',
              'Which scents are you drawn to?',
              '¿Qué aromas te atraen?'
            ],
            ajuda: ['Escolha até 3.', 'Pick up to 3.', 'Elige hasta 3.'],
            opcoes: op([
              [
                'citrico',
                'Cítrico e fresco',
                'Citrus and fresh',
                'Cítrico y fresco'
              ],
              ['amadeirado', 'Amadeirado', 'Woody', 'Amaderado'],
              [
                'aromatico',
                'Aromático, de ervas',
                'Aromatic, herbal',
                'Aromático, de hierbas'
              ],
              ['especiado', 'Especiado', 'Spicy', 'Especiado'],
              ['doce', 'Doce, baunilha', 'Sweet, vanilla', 'Dulce, vainilla'],
              ['aquatico', 'Aquático', 'Aquatic', 'Acuático'],
              [
                'couro',
                'Couro e tabaco',
                'Leather and tobacco',
                'Cuero y tabaco'
              ],
              ['floral', 'Floral', 'Floral', 'Floral'],
              ['nao_sei', 'Não sei dizer', "I'm not sure", 'No sé']
            ])
          },
          {
            id: 'odeia',
            tipo: 'curta',
            opcional: true,
            t: [
              'Algum cheiro que você não suporta?',
              "Any scent you can't stand?",
              '¿Algún olor que no soportes?'
            ]
          }
        ]
      },
      {
        titulo: ['Quando e quanto', 'When and how much', 'Cuándo y cuánto'],
        perguntas: [
          {
            id: 'intensidade',
            tipo: 'escala',
            t: [
              'Que presença o perfume deve ter?',
              'How much presence should the fragrance have?',
              '¿Qué presencia debe tener el perfume?'
            ],
            rotulos: [
              [
                'Suave, perto da pele',
                'Soft, close to the skin',
                'Suave, cerca de la piel'
              ],
              [
                'Marcante, deixa rastro',
                'Bold, leaves a trail',
                'Intenso, deja estela'
              ]
            ]
          },
          {
            id: 'momentos',
            tipo: 'multipla',
            t: [
              'Para quais momentos você quer um perfume?',
              'Which moments do you want a fragrance for?',
              '¿Para qué momentos quieres un perfume?'
            ],
            opcoes: op([
              ['dia_a_dia', 'Dia a dia', 'Everyday', 'Día a día'],
              ['trabalho', 'Trabalho', 'Work', 'Trabajo'],
              [
                'noite',
                'Noite e eventos',
                'Evenings and events',
                'Noche y eventos'
              ],
              ['encontros', 'Encontros', 'Dates', 'Citas'],
              [
                'esporte',
                'Academia e esporte',
                'Gym and sports',
                'Gimnasio y deporte'
              ]
            ])
          },
          {
            id: 'clima',
            tipo: 'unica',
            t: [
              'Como é o clima onde você vive?',
              'What is the climate where you live?',
              '¿Cómo es el clima donde vives?'
            ],
            opcoes: op([
              [
                'quente',
                'Quente quase o ano todo',
                'Warm most of the year',
                'Cálido casi todo el año'
              ],
              ['frio', 'Mais frio', 'Mostly cold', 'Más bien frío'],
              ['varia', 'Varia bastante', 'It varies a lot', 'Varía bastante']
            ])
          },
          {
            id: 'sensibilidade',
            tipo: 'sim_nao',
            t: [
              'Você tem alergia ou sensibilidade a fragrâncias?',
              'Are you allergic or sensitive to fragrances?',
              '¿Tienes alergia o sensibilidad a las fragancias?'
            ]
          },
          {
            id: 'investimento',
            tipo: 'unica',
            t: ['Faixa de investimento', 'Budget range', 'Rango de inversión'],
            opcoes: op([
              ['acessivel', 'Acessível', 'Affordable', 'Accesible'],
              ['intermediario', 'Intermediário', 'Mid-range', 'Intermedio'],
              [
                'premium',
                'Importado de grife',
                'Designer brands',
                'Importado de marca'
              ],
              ['nicho', 'De nicho, autoral', 'Niche', 'De nicho, de autor'],
              [
                'indiferente',
                'Sem preferência',
                'No preference',
                'Sin preferencia'
              ]
            ])
          }
        ]
      }
    ]
  }
]

const [coloracaoAntiga, estilo, paleta, vestimenta, acessorios, perfumes] =
  brutos

/** Pergunta `id` de um formulário bruto. */
const pq = (form, id) => {
  const p = form.etapas.flatMap(e => e.perguntas).find(x => x.id === id)
  if (!p) throw new Error(`pergunta ${form.id}.${id} não existe`)
  return p
}

/**
 * Coloração e estilo: um formulário só, com as perguntas que antes estavam em
 * coloração, estilo e paleta. Os ids não se repetem entre os três.
 */
const coloracao = {
  ...coloracaoAntiga,
  minutos: 12,
  resumo: [
    'Seus tons naturais, as cores que você usa e quer usar, seu estilo e sua rotina.',
    'Your natural tones, the colors you wear and want to wear, your style and your routine.',
    'Tus tonos naturales, los colores que usas y quieres usar, tu estilo y tu rutina.'
  ],
  etapas: [
    coloracaoAntiga.etapas[0],
    {
      titulo: ['Suas cores', 'Your colors', 'Tus colores'],
      perguntas: [
        pq(coloracaoAntiga, 'elogios'),
        pq(coloracaoAntiga, 'evita'),
        pq(paleta, 'quer'),
        pq(paleta, 'neutros')
      ]
    },
    {
      titulo: ['Como você combina', 'How you combine', 'Cómo combinas'],
      perguntas: [
        pq(paleta, 'contraste'),
        pq(paleta, 'estampas'),
        pq(paleta, 'obrigatoria')
      ]
    },
    {
      titulo: ['Seu estilo', 'Your style', 'Tu estilo'],
      perguntas: [
        pq(estilo, 'palavras'),
        pq(estilo, 'estilos'),
        pq(coloracaoAntiga, 'estilo_hoje'),
        pq(estilo, 'referencias')
      ]
    },
    {
      titulo: ['Rotina e objetivo', 'Routine and goal', 'Rutina y objetivo'],
      perguntas: [
        pq(estilo, 'ambiente'),
        pq(estilo, 'ocasioes'),
        pq(estilo, 'conforto'),
        pq(estilo, 'mudanca'),
        pq(estilo, 'nunca'),
        pq(coloracaoAntiga, 'objetivo')
      ]
    }
  ]
}

/** Os formulários de serviço, na ordem em que aparecem no painel e na página. */
export const formularios = [coloracao, vestimenta, acessorios, perfumes]

/** O diagnóstico visagista também entra nos planos e na página. */
export const visagismo = {
  id: 'visagismo',
  icon: 'face_retouching_natural',
  minutos: 10,
  nome: [
    'Diagnóstico visagista',
    'Visagism diagnosis',
    'Diagnóstico visagista'
  ],
  resumo: [
    'Escuta ativa, perfil comportamental, estilo desejado e fotos do rosto.',
    'Active listening, behavioural profile, desired style and face photos.',
    'Escucha activa, perfil conductual, estilo deseado y fotos del rostro.'
  ]
}

/** Todos os formulários que um plano pode incluir, na ordem da página. */
export const todosFormularios = [visagismo, ...formularios]

/** Inclui estilo e paleta, para mostrar respostas enviadas antes da união. */
export const formularioPorId = Object.fromEntries(
  [...todosFormularios, estilo, paleta].map(f => [f.id, f])
)

/**
 * Formulários de um plano ou pedido, na versão atual: estilo e paleta (de
 * antes da união) viram coloração, sem repetir.
 */
export function formulariosAtuais(ids) {
  const vistos = new Set()
  const lista = []
  for (const id of ids || []) {
    const atual = id === 'estilo' || id === 'paleta' ? 'coloracao' : id
    if (vistos.has(atual) || !formularioPorId[atual]) continue
    vistos.add(atual)
    lista.push(formularioPorId[atual])
  }
  return lista
}

/** Todas as perguntas de um formulário, achatadas. */
export function perguntasDe(form) {
  return (form?.etapas || []).flatMap(e => e.perguntas)
}
