"use client";

import { useActionState } from "react";
import { addClass } from "@/app/(app)/admin/actions";
import { CLASS_LEVELS } from "@/lib/class-levels";

const input =
  "pebble-alt w-full border-2 border-primary/25 bg-bg-offwhite px-4 py-2.5 text-sm outline-none transition-colors focus:border-primary focus:bg-white";
const label = "flex flex-col gap-1.5 text-sm font-bold text-text-dark";

export default function ClassForm() {
  const [state, action, pending] = useActionState(addClass, undefined);
  return (
    <form action={action} className="grid gap-4 sm:grid-cols-2">
      <label className={`${label} sm:col-span-2`}>
        Topic
        <input name="topic" required maxLength={120} placeholder="e.g. Small Talk Mastery" className={input} />
      </label>
      <label className={label}>
        Level
        <select name="level" defaultValue="All levels" className={input}>
          {CLASS_LEVELS.map((l) => (
            <option key={l}>{l}</option>
          ))}
        </select>
      </label>
      <label className={label}>
        Google Meet link
        <input name="meet_link" type="url" required placeholder="https://meet.google.com/..." className={input} />
      </label>
      <label className={label}>
        Date
        <input name="date" type="date" required className={input} />
      </label>
      <label className={label}>
        Time (WIB)
        <input name="time" type="time" required className={input} />
      </label>
      <div className="flex flex-wrap items-center gap-3 sm:col-span-2">
        <button
          type="submit"
          disabled={pending}
          className="retro-3d inline-flex cursor-pointer items-center rounded-full border-2 border-primary bg-primary px-6 py-2.5 text-sm font-bold text-white disabled:cursor-wait disabled:opacity-60"
        >
          {pending ? "Saving…" : "Add class"}
        </button>
        {state?.error && <p role="alert" className="text-sm font-semibold text-primary-deep">{state.error}</p>}
        {state?.ok && <p role="status" className="text-sm font-semibold text-text-dark/70">Class added ✓</p>}
      </div>
    </form>
  );
}
