-- Ari English Space: run once in Supabase → SQL Editor (or `supabase db push`).
-- Lesson content lives in the app (lib/content); the database stores learners' progress and live classes.

create table public.lesson_progress (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  lesson_id text not null,
  score int not null check (score >= 0),
  total int not null check (total > 0 and score <= total),
  updated_at timestamptz not null default now(),
  primary key (user_id, lesson_id)
);

alter table public.lesson_progress enable row level security;

create policy "Learners read their own progress" on public.lesson_progress
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Learners add their own progress" on public.lesson_progress
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "Learners update their own progress" on public.lesson_progress
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

create table public.classes (
  id uuid primary key default gen_random_uuid(),
  topic text not null,
  level text not null default 'All levels',
  starts_at timestamptz not null,
  meet_link text not null,
  created_at timestamptz not null default now()
);

alter table public.classes enable row level security;

-- Anyone can see the schedule; add or edit classes from the Supabase dashboard (service role bypasses RLS).
create policy "Anyone can read classes" on public.classes
  for select to anon, authenticated using (true);

-- Sample schedule (times in UTC; 12:00 UTC = 19:00 WIB).
insert into public.classes (topic, level, starts_at, meet_link) values
  ('Small Talk Mastery', 'Basic', date_trunc('day', now()) + interval '1 day 12 hours', 'https://meet.google.com/abc-defg-hij'),
  ('Grammar Bootcamp: Tenses', 'Intermediate', date_trunc('day', now()) + interval '3 days 12 hours', 'https://meet.google.com/abc-defg-hij'),
  ('TOEFL Structure Drill', 'TOEFL', date_trunc('day', now()) + interval '5 days 11 hours 30 minutes', 'https://meet.google.com/abc-defg-hij'),
  ('IELTS Speaking Part 2 Practice', 'IELTS', date_trunc('day', now()) + interval '8 days 12 hours', 'https://meet.google.com/abc-defg-hij');
