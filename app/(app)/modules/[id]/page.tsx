import Link from "next/link";
import { notFound } from "next/navigation";
import { getModule, tracks } from "@/lib/content";
import { getProgress } from "@/lib/supabase/server";
import Button from "@/components/button";
import Card from "@/components/card";
import Badge from "@/components/badge";
import ProgressBar from "@/components/progress-bar";

export default async function ModuleDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const mod = await getModule(id);
  if (!mod) notFound();

  const { user, progress } = await getProgress();
  const track = tracks.find((t) => t.id === mod.track)!;
  const done = mod.lessons.filter((l) => progress.has(l.id)).length;
  const nextUp = mod.lessons.find((l) => !progress.has(l.id)) ?? mod.lessons[0];

  return (
    <div className="mx-auto max-w-3xl px-4">
      <Link href={`/modules?track=${mod.track}`} className="mb-4 inline-block text-sm font-bold text-primary hover:underline">
        ← {track.label}
      </Link>
      <Card texture>
        <div className="flex flex-wrap gap-2">
          <Badge>{mod.level}</Badge>
          <Badge spark={false}>{mod.skill}</Badge>
        </div>
        <h1 className="text-groovy mt-3 text-4xl">{mod.title}</h1>
        <p className="mt-3 leading-relaxed text-text-dark/65">{mod.description}</p>
        <div className="mt-5">
          {user ? (
            <ProgressBar value={(done / mod.lessons.length) * 100} label="Module progress" />
          ) : (
            <p className="text-sm text-text-dark/50">
              <Link href="/auth/login" className="font-bold text-primary underline">Log in</Link> to track
              your progress. You can still do every lesson without an account.
            </p>
          )}
        </div>
        <div className="mt-6">
          <Button href={`/modules/${mod.id}/${nextUp.id}`}>
            {done === 0 ? "Start lesson 1" : done === mod.lessons.length ? "Review from the start" : "Continue where I left off"}
          </Button>
        </div>
      </Card>

      <h2 className="text-groovy mb-4 mt-10 text-3xl">Lessons</h2>
      <ol className="flex flex-col gap-4">
        {mod.lessons.map((l, i) => {
          const p = progress.get(l.id);
          return (
            <li key={l.id} className="reveal">
              <Link
                href={`/modules/${mod.id}/${l.id}`}
                className="pebble-alt flex items-center gap-4 border-2 border-primary/25 bg-white p-4 transition-all hover:border-primary hover:shadow-[4px_4px_0_0_rgba(207,0,94,0.45)]"
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold ${
                    p ? "border-accent-yellowgreen bg-accent-yellowgreen text-white" : "border-primary text-primary"
                  }`}
                  aria-label={p ? "Completed" : `Lesson ${i + 1}`}
                >
                  {p ? "✓" : i + 1}
                </span>
                <span className="flex-1">
                  <span className="block font-bold text-text-dark">{l.title}</span>
                  <span className="block text-sm text-text-dark/55">{l.goal}</span>
                </span>
                <span className="shrink-0 text-right text-xs font-semibold text-text-dark/45">
                  {l.minutes} min
                  {p && <span className="block text-primary">Best: {p.score}/{p.total}</span>}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
