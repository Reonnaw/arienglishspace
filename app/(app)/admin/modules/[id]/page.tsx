import Link from "next/link";
import { notFound } from "next/navigation";
import { getModule, isCustomModule } from "@/lib/content";
import { getAdmin } from "@/lib/supabase/server";
import ModuleEditor from "@/components/module-editor";

export const metadata = { title: "Edit module - Ari ENGLISH SPACE" };

export default async function EditModulePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const { isAdmin } = await getAdmin();
  const mod = isCustomModule(id) ? await getModule(id) : undefined;
  if (!isAdmin || !mod) notFound();
  return (
    <div className="mx-auto max-w-4xl px-4">
      <Link href="/admin" className="mb-4 inline-block text-sm font-bold text-primary hover:underline">← Mission Control</Link>
      <h1 className="text-groovy mb-8 text-4xl sm:text-5xl">Edit module</h1>
      <ModuleEditor module={mod} />
    </div>
  );
}
