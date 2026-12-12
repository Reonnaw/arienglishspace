"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { parseModule } from "@/lib/content/validate";
import { getAdmin } from "@/lib/supabase/server";
import { CLASS_LEVELS } from "@/lib/class-levels";

export type ClassFormState = { error?: string; ok?: boolean } | undefined;

// RLS also blocks non-admins; this check just gives a clear error message.
export async function addClass(_: ClassFormState, form: FormData): Promise<ClassFormState> {
  const { supabase, isAdmin } = await getAdmin();
  if (!isAdmin) return { error: "Only admins can add classes." };

  const topic = String(form.get("topic") ?? "").trim();
  const level = String(form.get("level") ?? "");
  const date = String(form.get("date") ?? "");
  const time = String(form.get("time") ?? "");
  const link = String(form.get("meet_link") ?? "").trim();

  if (!topic || topic.length > 120) return { error: "Topic is required (max 120 characters)." };
  if (!CLASS_LEVELS.includes(level)) return { error: "Pick a level." };
  if (!/^https:\/\/\S+$/.test(link)) return { error: "The meeting link must start with https://" };
  const startsAt = new Date(`${date}T${time}:00+07:00`); // form times are WIB
  if (Number.isNaN(startsAt.getTime())) return { error: "Pick a valid date and time." };

  const { error } = await supabase.from("classes").insert({ topic, level, starts_at: startsAt.toISOString(), meet_link: link });
  if (error) return { error: error.message };
  revalidatePath("/admin");
  revalidatePath("/classes");
  return { ok: true };
}

export async function deleteClass(id: string) {
  const { supabase, isAdmin } = await getAdmin();
  if (!isAdmin) return;
  await supabase.from("classes").delete().eq("id", id);
  revalidatePath("/admin");
  revalidatePath("/classes");
}

export type ModuleFormState = { error?: string } | undefined;

// The editor posts the whole module as JSON; parseModule is the gatekeeper for its shape and sizes.
export async function saveModule(_: ModuleFormState, form: FormData): Promise<ModuleFormState> {
  const { supabase, isAdmin } = await getAdmin();
  if (!isAdmin) return { error: "Only admins can save modules." };

  const existingId = String(form.get("id") ?? "");
  const id = existingId || `c-${crypto.randomUUID().replace(/-/g, "").slice(0, 8)}`;
  let draft: unknown;
  try {
    draft = JSON.parse(String(form.get("module") ?? ""));
  } catch {
    return { error: "Something went wrong reading the form. Please try again." };
  }
  const mod = parseModule(draft, id);
  if (typeof mod === "string") return { error: mod };

  const row = { ...mod, updated_at: new Date().toISOString() };
  const { error } = existingId
    ? await supabase.from("custom_modules").update(row).eq("id", id)
    : await supabase.from("custom_modules").insert(row);
  if (error) return { error: error.message };

  revalidatePath("/", "layout");
  redirect("/admin");
}

export async function deleteModule(id: string) {
  const { supabase, isAdmin } = await getAdmin();
  if (!isAdmin) return;
  await supabase.from("custom_modules").delete().eq("id", id);
  revalidatePath("/", "layout");
}
