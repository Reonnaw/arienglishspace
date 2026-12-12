import { placementQuiz, PLACEMENT_ID } from "@/lib/content";
import { getUser } from "@/lib/supabase/server";
import Quiz from "@/components/quiz";

export const metadata = { title: "Level Test - Ari ENGLISH SPACE" };

export default async function PlacementPage() {
  const { user } = await getUser();
  return (
    <div className="mx-auto max-w-3xl px-4">
      <section className="pebble console-texture mb-8 border-2 border-primary bg-white p-8 shadow-[6px_6px_0_0_rgba(207,0,94,0.45)]">
        <h1 className="text-groovy text-4xl sm:text-5xl">Find Your Level</h1>
        <p className="mt-3 text-text-dark/65">
          12 quick grammar and vocabulary questions, from easy to hard. It takes about 5 minutes.
          Don&apos;t worry about mistakes. This isn&apos;t an exam, it just tells us where you should start.
        </p>
        <p className="mt-2 text-sm text-text-dark/50">
          Tidak tahu jawabannya? Tidak apa-apa, pilih yang menurutmu paling benar.
        </p>
      </section>
      <Quiz lessonId={PLACEMENT_ID} questions={placementQuiz} loggedIn={!!user} placement />
    </div>
  );
}
