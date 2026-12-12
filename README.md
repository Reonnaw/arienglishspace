# Ari English Space

A free English learning website: General English, TOEFL and IELTS lessons with instant-feedback quizzes, a placement test, live class schedules and progress-based missions.

Built with Next.js 16 (App Router), Tailwind CSS 4 and Supabase.

## Getting started

1. Install dependencies:

   ```bash
   pnpm install
   ```

2. Copy `.env.example` to `.env.local` and fill in your Supabase project URL and publishable key (Supabase → Project Settings → API).

3. In the Supabase SQL Editor, run the migrations in order:
   - `supabase/migrations/0001_init.sql`: lesson progress and live classes
   - `supabase/migrations/0002_roles.sql`: user/admin roles
   - `supabase/migrations/0003_api_grants.sql`: Data API access for the tables
   - `supabase/migrations/0004_custom_modules.sql`: modules created from the Admin page

4. In Supabase → Authentication → URL Configuration, add `http://localhost:3000/auth/callback` (and your production URL) as a redirect URL.

5. Start the dev server and open [http://localhost:3000](http://localhost:3000):

   ```bash
   pnpm dev
   ```

## Project structure

| Path | What lives there |
| --- | --- |
| `app/page.tsx` | Launchpad (entry screen) |
| `app/(marketing)/` | Home, About and Missions pages |
| `app/(app)/` | Modules, lessons, placement test, live classes and admin |
| `app/auth/` | Login, register and the email confirmation callback |
| `lib/content/` | All lesson content (edit these files to change lessons) |
| `lib/supabase/` | Supabase server client and data helpers |
| `supabase/migrations/` | Database schema and row-level security policies |

## Roles

Every account is a `user`. Admins see an **Admin** link in the navbar where they can create, edit and delete modules and schedule live classes. Roles can only be changed from the Supabase SQL Editor.
