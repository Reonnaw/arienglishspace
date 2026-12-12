import Link from "next/link";
import Spark from "@/components/spark";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#ffe6e8_0%,#f5f5f5_55%)]">
      <header className="mx-auto flex max-w-6xl items-center justify-center gap-2 px-4 py-8">
        <Link href="/home" className="flex items-center gap-1.5">
          <Spark size={22} className="animate-spark-pulse" />
          <span className="text-groovy text-2xl">Ari</span>
          <span className="text-sm font-semibold tracking-wide text-primary/80">
            ENGLISH SPACE
          </span>
        </Link>
      </header>
      <main>{children}</main>
    </div>
  );
}
