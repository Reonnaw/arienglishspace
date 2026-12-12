import type { Module } from "@/lib/content";
import Card from "./card";
import Badge from "./badge";
import Button from "./button";
import ProgressBar from "./progress-bar";

type Props = {
  m: Module;
  progress: Map<string, unknown>;
  step?: number;
};

export default function ModuleCard({ m, progress, step }: Props) {
  const done = m.lessons.filter((l) => progress.has(l.id)).length;
  const minutes = m.lessons.reduce((sum, l) => sum + l.minutes, 0);
  const cta = done === 0 ? "Start module" : done === m.lessons.length ? "Review" : "Continue";

  return (
    <Card
      texture
      className="group flex flex-col justify-between gap-4 transition-[border-color] duration-200 hover:border-accent-yellowgreen"
    >
      <div>
        <div className="mb-2 flex items-start justify-between gap-2">
          <h3 className="text-lg font-bold text-text-dark">
            {step && <span className="mr-1 text-primary">Step {step}.</span>}
            {m.title}
          </h3>
          <Badge className="shrink-0">{m.skill}</Badge>
        </div>
        <p className="text-sm leading-relaxed text-text-dark/60">{m.description}</p>
        <p className="mt-3 text-xs font-semibold text-text-dark/45">
          {m.lessons.length} lessons · about {minutes} min
        </p>
      </div>
      <div className="flex flex-col gap-3">
        {done > 0 && <ProgressBar value={(done / m.lessons.length) * 100} label={`${m.title} progress`} />}
        <Button variant={done === m.lessons.length ? "outline" : "primary"} href={`/modules/${m.id}`} className="self-start">
          {cta}
        </Button>
      </div>
    </Card>
  );
}
