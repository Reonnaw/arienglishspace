import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function createClient() {
  const cookieStore = await cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
    {
      cookies: {
        getAll: () => cookieStore.getAll(),
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options));
          } catch {
            // Called from a Server Component, where cookies are read-only; proxy.ts refreshes the session instead.
          }
        },
      },
    },
  );
}

export async function getUser() {
  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  return { supabase, user: data.user };
}

export async function getAdmin() {
  const { supabase, user } = await getUser();
  if (!user) return { supabase, user, isAdmin: false };
  const { data } = await supabase.from("profiles").select("role").eq("id", user.id).maybeSingle();
  return { supabase, user, isAdmin: data?.role === "admin" };
}

// Best score per lesson for the signed-in user, keyed by lesson_id.
export async function getProgress() {
  const { supabase, user } = await getUser();
  const progress = new Map<string, { score: number; total: number }>();
  if (!user) return { user, progress };
  const { data } = await supabase.from("lesson_progress").select("lesson_id, score, total");
  data?.forEach((r) => progress.set(r.lesson_id, { score: r.score, total: r.total }));
  return { user, progress };
}
