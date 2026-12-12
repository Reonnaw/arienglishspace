-- Modules created by admins from the Admin page. Built-in modules stay in lib/content;
-- the app shows both. Lessons are stored as JSON in the same shape as lib/content/types.ts
-- and are validated by the app before they are saved.

create table public.custom_modules (
  id text primary key check (id ~ '^c-[a-z0-9]{8}$'),
  track text not null check (track in ('general', 'toefl', 'ielts')),
  title text not null,
  description text not null,
  level text not null check (level in ('Basic', 'Intermediate', 'Upper-Intermediate')),
  skill text not null,
  lessons jsonb not null default '[]',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.custom_modules enable row level security;

create policy "Anyone can read modules" on public.custom_modules
  for select to anon, authenticated using (true);
create policy "Admins add modules" on public.custom_modules
  for insert to authenticated with check ((select public.is_admin()));
create policy "Admins edit modules" on public.custom_modules
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admins delete modules" on public.custom_modules
  for delete to authenticated using ((select public.is_admin()));

grant select on public.custom_modules to anon, authenticated;
grant insert, update, delete on public.custom_modules to authenticated; -- RLS limits writes to admins
