"use client";

import { useActionState, useState } from "react";
import { saveModule } from "@/app/(app)/admin/actions";
import type { Lesson, Module } from "@/lib/content/types";

// Editing works on a flat, string-only draft; toModule() turns it into the stored shape on submit.
type QuestionDraft = { q: string; options: string[]; answer: number; why: string };
type SectionDraft = { heading: string; body: string; examples: string };
type LessonDraft = {
  title: string;
  minutes: string;
  goal: string;
  hint: string;
  sections: SectionDraft[];
  listenTitle: string;
  listenScript: string;
  readTitle: string;
  readText: string;
  taskKind: "" | "Writing" | "Speaking";
  taskPrompt: string;
  taskModel: string;
  taskChecklist: string;
  quiz: QuestionDraft[];
};
type Draft = Pick<Module, "track" | "level"> & { title: string; description: string; skill: string; lessons: LessonDraft[] };

const blankQuestion = (): QuestionDraft => ({ q: "", options: ["", "", "", ""], answer: 0, why: "" });
const blankSection = (): SectionDraft => ({ heading: "", body: "", examples: "" });
const blankLesson = (): LessonDraft => ({
  title: "", minutes: "10", goal: "", hint: "", sections: [blankSection()],
  listenTitle: "", listenScript: "", readTitle: "", readText: "",
  taskKind: "", taskPrompt: "", taskModel: "", taskChecklist: "", quiz: [blankQuestion()],
});

const toDraft = (m: Module): Draft => ({
  title: m.title, description: m.description, track: m.track, level: m.level, skill: m.skill,
  lessons: m.lessons.map((l) => ({
    title: l.title, minutes: String(l.minutes), goal: l.goal, hint: l.hint ?? "",
    sections: l.sections.map((s) => ({ heading: s.heading, body: s.body, examples: (s.examples ?? []).join("\n") })),
    listenTitle: l.listen?.title ?? "", listenScript: l.listen?.script ?? "",
    readTitle: l.read?.title ?? "", readText: l.read?.text ?? "",
    taskKind: l.task?.kind ?? "", taskPrompt: l.task?.prompt ?? "", taskModel: l.task?.model ?? "",
    taskChecklist: (l.task?.checklist ?? []).join("\n"),
    quiz: l.quiz.map((q) => ({ ...q, options: [...q.options, "", "", ""].slice(0, Math.max(4, q.options.length)) })),
  })),
});

const splitLines = (s: string) => s.split("\n").map((x) => x.trim()).filter(Boolean);

function toModule(d: Draft) {
  return {
    ...d,
    lessons: d.lessons.map((l): Omit<Lesson, "id"> => ({
      title: l.title, minutes: Number(l.minutes), goal: l.goal, hint: l.hint,
      sections: l.sections.map((s) => ({ heading: s.heading, body: s.body, examples: splitLines(s.examples) })),
      ...(l.listenScript.trim() && { listen: { title: l.listenTitle || "Listening", script: l.listenScript } }),
      ...(l.readText.trim() && { read: { title: l.readTitle || "Reading", text: l.readText } }),
      ...(l.taskKind && { task: { kind: l.taskKind, prompt: l.taskPrompt, model: l.taskModel, checklist: splitLines(l.taskChecklist) } }),
      quiz: l.quiz.map((q) => {
        // Drop empty options and keep the correct answer pointing at the same text (-1 if it was empty).
        const kept = q.options.map((text, i) => ({ text: text.trim(), i })).filter((o) => o.text);
        return { q: q.q, why: q.why, options: kept.map((o) => o.text), answer: kept.findIndex((o) => o.i === q.answer) };
      }),
    })),
  };
}

const input =
  "w-full rounded-2xl border-2 border-primary/25 bg-bg-offwhite px-4 py-2.5 text-sm outline-none transition-colors focus:border-primary focus:bg-white";
const label = "flex flex-col gap-1.5 text-sm font-bold text-text-dark";
const small = "cursor-pointer rounded-full border-2 border-primary/30 px-3 py-1 text-xs font-bold text-primary hover:border-primary hover:bg-bg-light";
const hint = "font-normal text-text-dark/50";

export default function ModuleEditor({ module }: { module?: Module }) {
  const [draft, setDraft] = useState<Draft>(() =>
    module ? toDraft(module) : { title: "", description: "", track: "general", level: "Basic", skill: "", lessons: [blankLesson()] },
  );
  const [state, action, pending] = useActionState(saveModule, undefined);

  const edit = (fn: (d: Draft) => void) =>
    setDraft((d) => {
      const next = structuredClone(d);
      fn(next);
      return next;
    });

  return (
    <form action={action} noValidate className="flex flex-col gap-8">
      <input type="hidden" name="id" value={module?.id ?? ""} />
      <input type="hidden" name="module" value={JSON.stringify(toModule(draft))} />

      <fieldset className="pebble border-2 border-primary bg-white p-6 shadow-[6px_6px_0_0_rgba(207,0,94,0.55)]">
        <legend className="sr-only">Module details</legend>
        <h2 className="mb-4 text-xl font-bold text-text-dark">Module details</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className={`${label} sm:col-span-2`}>
            Title
            <input required maxLength={120} value={draft.title} onChange={(e) => edit((d) => void (d.title = e.target.value))} placeholder="e.g. Talking About Travel" className={input} />
          </label>
          <label className={`${label} sm:col-span-2`}>
            Short description
            <textarea required maxLength={400} rows={2} value={draft.description} onChange={(e) => edit((d) => void (d.description = e.target.value))} className={input} />
          </label>
          <label className={label}>
            Path
            <select value={draft.track} onChange={(e) => edit((d) => void (d.track = e.target.value as Draft["track"]))} className={input}>
              <option value="general">General English</option>
              <option value="toefl">TOEFL Prep</option>
              <option value="ielts">IELTS Prep</option>
            </select>
          </label>
          <label className={label}>
            Level
            <select value={draft.level} onChange={(e) => edit((d) => void (d.level = e.target.value as Draft["level"]))} className={input}>
              <option>Basic</option>
              <option>Intermediate</option>
              <option>Upper-Intermediate</option>
            </select>
          </label>
          <label className={label}>
            Skill <span className={hint}>(shown as a badge, e.g. Grammar, Speaking)</span>
            <input required maxLength={40} value={draft.skill} onChange={(e) => edit((d) => void (d.skill = e.target.value))} className={input} />
          </label>
        </div>
      </fieldset>

      {draft.lessons.map((l, li) => (
        <details key={li} open className="pebble-alt border-2 border-primary/40 bg-white p-6">
          <summary className="flex cursor-pointer items-center justify-between gap-3 text-lg font-bold text-text-dark">
            <span>Lesson {li + 1}{l.title && `: ${l.title}`}</span>
            {draft.lessons.length > 1 && (
              <button
                type="button"
                className={small}
                onClick={(e) => {
                  e.preventDefault(); // don't toggle the <details>
                  edit((d) => void d.lessons.splice(li, 1));
                }}
              >
                Remove lesson
              </button>
            )}
          </summary>

          <div className="mt-5 grid gap-4 sm:grid-cols-[1fr_8rem]">
            <label className={label}>
              Lesson title
              <input required maxLength={120} value={l.title} onChange={(e) => edit((d) => void (d.lessons[li].title = e.target.value))} className={input} />
            </label>
            <label className={label}>
              Minutes
              <input required type="number" min={1} max={120} value={l.minutes} onChange={(e) => edit((d) => void (d.lessons[li].minutes = e.target.value))} className={input} />
            </label>
            <label className={`${label} sm:col-span-2`}>
              Goal <span className={hint}>(&ldquo;By the end you can…&rdquo;)</span>
              <input required maxLength={300} value={l.goal} onChange={(e) => edit((d) => void (d.lessons[li].goal = e.target.value))} className={input} />
            </label>
            <label className={`${label} sm:col-span-2`}>
              Tip in Bahasa Indonesia <span className={hint}>(optional)</span>
              <input maxLength={400} value={l.hint} onChange={(e) => edit((d) => void (d.lessons[li].hint = e.target.value))} className={input} />
            </label>
          </div>

          <h3 className="mt-6 text-sm font-bold uppercase tracking-widest text-primary">Learn: explanation sections</h3>
          {l.sections.map((s, si) => (
            <div key={si} className="mt-3 flex flex-col gap-3 rounded-2xl bg-bg-light/50 p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-text-dark/60">Section {si + 1}</span>
                {l.sections.length > 1 && (
                  <button type="button" className={small} onClick={() => edit((d) => void d.lessons[li].sections.splice(si, 1))}>Remove</button>
                )}
              </div>
              <input required maxLength={120} placeholder="Heading" value={s.heading} onChange={(e) => edit((d) => void (d.lessons[li].sections[si].heading = e.target.value))} className={input} />
              <textarea required maxLength={5000} rows={4} placeholder="Explanation (leave a blank line between paragraphs)" value={s.body} onChange={(e) => edit((d) => void (d.lessons[li].sections[si].body = e.target.value))} className={input} />
              <textarea rows={3} placeholder="Examples, one per line (optional)" value={s.examples} onChange={(e) => edit((d) => void (d.lessons[li].sections[si].examples = e.target.value))} className={input} />
            </div>
          ))}
          <button type="button" className={`${small} mt-3`} onClick={() => edit((d) => void d.lessons[li].sections.push(blankSection()))}>
            + Add section
          </button>

          <h3 className="mt-6 text-sm font-bold uppercase tracking-widest text-primary">Practice <span className={hint}>(all optional)</span></h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <input maxLength={120} placeholder="Listening title" value={l.listenTitle} onChange={(e) => edit((d) => void (d.lessons[li].listenTitle = e.target.value))} className={input} />
              <textarea maxLength={5000} rows={4} placeholder="Listening script (read aloud by the browser)" value={l.listenScript} onChange={(e) => edit((d) => void (d.lessons[li].listenScript = e.target.value))} className={input} />
            </div>
            <div className="flex flex-col gap-2">
              <input maxLength={120} placeholder="Reading title" value={l.readTitle} onChange={(e) => edit((d) => void (d.lessons[li].readTitle = e.target.value))} className={input} />
              <textarea maxLength={8000} rows={4} placeholder="Reading text" value={l.readText} onChange={(e) => edit((d) => void (d.lessons[li].readText = e.target.value))} className={input} />
            </div>
          </div>
          <div className="mt-3 flex flex-col gap-2">
            <select value={l.taskKind} onChange={(e) => edit((d) => void (d.lessons[li].taskKind = e.target.value as LessonDraft["taskKind"]))} className={input}>
              <option value="">No writing or speaking task</option>
              <option value="Writing">Writing task</option>
              <option value="Speaking">Speaking task</option>
            </select>
            {l.taskKind && (
              <>
                <textarea required maxLength={1000} rows={2} placeholder="Task prompt" value={l.taskPrompt} onChange={(e) => edit((d) => void (d.lessons[li].taskPrompt = e.target.value))} className={input} />
                <textarea required maxLength={3000} rows={3} placeholder="Model answer" value={l.taskModel} onChange={(e) => edit((d) => void (d.lessons[li].taskModel = e.target.value))} className={input} />
                <textarea rows={3} placeholder="Self-check list, one item per line" value={l.taskChecklist} onChange={(e) => edit((d) => void (d.lessons[li].taskChecklist = e.target.value))} className={input} />
              </>
            )}
          </div>

          <h3 className="mt-6 text-sm font-bold uppercase tracking-widest text-primary">Quick quiz</h3>
          {l.quiz.map((q, qi) => (
            <div key={qi} className="mt-3 flex flex-col gap-3 rounded-2xl bg-bg-light/50 p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-text-dark/60">Question {qi + 1}</span>
                {l.quiz.length > 1 && (
                  <button type="button" className={small} onClick={() => edit((d) => void d.lessons[li].quiz.splice(qi, 1))}>Remove</button>
                )}
              </div>
              <input required maxLength={500} placeholder="Question" value={q.q} onChange={(e) => edit((d) => void (d.lessons[li].quiz[qi].q = e.target.value))} className={input} />
              <div role="radiogroup" aria-label={`Correct answer for question ${qi + 1}`} className="grid gap-2 sm:grid-cols-2">
                {q.options.map((opt, oi) => (
                  <label key={oi} className="flex items-center gap-2">
                    <input
                      type="radio"
                      name={`answer-${li}-${qi}`}
                      checked={q.answer === oi}
                      onChange={() => edit((d) => void (d.lessons[li].quiz[qi].answer = oi))}
                      aria-label={`Option ${oi + 1} is correct`}
                      className="h-4 w-4 shrink-0 accent-primary"
                    />
                    <input maxLength={200} placeholder={`Option ${oi + 1}${oi > 1 ? " (optional)" : ""}`} value={opt} onChange={(e) => edit((d) => void (d.lessons[li].quiz[qi].options[oi] = e.target.value))} className={input} />
                  </label>
                ))}
              </div>
              <p className="text-xs text-text-dark/50">Select the circle next to the correct option.</p>
              <input maxLength={600} placeholder="Why is it correct? (shown after answering)" value={q.why} onChange={(e) => edit((d) => void (d.lessons[li].quiz[qi].why = e.target.value))} className={input} />
            </div>
          ))}
          <button type="button" className={`${small} mt-3`} onClick={() => edit((d) => void d.lessons[li].quiz.push(blankQuestion()))}>
            + Add question
          </button>
        </details>
      ))}

      <button type="button" className={`${small} self-start px-5 py-2 text-sm`} onClick={() => edit((d) => void d.lessons.push(blankLesson()))}>
        + Add lesson
      </button>

      <div className="sticky bottom-4 z-10 flex flex-wrap items-center gap-4 rounded-full border-2 border-primary bg-white/95 px-5 py-3 shadow-[4px_4px_0_0_rgba(207,0,94,0.45)] backdrop-blur">
        <button
          type="submit"
          disabled={pending}
          className="retro-3d inline-flex cursor-pointer items-center rounded-full border-2 border-primary bg-primary px-6 py-2.5 text-sm font-bold text-white disabled:cursor-wait disabled:opacity-60"
        >
          {pending ? "Saving…" : module ? "Save changes" : "Publish module"}
        </button>
        {state?.error && <p role="alert" className="text-sm font-semibold text-primary-deep">{state.error}</p>}
      </div>
    </form>
  );
}
