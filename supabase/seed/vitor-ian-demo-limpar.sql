-- =============================================================================
-- Tira o conteúdo de teste de /vitor-ian (ver vitor-ian-demo.sql).
-- Os clientes, pedidos e avaliações de teste saem. Na página, saem só os
-- itens de exemplo: o que o barbeiro já tiver trocado ou escrito fica.
-- =============================================================================

delete from public.avaliacoes where id::text like 'de00%';
delete from public.diagnosticos where id::text like 'de00%';
delete from public.pedidos where id::text like 'de00%';

update public.perfis
set pagina = jsonb_set(
  pagina,
  '{antes_depois}',
  coalesce((
    select jsonb_agg(a)
    from jsonb_array_elements(pagina -> 'antes_depois') a
    where a ->> 'antes' not like '/img/demo/%'
  ), '[]'::jsonb)
)
where slug = 'vitor-ian' and pagina ? 'antes_depois';
