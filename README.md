# Método VIC — diagnóstico visagista

Formulário de diagnóstico do Método VIC (o mesmo roteiro do site do Max:
escuta ativa, perfil comportamental, estilo desejado) com envio de fotos, quatro
formulários de serviço (coloração e estilo, vestimenta, acessórios, perfumes),
uma página de vendas por barbeiro com planos e checkout, indicação automática de
relógios, acessórios e perfumes a partir de um catálogo, e um painel para o
Max/equipe (admin) e para os barbeiros visagistas.

## Como funciona

| Quem                 | Onde                               | O que faz                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| -------------------- | ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Cliente              | `/diagnostico/<link-do-barbeiro>`  | Passo 1: diagnóstico e resultado. Passo 2: as 6 fotos (frente, perfis, 45°, costas), tiradas na hora pela câmera guiada ou da galeria. Passo 3: referências (opcional).                                                                                                                                                                                                                                                                                                                                                                                                                         |
| Cliente              | `/avaliacao/<link-do-barbeiro>`    | Depois do atendimento: nota de 1 a 5, recomendação de 0 a 10, comentário e as perguntas do barbeiro. Com `?d=<id>` fica ligada ao diagnóstico.                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Cliente              | `/<link-do-barbeiro>`              | Página de vendas do barbeiro: apresentação, números, antes e depois, planos, como funciona, depoimentos, perguntas frequentes. Sempre em português (sem seletor de idioma). O cliente escolhe um plano e paga ali mesmo (Pix ou cartão). **O pagamento ainda é de demonstração**: nada é cobrado.                                                                                                                                                                                                                                                                                               |
| Cliente              | `/pedido/<id>?t=<token>`           | Página do pedido, aberta logo depois do pagamento: recibo e os formulários que o plano liberou, com o andamento de cada um.                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Cliente              | `/<link-do-barbeiro>/<formulário>` | Formulários de serviço: `coloracao` (coloração, estilo e paleta num só), `vestimenta`, `acessorios`, `perfumes`. Links antigos `/estilo` e `/paleta` redirecionam para `/coloracao`. Abertos por link se o barbeiro deixar; senão, só pelo pedido (`?p=<pedido>&t=<token>`).                                                                                                                                                                                                                                                                                                                    |
| Barbeiro             | `/painel`                          | **Visão geral** (respostas, receita, vendas e nota no período), **Respostas** (todos os formulários, com filtro por tipo; acessórios e perfumes já vêm com 3 indicações do catálogo, que o barbeiro pode trocar e mandar no WhatsApp), **Clientes** (cada cliente com formulários, indicações, pedidos e avaliações), **Minha página** (textos, foto, cor livre, fonte, fundo claro/escuro, botões, seções, antes e depois, depoimentos, FAQ e planos; publicar), **Vendas** (pedidos e andamento dos formulários), **Formulários** (endereço e quais ficam abertos por link) e **Avaliações**. |
| Admin (Max e equipe) | `/painel`                          | Vê todos os diagnósticos, clientes e barbeiros; aprova, recusa, exclui cadastro nunca aprovado, desativa, promove a admin, edita links e transfere diagnósticos. Mantém o **Catálogo** de relógios, acessórios e perfumes usado nas indicações.                                                                                                                                                                                                                                                                                                                                                 |

Formulário, login e painel funcionam em português, inglês e espanhol (seletor
de idioma no topo do formulário/login e no menu do painel). Os textos ficam em
`src/i18n/<idioma>/index.js`, `src/i18n/<idioma>/servicos.js` (página de vendas,
pedidos, formulários de serviço) e `src/i18n/<idioma>/gestao.js` (clientes,
catálogo, indicações, recusa de barbeiros, opções novas da página). A página de
vendas do barbeiro é sempre em português, mesmo com outro idioma escolhido.

Barbeiro novo se cadastra em `/cadastro` e fica **aguardando aprovação** até um
admin liberar em **Barbeiros**.

Cada barbeiro já nasce com a página de vendas preenchida (textos sugeridos) e
três planos (Visagismo Essencial R$ 197, Imagem Completa R$ 497, Consultoria
Total R$ 997). A página só vai ao ar quando ele termina a configuração em
**Minha página**: endereço, WhatsApp, apresentação revisada, planos confirmados
e pelo menos um plano ativo com preço. O banco recusa publicar sem isso.

## Instalar

```bash
npm install
cp .env.example .env   # preencha com o projeto Supabase
npm run dev
```

## Supabase (projeto `metodo-vic`, ref `bfwzmkrdyngmmgiwbzcs`)

A migration inicial de `supabase/migrations/` já está aplicada. A de avaliações
(`20261115120000_avaliacoes.sql`) precisa ser rodada no SQL Editor antes do
deploy que inclui a tela de avaliações. Depois dela, rode
`20261207120000_servicos_vitrine.sql` (formulários de serviço, página de vendas,
planos, pedidos e o dashboard) **antes** do deploy desta versão: as telas novas
chamam funções que só existem a partir dela. Em seguida,
`20261208120000_catalogo_clientes.sql` (une coloração/estilo/paleta num
formulário, cria o catálogo com 127 itens e as indicações, as opções novas da
página e a recusa de barbeiros). As migrations vão sempre em ordem. Há um admin
(`vitor.ian@nairo.com.br`). Para promover outra conta a admin pelo SQL Editor:

```sql
update public.perfis set papel = 'admin', ativo = true where email = '...';
```

Depois disso, os admins aprovam e promovem pelo painel (**Barbeiros**).

Para encher a página `vitor-ian` com conteúdo de teste (antes e depois
ilustrados, depoimentos, perguntas, um pedido, cinco formulários e duas
avaliações), rode `supabase/seed/vitor-ian-demo.sql` no SQL Editor. Ele pode ser
rodado de novo sem duplicar. Para tirar tudo, `supabase/seed/vitor-ian-demo-limpar.sql`.
As fotos de antes e depois são ilustrações em `public/img/demo/`: troque por
fotos reais (com autorização do cliente) em **Minha página → Conteúdo**.

Ajustes que só existem no dashboard (**Authentication**):

- **URL Configuration** → Site URL = `https://www.metodovic.com`;
  Redirect URLs = `https://www.metodovic.com/entrar`,
  `https://www.metodovic.com/redefinir-senha` e, para desenvolvimento,
  `http://localhost:9000/**`.
- **Providers → Email**: manter "Confirm email" ligado; senha mínima 8;
  ligar "Secure password change".
- **Attack Protection**: ligar "Leaked password protection".
- **SMTP**: configurar um SMTP próprio (o padrão do Supabase manda poucos
  e-mails por hora).

## Cloudflare Pages

- Build command: `npm run build`
- Output directory: `dist/spa`
- Variáveis (Production e Preview): `QCLI_SUPABASE_URL`, `QCLI_SUPABASE_KEY`,
  `QCLI_SITE_URL=https://www.metodovic.com` e `NODE_VERSION=24` (o `.node-version` do projeto também fixa o 24). As `QCLI_` entram no bundle na hora do
  build: mudou alguma, faça um novo deploy.
- `public/_redirects` manda toda rota para o `index.html` (rotas em modo
  history) e `public/_headers` aplica os cabeçalhos de segurança. A CSP do
  `_headers` fixa o host do Supabase: trocou de projeto, atualize lá.

## Segurança, em resumo

- O cliente é anônimo e **nunca lê** nada: grava pelas funções
  `enviar_diagnostico`, `registrar_arquivo` e `finalizar_envio`, com um token
  gerado no aparelho dele. Tudo o que ele manda é validado no banco (formato,
  tamanhos, valores) e há limite de envios por link (20 a cada 10 min).
- No bucket (privado) o cliente só **cria** arquivos na pasta `<id>/<token>/`,
  com nome e extensão conferidos e no máximo 40 por pasta. Ler, trocar e apagar
  é só do barbeiro dono e dos admins, por URL assinada de 1 hora.
- Tabelas: anon não tem acesso nenhum; logado lê o que o RLS deixa e edita só
  as colunas de gestão (status, anotações, dados do perfil). Respostas do
  cliente e tokens não mudam pelo painel.
- Página de vendas e pedidos: o cliente compra por `criar_pedido`, que guarda
  só os 4 últimos dígitos e a bandeira do cartão (o número nunca sai do
  aparelho). O pedido abre os formulários do plano por id + token; pedido
  cancelado ou reembolsado deixa de abrir. Cada formulário é respondido uma
  vez por pedido.
- O pagamento é simulado (`simulado = true` em todo pedido). Cartão com final
  0002 é recusado, para testar o erro. Ligar um gateway de verdade é trocar o
  `criar_pedido` por uma Edge Function que confirma o pagamento antes de gravar.
- Barbeiro desativado perde o acesso aos diagnósticos e o link dele para de
  receber respostas. Ninguém se rebaixa nem se desativa sozinho.
