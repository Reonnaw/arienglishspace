import Link from "next/link";
import { notFound } from "next/navigation";
import { findLesson } from "@/lib/content";
import { getUser } from "@/lib/supabase/server";
import Card from "@/components/card";
import Badge from "@/components/badge";
import Spark from "@/components/spark";
import ListenPlayer from "@/components/listen-player";
import Quiz from "@/components/quiz";

function StepTitle({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <h2 className="reveal text-groovy mb-4 mt-12 flex items-center gap-3 text-3xl">
      <span className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-primary bg-accent-yellow font-sans text-base font-bold text-text-dark [text-shadow:none] [-webkit-text-stroke:0]">
        {n}
      </span>
      {children}
    </h2>
  );
}

const paragraphs = (text: string) =>
  text.split("\n\n").map((p, i) => (
    <p key={i} className="mt-3 whitespace-pre-line leading-relaxed text-text-dark/75 first:mt-0">
      {p}
    </p>
  ));

export default async function LessonPage({ params }: { params: Promise<{ id: string; lesson: string }> }) {
  const { id, lesson: lessonId } = await params;
  const found = await findLesson(lessonId);
  if (!found || found.module.id !== id) notFound();
  const { module: mod, lesson, next } = found;
  const { user } = await getUser();

  const index = mod.lessons.indexOf(lesson);
  const practice = lesson.listen || lesson.read || lesson.task;
  let step = 1;

  return (
    <div className="mx-auto max-w-3xl px-4">
      <nav aria-label="Breadcrumb" className="mb-4 text-sm font-bold text-primary">
        <Link href={`/modules/${mod.id}`} className="hover:underline">
          ← {mod.title}
        </Link>
      </nav>

      <header className="pebble console-texture border-2 border-primary bg-white p-6 shadow-[6px_6px_0_0_rgba(207,0,94,0.55)] sm:p-8">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-text-dark/50">
          <Badge>
            Lesson {index + 1} of {mod.lessons.length}
          </Badge>
          <span>⏱ about {lesson.minutes} min</span>
        </div>
        <h1 className="text-groovy mt-3 text-4xl sm:text-5xl">{lesson.title}</h1>
        <p className="mt-4 font-semibold text-text-dark">
          <span className="text-primary">Your goal:</span> {lesson.goal}
        </p>
        {lesson.hint && (
          <p className="mt-4 rounded-2xl border-2 border-dashed border-accent-yellowgreen bg-accent-yellow/50 px-4 py-3 text-sm text-text-dark/80">
            <strong>💡 Tips:</strong> {lesson.hint}
          </p>
        )}
      </header>

      <StepTitle n={step++}>Learn</StepTitle>
      <div className="flex flex-col gap-6">
        {lesson.sections.map((s) => (
          <Card key={s.heading} texture>
            <h3 className="mb-3 flex items-center gap-2 text-xl font-bold text-text-dark">
              <Spark size={18} /> {s.heading}
            </h3>
            {paragraphs(s.body)}
            {s.examples && (
              <ul className="mt-4 flex flex-col gap-2">
                {s.examples.map((e) => (
                  <li key={e} className="rounded-xl bg-bg-light/70 px-4 py-2 text-sm font-medium text-text-dark">
                    {e}
                  </li>
                ))}
              </ul>
            )}
          </Card>
        ))}
      </div>

      {practice && <StepTitle n={step++}>Practice</StepTitle>}
      <div className="flex flex-col gap-6">
        {lesson.listen && (
          <Card texture>
            <h3 className="mb-1 text-xl font-bold text-text-dark">🎧 Listen: {lesson.listen.title}</h3>
            <p className="mb-4 text-sm text-text-dark/55">
              Listen once for the general idea, then a second time for details. The quiz below asks about it.
            </p>
            <ListenPlayer script={lesson.listen.script} />
          </Card>
        )}
        {lesson.read && (
          <Card texture>
            <h3 className="mb-3 text-xl font-bold text-text-dark">📖 Read: {lesson.read.title}</h3>
            <div className="rounded-2xl bg-bg-offwhite p-5">{paragraphs(lesson.read.text)}</div>
          </Card>
        )}
        {lesson.task && (
          <Card texture>
            <h3 className="mb-3 text-xl font-bold text-text-dark">
              {lesson.task.kind === "Speaking" ? "🎤 Speaking task" : "✍️ Writing task"}
            </h3>
            <p className="font-semibold leading-relaxed text-text-dark">{lesson.task.prompt}</p>
            <p className="mt-2 text-sm text-text-dark/55">
              {lesson.task.kind === "Speaking"
                ? "Say your answer out loud. Recording yourself on your phone helps a lot."
                : "Write your answer on paper or in a notes app before you look at the model."}
            </p>
            <details className="mt-4">
              <summary className="cursor-pointer text-sm font-bold text-primary">Show the model answer</summary>
              <div className="mt-3 rounded-2xl bg-bg-offwhite p-5 text-sm">{paragraphs(lesson.task.model)}</div>
              {lesson.task.kind === "Speaking" && (
                <div className="mt-3">
                  <p className="mb-2 text-xs font-bold uppercase tracking-widest text-primary">Hear the model answer</p>
                  <ListenPlayer script={lesson.task.model} transcript={false} />
                </div>
              )}
            </details>
            <h4 className="mt-5 text-sm font-bold uppercase tracking-widest text-primary">Self-check</h4>
            <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
              {lesson.task.checklist.map((c) => (
                <li key={c} className="flex items-start gap-2 text-sm text-text-dark/70">
                  <span aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 rounded border-2 border-primary/40" />
                  {c}
                </li>
              ))}
            </ul>
          </Card>
        )}
      </div>

      <StepTitle n={step++}>Quick quiz</StepTitle>
      <Quiz
        key={lesson.id}
        lessonId={lesson.id}
        questions={lesson.quiz}
        loggedIn={!!user}
        next={
          next
            ? { href: `/modules/${mod.id}/${next.id}`, label: "Next lesson" }
            : { href: `/modules?track=${mod.track}`, label: "Pick your next module" }
        }
      />
    </div>
  );
}
