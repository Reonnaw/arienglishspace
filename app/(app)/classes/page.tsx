import { getUser } from "@/lib/supabase/server";
import ClassCard from "@/components/class-card";
import Card from "@/components/card";

async function getUpcomingClasses() {
  const { supabase } = await getUser();
  return supabase
    .from("classes")
    .select("id, topic, level, starts_at, meet_link")
    .gte("starts_at", new Date(Date.now() - 60 * 60 * 1000).toISOString()) // keep a class visible for an hour after it starts
    .order("starts_at")
    .limit(12);
}

export default async function ClassesPage() {
  const { data: classes, error } = await getUpcomingClasses();

  return (
    <div className="mx-auto max-w-4xl px-4">
      <section className="mb-8 text-center sm:text-left">
        <h1 className="text-groovy text-4xl sm:text-5xl">Live Spaceports</h1>
        <p className="mt-2 text-text-dark/60">
          Free live group classes on Google Meet with our instructors. No camera needed, and
          beginners are very welcome. Just click &ldquo;Join&rdquo; when it&apos;s time.
        </p>
      </section>

      {error ? (
        <Card texture className="text-center text-text-dark/60">
          We couldn&apos;t load the schedule right now. Please refresh in a moment.
        </Card>
      ) : classes.length === 0 ? (
        <Card texture className="text-center text-text-dark/60">
          No classes are scheduled yet. New flights are added every week, so check back soon!
        </Card>
      ) : (
        <div className="flex flex-col gap-5">
          {classes.map((c) => (
            <ClassCard key={c.id} c={c} />
          ))}
        </div>
      )}
    </div>
  );
}
