import Link from "next/link";
import { notFound } from "next/navigation";
import { getAdmin } from "@/lib/supabase/server";
import ModuleEditor from "@/components/module-editor";

export const metadata = { title: "New module - Ari ENGLISH SPACE" };

export default async function NewModulePage() {
  const { isAdmin } = await getAdmin();
  if (!isAdmin) notFound();
  return (
    <div className="mx-auto max-w-4xl px-4">
      <Link href="/admin" className="mb-4 inline-block text-sm font-bold text-primary hover:underline">← Mission Control</Link>
      <h1 className="text-groovy mb-2 text-4xl sm:text-5xl">New module</h1>
      <p className="mb-8 text-text-dark/60">
        A module is a few short lessons. Each lesson needs a title, a goal, at least one explanation
        section and at least one quiz question. Practice and tasks are optional.
      </p>
      <ModuleEditor />
    </div>
  );
}
