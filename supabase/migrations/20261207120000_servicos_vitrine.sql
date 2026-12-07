-- =============================================================================
-- Método VIC · formulários de serviço, página do barbeiro, planos e pedidos
--
-- Roda depois de 20261009120000_metodo_vic.sql e 20261115120000_avaliacoes.sql.
--
-- 1. Formulários de serviço. Além do diagnóstico visagista
--    (/diagnostico/<slug>), o barbeiro pode abrir seis formulários:
--    coloração, estilo, paleta, vestimenta, acessórios e perfumes
--    (/<slug>/<tipo>).
--    As respostas vão para a mesma tabela `diagnosticos`, com `tipo` e as
--    respostas em `dados`. Assim a lista, o status, as anotações e as fotos
--    (pasta <id>/<token>/ do bucket) valem para tudo.
-- 2. Página do barbeiro (/<slug>). Uma landing page com os planos dele. Ela
--    nasce pré-configurada (texto padrão no front e três planos sugeridos
--    aqui) e só vai ao ar quando o barbeiro termina a configuração e ativa
--    (`pagina_ativa`).
-- 3. Pedidos. O cliente escolhe um plano e paga na própria página. Por
--    enquanto o pagamento é FICTÍCIO: nada é cobrado, o pedido nasce pago
--    (`simulado = true`). O pedido libera os formulários do plano pelo link
--    /pedido/<id>?t=<token>, mesmo os que o barbeiro não deixou abertos ao
--    público.
--
-- Mesmo modelo de segurança do resto: o público só escreve por funções
-- security definer, que conferem tudo; o barbeiro lê e edita pelo RLS.
-- =============================================================================

-- -----------------------------------------------------------------------------
-- Tipos de formulário
-- -----------------------------------------------------------------------------
create or replace function privado.tipos_ficha()
returns text[]
language sql immutable set search_path = ''
as $$
  select array['coloracao', 'estilo', 'paleta', 'vestimenta', 'acessorios', 'perfumes']
$$;

/** Tudo o que um plano pode incluir: o diagnóstico e os formulários de serviço. */
create or replace function privado.tipos_formulario()
returns text[]
language sql immutable set search_path = ''
as $$
  select array['visagismo'] || privado.tipos_ficha()
$$;

-- -----------------------------------------------------------------------------
-- Perfil: formulários abertos e página
-- -----------------------------------------------------------------------------
alter table public.perfis
  -- Formulários de serviço abertos pelo link público. O diagnóstico continua
  -- governado por `form_ativo`, que também pausa todos os links de uma vez.
  add column formularios text[] not null default '{}'
    check (formularios <@ array['coloracao', 'estilo', 'paleta', 'vestimenta', 'acessorios', 'perfumes']),
  add column pagina_ativa boolean not null default false,
  -- { titulo, subtitulo, sobre, foto, cor, diferenciais: [..], avaliacoes,
  --   revisada, planos_ok }. Vazio = o front mostra o texto padrão.
  add column pagina jsonb not null default '{}';

-- Endereços que já são rotas do site não podem virar link de barbeiro.
-- `not valid`: confere só daqui para a frente.
alter table public.perfis
  add constraint perfis_slug_reservado check (
    slug is null or slug not in (
      'painel', 'entrar', 'cadastro', 'recuperar-senha', 'redefinir-senha',
      'diagnostico', 'avaliacao', 'pedido', 'admin', 'api', 'img', 'assets',
      'icons', 'metodo-vic', 'termos', 'privacidade', 'ajuda'
    )
  ) not valid;

/** Formato da página: tamanhos e valores conhecidos. */
create or replace function privado.validar_pagina()
returns trigger
language plpgsql security definer set search_path = ''
as $$
declare
  p jsonb := new.pagina;
begin
  if jsonb_typeof(p) <> 'object'
     or octet_length(p::text) > 12000
     or char_length(coalesce(p ->> 'titulo', '')) > 120
     or char_length(coalesce(p ->> 'subtitulo', '')) > 280
     or char_length(coalesce(p ->> 'sobre', '')) > 2000
     or char_length(coalesce(p ->> 'foto', '')) > 300
     or coalesce(p ->> 'cor', 'vinho') not in ('vinho', 'dourado', 'oliva', 'azul', 'terracota')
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
  then
    raise exception 'pagina_invalida' using errcode = '22023';
  end if;

  -- Ir ao ar pede o mínimo: link, WhatsApp, apresentação revisada e pelo
  -- menos um plano ativo com preço. (O painel mostra a mesma lista.)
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
-- Planos
-- -----------------------------------------------------------------------------
create table public.planos (
  id uuid primary key default gen_random_uuid(),
  barbeiro_id uuid not null references public.perfis (id) on delete cascade,
  nome text not null check (char_length(btrim(nome)) between 2 and 80),
  descricao text not null default '' check (char_length(descricao) <= 400),
  preco_centavos integer not null check (preco_centavos between 0 and 10000000),
  -- Até quantas vezes no cartão (fictício por enquanto).
  parcelas smallint not null default 1 check (parcelas between 1 and 12),
  -- O que o cliente leva, em tópicos.
  itens text[] not null default '{}' check (
    cardinality(itens) <= 12
    and char_length(array_to_string(itens, '')) <= 1200
  ),
  -- Formulários que a compra libera.
  formularios text[] not null default '{}' check (
    formularios <@ array['visagismo', 'coloracao', 'estilo', 'paleta', 'vestimenta', 'acessorios', 'perfumes']
  ),
  destaque boolean not null default false,
  ativo boolean not null default true,
  ordem smallint not null default 0,
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);

create index planos_barbeiro_idx on public.planos (barbeiro_id, ordem);

create trigger planos_atualizado_em before update on public.planos
  for each row execute function privado.tocar_atualizado_em();

/** No máximo 8 planos por barbeiro: a página não vira catálogo. */
create or replace function privado.limitar_planos()
returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  if (select count(*) from public.planos where barbeiro_id = new.barbeiro_id) >= 8 then
    raise exception 'limite_planos' using errcode = '22023';
  end if;
  return new;
end
$$;

create trigger planos_limitar before insert on public.planos
  for each row execute function privado.limitar_planos();

/**
 * Os três planos sugeridos. O barbeiro revisa nome, preço e itens antes de
 * ativar a página; até lá eles não aparecem para ninguém.
 */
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
      array['visagismo', 'coloracao', 'estilo', 'paleta'],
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
        'Curadoria de acessórios',
        'Indicação de perfumes',
        'Acompanhamento por 30 dias no WhatsApp'
      ],
      array['visagismo', 'coloracao', 'estilo', 'paleta', 'vestimenta', 'acessorios', 'perfumes'],
      false, 2
    )
$$;

create or replace function privado.planos_do_novo_perfil()
returns trigger
language plpgsql security definer set search_path = ''
as $$
begin
  perform privado.criar_planos_padrao(new.id);
  return new;
end
$$;

create trigger perfis_planos_padrao after insert on public.perfis
  for each row execute function privado.planos_do_novo_perfil();

-- Quem já tem conta ganha os planos sugeridos também.
select privado.criar_planos_padrao(p.id)
from public.perfis p
where not exists (select 1 from public.planos pl where pl.barbeiro_id = p.id);

-- A página depende dos planos: o gatilho entra depois da tabela existir.
create trigger perfis_validar_pagina
  before insert or update of pagina, pagina_ativa, slug, whatsapp on public.perfis
  for each row execute function privado.validar_pagina();

-- -----------------------------------------------------------------------------
-- Pedidos
-- -----------------------------------------------------------------------------
create table public.pedidos (
  -- id e token nascem no aparelho do cliente: o reenvio não duplica, e o
  -- token é o que abre a página do pedido e libera os formulários.
  id uuid primary key,
  token uuid not null,
  barbeiro_id uuid not null references public.perfis (id) on delete cascade,
  plano_id uuid references public.planos (id) on delete set null,
  -- Cópia do plano no momento da compra: editar o plano depois não muda o
  -- que foi vendido.
  plano_nome text not null,
  valor_centavos integer not null check (valor_centavos >= 0),
  formularios text[] not null default '{}',

  nome text not null check (char_length(nome) between 2 and 120),
  whatsapp text not null check (char_length(whatsapp) between 8 and 40),
  email text not null default '' check (char_length(email) <= 160),

  metodo text not null check (metodo in ('pix', 'cartao')),
  parcelas smallint not null default 1 check (parcelas between 1 and 12),
  -- Só os 4 últimos dígitos e a bandeira: o número do cartão nunca sai do
  -- aparelho do cliente.
  cartao_final text check (cartao_final ~ '^[0-9]{4}$'),
  cartao_bandeira text check (char_length(cartao_bandeira) <= 20),
  status text not null default 'pago' check (status in ('pago', 'cancelado', 'reembolsado')),
  simulado boolean not null default true,

  idioma text not null default 'pt-BR',
  origem jsonb not null default '{}',
  criado_em timestamptz not null default now(),
  atualizado_em timestamptz not null default now()
);

create index pedidos_barbeiro_idx on public.pedidos (barbeiro_id, criado_em desc);

create trigger pedidos_atualizado_em before update on public.pedidos
  for each row execute function privado.tocar_atualizado_em();

-- -----------------------------------------------------------------------------
-- Diagnósticos: tipo, respostas dos formulários de serviço e pedido
-- -----------------------------------------------------------------------------
alter table public.diagnosticos
  add column tipo text not null default 'visagismo'
    check (tipo in ('visagismo', 'coloracao', 'estilo', 'paleta', 'vestimenta', 'acessorios', 'perfumes')),
  -- [{ "id": "subtom", "pergunta": "...", "valor": ["frio"], "resposta": "Frio" }]
  -- A pergunta e a resposta vão em texto (no idioma do cliente) junto com o
  -- valor: o formulário pode mudar depois sem a ficha perder o sentido.
  add column dados jsonb not null default '[]',
  add column pedido_id uuid references public.pedidos (id) on delete set null;

create index diagnosticos_tipo_idx on public.diagnosticos (barbeiro_id, tipo, criado_em desc);
-- Um formulário de cada tipo por pedido.
create unique index diagnosticos_pedido_tipo_idx on public.diagnosticos (pedido_id, tipo)
  where pedido_id is not null;

-- -----------------------------------------------------------------------------
-- Funções auxiliares
-- -----------------------------------------------------------------------------

/** O pedido existe, o token confere e ele está pago. */
create or replace function privado.pedido_valido(p_id uuid, p_token uuid, p_barbeiro uuid)
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.pedidos
    where id = p_id and token = p_token and barbeiro_id = p_barbeiro
      and status = 'pago'
  )
$$;

/**
 * Pode responder o formulário `p_tipo` deste barbeiro? Pelo link aberto
 * (formulário ligado e links não pausados) ou por um pedido pago que inclui
 * o formulário.
 */
create or replace function privado.pode_responder(
  p_barbeiro uuid,
  p_tipo text,
  p_pedido uuid,
  p_token uuid
)
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (
    select 1 from public.perfis p
    where p.id = p_barbeiro and p.ativo and (
      (p.form_ativo and (p_tipo = 'visagismo' or p_tipo = any (p.formularios)))
      or exists (
        select 1 from public.pedidos pe
        where pe.id = p_pedido and pe.token = p_token
          and pe.barbeiro_id = p_barbeiro and pe.status = 'pago'
          and p_tipo = any (pe.formularios)
      )
    )
  )
$$;

/** Respostas de um formulário de serviço: formato e tamanho. */
create or replace function privado.dados_validos(p jsonb)
returns boolean
language sql immutable set search_path = ''
as $$
  select
    jsonb_typeof(p) = 'array'
    and jsonb_array_length(p) between 1 and 60
    and octet_length(p::text) <= 60000
    and not exists (
      select 1 from jsonb_array_elements(p) r
      where jsonb_typeof(r) <> 'object'
         or coalesce(r ->> 'id', '') !~ '^[a-z0-9_]{1,32}$'
         or char_length(coalesce(r ->> 'pergunta', '')) > 300
         or char_length(coalesce(r ->> 'resposta', '')) > 3000
         or octet_length(coalesce(r -> 'valor', 'null')::text) > 3500
    )
$$;

-- -----------------------------------------------------------------------------
-- API pública: formulários de serviço
-- -----------------------------------------------------------------------------

/**
 * O que o formulário precisa para abrir: o barbeiro e, com pedido, o nome
 * e o WhatsApp do comprador (o formulário já vem preenchido). Nulo se não
 * há acesso.
 */
create or replace function public.ficha_publica(
  p_slug text,
  p_tipo text,
  p_pedido uuid default null,
  p_token uuid default null
)
returns json
language plpgsql stable security definer set search_path = ''
as $$
declare
  v_perfil public.perfis;
  v_pedido public.pedidos;
begin
  if p_tipo is null or not (p_tipo = any (privado.tipos_formulario())) then
    return null;
  end if;

  select * into v_perfil from public.perfis where slug = lower(p_slug);
  if v_perfil.id is null
     or not privado.pode_responder(v_perfil.id, p_tipo, p_pedido, p_token) then
    return null;
  end if;

  if p_pedido is not null and privado.pedido_valido(p_pedido, p_token, v_perfil.id) then
    select * into v_pedido from public.pedidos where id = p_pedido;
  end if;

  return json_build_object(
    'nome', v_perfil.nome,
    'cidade', v_perfil.cidade,
    'instagram', v_perfil.instagram,
    'whatsapp', v_perfil.whatsapp,
    'mensagem', v_perfil.mensagem,
    'atendimentos', v_perfil.atendimentos,
    'cor', coalesce(v_perfil.pagina ->> 'cor', 'vinho'),
    'pedido', case when v_pedido.id is null then null else json_build_object(
      'nome', v_pedido.nome,
      'whatsapp', v_pedido.whatsapp,
      'plano', v_pedido.plano_nome,
      'respondido', exists (
        select 1 from public.diagnosticos d
        where d.pedido_id = v_pedido.id and d.tipo = p_tipo
      )
    ) end
  );
end
$$;

/**
 * Grava um formulário de serviço. Como no diagnóstico, id e token vêm do
 * aparelho (o reenvio é idempotente) e o token autoriza as fotos depois.
 */
create or replace function public.enviar_ficha(p_slug text, p_dados jsonb)
returns json
language plpgsql security definer set search_path = ''
as $$
declare
  v_barbeiro uuid;
  v_id uuid;
  v_token uuid;
  v_pedido uuid;
  v_pedido_token uuid;
  v_tipo text := p_dados ->> 'tipo';
  v_nome text := btrim(coalesce(p_dados ->> 'nome', ''));
  v_whatsapp text := btrim(coalesce(p_dados ->> 'whatsapp', ''));
begin
  if jsonb_typeof(p_dados) <> 'object' or octet_length(p_dados::text) > 80000 then
    raise exception 'dados_invalidos' using errcode = '22023';
  end if;

  begin
    v_id := (p_dados ->> 'id')::uuid;
    v_token := (p_dados ->> 'token')::uuid;
    v_pedido := nullif(p_dados ->> 'pedido', '')::uuid;
    v_pedido_token := nullif(p_dados ->> 'pedido_token', '')::uuid;
  exception when others then
    raise exception 'identificador_invalido' using errcode = '22023';
  end;

  if v_id is null or v_token is null then
    raise exception 'identificador_invalido' using errcode = '22023';
  end if;

  if v_tipo is null or not (v_tipo = any (privado.tipos_ficha())) then
    raise exception 'dados_invalidos' using errcode = '22023';
  end if;

  select id into v_barbeiro from public.perfis where slug = lower(p_slug);
  if v_barbeiro is null
     or not privado.pode_responder(v_barbeiro, v_tipo, v_pedido, v_pedido_token) then
    raise exception 'formulario_indisponivel' using errcode = 'P0002';
  end if;

  if char_length(v_nome) not between 2 and 120
     or char_length(v_whatsapp) not between 8 and 40
     or coalesce(p_dados ->> 'idioma', 'pt-BR') not in ('pt-BR', 'en-US', 'es')
     or not privado.dados_validos(p_dados -> 'respostas') then
    raise exception 'dados_invalidos' using errcode = '22023';
  end if;

  -- Pedido só vale se for válido; um link aberto grava sem pedido.
  if v_pedido is not null and not privado.pedido_valido(v_pedido, v_pedido_token, v_barbeiro) then
    v_pedido := null;
  end if;

  if not exists (select 1 from public.diagnosticos where id = v_id) and (
    (select count(*) from public.diagnosticos
      where barbeiro_id = v_barbeiro and criado_em > now() - interval '10 minutes') >= 20
    or (select count(*) from public.diagnosticos
      where criado_em > now() - interval '10 minutes') >= 200
  ) then
    raise exception 'muitos_envios' using errcode = '54000';
  end if;

  insert into public.diagnosticos (
    id, token, barbeiro_id, tipo, nome, whatsapp, idioma, dados, pedido_id, origem
  ) values (
    v_id,
    v_token,
    v_barbeiro,
    v_tipo,
    v_nome,
    v_whatsapp,
    coalesce(p_dados ->> 'idioma', 'pt-BR'),
    p_dados -> 'respostas',
    v_pedido,
    case
      when jsonb_typeof(p_dados -> 'origem') = 'object'
       and octet_length((p_dados -> 'origem')::text) <= 1000
      then p_dados -> 'origem'
      else '{}'
    end
  )
  on conflict do nothing;

  if not exists (
    select 1 from public.diagnosticos where id = v_id and token = v_token
  ) then
    -- O conflito foi no (pedido, tipo): este formulário do pedido já veio.
    if v_pedido is not null and exists (
      select 1 from public.diagnosticos where pedido_id = v_pedido and tipo = v_tipo
    ) then
      raise exception 'ja_respondido' using errcode = '23505';
    end if;
    raise exception 'identificador_invalido' using errcode = '22023';
  end if;

  return json_build_object('id', v_id);
end
$$;

/**
 * O diagnóstico visagista, agora também pelo pedido: com `pedido` e
 * `pedido_token` válidos ele abre mesmo com o link pausado e fica ligado ao
 * pedido. O resto é igual à versão anterior.
 */
create or replace function public.enviar_diagnostico(p_slug text, p_dados jsonb)
returns json
language plpgsql security definer set search_path = ''
as $$
declare
  v_barbeiro uuid;
  v_id uuid := (p_dados ->> 'id')::uuid;
  v_token uuid := (p_dados ->> 'token')::uuid;
  v_nome text := btrim(coalesce(p_dados ->> 'nome', ''));
  v_whatsapp text := btrim(coalesce(p_dados ->> 'whatsapp', ''));
  v_pedido uuid;
  v_pedido_token uuid;
begin
  begin
    v_pedido := nullif(p_dados ->> 'pedido', '')::uuid;
    v_pedido_token := nullif(p_dados ->> 'pedido_token', '')::uuid;
  exception when others then
    v_pedido := null;
    v_pedido_token := null;
  end;

  select id into v_barbeiro from public.perfis where slug = lower(p_slug);

  if v_barbeiro is null
     or not privado.pode_responder(v_barbeiro, 'visagismo', v_pedido, v_pedido_token) then
    raise exception 'formulario_indisponivel' using errcode = 'P0002';
  end if;

  if v_id is null or v_token is null then
    raise exception 'identificador_invalido' using errcode = '22023';
  end if;

  if not privado.payload_valido(p_dados) then
    raise exception 'dados_invalidos' using errcode = '22023';
  end if;

  if v_pedido is not null and not privado.pedido_valido(v_pedido, v_pedido_token, v_barbeiro) then
    v_pedido := null;
  end if;

  if not exists (select 1 from public.diagnosticos where id = v_id) and (
    (select count(*) from public.diagnosticos
      where barbeiro_id = v_barbeiro and criado_em > now() - interval '10 minutes') >= 20
    or (select count(*) from public.diagnosticos
      where criado_em > now() - interval '10 minutes') >= 200
  ) then
    raise exception 'muitos_envios' using errcode = '54000';
  end if;

  insert into public.diagnosticos (
    id, token, barbeiro_id, nome, whatsapp, idioma, data_diagnostico,
    escuta, respostas, placar, predominantes, estilo, atendimento, origem, pedido_id
  ) values (
    v_id,
    v_token,
    v_barbeiro,
    left(v_nome, 120),
    left(v_whatsapp, 40),
    coalesce(p_dados ->> 'idioma', 'pt-BR'),
    case
      when (p_dados ->> 'data') ~ '^\d{4}-\d{2}-\d{2}$'
       and (p_dados ->> 'data')::date between current_date - 2 and current_date + 2
      then (p_dados ->> 'data')::date
      else current_date
    end,
    coalesce(p_dados -> 'escuta', '[]'),
    coalesce(p_dados -> 'respostas', '[]'),
    coalesce(p_dados -> 'placar', '{}'),
    coalesce(
      array(select jsonb_array_elements_text(p_dados -> 'predominantes')),
      '{}'
    ),
    p_dados ->> 'estilo',
    p_dados ->> 'atendimento',
    case
      when jsonb_typeof(p_dados -> 'origem') = 'object'
       and octet_length((p_dados -> 'origem')::text) <= 1000
      then p_dados -> 'origem'
      else '{}'
    end,
    v_pedido
  )
  on conflict do nothing;

  if not exists (
    select 1 from public.diagnosticos where id = v_id and token = v_token
  ) then
    if v_pedido is not null and exists (
      select 1 from public.diagnosticos where pedido_id = v_pedido and tipo = 'visagismo'
    ) then
      raise exception 'ja_respondido' using errcode = '23505';
    end if;
    raise exception 'identificador_invalido' using errcode = '22023';
  end if;

  return json_build_object('id', v_id);
end
$$;

/**
 * Fotos dos formulários de serviço: chaves `foto-<x>` (rosto, pulso, corpo...)
 * além dos ângulos e das referências do diagnóstico.
 */
create or replace function privado.atualizar_contagem(p_id uuid)
returns void
language sql security definer set search_path = ''
as $$
  update public.diagnosticos d set
    qtd_fotos = (
      select count(*) from jsonb_object_keys(d.arquivos) k
      where k = any (privado.angulos()) or k like 'foto-%'
    ),
    qtd_referencias = (
      select count(*) from jsonb_object_keys(d.arquivos) k
      where k like 'referencia-%'
    )
  where d.id = p_id
$$;

create or replace function public.registrar_arquivo(
  p_id uuid,
  p_token uuid,
  p_chave text,
  p_caminho text
)
returns text
language plpgsql security definer set search_path = ''
as $$
declare
  v_diag public.diagnosticos;
  v_anterior text;
begin
  if not privado.pode_editar_envio(p_id, p_token) then
    raise exception 'acesso_negado' using errcode = '42501';
  end if;

  select * into v_diag from public.diagnosticos where id = p_id;

  if not (
    p_chave = any (privado.angulos())
    or p_chave ~ '^referencia-[a-z0-9]{1,24}$'
    or p_chave ~ '^foto-[a-z0-9-]{1,24}$'
  ) then
    raise exception 'chave_invalida' using errcode = '22023';
  end if;

  if not starts_with(p_caminho, v_diag.id::text || '/' || v_diag.token::text || '/')
     or not exists (
       select 1 from storage.objects
       where bucket_id = 'diagnosticos' and name = p_caminho
     ) then
    raise exception 'arquivo_invalido' using errcode = '22023';
  end if;

  if p_chave like 'referencia-%'
     and not v_diag.arquivos ? p_chave
     and (select count(*) from jsonb_object_keys(v_diag.arquivos) k
          where k like 'referencia-%') >= 6 then
    raise exception 'limite_referencias' using errcode = '22023';
  end if;

  if p_chave like 'foto-%'
     and not v_diag.arquivos ? p_chave
     and (select count(*) from jsonb_object_keys(v_diag.arquivos) k
          where k like 'foto-%') >= 8 then
    raise exception 'limite_fotos' using errcode = '22023';
  end if;

  v_anterior := v_diag.arquivos ->> p_chave;
  update public.diagnosticos
  set arquivos = arquivos || jsonb_build_object(p_chave, p_caminho)
  where id = p_id;
  perform privado.atualizar_contagem(p_id);
  return v_anterior;
end
$$;

-- -----------------------------------------------------------------------------
-- API pública: página e pedidos
-- -----------------------------------------------------------------------------

/**
 * Tudo o que a página do barbeiro mostra. Nula se a página não está no ar,
 * a não ser para o próprio barbeiro (ou um admin), que vê a prévia antes de
 * ativar (`previa: true`; o checkout fica desligado).
 */
create or replace function public.vitrine_publica(p_slug text)
returns json
language plpgsql stable security definer set search_path = ''
as $$
declare
  v_perfil public.perfis;
  v_previa boolean;
  v_mostrar_aval boolean;
begin
  select * into v_perfil from public.perfis where slug = lower(p_slug);
  if v_perfil.id is null then
    return null;
  end if;

  v_previa := not (v_perfil.ativo and v_perfil.pagina_ativa);
  if v_previa and not (
    coalesce(auth.uid() = v_perfil.id, false) or privado.eh_admin()
  ) then
    return null;
  end if;

  v_mostrar_aval := coalesce((v_perfil.pagina ->> 'avaliacoes')::boolean, true);

  return json_build_object(
    'previa', v_previa,
    'nome', v_perfil.nome,
    'cidade', v_perfil.cidade,
    'instagram', v_perfil.instagram,
    'whatsapp', v_perfil.whatsapp,
    'slug', v_perfil.slug,
    'pagina', v_perfil.pagina,
    'atendimentos', v_perfil.atendimentos,
    'planos', coalesce((
      select json_agg(json_build_object(
        'id', pl.id,
        'nome', pl.nome,
        'descricao', pl.descricao,
        'preco_centavos', pl.preco_centavos,
        'parcelas', pl.parcelas,
        'itens', pl.itens,
        'formularios', pl.formularios,
        'destaque', pl.destaque
      ) order by pl.ordem, pl.criado_em)
      from public.planos pl
      where pl.barbeiro_id = v_perfil.id and pl.ativo
    ), '[]'::json),
    'avaliacoes', case when not v_mostrar_aval then null else (
      select json_build_object(
        'total', count(*),
        'media', round(avg(a.nota)::numeric, 1),
        -- Só o primeiro nome, e só quem deixou comentário com nota alta.
        'depoimentos', coalesce((
          select json_agg(x) from (
            select
              split_part(btrim(coalesce(nullif(b.nome, ''), d.nome, '')), ' ', 1) as nome,
              b.nota,
              left(b.comentario, 400) as comentario
            from public.avaliacoes b
            left join public.diagnosticos d on d.id = b.diagnostico_id
            where b.barbeiro_id = v_perfil.id
              and b.nota >= 4
              and char_length(btrim(b.comentario)) >= 12
            order by b.nota desc, b.criado_em desc
            limit 6
          ) x
        ), '[]'::json)
      )
      from public.avaliacoes a
      where a.barbeiro_id = v_perfil.id
    ) end
  );
end
$$;

/**
 * Compra de um plano. O valor e os formulários vêm do plano no banco, nunca
 * do aparelho. Pagamento FICTÍCIO: o cartão com final 0002 é recusado (para
 * testar a tela de erro); todo o resto aprova na hora.
 */
create or replace function public.criar_pedido(p_slug text, p_dados jsonb)
returns json
language plpgsql security definer set search_path = ''
as $$
declare
  v_perfil public.perfis;
  v_plano public.planos;
  v_id uuid;
  v_token uuid;
  v_plano_id uuid;
  v_nome text := btrim(coalesce(p_dados ->> 'nome', ''));
  v_whatsapp text := btrim(coalesce(p_dados ->> 'whatsapp', ''));
  v_email text := lower(btrim(coalesce(p_dados ->> 'email', '')));
  v_metodo text := p_dados ->> 'metodo';
  v_parcelas int;
  v_final text := nullif(p_dados ->> 'cartao_final', '');
  v_bandeira text := left(nullif(p_dados ->> 'cartao_bandeira', ''), 20);
begin
  if jsonb_typeof(p_dados) <> 'object' or octet_length(p_dados::text) > 4000 then
    raise exception 'dados_invalidos' using errcode = '22023';
  end if;

  begin
    v_id := (p_dados ->> 'id')::uuid;
    v_token := (p_dados ->> 'token')::uuid;
    v_plano_id := (p_dados ->> 'plano')::uuid;
    v_parcelas := coalesce((p_dados ->> 'parcelas')::int, 1);
  exception when others then
    raise exception 'identificador_invalido' using errcode = '22023';
  end;

  if v_id is null or v_token is null or v_plano_id is null then
    raise exception 'identificador_invalido' using errcode = '22023';
  end if;

  -- Reenvio do mesmo pedido (a resposta se perdeu na rede): devolve o que já
  -- foi gravado.
  if exists (select 1 from public.pedidos where id = v_id and token = v_token) then
    return json_build_object('id', v_id);
  end if;

  select * into v_perfil from public.perfis
  where slug = lower(p_slug) and ativo and pagina_ativa;
  if v_perfil.id is null then
    raise exception 'pagina_indisponivel' using errcode = 'P0002';
  end if;

  select * into v_plano from public.planos
  where id = v_plano_id and barbeiro_id = v_perfil.id and ativo;
  if v_plano.id is null then
    raise exception 'plano_indisponivel' using errcode = 'P0002';
  end if;

  if char_length(v_nome) not between 2 and 120
     or char_length(v_whatsapp) not between 8 and 40
     or char_length(v_email) > 160
     or (v_email <> '' and v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$')
     or v_metodo not in ('pix', 'cartao')
     or v_parcelas not between 1 and v_plano.parcelas
     or (v_metodo = 'pix' and v_parcelas <> 1)
     or (v_metodo = 'cartao' and (v_final is null or v_final !~ '^[0-9]{4}$'))
     or coalesce(p_dados ->> 'idioma', 'pt-BR') not in ('pt-BR', 'en-US', 'es') then
    raise exception 'dados_invalidos' using errcode = '22023';
  end if;

  if (select count(*) from public.pedidos
      where barbeiro_id = v_perfil.id and criado_em > now() - interval '10 minutes') >= 20
     or (select count(*) from public.pedidos
      where criado_em > now() - interval '10 minutes') >= 200 then
    raise exception 'muitos_envios' using errcode = '54000';
  end if;

  if v_metodo = 'cartao' and v_final = '0002' then
    raise exception 'pagamento_recusado' using errcode = 'P0001';
  end if;

  insert into public.pedidos (
    id, token, barbeiro_id, plano_id, plano_nome, valor_centavos, formularios,
    nome, whatsapp, email, metodo, parcelas, cartao_final, cartao_bandeira,
    idioma, origem
  ) values (
    v_id, v_token, v_perfil.id, v_plano.id, v_plano.nome, v_plano.preco_centavos,
    v_plano.formularios, v_nome, v_whatsapp, v_email, v_metodo, v_parcelas,
    case when v_metodo = 'cartao' then v_final end,
    case when v_metodo = 'cartao' then v_bandeira end,
    coalesce(p_dados ->> 'idioma', 'pt-BR'),
    case
      when jsonb_typeof(p_dados -> 'origem') = 'object'
       and octet_length((p_dados -> 'origem')::text) <= 1000
      then p_dados -> 'origem'
      else '{}'
    end
  )
  on conflict (id) do nothing;

  if not exists (select 1 from public.pedidos where id = v_id and token = v_token) then
    raise exception 'identificador_invalido' using errcode = '22023';
  end if;

  return json_build_object('id', v_id);
end
$$;

/** A página do pedido (/pedido/<id>?t=<token>): o resumo e os formulários. */
create or replace function public.pedido_publico(p_id uuid, p_token uuid)
returns json
language sql stable security definer set search_path = ''
as $$
  select json_build_object(
    'id', pe.id,
    'plano', pe.plano_nome,
    'valor_centavos', pe.valor_centavos,
    'metodo', pe.metodo,
    'parcelas', pe.parcelas,
    'cartao_final', pe.cartao_final,
    'status', pe.status,
    'simulado', pe.simulado,
    'criado_em', pe.criado_em,
    'nome', pe.nome,
    'cor', coalesce(p.pagina ->> 'cor', 'vinho'),
    'barbeiro', json_build_object(
      'nome', p.nome,
      'slug', p.slug,
      'whatsapp', p.whatsapp,
      'instagram', p.instagram,
      'cidade', p.cidade
    ),
    'formularios', coalesce((
      select json_agg(json_build_object(
        'tipo', f.tipo,
        'respondido_em', (
          select min(d.criado_em) from public.diagnosticos d
          where d.pedido_id = pe.id and d.tipo = f.tipo
        )
      ) order by f.ord)
      from unnest(pe.formularios) with ordinality as f(tipo, ord)
    ), '[]'::json)
  )
  from public.pedidos pe
  join public.perfis p on p.id = pe.barbeiro_id
  where pe.id = p_id and pe.token = p_token
$$;

-- -----------------------------------------------------------------------------
-- Painel
-- -----------------------------------------------------------------------------

/** Números do topo da lista. Agora "sem fotos" é só do diagnóstico visagista. */
create or replace function public.painel_resumo(p_barbeiro uuid default null)
returns json
language sql stable security invoker set search_path = ''
as $$
  select json_build_object(
    'total', count(*) filter (where status <> 'arquivado'),
    'novos', count(*) filter (where status = 'novo'),
    'semana', count(*) filter (where criado_em > now() - interval '7 days'),
    'sem_fotos', count(*) filter (
      where tipo = 'visagismo' and fotos_enviadas_em is null and status <> 'arquivado'
    ),
    'agendados', count(*) filter (where status = 'agendado'),
    'concluidos', count(*) filter (where status = 'concluido')
  )
  from public.diagnosticos
  where p_barbeiro is null or barbeiro_id = p_barbeiro
$$;

/**
 * Dashboard: respostas, vendas e avaliações num período, com a série diária
 * e o período anterior para comparar. Security invoker: o RLS decide o que
 * entra (o barbeiro vê o dele; o admin, todos ou o filtrado).
 */
create or replace function public.painel_dashboard(
  p_barbeiro uuid default null,
  p_dias integer default 30
)
returns json
language sql stable security invoker set search_path = ''
as $$
  with
  janela as (
    select
      greatest(1, least(coalesce(p_dias, 30), 366)) as dias,
      (current_date - (greatest(1, least(coalesce(p_dias, 30), 366)) - 1))::timestamptz as inicio
  ),
  anterior as (
    select inicio - make_interval(days => dias) as inicio, inicio as fim from janela
  ),
  diag as (
    select d.* from public.diagnosticos d
    where p_barbeiro is null or d.barbeiro_id = p_barbeiro
  ),
  ped as (
    select pe.* from public.pedidos pe
    where p_barbeiro is null or pe.barbeiro_id = p_barbeiro
  ),
  aval as (
    select a.* from public.avaliacoes a
    where p_barbeiro is null or a.barbeiro_id = p_barbeiro
  ),
  calendario as (
    select generate_series((select inicio from janela)::date, current_date, interval '1 day')::date as dia
  )
  select json_build_object(
    'dias', (select dias from janela),
    'respostas', (select count(*) from diag where criado_em >= (select inicio from janela)),
    'respostas_antes', (
      select count(*) from diag, anterior
      where diag.criado_em >= anterior.inicio and diag.criado_em < anterior.fim
    ),
    'novos', (select count(*) from diag where status = 'novo'),
    'agendados', (select count(*) from diag where status = 'agendado'),
    'sem_fotos', (
      select count(*) from diag
      where tipo = 'visagismo' and fotos_enviadas_em is null and status not in ('arquivado', 'concluido')
    ),
    'por_tipo', coalesce((
      select json_object_agg(tipo, n) from (
        select tipo, count(*) as n from diag
        where criado_em >= (select inicio from janela)
        group by tipo
      ) t
    ), '{}'::json),
    'por_status', coalesce((
      select json_object_agg(status, n) from (
        select status, count(*) as n from diag group by status
      ) s
    ), '{}'::json),
    'vendas', (
      select count(*) from ped
      where status = 'pago' and criado_em >= (select inicio from janela)
    ),
    'receita', (
      select coalesce(sum(valor_centavos), 0) from ped
      where status = 'pago' and criado_em >= (select inicio from janela)
    ),
    'receita_antes', (
      select coalesce(sum(valor_centavos), 0) from ped, anterior
      where ped.status = 'pago' and ped.criado_em >= anterior.inicio and ped.criado_em < anterior.fim
    ),
    'pendentes', (
      -- Pedidos pagos com formulário ainda não respondido.
      select count(*) from ped
      where ped.status = 'pago' and exists (
        select 1 from unnest(ped.formularios) f(tipo)
        where not exists (
          select 1 from public.diagnosticos d
          where d.pedido_id = ped.id and d.tipo = f.tipo
        )
      )
    ),
    'avaliacoes', (select count(*) from aval where criado_em >= (select inicio from janela)),
    'nota_media', (
      select round(avg(nota)::numeric, 2) from aval where criado_em >= (select inicio from janela)
    ),
    'nps', (
      select case when count(nps) = 0 then null else round(
        100.0 * (count(*) filter (where nps >= 9) - count(*) filter (where nps <= 6))
        / count(nps)
      ) end
      from aval where criado_em >= (select inicio from janela) and nps is not null
    ),
    'serie', (
      select json_agg(json_build_object(
        'dia', c.dia,
        'respostas', (select count(*) from diag where diag.criado_em::date = c.dia),
        'vendas', (select count(*) from ped where ped.status = 'pago' and ped.criado_em::date = c.dia),
        'receita', (
          select coalesce(sum(valor_centavos), 0) from ped
          where ped.status = 'pago' and ped.criado_em::date = c.dia
        )
      ) order by c.dia)
      from calendario c
    ),
    'recentes', coalesce((
      select json_agg(r) from (
        select id, nome, tipo, status, criado_em from diag
        order by criado_em desc limit 6
      ) r
    ), '[]'::json)
  )
$$;

-- -----------------------------------------------------------------------------
-- RLS
-- -----------------------------------------------------------------------------
alter table public.planos enable row level security;
alter table public.pedidos enable row level security;

create policy "planos: dono ativo ou admin" on public.planos
  for all to authenticated
  using (
    (barbeiro_id = (select auth.uid()) and (select privado.usuario_ativo()))
    or (select privado.eh_admin())
  )
  with check (
    (barbeiro_id = (select auth.uid()) and (select privado.usuario_ativo()))
    or (select privado.eh_admin())
  );

create policy "pedidos: dono ativo ou admin lê" on public.pedidos
  for select to authenticated
  using (
    (barbeiro_id = (select auth.uid()) and (select privado.usuario_ativo()))
    or (select privado.eh_admin())
  );

create policy "pedidos: dono ativo ou admin edita" on public.pedidos
  for update to authenticated
  using (
    (barbeiro_id = (select auth.uid()) and (select privado.usuario_ativo()))
    or (select privado.eh_admin())
  )
  with check (
    (barbeiro_id = (select auth.uid()) and (select privado.usuario_ativo()))
    or (select privado.eh_admin())
  );

-- -----------------------------------------------------------------------------
-- Storage: foto da página (pública)
--   vitrine/<id do barbeiro>/<marca>.jpg
-- -----------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'vitrine',
  'vitrine',
  true,
  5242880, -- 5 MB
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do nothing;

create policy "vitrine: barbeiro gerencia a própria pasta" on storage.objects
  for all to authenticated
  using (
    bucket_id = 'vitrine'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  )
  with check (
    bucket_id = 'vitrine'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

-- -----------------------------------------------------------------------------
-- Privilégios
-- -----------------------------------------------------------------------------
revoke all on public.planos, public.pedidos from anon, authenticated, public;

grant select, insert, delete on public.planos to authenticated;
grant update (
  nome, descricao, preco_centavos, parcelas, itens, formularios, destaque, ativo, ordem
) on public.planos to authenticated;

grant select on public.pedidos to authenticated;
-- O barbeiro só muda o status (cancelar, reembolsar).
grant update (status) on public.pedidos to authenticated;

grant update (formularios, pagina_ativa, pagina) on public.perfis to authenticated;

revoke execute on function public.painel_dashboard(uuid, integer) from public, anon;
grant execute on function public.painel_dashboard(uuid, integer) to authenticated;
grant execute on function public.ficha_publica(text, text, uuid, uuid) to anon, authenticated;
grant execute on function public.enviar_ficha(text, jsonb) to anon, authenticated;
grant execute on function public.vitrine_publica(text) to anon, authenticated;
grant execute on function public.criar_pedido(text, jsonb) to anon, authenticated;
grant execute on function public.pedido_publico(uuid, uuid) to anon, authenticated;

revoke execute on all functions in schema privado from public, anon, authenticated;
grant execute on function
  privado.eh_admin(),
  privado.usuario_ativo(),
  privado.pode_gerir_diagnostico(text),
  privado.pode_subir_arquivo(text)
to anon, authenticated;
