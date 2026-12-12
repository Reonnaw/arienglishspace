import Spark from "./spark";

// Mini version of the launchpad orbit, shown while a page loads.
export default function OrbitLoader({ fullScreen = false }: { fullScreen?: boolean }) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center justify-center gap-6 ${
        fullScreen ? "min-h-screen bg-[linear-gradient(180deg,#ffe6e8_0%,#f5f5f5_55%)]" : "min-h-[60vh]"
      }`}
    >
      <div className="relative h-32 w-32">
        <div className="absolute inset-0 rounded-full border-2 border-dashed border-primary/30" />
        <div className="absolute inset-5 rounded-full border-2 border-dotted border-primary/20" />
        <div className="absolute inset-0 animate-orbit" style={{ animationDuration: "1.8s" }}>
          <span className="absolute left-1/2 top-0 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-primary bg-accent-yellow shadow-[2px_2px_0_0_#cf005e]" />
        </div>
        <div className="absolute inset-5 animate-orbit-reverse" style={{ animationDuration: "2.6s" }}>
          <span className="absolute bottom-0 left-1/2 h-3.5 w-3.5 -translate-x-1/2 translate-y-1/2 rounded-full border-2 border-primary bg-white" />
        </div>
        <div className="absolute inset-0 m-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-primary bg-white shadow-[4px_4px_0_0_#cf005e]">
          <Spark size={28} className="animate-spark-pulse" />
        </div>
      </div>
      <p className="text-groovy animate-pulse text-2xl">Launching…</p>
    </div>
  );
}
