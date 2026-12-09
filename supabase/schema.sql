-- Pequenos Gênios: tabela de compras (mesmo projeto Supabase do Lumi Foco).
-- Cole tudo no Supabase em: SQL Editor > New query > Run. Pode rodar de novo sem problema.
--
-- Separada da tabela "assinaturas" do Lumi Foco: comprar um app NÃO libera o outro.
-- Gravada pela função pg-greenn-webhook (chave de serviço) e pelo admin.
-- Guardamos o mínimo: e-mail do comprador e situação da compra (LGPD).

create table if not exists public.compras_pequenos_genios (
  email         text primary key,          -- e-mail usado na compra da Greenn (minúsculo)
  ativo         boolean not null default false,
  status        text,                      -- último status recebido (paid, refunded, manual...)
  produto_id    text,
  venda_id      text,
  atualizado_em timestamptz not null default now()
);
alter table public.compras_pequenos_genios enable row level security;

-- Cada responsável só lê a compra do próprio e-mail.
drop policy if exists "pg ler propria compra" on public.compras_pequenos_genios;
create policy "pg ler propria compra" on public.compras_pequenos_genios
  for select to authenticated
  using (email = lower(auth.jwt() ->> 'email'));

-- Admin (tabela public.admins do Lumi Foco) pode ver, liberar, bloquear e apagar acessos.
drop policy if exists "pg admin gerencia compras" on public.compras_pequenos_genios;
create policy "pg admin gerencia compras" on public.compras_pequenos_genios
  for all to authenticated
  using (public.sou_admin()) with check (public.sou_admin());

revoke all on public.compras_pequenos_genios from anon, authenticated;
grant select, insert, update, delete on public.compras_pequenos_genios to authenticated;
grant all on public.compras_pequenos_genios to service_role;
