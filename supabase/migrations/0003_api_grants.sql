-- Newer Supabase projects no longer expose new public tables to the Data API automatically,
-- so grant access explicitly. Row-level security still decides which rows each user can touch.

grant select on public.classes to anon, authenticated;
grant insert, update, delete on public.classes to authenticated; -- RLS limits writes to admins

grant select, insert, update on public.lesson_progress to authenticated; -- RLS limits rows to their owner
