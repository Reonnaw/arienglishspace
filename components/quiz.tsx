"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { saveProgress } from "@/app/(app)/actions";
import { placementLevel } from "@/lib/content/placement";
import type { Question } from "@/lib/content/types";
import Button from "./button";
import Spark from "./spark";

type Props = {
  lessonId: string;
  questions: Question[];
  loggedIn: boolean;
  placement?: boolean;
  next?: { href: string; label: string };
};

export default function Quiz({ lessonId, questions, loggedIn, placement = false, next }: Props) {
  const [picks, setPicks] = useState<(number | null)[]>(() => questions.map(() => null));
  const [saved, setSaved] = useState<boolean | null>(null);
  const [pending, startTransition] = useTransition();

  const answered = picks.filter((p) => p !== null).length;
  const score = picks.filter((p, i) => p === questions[i].answer).length;
  const done = answered === questions.length;

  function choose(qi: number, oi: number) {
    if (picks[qi] !== null) return;
    const nextPicks = picks.map((p, i) => (i === qi ? oi : p));
    setPicks(nextPicks);
    if (nextPicks.every((p) => p !== null) && loggedIn) {
      const finalScore = nextPicks.filter((p, i) => p === questions[i].answer).length;
      startTransition(async () => setSaved((await saveProgress(lessonId, finalScore)).saved));
    }
  }

  function retry() {
    setPicks(questions.map(() => null));
    setSaved(null);
  }

  const pct = Math.round((score / questions.length) * 100);
  const rec = placement ? placementLevel(score) : null;

  return (
    <div className="flex flex-col gap-6">
      {questions.map((q, qi) => {
        const pick = picks[qi];
        return (
          <fieldset key={qi} className="reveal pebble-alt border-2 border-primary/20 bg-white p-5">
            <legend className="sr-only">Question {qi + 1}</legend>
            <p className="mb-3 font-bold text-text-dark">
              <span className="mr-2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs text-white">
                {qi + 1}
              </span>
              {q.q}
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              {q.options.map((opt, oi) => {
                const isAnswer = oi === q.answer;
                const state =
                  pick === null
                    ? "border-primary/25 bg-bg-offwhite hover:border-primary hover:bg-bg-light cursor-pointer"
                    : isAnswer
                      ? "border-accent-yellowgreen bg-accent-yellow"
                      : pick === oi
                        ? "border-primary bg-bg-light text-text-dark/60"
                        : "border-transparent bg-bg-offwhite text-text-dark/40";
                return (
                  <button
                    key={oi}
                    type="button"
                    onClick={() => choose(qi, oi)}
                    disabled={pick !== null}
                    aria-pressed={pick === oi}
                    className={`flex items-center justify-between gap-2 rounded-2xl border-2 px-4 py-2.5 text-left text-sm font-semibold transition-colors ${state}`}
                  >
                    <span>{opt}</span>
                    {pick !== null && isAnswer && <span aria-label="correct answer">✓</span>}
                    {pick === oi && !isAnswer && <span aria-label="your answer, incorrect">✗</span>}
                  </button>
                );
              })}
            </div>
            {pick !== null && (
              <p
                role="status"
                className={`mt-3 rounded-xl px-4 py-2 text-sm ${
                  pick === q.answer ? "bg-accent-yellow/60 text-text-dark" : "bg-bg-light text-text-dark"
                }`}
              >
                <strong>{pick === q.answer ? "Correct! " : "Not quite. "}</strong>
                {q.why}
              </p>
            )}
          </fieldset>
        );
      })}

      {!done && (
        <p className="text-center text-sm font-semibold text-text-dark/50">
          {answered} of {questions.length} answered. Tap an option to check it instantly.
        </p>
      )}

      {done && (
        <div className="pebble console-texture relative border-2 border-primary bg-white p-6 text-center shadow-[6px_6px_0_0_rgba(207,0,94,0.55)]">
          <Spark size={28} className="absolute -top-3 left-1/2 -translate-x-1/2 animate-spark-pop" />
          <p className="text-groovy text-4xl">
            {score}/{questions.length}
          </p>
          {rec ? (
            <>
              <p className="mt-2 font-bold text-text-dark">Your starting level: {rec.level}</p>
              <p className="mt-1 text-sm text-text-dark/60">
                This is just a starting point. You can open any module at any time.
              </p>
            </>
          ) : (
            <p className="mt-2 font-bold text-text-dark">
              {pct >= 80 ? "Stellar work! You've got this." : pct >= 50 ? "Good effort! Review the explanations and try again." : "Every astronaut starts somewhere. Read the lesson again, then retry."}
            </p>
          )}
          <p className="mt-2 text-xs font-semibold text-text-dark/50">
            {!loggedIn ? (
              <>
                <Link href="/auth/register" className="text-primary underline">
                  Create a free account
                </Link>{" "}
                to save your progress.
              </>
            ) : pending ? (
              "Saving your progress…"
            ) : saved ? (
              "Progress saved ✓"
            ) : saved === false ? (
              "We couldn't save your progress. Please try again."
            ) : null}
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Button variant="outline" onClick={retry}>
              Try again
            </Button>
            {rec && <Button href={`/modules/${rec.moduleId}`}>Start my first module</Button>}
            {next && <Button href={next.href}>{next.label} →</Button>}
          </div>
        </div>
      )}
    </div>
  );
}
