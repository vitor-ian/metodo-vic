-- =============================================================================
-- Método VIC · catálogo, indicações, formulário unificado, página e barbeiros
--
-- Roda depois de 20261207120000_servicos_vitrine.sql.
--
-- 1. Coloração, estilo e paleta viram um formulário só (`coloracao`). Planos,
--    perfis e pedidos que tinham `estilo` ou `paleta` passam a ter `coloracao`.
--    Respostas antigas desses tipos continuam no banco e no painel.
-- 2. Catálogo (relógios, acessórios e perfumes), mantido pelo admin. A partir
--    das respostas do cliente o painel indica 3 modelos de cada; o barbeiro
--    pode trocar. As indicações ficam em `diagnosticos.indicacoes`.
-- 3. Página do barbeiro com mais opções: cor livre (hex), fonte, tema,
--    botões, antes e depois, depoimentos, perguntas frequentes.
-- 4. Admin pode recusar um cadastro (e excluir um cadastro nunca aprovado).
-- =============================================================================

-- -----------------------------------------------------------------------------
-- 1. Formulário unificado
-- -----------------------------------------------------------------------------
create or replace function privado.tipos_ficha()
returns text[]
language sql immutable set search_path = ''
as $$
  select array['coloracao', 'vestimenta', 'acessorios', 'perfumes']
$$;

/** Troca estilo/paleta por coloracao, sem repetir e mantendo a ordem. */
create or replace function privado.unir_formularios(p text[])
returns text[]
language sql immutable set search_path = ''
as $$
  select coalesce(array_agg(t order by o), '{}') from (
    select t, min(o) as o from (
      select case when x in ('estilo', 'paleta') then 'coloracao' else x end as t, o
      from unnest(p) with ordinality as u(x, o)
    ) a group by t
  ) b
$$;

update public.planos set formularios = privado.unir_formularios(formularios)
where formularios && array['estilo', 'paleta'];

update public.perfis set formularios = privado.unir_formularios(formularios)
where formularios && array['estilo', 'paleta'];

update public.pedidos set formularios = privado.unir_formularios(formularios)
where formularios && array['estilo', 'paleta'];

/** Planos sugeridos para contas novas, já com o formulário unificado. */
create or replace function privado.criar_planos_padrao(p_barbeiro uuid)
returns void
language sql security definer set search_path = ''
as $$
  insert into public.planos (barbeiro_id, nome, descricao, preco_centavos, parcelas, itens, formularios, destaque, ordem)
  values
    (
      p_barbeiro,
      'Visagismo Essencial',
      'O diagnóstico visagista completo para descobrir o corte e a barba que comunicam quem você é.',
      19700, 3,
      array[
        'Escuta ativa e perfil comportamental',
        'Análise do formato do rosto pelas fotos',
        'Indicação de corte e barba',
        'Atendimento de até 1h30'
      ],
      array['visagismo'],
      false, 0
    ),
    (
      p_barbeiro,
      'Imagem Completa',
      'Visagismo, coloração pessoal e estilo: a sua imagem pensada por inteiro.',
      49700, 6,
      array[
        'Tudo do Visagismo Essencial',
        'Análise de coloração pessoal',
        'Descoberta do seu estilo',
        'Paleta de cores para o dia a dia',
        'Guia digital com as recomendações'
      ],
      array['visagismo', 'coloracao'],
      true, 1
    ),
    (
      p_barbeiro,
      'Consultoria Total',
      'Do corte ao perfume: rosto, cores, guarda-roupa, acessórios e fragrância.',
      99700, 10,
      array[
        'Tudo da Imagem Completa',
        'Vestimenta completa e combinações',
        'Três relógios e acessórios indicados para você',
        'Três perfumes indicados para você',
        'Acompanhamento por 30 dias no WhatsApp'
      ],
      array['visagismo', 'coloracao', 'vestimenta', 'acessorios', 'perfumes'],
      false, 2
    )
$$;

-- -----------------------------------------------------------------------------
-- 2. Catálogo
-- -----------------------------------------------------------------------------
create table public.catalogo (
  id uuid primary key default gen_random_uuid(),
  categoria text not null check (categoria in ('relogio', 'acessorio', 'perfume')),
  -- Acessórios: oculos_grau, oculos_sol, anel, corrente, pulseira, cinto,
  -- carteira, bone, mochila. Vazio nas outras categorias.
  tipo text not null default '' check (char_length(tipo) <= 30),
  marca text not null default '' check (char_length(marca) <= 60),
  nome text not null check (char_length(btrim(nome)) between 2 and 120),
  descricao text not null default '' check (char_length(descricao) <= 400),
  faixa text not null default 'intermediario'
    check (faixa in ('acessivel', 'intermediario', 'premium', 'luxo', 'nicho')),
  -- Atributos que cruzam com as respostas (vocabulário em
  -- src/data/catalogo.js): estilo, metal, pulseira, família olfativa...
  tags text[] not null default '{}' check (
    cardinality(tags) <= 30 and char_length(array_to_string(tags, '')) <= 600
  ),
  -- Caminho no bucket `catalogo` ou URL https.
  imagem text not null default '' check (char_length(imagem) <= 400),
  link text not null default '' check (link = '' or (link ~ '^https://' and char_length(link) <= 400)),
  ativo boolean not null default true,
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);

create index catalogo_categoria_idx on public.catalogo (categoria, ativo);

create trigger catalogo_atualizado_em before update on public.catalogo
  for each row execute function privado.tocar_atualizado_em();

alter table public.catalogo enable row level security;

create policy "catalogo: visagista ativo lê" on public.catalogo
  for select to authenticated
  using ((select privado.usuario_ativo()) or (select privado.eh_admin()));

create policy "catalogo: admin gerencia" on public.catalogo
  for all to authenticated
  using ((select privado.eh_admin()))
  with check ((select privado.eh_admin()));

revoke all on public.catalogo from anon, authenticated, public;
grant select, insert, update, delete on public.catalogo to authenticated;

-- Fotos do catálogo: públicas, só o admin envia.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('catalogo', 'catalogo', true, 3145728, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do nothing;

create policy "catalogo: admin gerencia as fotos" on storage.objects
  for all to authenticated
  using (bucket_id = 'catalogo' and (select privado.eh_admin()))
  with check (bucket_id = 'catalogo' and (select privado.eh_admin()));

-- -----------------------------------------------------------------------------
-- Indicações: os 3 de cada categoria escolhidos para o cliente
--   { "relogio": [{ id, nome, marca, faixa, imagem }], "acessorio": [...],
--     "perfume": [...], "nota": "", "editado": true }
-- Guarda uma cópia do item: apagar do catálogo não apaga a indicação.
-- -----------------------------------------------------------------------------
alter table public.diagnosticos
  add column indicacoes jsonb not null default '{}'
    check (jsonb_typeof(indicacoes) = 'object' and octet_length(indicacoes::text) <= 12000);

grant update (indicacoes) on public.diagnosticos to authenticated;

-- Catálogo inicial: o admin edita, desativa ou completa com fotos e links.
insert into public.catalogo (categoria, tipo, marca, nome, descricao, faixa, tags) values
  ('relogio', '', 'Casio', 'Vintage A168', 'O digital retrô de aço: leve, barato e com cara de clássico.', 'acessivel', array['vintage', 'casual', 'prata', 'aco', 'caixa_pequena', 'discreto', 'dia_a_dia']),
  ('relogio', '', 'Casio', 'Vintage A168WG dourado', 'A versão dourada do digital retrô, para quem gosta de um detalhe a mais.', 'acessivel', array['vintage', 'casual', 'dourado', 'aco', 'caixa_pequena', 'marcante', 'dia_a_dia', 'eventos']),
  ('relogio', '', 'Casio', 'G-Shock DW-5600', 'Indestrutível, digital e direto ao ponto.', 'acessivel', array['esportivo', 'preto', 'borracha', 'caixa_media', 'marcante', 'esporte', 'dia_a_dia']),
  ('relogio', '', 'Casio', 'G-Shock GA-2100', 'Octogonal, fino para um G-Shock e muito versátil.', 'acessivel', array['esportivo', 'minimalista', 'preto', 'borracha', 'caixa_grande', 'marcante', 'esporte', 'dia_a_dia']),
  ('relogio', '', 'Casio', 'MTP-1302', 'Analógico social de entrada, mostrador limpo.', 'acessivel', array['classico', 'prata', 'aco', 'caixa_media', 'discreto', 'trabalho']),
  ('relogio', '', 'Casio', 'Edifice EFR-526', 'Cronógrafo de aço com presença, ótimo custo.', 'acessivel', array['cronografo', 'esportivo', 'prata', 'aco', 'caixa_grande', 'marcante', 'trabalho', 'eventos']),
  ('relogio', '', 'Orient', 'Bambino', 'Automático social de vidro abaulado. Um clássico de entrada.', 'intermediario', array['classico', 'vintage', 'prata', 'couro', 'caixa_media', 'discreto', 'trabalho', 'eventos']),
  ('relogio', '', 'Orient', 'Kamasu', 'Mergulhador automático com cristal de safira.', 'intermediario', array['mergulho', 'esportivo', 'prata', 'aco', 'caixa_media', 'marcante', 'dia_a_dia', 'esporte']),
  ('relogio', '', 'Orient', 'Mako II', 'O mergulhador automático que virou referência no preço.', 'intermediario', array['mergulho', 'esportivo', 'prata', 'aco', 'caixa_grande', 'marcante', 'dia_a_dia']),
  ('relogio', '', 'Seiko', '5 Sports SRPD', 'Automático robusto, com muitas cores de mostrador.', 'intermediario', array['esportivo', 'mergulho', 'casual', 'prata', 'aco', 'caixa_grande', 'marcante', 'dia_a_dia']),
  ('relogio', '', 'Seiko', 'Presage Cocktail Time', 'Mostrador texturizado que brilha na luz. Social com personalidade.', 'premium', array['classico', 'prata', 'couro', 'caixa_media', 'marcante', 'eventos', 'trabalho']),
  ('relogio', '', 'Seiko', 'Presage Style60s', 'Linhas dos anos 60, dourado sem exagero.', 'premium', array['vintage', 'classico', 'dourado', 'couro', 'caixa_media', 'marcante', 'eventos']),
  ('relogio', '', 'Seiko', 'Prospex Alpinist', 'Relógio de campo com mostrador verde icônico.', 'premium', array['casual', 'vintage', 'prata', 'couro', 'caixa_media', 'marcante', 'dia_a_dia', 'viagens']),
  ('relogio', '', 'Citizen', 'Tsuyosa', 'Pulseira integrada e mostradores coloridos.', 'intermediario', array['casual', 'esportivo', 'minimalista', 'prata', 'aco', 'caixa_media', 'marcante', 'dia_a_dia']),
  ('relogio', '', 'Citizen', 'Promaster Diver Eco-Drive', 'Mergulhador solar: não precisa trocar bateria.', 'intermediario', array['mergulho', 'esportivo', 'prata', 'borracha', 'caixa_grande', 'marcante', 'esporte', 'viagens']),
  ('relogio', '', 'Citizen', 'Chandler Eco-Drive', 'Militar de campo com pulseira de lona.', 'intermediario', array['casual', 'aviador', 'preto', 'tecido', 'caixa_grande', 'discreto', 'dia_a_dia', 'viagens']),
  ('relogio', '', 'Technos', 'Classic Steel', 'Social dourado brasileiro, para quem quer presença.', 'acessivel', array['classico', 'dourado', 'aco', 'caixa_media', 'marcante', 'trabalho', 'eventos']),
  ('relogio', '', 'Technos', 'Skymaster', 'Aviador cronógrafo grande e escuro.', 'intermediario', array['aviador', 'cronografo', 'preto', 'aco', 'caixa_grande', 'marcante', 'dia_a_dia']),
  ('relogio', '', 'Mondaine', 'Clássico 76', 'Mostrador limpo e pulseira de couro. Discreto no dia a dia.', 'acessivel', array['classico', 'minimalista', 'prata', 'couro', 'caixa_media', 'discreto', 'trabalho']),
  ('relogio', '', 'Timex', 'Weekender', 'Leve, troca de pulseira fácil e luz Indiglo.', 'acessivel', array['casual', 'minimalista', 'prata', 'tecido', 'caixa_media', 'discreto', 'dia_a_dia']),
  ('relogio', '', 'Timex', 'Marlin Hand-Wound', 'Reedição de corda manual, caixa pequena e elegante.', 'intermediario', array['vintage', 'classico', 'prata', 'couro', 'caixa_pequena', 'discreto', 'eventos']),
  ('relogio', '', 'Timex', 'Q Reissue', 'Visual dos anos 70 com bisel colorido.', 'intermediario', array['vintage', 'esportivo', 'prata', 'aco', 'caixa_media', 'marcante', 'dia_a_dia']),
  ('relogio', '', 'Daniel Wellington', 'Classic Sheffield', 'Minimalista com caixa rosé e couro.', 'intermediario', array['minimalista', 'classico', 'rose', 'couro', 'caixa_media', 'discreto', 'trabalho', 'eventos']),
  ('relogio', '', 'Daniel Wellington', 'Iconic Link', 'Pulseira de elos e mostrador sem números.', 'intermediario', array['minimalista', 'classico', 'dourado', 'aco', 'caixa_media', 'marcante', 'eventos']),
  ('relogio', '', 'Fossil', 'Neutra Chronograph', 'Cronógrafo com cara vintage e couro.', 'intermediario', array['cronografo', 'casual', 'preto', 'couro', 'caixa_grande', 'marcante', 'dia_a_dia']),
  ('relogio', '', 'Fossil', 'Grant', 'Algarismos romanos e caixa dourada.', 'intermediario', array['classico', 'vintage', 'dourado', 'couro', 'caixa_grande', 'marcante', 'eventos']),
  ('relogio', '', 'Tissot', 'PRX Quartz', 'Pulseira integrada anos 70. Combina com terno e com camiseta.', 'premium', array['minimalista', 'esportivo', 'prata', 'aco', 'caixa_media', 'marcante', 'trabalho', 'eventos']),
  ('relogio', '', 'Tissot', 'Le Locle Powermatic 80', 'Automático social suíço, 80 horas de reserva.', 'premium', array['classico', 'prata', 'couro', 'caixa_media', 'discreto', 'trabalho', 'eventos']),
  ('relogio', '', 'Tissot', 'Seastar 1000', 'Mergulhador suíço com bisel cerâmico.', 'premium', array['mergulho', 'esportivo', 'prata', 'aco', 'caixa_grande', 'marcante', 'esporte', 'viagens']),
  ('relogio', '', 'Hamilton', 'Khaki Field Mechanical', 'Militar de corda manual, honesto e versátil.', 'premium', array['casual', 'aviador', 'vintage', 'prata', 'tecido', 'caixa_media', 'discreto', 'dia_a_dia', 'viagens']),
  ('relogio', '', 'Hamilton', 'Jazzmaster', 'Social suíço, mostrador limpo.', 'premium', array['classico', 'prata', 'aco', 'caixa_media', 'discreto', 'trabalho', 'eventos']),
  ('relogio', '', 'Bulova', 'Lunar Pilot', 'O cronógrafo que foi à Lua, com caixa grande.', 'premium', array['cronografo', 'vintage', 'aviador', 'prata', 'couro', 'caixa_grande', 'marcante', 'eventos']),
  ('relogio', '', 'Longines', 'Conquest', 'Esportivo elegante, pronto para o escritório.', 'premium', array['esportivo', 'classico', 'prata', 'aco', 'caixa_grande', 'marcante', 'trabalho']),
  ('relogio', '', 'Longines', 'Master Collection', 'Alta relojoaria clássica, para ocasiões importantes.', 'luxo', array['classico', 'prata', 'couro', 'caixa_media', 'discreto', 'eventos', 'trabalho']),
  ('relogio', '', 'TAG Heuer', 'Carrera Chronograph', 'Cronógrafo de corrida, ícone suíço.', 'luxo', array['cronografo', 'esportivo', 'prata', 'aco', 'caixa_grande', 'marcante', 'eventos']),
  ('relogio', '', 'Omega', 'Seamaster Diver 300M', 'O mergulhador de luxo mais reconhecível.', 'luxo', array['mergulho', 'esportivo', 'prata', 'aco', 'caixa_grande', 'marcante', 'eventos', 'esporte']),
  ('relogio', '', 'Rolex', 'Oyster Perpetual', 'A porta de entrada da Rolex: simples e definitivo.', 'luxo', array['classico', 'minimalista', 'prata', 'aco', 'caixa_media', 'marcante', 'eventos', 'trabalho']),
  ('relogio', '', 'Apple', 'Watch Series', 'Notificações, treinos e pagamento no pulso.', 'premium', array['smart', 'esportivo', 'prata', 'borracha', 'caixa_media', 'discreto', 'esporte', 'dia_a_dia']),
  ('relogio', '', 'Samsung', 'Galaxy Watch', 'Smartwatch redondo para Android.', 'intermediario', array['smart', 'esportivo', 'preto', 'borracha', 'caixa_media', 'discreto', 'esporte', 'dia_a_dia']),
  ('relogio', '', 'Garmin', 'Forerunner 265', 'Para quem corre e treina sério.', 'intermediario', array['smart', 'esportivo', 'preto', 'borracha', 'caixa_media', 'discreto', 'esporte']),
  ('relogio', '', 'Garmin', 'Fenix', 'Robusto, bateria longa, para aventura.', 'premium', array['smart', 'esportivo', 'preto', 'borracha', 'caixa_grande', 'marcante', 'esporte', 'viagens']),
  ('relogio', '', 'Swatch', 'Big Bold', 'Leve, colorido e descontraído.', 'acessivel', array['casual', 'esportivo', 'preto', 'borracha', 'caixa_grande', 'marcante', 'dia_a_dia']),
  ('relogio', '', 'Victorinox', 'I.N.O.X.', 'Feito para aguentar tudo, com cara suíça.', 'premium', array['esportivo', 'casual', 'prata', 'borracha', 'caixa_grande', 'marcante', 'esporte', 'viagens']),
  ('acessorio', 'oculos_grau', 'Ray-Ban', 'Clubmaster Optics RX5154', 'Sobrancelha marcada em acetato com aro metálico.', 'intermediario', array['classico', 'vintage', 'dourado', 'marcante', 'trabalho', 'eventos']),
  ('acessorio', 'oculos_grau', 'Ray-Ban', 'RX5228', 'Retangular em acetato preto, seguro para quase todo rosto.', 'intermediario', array['classico', 'minimalista', 'sem_metal', 'discreto', 'trabalho', 'dia_a_dia']),
  ('acessorio', 'oculos_grau', 'Ray-Ban', 'Round Metal Optics RX3447V', 'Redondo de metal fino, visual intelectual.', 'intermediario', array['vintage', 'ousado', 'dourado', 'marcante', 'eventos']),
  ('acessorio', 'oculos_grau', 'Oakley', 'Pitchman', 'Leve e resistente, para quem não para.', 'intermediario', array['esportivo', 'casual', 'preto', 'discreto', 'dia_a_dia']),
  ('acessorio', 'oculos_grau', 'Chilli Beans', 'Armação retangular em acetato', 'Opção nacional, muitas cores de acetato.', 'acessivel', array['casual', 'minimalista', 'sem_metal', 'discreto', 'dia_a_dia']),
  ('acessorio', 'oculos_grau', 'Persol', 'PO3007V', 'Acetato italiano, presença elegante.', 'premium', array['classico', 'vintage', 'sem_metal', 'marcante', 'trabalho', 'eventos']),
  ('acessorio', 'oculos_grau', 'Lindberg', 'Air Titanium Rim', 'Titânio sem parafuso, quase invisível no rosto.', 'luxo', array['minimalista', 'prata', 'discreto', 'trabalho']),
  ('acessorio', 'oculos_grau', 'Tom Ford', 'FT5178', 'Acetato grosso com o T metálico na haste.', 'premium', array['classico', 'ousado', 'sem_metal', 'marcante', 'eventos', 'trabalho']),
  ('acessorio', 'oculos_sol', 'Ray-Ban', 'Wayfarer', 'O óculos de sol mais versátil que existe.', 'intermediario', array['classico', 'casual', 'sem_metal', 'marcante', 'dia_a_dia', 'viagens']),
  ('acessorio', 'oculos_sol', 'Ray-Ban', 'Aviator Classic', 'Gota metálica, ícone dos anos 70.', 'intermediario', array['classico', 'vintage', 'dourado', 'marcante', 'dia_a_dia', 'viagens']),
  ('acessorio', 'oculos_sol', 'Ray-Ban', 'Clubmaster', 'Sobrancelha marcada, cara de cinema.', 'intermediario', array['vintage', 'classico', 'dourado', 'marcante', 'dia_a_dia', 'eventos']),
  ('acessorio', 'oculos_sol', 'Oakley', 'Holbrook', 'Esportivo com linha de lifestyle.', 'intermediario', array['esportivo', 'casual', 'preto', 'marcante', 'esporte', 'viagens']),
  ('acessorio', 'oculos_sol', 'Persol', '714 Folding', 'Dobrável, clássico de cinema italiano.', 'premium', array['vintage', 'classico', 'sem_metal', 'marcante', 'viagens', 'eventos']),
  ('acessorio', 'oculos_sol', 'Chilli Beans', 'Aviador metal', 'Aviador nacional, acessível.', 'acessivel', array['casual', 'vintage', 'dourado', 'marcante', 'dia_a_dia']),
  ('acessorio', 'oculos_sol', 'Prada', 'Linea Rossa', 'Esportivo de grife, linhas tecnológicas.', 'premium', array['esportivo', 'ousado', 'preto', 'marcante', 'esporte', 'viagens']),
  ('acessorio', 'anel', '', 'Anel liso em aço escovado', 'Faixa simples, para começar a usar anel.', 'acessivel', array['minimalista', 'casual', 'prata', 'discreto', 'dia_a_dia']),
  ('acessorio', 'anel', '', 'Anel chevalier em prata 925', 'O anel de sinete clássico, pode ser gravado.', 'intermediario', array['classico', 'vintage', 'prata', 'marcante', 'eventos']),
  ('acessorio', 'anel', '', 'Anel chevalier dourado', 'Sinete dourado, presença forte.', 'intermediario', array['classico', 'ousado', 'dourado', 'marcante', 'eventos']),
  ('acessorio', 'anel', '', 'Anel em tungstênio preto', 'Escuro e resistente a riscos.', 'acessivel', array['minimalista', 'ousado', 'preto', 'discreto', 'dia_a_dia']),
  ('acessorio', 'corrente', '', 'Corrente grumet fina em prata 925', 'Fina o bastante para aparecer só na gola.', 'intermediario', array['casual', 'minimalista', 'prata', 'discreto', 'dia_a_dia']),
  ('acessorio', 'corrente', '', 'Corrente cartier em aço dourado', 'Elos alternados, para quem quer ser notado.', 'acessivel', array['ousado', 'casual', 'dourado', 'marcante', 'eventos']),
  ('acessorio', 'corrente', '', 'Cordão de couro com pingente', 'Despojado, combina com camiseta e linho.', 'acessivel', array['casual', 'vintage', 'sem_metal', 'discreto', 'dia_a_dia', 'viagens']),
  ('acessorio', 'corrente', '', 'Corrente veneziana em prata', 'Elos lisos e brilho contido.', 'acessivel', array['minimalista', 'classico', 'prata', 'discreto', 'trabalho']),
  ('acessorio', 'pulseira', '', 'Pulseira de couro trançado', 'Combina com relógio de couro.', 'acessivel', array['casual', 'vintage', 'sem_metal', 'discreto', 'dia_a_dia']),
  ('acessorio', 'pulseira', '', 'Pulseira de contas de pedra natural', 'Ônix, olho de tigre ou lava.', 'acessivel', array['casual', 'ousado', 'sem_metal', 'marcante', 'dia_a_dia', 'viagens']),
  ('acessorio', 'pulseira', '', 'Pulseira grumet em aço', 'Elos largos de aço.', 'acessivel', array['ousado', 'casual', 'prata', 'marcante', 'eventos']),
  ('acessorio', 'pulseira', '', 'Bracelete rígido em aço escovado', 'Linha limpa, combina com relógio de aço.', 'acessivel', array['minimalista', 'prata', 'discreto', 'trabalho', 'dia_a_dia']),
  ('acessorio', 'pulseira', '', 'Pulseira de couro com fecho dourado', 'Couro liso com acabamento dourado.', 'intermediario', array['classico', 'dourado', 'discreto', 'trabalho', 'eventos']),
  ('acessorio', 'cinto', '', 'Cinto social de couro com fivela prateada', 'Preto ou marrom, fivela pequena.', 'intermediario', array['classico', 'minimalista', 'prata', 'discreto', 'trabalho', 'eventos']),
  ('acessorio', 'cinto', '', 'Cinto de couro com fivela dourada', 'Para combinar com relógio dourado.', 'intermediario', array['classico', 'dourado', 'marcante', 'eventos']),
  ('acessorio', 'cinto', '', 'Cinto de lona com fivela de metal', 'Para jeans e bermuda.', 'acessivel', array['casual', 'esportivo', 'sem_metal', 'discreto', 'dia_a_dia', 'viagens']),
  ('acessorio', 'cinto', '', 'Cinto reversível preto e marrom', 'Dois em um, prático para viagem.', 'acessivel', array['classico', 'minimalista', 'prata', 'discreto', 'trabalho']),
  ('acessorio', 'carteira', '', 'Carteira slim de couro', 'Fina, cabe no bolso da frente.', 'acessivel', array['minimalista', 'classico', 'sem_metal', 'discreto', 'trabalho', 'dia_a_dia']),
  ('acessorio', 'carteira', '', 'Porta-cartões de couro', 'Só o essencial.', 'acessivel', array['minimalista', 'sem_metal', 'discreto', 'dia_a_dia']),
  ('acessorio', 'carteira', 'Bellroy', 'Hide & Seek', 'Couro australiano, compartimento escondido.', 'intermediario', array['casual', 'minimalista', 'sem_metal', 'discreto', 'dia_a_dia', 'viagens']),
  ('acessorio', 'bone', 'New Era', '9FORTY liso', 'Aba curva, sem logo grande.', 'acessivel', array['casual', 'esportivo', 'sem_metal', 'discreto', 'dia_a_dia', 'esporte']),
  ('acessorio', 'bone', '', 'Boné de lã com aba curva', 'Boné com cara de inverno.', 'acessivel', array['casual', 'classico', 'sem_metal', 'discreto', 'dia_a_dia', 'viagens']),
  ('acessorio', 'bone', '', 'Chapéu fedora de feltro', 'Para quem quer assinatura no visual.', 'intermediario', array['classico', 'ousado', 'sem_metal', 'marcante', 'eventos']),
  ('acessorio', 'bone', '', 'Chapéu panamá', 'Palha fina, verão e viagem.', 'intermediario', array['classico', 'vintage', 'sem_metal', 'marcante', 'viagens', 'eventos']),
  ('acessorio', 'mochila', '', 'Mochila de couro minimalista', 'Cabe notebook, passa por reunião.', 'intermediario', array['minimalista', 'classico', 'sem_metal', 'discreto', 'trabalho']),
  ('acessorio', 'mochila', 'Herschel', 'Little America', 'Mochila de lona com cara retrô.', 'intermediario', array['casual', 'vintage', 'sem_metal', 'discreto', 'dia_a_dia', 'viagens']),
  ('acessorio', 'mochila', '', 'Bolsa carteiro de couro', 'Transversal, alternativa à pasta.', 'intermediario', array['classico', 'vintage', 'sem_metal', 'marcante', 'trabalho']),
  ('perfume', '', 'Natura', 'Kaiak Clássico', 'Fresco e aquático, para o calor.', 'acessivel', array['aquatico', 'aromatico', 'leve', 'dia_a_dia', 'esporte', 'clima_quente']),
  ('perfume', '', 'Natura', 'Essencial Masculino', 'Amadeirado com especiarias, elegante.', 'acessivel', array['amadeirado', 'especiado', 'moderada', 'trabalho', 'noite', 'clima_todos']),
  ('perfume', '', 'Natura', 'Homem Essence', 'Amadeirado limpo, fácil de usar.', 'acessivel', array['amadeirado', 'aromatico', 'moderada', 'trabalho', 'dia_a_dia', 'clima_todos']),
  ('perfume', '', 'O Boticário', 'Malbec', 'Amadeirado com acorde de vinho, marcante.', 'acessivel', array['amadeirado', 'doce', 'intensa', 'noite', 'encontros', 'clima_frio']),
  ('perfume', '', 'O Boticário', 'Quasar', 'Fresco, leve, para o dia todo.', 'acessivel', array['aquatico', 'citrico', 'leve', 'dia_a_dia', 'esporte', 'clima_quente']),
  ('perfume', '', 'O Boticário', 'Zaad', 'Aromático intenso, deixa rastro.', 'intermediario', array['aromatico', 'especiado', 'intensa', 'noite', 'encontros', 'clima_todos']),
  ('perfume', '', 'O Boticário', 'Arbo', 'Amadeirado verde e natural.', 'acessivel', array['amadeirado', 'aromatico', 'moderada', 'dia_a_dia', 'trabalho', 'clima_todos']),
  ('perfume', '', 'Eudora', 'Club 6 Voyage', 'Aromático adocicado e moderno.', 'acessivel', array['aromatico', 'doce', 'moderada', 'dia_a_dia', 'encontros', 'clima_todos']),
  ('perfume', '', 'Dior', 'Sauvage EDT', 'Fresco e apimentado, um dos mais usados do mundo.', 'premium', array['aromatico', 'especiado', 'intensa', 'dia_a_dia', 'noite', 'clima_todos']),
  ('perfume', '', 'Chanel', 'Bleu de Chanel EDP', 'Cítrico amadeirado, elegante em qualquer ocasião.', 'premium', array['amadeirado', 'citrico', 'moderada', 'trabalho', 'noite', 'clima_todos']),
  ('perfume', '', 'Giorgio Armani', 'Acqua di Giò', 'O aquático clássico, limpo e fresco.', 'premium', array['aquatico', 'citrico', 'leve', 'dia_a_dia', 'esporte', 'clima_quente']),
  ('perfume', '', 'Paco Rabanne', '1 Million', 'Doce e especiado, para a noite.', 'intermediario', array['doce', 'especiado', 'intensa', 'noite', 'encontros', 'clima_frio']),
  ('perfume', '', 'Paco Rabanne', 'Invictus', 'Fresco adocicado, esportivo e marcante.', 'premium', array['aquatico', 'doce', 'intensa', 'esporte', 'noite', 'clima_quente']),
  ('perfume', '', 'Jean Paul Gaultier', 'Le Male', 'Lavanda e baunilha, sedutor.', 'premium', array['doce', 'aromatico', 'intensa', 'noite', 'encontros', 'clima_frio']),
  ('perfume', '', 'Azzaro', 'Chrome', 'Cítrico limpo, ótimo para trabalho.', 'intermediario', array['citrico', 'aquatico', 'leve', 'dia_a_dia', 'trabalho', 'clima_quente']),
  ('perfume', '', 'Azzaro', 'The Most Wanted', 'Caramelo e especiarias, noturno.', 'premium', array['doce', 'especiado', 'intensa', 'noite', 'encontros', 'clima_frio']),
  ('perfume', '', 'Carolina Herrera', '212 VIP Men', 'Festivo, adocicado e especiado.', 'premium', array['doce', 'especiado', 'intensa', 'noite', 'encontros', 'clima_todos']),
  ('perfume', '', 'Carolina Herrera', 'Bad Boy', 'Pimenta e cacau, intenso.', 'premium', array['especiado', 'amadeirado', 'intensa', 'noite', 'clima_frio']),
  ('perfume', '', 'Hugo Boss', 'Boss Bottled', 'Maçã, canela e madeira. Seguro e elegante.', 'premium', array['amadeirado', 'aromatico', 'especiado', 'moderada', 'trabalho', 'dia_a_dia', 'clima_todos']),
  ('perfume', '', 'Hugo Boss', 'The Scent', 'Gengibre e couro, sensual.', 'premium', array['especiado', 'couro', 'intensa', 'encontros', 'noite', 'clima_frio']),
  ('perfume', '', 'Versace', 'Eros', 'Menta e baunilha, potente.', 'premium', array['doce', 'aromatico', 'intensa', 'noite', 'encontros', 'clima_todos']),
  ('perfume', '', 'Versace', 'Pour Homme', 'Cítrico mediterrâneo, fresco.', 'premium', array['citrico', 'aromatico', 'leve', 'dia_a_dia', 'trabalho', 'clima_quente']),
  ('perfume', '', 'Montblanc', 'Explorer', 'Vetiver e ambroxan, amadeirado moderno.', 'intermediario', array['amadeirado', 'couro', 'moderada', 'trabalho', 'dia_a_dia', 'clima_todos']),
  ('perfume', '', 'Montblanc', 'Legend', 'Aromático limpo, fácil de gostar.', 'intermediario', array['aromatico', 'citrico', 'moderada', 'dia_a_dia', 'trabalho', 'clima_todos']),
  ('perfume', '', 'Prada', 'L''Homme', 'Íris e sabonete limpo, sofisticado e discreto.', 'premium', array['floral', 'amadeirado', 'leve', 'trabalho', 'dia_a_dia', 'clima_todos']),
  ('perfume', '', 'Yves Saint Laurent', 'Y EDP', 'Sálvia e maçã, moderno e versátil.', 'premium', array['aromatico', 'amadeirado', 'moderada', 'dia_a_dia', 'noite', 'clima_todos']),
  ('perfume', '', 'Yves Saint Laurent', 'La Nuit de L''Homme', 'Cardamomo e lavanda, íntimo.', 'premium', array['especiado', 'moderada', 'encontros', 'noite', 'clima_frio']),
  ('perfume', '', 'Valentino', 'Uomo Born in Roma', 'Baunilha defumada e vetiver.', 'premium', array['doce', 'amadeirado', 'intensa', 'noite', 'encontros', 'clima_frio']),
  ('perfume', '', 'Calvin Klein', 'CK One', 'Cítrico compartilhável, leve.', 'intermediario', array['citrico', 'leve', 'dia_a_dia', 'esporte', 'clima_quente']),
  ('perfume', '', 'Lacoste', 'L.12.12 Blanc', 'Limpo como camisa polo branca.', 'intermediario', array['citrico', 'aromatico', 'leve', 'dia_a_dia', 'esporte', 'clima_quente']),
  ('perfume', '', 'Ralph Lauren', 'Polo Blue', 'Aquático com melão, fresco.', 'premium', array['aquatico', 'aromatico', 'leve', 'dia_a_dia', 'clima_quente']),
  ('perfume', '', 'Dior', 'Dior Homme Intense', 'Íris intensa, elegante para a noite.', 'premium', array['floral', 'amadeirado', 'moderada', 'noite', 'eventos', 'clima_frio']),
  ('perfume', '', 'Hermès', 'Terre d''Hermès', 'Laranja e vetiver, terroso e maduro.', 'premium', array['amadeirado', 'citrico', 'moderada', 'trabalho', 'dia_a_dia', 'clima_todos']),
  ('perfume', '', 'Givenchy', 'Gentleman EDP', 'Íris e baunilha sobre madeira.', 'premium', array['amadeirado', 'doce', 'moderada', 'trabalho', 'noite', 'clima_todos']),
  ('perfume', '', 'Tom Ford', 'Oud Wood', 'Oud suave e cremoso.', 'nicho', array['amadeirado', 'especiado', 'moderada', 'noite', 'eventos', 'clima_frio']),
  ('perfume', '', 'Tom Ford', 'Tobacco Vanille', 'Tabaco e baunilha, encorpado.', 'nicho', array['couro', 'doce', 'intensa', 'noite', 'clima_frio']),
  ('perfume', '', 'Creed', 'Aventus', 'Abacaxi e bétula defumada, status.', 'nicho', array['citrico', 'amadeirado', 'couro', 'intensa', 'eventos', 'trabalho', 'clima_todos']),
  ('perfume', '', 'Maison Francis Kurkdjian', 'Baccarat Rouge 540', 'Açafrão e âmbar, rastro marcante.', 'nicho', array['doce', 'amadeirado', 'intensa', 'noite', 'eventos', 'clima_todos']),
  ('perfume', '', 'Le Labo', 'Santal 33', 'Sândalo e couro, assinatura cult.', 'nicho', array['amadeirado', 'couro', 'moderada', 'dia_a_dia', 'clima_todos']),
  ('perfume', '', 'Byredo', 'Gypsy Water', 'Pinho e baunilha suave, boêmio.', 'nicho', array['aromatico', 'amadeirado', 'leve', 'dia_a_dia', 'clima_todos']),
  ('perfume', '', 'Acqua di Parma', 'Colonia', 'Colônia italiana clássica.', 'nicho', array['citrico', 'aromatico', 'leve', 'dia_a_dia', 'trabalho', 'clima_quente']),
  ('perfume', '', 'Diesel', 'Only The Brave', 'Couro e madeira, intenso.', 'intermediario', array['couro', 'amadeirado', 'intensa', 'noite', 'clima_frio']);

-- -----------------------------------------------------------------------------
-- 3. Página: mais opções de personalização
-- -----------------------------------------------------------------------------
/**
 * Formato da página. Novidades: cor livre em hex, fonte, tema, botões, seções
 * visíveis, antes e depois, depoimentos e perguntas frequentes. As regras de
 * publicação não mudam.
 */
create or replace function privado.validar_pagina()
returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
  p jsonb := new.pagina;
begin
  if jsonb_typeof(p) <> 'object'
     or octet_length(p::text) > 40000
     or char_length(coalesce(p ->> 'titulo', '')) > 120
     or char_length(coalesce(p ->> 'subtitulo', '')) > 280
     or char_length(coalesce(p ->> 'sobre', '')) > 2000
     or char_length(coalesce(p ->> 'foto', '')) > 300
     or char_length(coalesce(p ->> 'fecho', '')) > 120
     or not (
       coalesce(p ->> 'cor', 'vinho') in ('vinho', 'dourado', 'oliva', 'azul', 'terracota')
       or coalesce(p ->> 'cor', '') ~ '^#[0-9a-fA-F]{6}$'
     )
     or coalesce(p ->> 'fonte', 'impacto') not in ('impacto', 'editorial', 'classica', 'contemporanea', 'geometrica')
     or coalesce(p ->> 'tema', 'escuro') not in ('escuro', 'claro')
     or coalesce(p ->> 'botoes', 'redondo') not in ('redondo', 'reto')
     or (p ? 'secoes' and jsonb_typeof(p -> 'secoes') <> 'object')
     or (p ? 'diferenciais' and (
       jsonb_typeof(p -> 'diferenciais') <> 'array'
       or jsonb_array_length(p -> 'diferenciais') > 4
       or exists (
         select 1 from jsonb_array_elements(p -> 'diferenciais') d
         where jsonb_typeof(d) <> 'object'
            or char_length(coalesce(d ->> 'titulo', '')) > 60
            or char_length(coalesce(d ->> 'texto', '')) > 200
       )
     ))
     or (p ? 'antes_depois' and (
       jsonb_typeof(p -> 'antes_depois') <> 'array'
       or jsonb_array_length(p -> 'antes_depois') > 8
       or exists (
         select 1 from jsonb_array_elements(p -> 'antes_depois') d
         where jsonb_typeof(d) <> 'object'
            or char_length(coalesce(d ->> 'antes', '')) > 300
            or char_length(coalesce(d ->> 'depois', '')) > 300
            or char_length(coalesce(d ->> 'legenda', '')) > 120
       )
     ))
     or (p ? 'depoimentos' and (
       jsonb_typeof(p -> 'depoimentos') <> 'array'
       or jsonb_array_length(p -> 'depoimentos') > 10
       or exists (
         select 1 from jsonb_array_elements(p -> 'depoimentos') d
         where jsonb_typeof(d) <> 'object'
            or char_length(coalesce(d ->> 'nome', '')) > 60
            or char_length(coalesce(d ->> 'texto', '')) > 500
            or char_length(coalesce(d ->> 'detalhe', '')) > 60
       )
     ))
     or (p ? 'faq' and (
       jsonb_typeof(p -> 'faq') <> 'array'
       or jsonb_array_length(p -> 'faq') > 10
       or exists (
         select 1 from jsonb_array_elements(p -> 'faq') d
         where jsonb_typeof(d) <> 'object'
            or char_length(coalesce(d ->> 'p', '')) > 160
            or char_length(coalesce(d ->> 'r', '')) > 700
       )
     ))
  then
    raise exception 'pagina_invalida' using errcode = '22023';
  end if;

  if new.pagina_ativa and (
    new.slug is null
    or char_length(btrim(new.whatsapp)) < 8
    or coalesce((p ->> 'revisada')::boolean, false) is not true
    or coalesce((p ->> 'planos_ok')::boolean, false) is not true
    or not exists (
      select 1 from public.planos pl
      where pl.barbeiro_id = new.id and pl.ativo and pl.preco_centavos > 0
    )
  ) then
    raise exception 'pagina_incompleta' using errcode = '22023';
  end if;
  return new;
end
$$;

-- -----------------------------------------------------------------------------
-- 4. Recusar cadastro
-- -----------------------------------------------------------------------------
alter table public.perfis add column recusado_em timestamptz;

/** Como antes, e `recusado_em` também é só do admin. Aprovar limpa a recusa. */
create or replace function privado.proteger_perfil()
returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  if auth.uid() is not null and not privado.eh_admin() then
    new.papel := old.papel;
    new.ativo := old.ativo;
    new.email := old.email;
    new.aprovado_em := old.aprovado_em;
    new.recusado_em := old.recusado_em;
  end if;
  if auth.uid() = old.id then
    new.papel := old.papel;
    new.ativo := old.ativo;
    new.recusado_em := old.recusado_em;
  end if;
  if new.ativo then
    new.recusado_em := null;
    if new.aprovado_em is null then
      new.aprovado_em := now();
    end if;
  end if;
  return new;
end
$$;

grant update (recusado_em) on public.perfis to authenticated;

/**
 * Exclui de vez um cadastro que nunca foi aprovado (a conta de login junto).
 * Só admin, e nunca a própria conta. Quem já foi aprovado tem histórico:
 * esse se desativa, não se exclui.
 */
create or replace function public.excluir_cadastro(p_id uuid)
returns void
language plpgsql security definer set search_path = ''
as $$
begin
  if not privado.eh_admin() then
    raise exception 'acesso_negado' using errcode = '42501';
  end if;
  if p_id = auth.uid() then
    raise exception 'acesso_negado' using errcode = '42501';
  end if;
  if not exists (
    select 1 from public.perfis where id = p_id and aprovado_em is null and not ativo
  ) then
    raise exception 'cadastro_aprovado' using errcode = '22023';
  end if;
  delete from auth.users where id = p_id;
end
$$;

revoke execute on function public.excluir_cadastro(uuid) from public, anon;
grant execute on function public.excluir_cadastro(uuid) to authenticated;
