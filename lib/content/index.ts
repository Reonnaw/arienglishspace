import { general } from "./general";
import { toefl } from "./toefl";
import { ielts } from "./ielts";
import { cache } from "react";
import { createClient } from "@/lib/supabase/server";
import { parseModule } from "./validate";
import type { Module, Track } from "./types";

export type { Module, Lesson, Question, Track, Level } from "./types";

export const builtInModules: Module[] = [...general, ...toefl, ...ielts];

export const isCustomModule = (id: string) => id.startsWith("c-");

// Built-in modules plus the ones admins create (Supabase custom_modules), fetched once per request.
// If the table is missing or unreachable, the built-in modules still show.
export const getModules = cache(async (): Promise<Module[]> => {
  const supabase = await createClient();
  const { data } = await supabase.from("custom_modules").select("*").order("created_at");
  const custom = (data ?? []).flatMap((row) => {
    const m = parseModule(row, row.id);
    return typeof m === "string" ? [] : [m];
  });
  return [...builtInModules, ...custom];
});

export const tracks: { id: Track; label: string; short: string; blurb: string; who: string; icon: string }[] = [
  { id: "general", label: "General English", short: "General", icon: "💬", who: "I'm new to English, or want to speak more confidently", blurb: "Everyday English from your first hello to fluent discussions." },
  { id: "toefl", label: "TOEFL Prep", short: "TOEFL", icon: "🎓", who: "I need a TOEFL score for campus, scholarship, or study abroad", blurb: "For TOEFL iBT (2026 format) and TOEFL ITP, the test many Indonesian campuses use." },
  { id: "ielts", label: "IELTS Prep", short: "IELTS", icon: "✈️", who: "I'm preparing for IELTS to study, work, or live abroad", blurb: "For IELTS Academic and General Training: study abroad, work, and migration." },
];

export const getModule = async (id: string) => (await getModules()).find((m) => m.id === id);

export const findLesson = async (lessonId: string) => {
  for (const m of await getModules()) {
    const i = m.lessons.findIndex((l) => l.id === lessonId);
    if (i >= 0) return { module: m, lesson: m.lessons[i], next: m.lessons[i + 1] };
  }
};

export { PLACEMENT_ID, placementQuiz, placementLevel } from "./placement";
