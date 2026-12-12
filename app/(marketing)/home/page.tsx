import Link from "next/link";
import { getModules, tracks, type Module } from "@/lib/content";
import Card from "@/components/card";
import Button from "@/components/button";
import Spark from "@/components/spark";

const lessonCount = (modules: Module[], track?: string) =>
  modules.filter((m) => !track || m.track === track).reduce((n, m) => n + m.lessons.length, 0);

const steps = [
  {
    title: "Find your level",
    body: "Answer 12 quick questions (about 5 minutes) and we'll suggest where to start. No stress, it's not an exam.",
    cta: { label: "Take the level test", href: "/placement" },
  },
  {
    title: "Learn in 10-minute lessons",
    body: "Each lesson explains one thing in simple English, gives you listening or reading practice, and ends with a quiz that explains every answer.",
    cta: { label: "Browse lessons", href: "/modules" },
  },
  {
    title: "Practise live and keep going",
    body: "Join free group classes on Google Meet, and track your progress with missions that update as you learn.",
    cta: { label: "See live classes", href: "/classes" },
  },
];

const faqs = [
  {
    q: "Is it really free?",
    a: "Yes. Every lesson, quiz, the level test, and the live classes are free. There is no subscription and no hidden fee.",
  },
  {
    q: "I'm a complete beginner. Can I still use this?",
    a: "Absolutely. Start with General English → Basic. Lessons use simple English, and each one has a short tip in Bahasa Indonesia.",
  },
  {
    q: "Do I need an account?",
    a: "No. You can open any lesson right away. A free account just saves your quiz scores and missions so you can pick up where you left off.",
  },
  {
    q: "TOEFL or IELTS: which one do I need?",
    a: "Check what your campus, scholarship, or university asks for. Many Indonesian campuses use TOEFL ITP; universities abroad usually accept TOEFL iBT or IELTS Academic.",
  },
];

export const metadata = {
  title: "Ari ENGLISH SPACE - Learn English for free",
  description: "Free English lessons from beginner to TOEFL and IELTS, with quizzes and live classes.",
};

export default async function Home() {
  const modules = await getModules();
  return (
    <div>
      <section className="mx-auto max-w-6xl px-4">
        <div className="cosmic-bg animate-cosmic-drift pebble relative overflow-hidden border-2 border-primary-deep px-6 py-14 text-center shadow-[6px_6px_0_0_#cfd72a] sm:py-20">
          <Spark size={34} className="absolute left-[10%] top-10 animate-spark-pulse" />
          <Spark size={22} className="absolute bottom-12 right-[12%] animate-spark-pulse [animation-delay:800ms]" />
          <p className="text-sm font-bold tracking-[0.3em] text-white/85">WELCOME TO ARI ENGLISH SPACE</p>
          <h1 className="mx-auto mt-4 max-w-3xl text-3xl font-bold leading-tight text-white sm:text-5xl">
            Learn English for free, from your very first &ldquo;hello&rdquo; to TOEFL &amp; IELTS.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-white/85 sm:text-lg">
            Short 10-minute lessons, quizzes that explain every answer, and free live classes.
            No fees, no pressure.
          </p>
          <p className="mt-2 text-sm font-semibold text-accent-yellow">
            Belajar bahasa Inggris gratis, dari nol sampai siap tes.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button variant="secondary" href="/modules">
              <Spark size={16} /> Start learning free
            </Button>
            <Button variant="outline" href="/placement">
              Find my level (5 min)
            </Button>
          </div>
        </div>
      </section>

      <section id="what" className="mx-auto max-w-6xl scroll-mt-28 px-4 pt-20">
        <p className="reveal text-sm font-bold uppercase tracking-widest text-primary">What is Ari English Space?</p>
        <h2 className="reveal text-groovy mt-2 text-4xl sm:text-5xl">A free place to learn English, your way</h2>
        <p className="mt-4 max-w-2xl text-lg text-text-dark/65">
          Pick the path that matches your goal. You can switch at any time, and everything works on
          your phone.
        </p>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {tracks.map((t) => (
            <Card key={t.id} texture className="flex flex-col gap-3">
              <span className="text-3xl" aria-hidden="true">{t.icon}</span>
              <h3 className="text-xl font-bold text-text-dark">{t.label}</h3>
              <p className="text-sm font-semibold text-primary">&ldquo;{t.who}&rdquo;</p>
              <p className="flex-1 text-sm leading-relaxed text-text-dark/60">{t.blurb}</p>
              <p className="text-xs font-bold text-text-dark/45">{lessonCount(modules, t.id)} lessons</p>
              <Link href={`/modules?track=${t.id}`} className="text-sm font-bold text-primary hover:underline">
                Explore {t.short} →
              </Link>
            </Card>
          ))}
        </div>

        <dl className="reveal pebble mt-10 grid grid-cols-3 border-2 border-primary bg-white py-5 text-center shadow-[6px_6px_0_0_rgba(207,0,94,0.45)]">
          {[
            [String(modules.length), "modules"],
            [String(lessonCount(modules)), "short lessons"],
            ["Rp0", "forever"],
          ].map(([n, label]) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="text-xs font-bold uppercase tracking-widest text-text-dark/50">{label}</dt>
              <dd className="text-groovy text-3xl sm:text-4xl">{n}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-6xl px-4 pt-20">
        <p className="reveal text-sm font-bold uppercase tracking-widest text-primary">How it works</p>
        <h2 className="reveal text-groovy mt-2 text-4xl sm:text-5xl">Three steps to liftoff</h2>
        <ol className="mt-8 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title}>
              <Card texture className="flex h-full flex-col gap-3">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-primary bg-accent-yellow text-lg font-bold text-text-dark">
                  {i + 1}
                </span>
                <h3 className="text-xl font-bold text-text-dark">{s.title}</h3>
                <p className="flex-1 text-sm leading-relaxed text-text-dark/60">{s.body}</p>
                <Link href={s.cta.href} className="text-sm font-bold text-primary hover:underline">
                  {s.cta.label} →
                </Link>
              </Card>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-3xl px-4 pt-20">
        <p className="reveal text-sm font-bold uppercase tracking-widest text-primary">Questions</p>
        <h2 className="reveal text-groovy mt-2 text-4xl sm:text-5xl">Good to know</h2>
        <div className="mt-8 flex flex-col gap-4">
          {faqs.map((f) => (
            <details key={f.q} className="reveal pebble-alt group border-2 border-primary/25 bg-white p-5 open:border-primary">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold text-text-dark">
                {f.q}
                <span aria-hidden="true" className="text-xl text-primary transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-text-dark/65">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-20">
        <div className="reveal cosmic-bg pebble relative overflow-hidden border-2 border-primary-deep px-6 py-12 text-center shadow-[6px_6px_0_0_#cfd72a]">
          <Spark size={30} className="absolute left-8 top-6 animate-spark-pulse" />
          <Spark size={22} className="absolute bottom-8 right-10 animate-spark-pulse [animation-delay:700ms]" />
          <h2 className="text-groovy text-4xl sm:text-5xl">Ready for liftoff?</h2>
          <p className="mx-auto mt-3 max-w-md text-white/85">
            Your first lesson takes about 10 minutes. No account needed to start.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <Button variant="secondary" href="/modules">Start my first lesson</Button>
            <Button variant="outline" href="/auth/register">Create a free account</Button>
          </div>
        </div>
      </section>

      <footer className="-mb-16 border-t-2 border-dashed border-primary/20 px-4 py-8 text-center text-sm text-text-dark/50">
        <p>
          Ari English Space · free English learning for everyone ·{" "}
          <Link href="/about" className="font-bold text-primary hover:underline">About us</Link>
        </p>
      </footer>
    </div>
  );
}
