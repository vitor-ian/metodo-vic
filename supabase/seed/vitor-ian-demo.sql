-- =============================================================================
-- Método VIC · conteúdo de teste da página /vitor-ian
--
-- Rode no SQL Editor do Supabase DEPOIS da migration
-- 20261208120000_catalogo_clientes.sql. Pode rodar de novo: apaga o teste
-- anterior antes de inserir.
--
-- O que entra:
--   * Página: 3 pares de antes e depois (ilustrações de exemplo em
--     /img/demo, para trocar por fotos reais), 4 depoimentos, 5 perguntas
--     frequentes, anos de profissão, clientes atendidos e a frase final.
--   * 3 clientes de teste com respostas (coloração, acessórios, perfumes),
--     1 pedido pago e 2 avaliações, para a página de Clientes e as
--     indicações do catálogo terem o que mostrar.
--
-- Tudo de teste usa ids que começam com `de00` e `origem.demo = true`.
-- Para tirar: supabase/seed/vitor-ian-demo-limpar.sql
-- =============================================================================

do $$
declare
  v_id uuid;
  v_plano uuid;
  v_plano_nome text;
  v_plano_valor integer;
  v_plano_forms text[];
begin
  select id into v_id from public.perfis where slug = 'vitor-ian';
  if v_id is null then
    raise exception 'Perfil com slug vitor-ian não encontrado.';
  end if;

  -- Limpa o teste anterior.
  delete from public.avaliacoes where id::text like 'de00%';
  delete from public.diagnosticos where id::text like 'de00%';
  delete from public.pedidos where id::text like 'de00%';

  -- --------------------------------------------------------------- página
  update public.perfis set pagina = pagina || jsonb_build_object(
    'anos', 8,
    'atendidos', 1200,
    'fecho', 'Sua imagem pode trabalhar a seu favor. Vamos começar?',
    'antes_depois', jsonb_build_array(
      jsonb_build_object(
        'antes', '/img/demo/exemplo-1-antes.svg',
        'depois', '/img/demo/exemplo-1-depois.svg',
        'legenda', 'Exemplo · degradê com volume no topo e barba desenhada para rosto oval'
      ),
      jsonb_build_object(
        'antes', '/img/demo/exemplo-2-antes.svg',
        'depois', '/img/demo/exemplo-2-depois.svg',
        'legenda', 'Exemplo · ângulos suavizados e barba curta para rosto quadrado'
      ),
      jsonb_build_object(
        'antes', '/img/demo/exemplo-3-antes.svg',
        'depois', '/img/demo/exemplo-3-depois.svg',
        'legenda', 'Exemplo · altura no topo para alongar o rosto redondo'
      )
    ),
    'depoimentos', jsonb_build_array(
      jsonb_build_object(
        'nome', 'Rafael M.',
        'detalhe', 'Advogado · cliente desde 2023',
        'texto', 'Pela primeira vez saí da barbearia sabendo exatamente o que pedir da próxima vez. O diagnóstico mudou como eu me apresento nas audiências.'
      ),
      jsonb_build_object(
        'nome', 'Diego S.',
        'detalhe', 'Empreendedor',
        'texto', 'Achei que era só um corte. Saí com corte, barba, paleta de cores e três relógios que combinam comigo. Vale cada centavo.'
      ),
      jsonb_build_object(
        'nome', 'Lucas A.',
        'detalhe', 'Designer',
        'texto', 'O Vitor escuta antes de cortar. As perguntas do formulário já me fizeram pensar em coisas que eu nunca tinha reparado.'
      ),
      jsonb_build_object(
        'nome', 'Henrique T.',
        'detalhe', 'Médico',
        'texto', 'Rotina corrida, pouco tempo para cuidar do visual. Hoje tenho um corte que fica bom mesmo depois de três semanas.'
      )
    ),
    'faq', jsonb_build_array(
      jsonb_build_object(
        'p', 'Preciso ir até a barbearia para o diagnóstico?',
        'r', 'Não. Você responde os formulários e manda as fotos pelo celular. O atendimento presencial vem depois, com tudo analisado.'
      ),
      jsonb_build_object(
        'p', 'Quanto tempo leva?',
        'r', 'Os formulários levam de 10 a 15 minutos. Em até 2 dias úteis depois do envio, eu entro em contato pelo WhatsApp.'
      ),
      jsonb_build_object(
        'p', 'As indicações de relógio e perfume são patrocinadas?',
        'r', 'Não. Elas saem das suas respostas: estilo, metal que combina com você, presença e quanto você quer investir.'
      ),
      jsonb_build_object(
        'p', 'Posso parcelar?',
        'r', 'Sim, no cartão, em até o número de parcelas mostrado em cada plano. No Pix, à vista.'
      ),
      jsonb_build_object(
        'p', 'E se eu não gostar?',
        'r', 'Antes de qualquer mudança conversamos sobre o plano. Nada é feito sem você concordar.'
      )
    )
  )
  where id = v_id;

  -- ----------------------------------------------------- clientes de teste
  select id, nome, preco_centavos, formularios
    into v_plano, v_plano_nome, v_plano_valor, v_plano_forms
  from public.planos
  where barbeiro_id = v_id and ativo
  order by preco_centavos desc
  limit 1;

  if v_plano is not null then
    insert into public.pedidos (
      id, token, barbeiro_id, plano_id, plano_nome, valor_centavos, formularios,
      nome, whatsapp, email, metodo, parcelas, cartao_final, cartao_bandeira,
      status, simulado, origem, criado_em
    ) values (
      'de000000-0000-4000-8000-000000000101', gen_random_uuid(), v_id, v_plano,
      v_plano_nome, v_plano_valor, v_plano_forms,
      'Rafael Mendes (teste)', '(11) 98888-1001', 'rafael.teste@example.com',
      'cartao', 3, '4242', 'visa', 'pago', true, '{"demo": true}',
      now() - interval '6 days'
    );
  end if;

  insert into public.diagnosticos (
    id, barbeiro_id, tipo, nome, whatsapp, idioma, status, dados, origem,
    pedido_id, criado_em
  ) values
  -- Rafael: clássico, dourado, punho fino, discreto, intermediário
  (
    'de000000-0000-4000-8000-000000000201', v_id, 'acessorios',
    'Rafael Mendes (teste)', '(11) 98888-1001', 'pt-BR', 'em_contato',
    '[
      {"id":"usa","pergunta":"Quais acessórios você usa hoje?","valor":["relogio","cinto"],"resposta":"Relógio, Cinto"},
      {"id":"metal","pergunta":"Metal preferido","valor":"dourado","resposta":"Dourado"},
      {"id":"relogio","pergunta":"Seu relógio é mais…","valor":"classico","resposta":"Clássico"},
      {"id":"oculos","pergunta":"E óculos?","valor":"sempre","resposta":"De grau, o tempo todo"},
      {"id":"punho","pergunta":"Seu punho é…","valor":"fino","resposta":"Fino"},
      {"id":"quer","pergunta":"Quais acessórios você quer começar a usar ou trocar?","valor":["relogio","oculos_grau","carteira"],"resposta":"Relógio, Óculos de grau, Carteira"},
      {"id":"estilo_geral","pergunta":"Qual estilo de acessório tem mais a ver com você?","valor":["classico","minimalista"],"resposta":"Clássico, Minimalista"},
      {"id":"relogio_estilo","pergunta":"Se for um relógio, de qual tipo?","valor":["classico","minimalista"],"resposta":"Social, clássico, Minimalista"},
      {"id":"pulseira","pergunta":"Pulseira de relógio que você prefere","valor":["couro"],"resposta":"Couro"},
      {"id":"investimento","pergunta":"Quanto você pensa em investir em cada peça?","valor":"intermediario","resposta":"Intermediário"},
      {"id":"presenca","pergunta":"Acessórios discretos ou marcantes?","valor":2,"resposta":"2 de 5"},
      {"id":"ocasioes","pergunta":"Em quais ocasiões você quer caprichar nos detalhes?","valor":["trabalho","reunioes","eventos"],"resposta":"Trabalho, Reuniões importantes, Eventos sociais"}
    ]'::jsonb,
    '{"demo": true}',
    case when v_plano is not null then 'de000000-0000-4000-8000-000000000101'::uuid end,
    now() - interval '6 days'
  ),
  (
    'de000000-0000-4000-8000-000000000202', v_id, 'perfumes',
    'Rafael Mendes (teste)', '(11) 98888-1001', 'pt-BR', 'novo',
    '[
      {"id":"frequencia","pergunta":"Com que frequência você usa perfume?","valor":"diario","resposta":"Todo dia"},
      {"id":"atuais","pergunta":"Quais perfumes você usa ou já usou e gostou?","valor":"Kaiak, Malbec","resposta":"Kaiak, Malbec"},
      {"id":"familias","pergunta":"Quais aromas te atraem?","valor":["amadeirado","citrico"],"resposta":"Amadeirado, Cítrico e fresco"},
      {"id":"odeia","pergunta":"Algum cheiro que você não suporta?","valor":"muito doce","resposta":"muito doce"},
      {"id":"intensidade","pergunta":"Que presença o perfume deve ter?","valor":2,"resposta":"2 de 5"},
      {"id":"momentos","pergunta":"Para quais momentos você quer um perfume?","valor":["trabalho","dia_a_dia"],"resposta":"Trabalho, Dia a dia"},
      {"id":"clima","pergunta":"Como é o clima onde você vive?","valor":"quente","resposta":"Quente quase o ano todo"},
      {"id":"sensibilidade","pergunta":"Você tem alergia ou sensibilidade a fragrâncias?","valor":false,"resposta":"Não"},
      {"id":"investimento","pergunta":"Faixa de investimento","valor":"premium","resposta":"Importado de grife"}
    ]'::jsonb,
    '{"demo": true}',
    case when v_plano is not null then 'de000000-0000-4000-8000-000000000101'::uuid end,
    now() - interval '6 days'
  ),
  (
    'de000000-0000-4000-8000-000000000203', v_id, 'coloracao',
    'Rafael Mendes (teste)', '(11) 98888-1001', 'pt-BR', 'novo',
    '[
      {"id":"pele","pergunta":"Qual tom mais se aproxima da sua pele?","valor":"media","resposta":"Média"},
      {"id":"olhos","pergunta":"E a cor dos seus olhos?","valor":"castanho_escuro","resposta":"Castanho-escuro"},
      {"id":"cabelo","pergunta":"Cor natural do cabelo (sem tintura)","valor":"castanho_escuro","resposta":"Castanho-escuro"},
      {"id":"metal","pergunta":"Qual metal fica melhor em você?","valor":"dourado","resposta":"Dourado"},
      {"id":"palavras","pergunta":"Escolha até 3 palavras que a sua imagem deve transmitir","valor":["confianca","elegancia","autoridade"],"resposta":"Confiança, Elegância, Autoridade"},
      {"id":"estilos","pergunta":"Com quais estilos você mais se identifica?","valor":["elegante","tradicional"],"resposta":"Elegante, Tradicional"},
      {"id":"ambiente","pergunta":"Onde você passa a maior parte do seu dia?","valor":"corporativo","resposta":"Escritório ou ambiente corporativo"}
    ]'::jsonb,
    '{"demo": true}',
    case when v_plano is not null then 'de000000-0000-4000-8000-000000000101'::uuid end,
    now() - interval '5 days'
  ),
  -- Diego: esportivo, preto, punho largo, marcante, acessível
  (
    'de000000-0000-4000-8000-000000000204', v_id, 'acessorios',
    'Diego Souza (teste)', '(21) 97777-2002', 'pt-BR', 'agendado',
    '[
      {"id":"usa","pergunta":"Quais acessórios você usa hoje?","valor":["relogio","bone","corrente"],"resposta":"Relógio, Boné ou chapéu, Corrente ou colar"},
      {"id":"metal","pergunta":"Metal preferido","valor":"preto","resposta":"Preto ou fosco"},
      {"id":"relogio","pergunta":"Seu relógio é mais…","valor":"esportivo","resposta":"Esportivo"},
      {"id":"oculos","pergunta":"E óculos?","valor":"sol","resposta":"Só de sol"},
      {"id":"punho","pergunta":"Seu punho é…","valor":"largo","resposta":"Largo"},
      {"id":"quer","pergunta":"Quais acessórios você quer começar a usar ou trocar?","valor":["relogio","oculos_sol","corrente"],"resposta":"Relógio, Óculos de sol, Corrente"},
      {"id":"estilo_geral","pergunta":"Qual estilo de acessório tem mais a ver com você?","valor":["esportivo","ousado"],"resposta":"Esportivo, Ousado"},
      {"id":"relogio_estilo","pergunta":"Se for um relógio, de qual tipo?","valor":["esportivo","mergulho"],"resposta":"Esportivo, Mergulhador"},
      {"id":"pulseira","pergunta":"Pulseira de relógio que você prefere","valor":["borracha"],"resposta":"Borracha"},
      {"id":"investimento","pergunta":"Quanto você pensa em investir em cada peça?","valor":"acessivel","resposta":"Acessível"},
      {"id":"presenca","pergunta":"Acessórios discretos ou marcantes?","valor":5,"resposta":"5 de 5"},
      {"id":"ocasioes","pergunta":"Em quais ocasiões você quer caprichar nos detalhes?","valor":["esporte","fim_semana","eventos"],"resposta":"Academia e esporte, Fim de semana, Eventos sociais"}
    ]'::jsonb,
    '{"demo": true}', null, now() - interval '3 days'
  ),
  -- Lucas: só perfumes, doce e intenso, noite
  (
    'de000000-0000-4000-8000-000000000205', v_id, 'perfumes',
    'Lucas Almeida (teste)', '(31) 96666-3003', 'pt-BR', 'concluido',
    '[
      {"id":"frequencia","pergunta":"Com que frequência você usa perfume?","valor":"especial","resposta":"Em ocasiões especiais"},
      {"id":"familias","pergunta":"Quais aromas te atraem?","valor":["doce","especiado"],"resposta":"Doce, baunilha, Especiado"},
      {"id":"intensidade","pergunta":"Que presença o perfume deve ter?","valor":5,"resposta":"5 de 5"},
      {"id":"momentos","pergunta":"Para quais momentos você quer um perfume?","valor":["noite","encontros"],"resposta":"Noite e eventos, Encontros"},
      {"id":"clima","pergunta":"Como é o clima onde você vive?","valor":"frio","resposta":"Mais frio"},
      {"id":"sensibilidade","pergunta":"Você tem alergia ou sensibilidade a fragrâncias?","valor":false,"resposta":"Não"},
      {"id":"investimento","pergunta":"Faixa de investimento","valor":"intermediario","resposta":"Intermediário"}
    ]'::jsonb,
    '{"demo": true}', null, now() - interval '12 days'
  );

  insert into public.avaliacoes (id, barbeiro_id, diagnostico_id, nome, nota, nps, comentario, idioma, criado_em)
  values
  (
    'de000000-0000-4000-8000-000000000301', v_id,
    'de000000-0000-4000-8000-000000000201', 'Rafael Mendes (teste)', 5, 10,
    'Atendimento impecável. As indicações de relógio foram certeiras. (avaliação de teste)',
    'pt-BR', now() - interval '2 days'
  ),
  (
    'de000000-0000-4000-8000-000000000302', v_id,
    'de000000-0000-4000-8000-000000000205', 'Lucas Almeida (teste)', 4, 9,
    'Gostei muito das sugestões de perfume para a noite. (avaliação de teste)',
    'pt-BR', now() - interval '8 days'
  );
end
$$;
