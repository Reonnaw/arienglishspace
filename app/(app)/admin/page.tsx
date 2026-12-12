import { notFound } from "next/navigation";
import { getAdmin } from "@/lib/supabase/server";
import { deleteClass } from "./actions";
import Card from "@/components/card";
import ClassForm from "@/components/class-form";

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

  const { data: classes } = await supabase
    .from("classes")
    .select("id, topic, level, starts_at")
    .order("starts_at", { ascending: false })
    .limit(50);

  return (
    <div className="mx-auto max-w-4xl px-4">
      <section className="mb-8">
        <h1 className="text-groovy text-4xl sm:text-5xl">Mission Control</h1>
        <p className="mt-2 text-text-dark/60">Schedule live classes. Learners see them on the Live Classes page.</p>
      </section>

      <Card texture className="mb-10">
        <h2 className="mb-4 text-xl font-bold text-text-dark">Add a class</h2>
        <ClassForm />
      </Card>

      <h2 className="text-groovy mb-4 text-3xl">All classes</h2>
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
                <button className="cursor-pointer rounded-full border-2 border-primary/30 px-4 py-1.5 text-xs font-bold text-primary hover:border-primary hover:bg-bg-light">
                  Delete
                </button>
              </form>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
