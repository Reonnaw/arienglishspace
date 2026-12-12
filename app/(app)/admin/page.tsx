import { notFound } from "next/navigation";
import Link from "next/link";
import { getAdmin } from "@/lib/supabase/server";
import { getModules, isCustomModule, tracks } from "@/lib/content";
import { deleteClass, deleteModule } from "./actions";
import Card from "@/components/card";
import ClassForm from "@/components/class-form";
import Button from "@/components/button";
import ConfirmButton from "@/components/confirm-button";

export const metadata = { title: "Admin - Ari ENGLISH SPACE" };

const when = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Jakarta",
  weekday: "short",
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

export default async function AdminPage() {
  const { supabase, isAdmin } = await getAdmin();
  if (!isAdmin) notFound();

  const custom = (await getModules()).filter((m) => isCustomModule(m.id));
  const { data: classes } = await supabase
    .from("classes")
    .select("id, topic, level, starts_at")
    .order("starts_at", { ascending: false })
    .limit(50);

  return (
    <div className="mx-auto max-w-4xl px-4">
      <section className="mb-8">
        <h1 className="text-groovy text-4xl sm:text-5xl">Mission Control</h1>
        <p className="mt-2 text-text-dark/60">Add modules and schedule live classes. Changes show up for learners right away.</p>
      </section>

      <section className="mb-14">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-groovy text-3xl">Your modules</h2>
          <Button href="/admin/modules/new">+ New module</Button>
        </div>
        {custom.length === 0 ? (
          <Card texture className="text-center text-sm text-text-dark/60">
            You haven&apos;t added any modules yet. The {tracks.length} built-in paths stay as they are; new
            modules appear after them in the path you choose.
          </Card>
        ) : (
          <ul className="flex flex-col gap-3">
            {custom.map((m) => (
              <li key={m.id} className="pebble-alt flex flex-wrap items-center gap-4 border-2 border-primary/25 bg-white p-4">
                <span className="min-w-0 flex-1">
                  <Link href={`/modules/${m.id}`} className="block font-bold text-text-dark hover:text-primary">{m.title}</Link>
                  <span className="block text-xs font-semibold text-text-dark/50">
                    {tracks.find((t) => t.id === m.track)?.label} · {m.level} · {m.lessons.length} lessons
                  </span>
                </span>
                <Link href={`/admin/modules/${m.id}`} className="rounded-full border-2 border-primary bg-primary px-4 py-1.5 text-xs font-bold text-white">
                  Edit
                </Link>
                <form action={deleteModule.bind(null, m.id)}>
                  <ConfirmButton message={`Delete "${m.title}" and all its lessons? This can't be undone.`}>Delete</ConfirmButton>
                </form>
              </li>
            ))}
          </ul>
        )}
      </section>

      <h2 className="text-groovy mb-4 text-3xl">Live classes</h2>
      <Card texture className="mb-10">
        <h2 className="mb-4 text-xl font-bold text-text-dark">Add a class</h2>
        <ClassForm />
      </Card>

      <h3 className="mb-4 text-xl font-bold text-text-dark">Scheduled classes</h3>
      {!classes?.length ? (
        <Card texture className="text-center text-text-dark/60">No classes yet.</Card>
      ) : (
        <ul className="flex flex-col gap-3">
          {classes.map((c) => (
            <li key={c.id} className="pebble-alt flex items-center gap-4 border-2 border-primary/25 bg-white p-4">
              <span className="flex-1">
                <span className="block font-bold text-text-dark">{c.topic}</span>
                <span className="block text-xs font-semibold text-text-dark/50">
                  {when.format(new Date(c.starts_at))} WIB · {c.level}
                </span>
              </span>
              <form action={deleteClass.bind(null, c.id)}>
                <ConfirmButton message={`Delete the class "${c.topic}"?`}>Delete</ConfirmButton>
              </form>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
