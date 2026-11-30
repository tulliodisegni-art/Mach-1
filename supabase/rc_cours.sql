-- Apogée : table des cours (à coller une seule fois dans le SQL Editor de Supabase, projet Jobello).
-- Chaque compte ne voit et ne modifie que ses propres cours (RLS).
create table if not exists public.rc_cours (
  id uuid primary key,
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  matiere text not null default 'Divers' check (char_length(matiere) <= 80),
  categorie text not null default 'Général' check (char_length(categorie) <= 80),
  titre text not null check (char_length(titre) between 1 and 200),
  contenu text not null default '' check (char_length(contenu) <= 200000),
  images jsonb not null default '[]'::jsonb check (jsonb_typeof(images) = 'array' and jsonb_array_length(images) <= 24 and pg_column_size(images) <= 8000000),
  supprime boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists rc_cours_user_idx on public.rc_cours(user_id, updated_at);
alter table public.rc_cours enable row level security;
revoke all on public.rc_cours from anon;
grant select, insert, update, delete on public.rc_cours to authenticated;
drop policy if exists rc_cours_select on public.rc_cours;
drop policy if exists rc_cours_insert on public.rc_cours;
drop policy if exists rc_cours_update on public.rc_cours;
drop policy if exists rc_cours_delete on public.rc_cours;
create policy rc_cours_select on public.rc_cours for select to authenticated using (user_id = (select auth.uid()));
create policy rc_cours_insert on public.rc_cours for insert to authenticated with check (user_id = (select auth.uid()));
create policy rc_cours_update on public.rc_cours for update to authenticated using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
create policy rc_cours_delete on public.rc_cours for delete to authenticated using (user_id = (select auth.uid()));
