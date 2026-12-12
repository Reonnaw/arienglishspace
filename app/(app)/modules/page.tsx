import Link from "next/link";
import { getModules, tracks, PLACEMENT_ID } from "@/lib/content";
import { getProgress } from "@/lib/supabase/server";
import ModuleCard from "@/components/module-card";
import Card from "@/components/card";
import Button from "@/components/button";
import Spark from "@/components/spark";

const levels = [
  { label: "Basic English", key: "Basic" },
  { label: "Intermediate English", key: "Intermediate" },
  { label: "Upper-Intermediate English", key: "Upper-Intermediate" },
] as const;


export default async function ModulesPage({
  searchParams,
}: {
  searchParams: Promise<{ track?: string }>;
}) {
  const { track: param } = await searchParams;
  const active = tracks.find((t) => t.id === param) ?? tracks[0];
  const { user, progress } = await getProgress();
  const name = (user?.user_metadata?.name as string | undefined)?.split(" ")[0] ?? "Astro";
  const inTrack = (await getModules()).filter((m) => m.track === active.id);
  const tookPlacement = progress.has(PLACEMENT_ID);

  return (
    <div className="mx-auto max-w-6xl px-4">
      <section className="pebble console-texture mb-8 border-2 border-primary bg-white p-8 shadow-[6px_6px_0_0_rgba(207,0,94,0.45)]">
        <h1 className="text-groovy text-4xl sm:text-5xl">
          {user ? `Welcome back, ${name}!` : "Welcome, Astro!"}
        </h1>
        <p className="mt-3 max-w-2xl text-text-dark/65">
          Every module is a few short lessons. Each lesson takes about 10 minutes: read the
          explanation, try the listening or reading, then check yourself with a quick quiz.
        </p>
        {!tookPlacement && (
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Button href="/placement">
              <Spark size={16} /> Find my level (5 min)
            </Button>
            <span className="text-sm text-text-dark/50">Not sure where to start? Take the free level test.</span>
          </div>
        )}
      </section>

      <section aria-labelledby="choose-path" className="mb-10">
        <h2 id="choose-path" className="mb-4 text-sm font-bold uppercase tracking-widest text-primary">
          Choose your path
        </h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {tracks.map((t) => {
            const on = t.id === active.id;
            return (
              <Link
                key={t.id}
                href={`/modules?track=${t.id}`}
                scroll={false}
                aria-current={on ? "page" : undefined}
                className={`pebble-alt flex flex-col gap-1 border-2 p-5 transition-all ${
                  on
                    ? "border-primary bg-primary text-white shadow-[6px_6px_0_0_#cfd72a]"
                    : "border-primary/30 bg-white hover:border-primary hover:shadow-[4px_4px_0_0_rgba(207,0,94,0.45)]"
                }`}
              >
                <span className="text-2xl" aria-hidden="true">{t.icon}</span>
                <span className="text-lg font-bold">{t.label}</span>
                <span className={`text-sm ${on ? "text-white/85" : "text-text-dark/60"}`}>{t.who}</span>
              </Link>
            );
          })}
        </div>
        <p className="mt-4 text-sm text-text-dark/60">{active.blurb}</p>
      </section>

      {active.id === "general" ? (
        levels.map((g) => {
          const list = inTrack.filter((m) => m.level === g.key);
          return (
            <section key={g.key} className="mb-12">
              <div className="reveal mb-4 flex items-baseline justify-between border-b-2 border-dashed border-primary/25 pb-2">
                <h2 className="text-groovy text-3xl sm:text-4xl">{g.label}</h2>
                <span className="text-sm font-semibold text-text-dark/40">{list.length} modules</span>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {list.map((m) => (
                  <ModuleCard key={m.id} m={m} progress={progress} />
                ))}
              </div>
            </section>
          );
        })
      ) : (
        <section className="mb-12">
          <div className="reveal mb-4 flex items-baseline justify-between border-b-2 border-dashed border-primary/25 pb-2">
            <h2 className="text-groovy text-3xl sm:text-4xl">{active.label} roadmap</h2>
            <span className="text-sm font-semibold text-text-dark/40">Follow the steps in order</span>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {inTrack.map((m, i) => (
              <ModuleCard key={m.id} m={m} progress={progress} step={i + 1} />
            ))}
          </div>
          <Card texture className="mt-8 text-sm text-text-dark/65">
              <strong className="text-text-dark">Beginner tip:</strong> TOEFL and IELTS lessons expect
              around an intermediate level. If the quizzes feel hard, spend a few weeks on{" "}
              <Link href="/modules?track=general" className="font-bold text-primary underline">
                General English
              </Link>{" "}
              first. It will make test prep much easier.
            </Card>
        </section>
      )}
    </div>
  );
}
