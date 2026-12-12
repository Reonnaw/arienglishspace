"use server";

import { revalidatePath } from "next/cache";
import { findLesson, PLACEMENT_ID, placementQuiz } from "@/lib/content";
import { getUser } from "@/lib/supabase/server";

// Saves a quiz result, keeping the learner's best score.
export async function saveProgress(lessonId: string, score: number) {
  const total = lessonId === PLACEMENT_ID ? placementQuiz.length : (await findLesson(lessonId))?.lesson.quiz.length;
  if (!total || !Number.isInteger(score) || score < 0 || score > total) return { saved: false };

  const { supabase, user } = await getUser();
  if (!user) return { saved: false };

  const { data: best } = await supabase
    .from("lesson_progress")
    .select("score")
    .eq("lesson_id", lessonId)
    .maybeSingle();
  // Placement always records the latest result; lessons keep the best one.
  if (best && best.score >= score && lessonId !== PLACEMENT_ID) return { saved: true };

  const { error } = await supabase
    .from("lesson_progress")
    .upsert({ user_id: user.id, lesson_id: lessonId, score, total, updated_at: new Date().toISOString() });
  if (error) return { saved: false };
  revalidatePath("/", "layout");
  return { saved: true };
}
