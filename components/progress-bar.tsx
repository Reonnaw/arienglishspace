export default function ProgressBar({ value, label }: { value: number; label?: string }) {
  return (
    <div className="flex items-center gap-2">
      <div
        role="progressbar"
        aria-valuenow={Math.round(value)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label}
        className="relative h-3 flex-1 overflow-hidden rounded-full border-2 border-primary/30 bg-bg-light"
      >
        <div
          className="h-full rounded-full bg-[linear-gradient(90deg,#94003f,#cf005e)] transition-all duration-700"
          style={{ width: `${value}%` }}
        />
      </div>
      <span className="w-10 shrink-0 text-right text-xs font-bold text-text-dark/50">{Math.round(value)}%</span>
    </div>
  );
}
