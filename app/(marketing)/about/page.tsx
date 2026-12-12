import { existsSync } from "node:fs";
import path from "node:path";
import Image from "next/image";
import Card from "@/components/card";
import Spark from "@/components/spark";
import Button from "@/components/button";
import { getModules } from "@/lib/content";

export const metadata = {
  title: "About - Ari ENGLISH SPACE",
  description: "Why Ari English Space exists, who it is for, and the crew behind it.",
};

const founder = { name: "Nailah Salsabila Ramadhani K.", role: "Mission Commander & Founder" };

const audiences = [
  { icon: "🌱", title: "Total beginners", body: "Start from greetings and numbers, with tips in Bahasa Indonesia." },
  { icon: "🎓", title: "University students", body: "Prepare for TOEFL ITP for graduation, scholarships, or exchange programs." },
  { icon: "✈️", title: "Future travellers & movers", body: "Get ready for IELTS or TOEFL iBT to study, work, or live abroad." },
  { icon: "💬", title: "Anyone who wants confidence", body: "Practise real conversations in free live classes." },
];

const systems = [
  { label: "Basic", cx: 70, r: 22, color: "#f8fcab" },
  { label: "Intermediate", cx: 200, r: 28, color: "#cfd72a" },
  { label: "Upper-Intermediate", cx: 340, r: 34, color: "#cf005e" },
];

export default async function AboutPage() {
  const modules = await getModules();
  const lessons = modules.reduce((n, m) => n + m.lessons.length, 0);
  // Drop a square photo at public/founder.jpg and it replaces the illustration automatically.
  const hasPhoto = existsSync(path.join(process.cwd(), "public", "founder.jpg"));

  return (
    <div className="mx-auto max-w-4xl px-4">
      <section className="mb-12 text-center sm:text-left">
        <h1 className="text-groovy text-4xl sm:text-5xl">The Space Crew</h1>
        <p className="mt-4 text-lg leading-relaxed text-text-dark/70">
          Ari English Space is a free website for learning English at your own pace. It has{" "}
          {modules.length} modules and {lessons} short lessons, from everyday English to TOEFL and
          IELTS preparation, plus free live classes with real instructors.
        </p>
        <p className="mt-3 leading-relaxed text-text-dark/60">
          We built it because good English lessons are often expensive or confusing for beginners.
          Here, every lesson is short, explained simply, and free for everyone.
        </p>
      </section>

      <section className="mb-12">
        <h2 className="text-groovy mb-4 text-3xl">Who is it for?</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {audiences.map((a) => (
            <Card key={a.title} texture className="flex gap-4">
              <span className="text-3xl" aria-hidden="true">{a.icon}</span>
              <div>
                <h3 className="font-bold text-text-dark">{a.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-text-dark/60">{a.body}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section className="mb-12 grid gap-6 sm:grid-cols-2">
        <Card texture>
          <h2 className="text-groovy mb-2 text-2xl">Our Stellar Vision</h2>
          <p className="text-sm leading-relaxed text-text-dark/60">
            A galaxy where every learner can access the resources they need to communicate
            confidently in English, regardless of their background or budget.
          </p>
        </Card>
        <Card texture>
          <h2 className="text-groovy mb-2 text-2xl">Our Mission</h2>
          <p className="text-sm leading-relaxed text-text-dark/60">
            To provide free, high-quality English education to anyone with an internet connection.
            We believe language should never be a barrier to opportunity.
          </p>
        </Card>
        <Card texture className="sm:col-span-2">
          <h2 className="text-groovy mb-3 text-2xl">Why learn with us?</h2>
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {[
              "Structured paths: General English, TOEFL, and IELTS",
              "10-minute lessons with quizzes that explain every answer",
              "Live group classes with real instructors, free",
              "Missions and progress tracking to keep you motivated",
              "No hidden fees or subscriptions",
              "Works on your phone, anytime",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-text-dark/60">
                <Spark size={16} className="shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </Card>
      </section>

      <section className="mb-12">
        <h2 className="text-groovy mb-4 text-3xl">Meet the Founder</h2>
        <Card texture className="flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
          <div className="relative h-36 w-36 shrink-0 overflow-hidden rounded-full border-2 border-primary bg-[radial-gradient(circle_at_30%_30%,#ffe6e8,#cf005e)] shadow-[4px_4px_0_0_#cfd72a]">
            {hasPhoto ? (
              <Image src="/founder.jpg" alt={`Photo of ${founder.name}`} fill sizes="144px" className="object-cover" />
            ) : (
              <Image src="/founder.svg" alt="" width={56} height={56} className="absolute inset-0 m-auto h-14 w-14 object-contain" />
            )}
          </div>
          <div>
            <p className="text-lg font-bold text-text-dark">{founder.name}</p>
            <p className="text-xs font-bold uppercase tracking-widest text-primary">{founder.role}</p>
            <p className="mt-3 text-sm leading-relaxed text-text-dark/65">
              Nailah started Ari English Space to make learning English free, friendly, and fun,
              especially for learners who feel nervous about starting.
            </p>
          </div>
        </Card>
      </section>

      <section className="mb-12">
        <h2 className="text-groovy mb-4 text-3xl">The Star Map of Levels</h2>
        <Card texture className="overflow-x-auto">
          <svg viewBox="0 0 400 140" className="w-full min-w-[400px]" aria-label="Star map of learning levels">
            <line x1="70" y1="70" x2="340" y2="70" stroke="#cf005e" strokeWidth="2" strokeDasharray="6 6" opacity="0.4" />
            {systems.map((s) => (
              <g key={s.label}>
                <circle cx={s.cx} cy="70" r={s.r + 12} fill="none" stroke="#cf005e" strokeWidth="1" opacity="0.25" />
                <circle cx={s.cx} cy="70" r={s.r} fill={s.color} stroke="#cf005e" strokeWidth="2" />
                <text x={s.cx} y="118" textAnchor="middle" fontSize="11" fontWeight="700" fill="#cf005e">
                  {s.label}
                </text>
              </g>
            ))}
          </svg>
          <p className="mt-2 text-center text-xs text-text-dark/40">
            Every module is a star system. Travel from Basic to Upper-Intermediate, then on to TOEFL or
            IELTS, at your own pace.
          </p>
        </Card>
      </section>

      <Card texture className="bg-[linear-gradient(135deg,#f8fcab55,white)] text-center">
        <p className="text-lg font-bold text-text-dark">Ready to start your journey?</p>
        <p className="mt-1 text-sm text-text-dark/50">
          Browse our modules and join a class today. It is completely free.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Button href="/modules">Start learning</Button>
          <Button variant="outline" href="/placement">Find my level</Button>
        </div>
      </Card>
    </div>
  );
}
