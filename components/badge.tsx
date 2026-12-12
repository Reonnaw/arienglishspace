import Spark from "./spark";

type BadgeProps = {
  children: React.ReactNode;
  className?: string;
  spark?: boolean;
};

export default function Badge({ children, className = "", spark = true }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border-2 border-accent-yellowgreen bg-accent-yellow px-3 py-1 text-xs font-bold text-text-dark ${className}`}
    >
      {spark && <Spark size={12} />}
      {children}
    </span>
  );
}
