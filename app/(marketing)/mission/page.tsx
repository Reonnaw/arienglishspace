import Link from "next/link";
import { getModules, PLACEMENT_ID } from "@/lib/content";
import { getProgress } from "@/lib/supabase/server";
import MissionCard, { type Mission } from "@/components/mission-card";
import Card from "@/components/card";
import Spark from "@/components/spark";
import ProgressBar from "@/components/progress-bar";

const pct = (n: number, of: number) => (Math.min(n, of) / of) * 100;

export default async function MissionsPage() {
  const [{ user, progress }, modules] = await Promise.all([getProgress(), getModules()]);
  const lessons = modules.flatMap((m) => m.lessons.map((l) => ({ ...l, track: m.track })));
  const done = lessons.filter((l) => progress.has(l.id));
  const fullModules = modules.filter((m) => m.lessons.every((l) => progress.has(l.id))).length;
  const highScore = done.some((l) => {
    const p = progress.get(l.id)!;
    return p.score / p.total >= 0.8;
  });

  const missions: Mission[] = [
    { id: "placement", task: "Take the level test", tip: "5 minutes, 12 questions. Find out where to start.", progress: progress.has(PLACEMENT_ID) ? 100 : 0 },
    { id: "first", task: "Finish your first lesson", tip: "Any lesson counts. Complete its quiz.", progress: pct(done.length, 1) },
    { id: "score", task: "Score 80% or more on a lesson quiz", tip: "You can retry a quiz as many times as you like.", progress: highScore ? 100 : 0 },
    { id: "module", task: "Complete a whole module", tip: "Finish every lesson in one module.", progress: fullModules ? 100 : 0 },
    { id: "toefl", task: "Try a TOEFL lesson", tip: "Start with \"Meet the TOEFL\".", progress: done.some((l) => l.track === "toefl") ? 100 : 0 },
    { id: "ielts", task: "Try an IELTS lesson", tip: "Start with \"Meet the IELTS\".", progress: done.some((l) => l.track === "ielts") ? 100 : 0 },
    { id: "ten", task: "Finish 10 lessons", tip: `${Math.min(done.length, 10)} of 10 done.`, progress: pct(done.length, 10) },
  ];
  const completed = missions.filter((m) => m.progress >= 100).length;

  return (
    <div className="mx-auto max-w-3xl px-4">
      <section className="mb-8 text-center sm:text-left">
        <h1 className="text-groovy text-4xl sm:text-5xl">Galactic Goals</h1>
        <p className="mt-2 text-text-dark/60">
          Small goals that keep you moving. They update automatically when you finish lessons.
        </p>
      </section>

      {!user && (
        <Card texture className="mb-6 text-sm text-text-dark/65">
          <Link href="/auth/login" className="font-bold text-primary underline">Log in</Link> or{" "}
          <Link href="/auth/register" className="font-bold text-primary underline">create a free account</Link>{" "}
          to track your missions.
        </Card>
      )}

      <Card texture className="mb-8 flex items-center gap-4">
        <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-accent-yellow text-lg font-bold text-text-dark">
          <Spark size={16} className="absolute -right-1 -top-1 animate-spark-pulse" />
          {completed}/{missions.length}
        </div>
        <div className="flex-1">
          <p className="font-bold text-text-dark">Missions complete</p>
          <p className="mb-2 text-xs text-text-dark/50">{done.length} of {lessons.length} lessons finished</p>
          <ProgressBar value={pct(completed, missions.length)} label="Missions complete" />
        </div>
      </Card>

      <div className="flex flex-col gap-4">
        {missions.map((m) => (
          <MissionCard key={m.id} m={m} />
        ))}
      </div>
    </div>
  );
}
