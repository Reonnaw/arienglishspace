import Card from "./card";
import Spark from "./spark";
import ProgressBar from "./progress-bar";

export type Mission = { id: string; task: string; tip: string; progress: number };

export default function MissionCard({ m }: { m: Mission }) {
  const completed = m.progress >= 100;
  return (
    <Card texture className="flex items-center gap-4">
      <span
        aria-label={completed ? "Completed" : "Not completed yet"}
        className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold ${
          completed ? "border-accent-yellowgreen bg-accent-yellowgreen text-white" : "border-text-dark/20 bg-white"
        }`}
      >
        {completed && "✓"}
        {completed && <Spark size={12} className="absolute -right-1.5 -top-1.5 animate-spark-pulse" />}
      </span>
      <div className="flex flex-1 flex-col gap-1.5">
        <span className={`text-sm font-bold ${completed ? "text-text-dark/40 line-through" : "text-text-dark"}`}>
          {m.task}
        </span>
        {!completed && <span className="text-xs text-text-dark/50">{m.tip}</span>}
        <ProgressBar value={Math.min(m.progress, 100)} label={m.task} />
      </div>
    </Card>
  );
}
