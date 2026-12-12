"use client";

// Submit button that asks before running a destructive form action.
export default function ConfirmButton({ message, children }: { message: string; children: React.ReactNode }) {
  return (
    <button
      onClick={(e) => {
        if (!confirm(message)) e.preventDefault();
      }}
      className="cursor-pointer rounded-full border-2 border-primary/30 px-4 py-1.5 text-xs font-bold text-primary hover:border-primary hover:bg-bg-light"
    >
      {children}
    </button>
  );
}
