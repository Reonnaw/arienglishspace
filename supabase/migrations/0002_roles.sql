-- Roles: every account is a 'user'; admins can manage the live class schedule.
-- Run in Supabase → SQL Editor after 0001_init.sql.

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  role text not null default 'user' check (role in ('user', 'admin')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- Learners can read their own role. There is deliberately no insert/update policy,
-- so nobody can change a role from the app; do it in the SQL Editor.
create policy "Read own profile" on public.profiles
  for select to authenticated using ((select auth.uid()) = id);

grant select on public.profiles to authenticated;

-- Every new sign-up gets a 'user' profile.
create function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id) values (new.id);
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Accounts created before this migration.
insert into public.profiles (id) select id from auth.users on conflict do nothing;

-- Used by RLS policies; security definer so it can read profiles regardless of the caller's policies.
create function public.is_admin() returns boolean
language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.profiles where id = (select auth.uid()) and role = 'admin');
$$;

grant execute on function public.is_admin() to authenticated;

create policy "Admins add classes" on public.classes
  for insert to authenticated with check ((select public.is_admin()));
create policy "Admins edit classes" on public.classes
  for update to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "Admins delete classes" on public.classes
  for delete to authenticated using ((select public.is_admin()));

-- Make the owner an admin. Only a confirmed account is promoted, so nobody can claim
-- admin by signing up with this address first. If you register later, run this again.
update public.profiles set role = 'admin'
where id in (
  select id from auth.users
  where email = 'kusnadin1294@gmail.com' and email_confirmed_at is not null
);
