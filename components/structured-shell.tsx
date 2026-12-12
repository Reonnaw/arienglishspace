import NavBar from "@/components/nav-bar";
import { getAdmin } from "@/lib/supabase/server";

export default async function StructuredShell({ children }: { children: React.ReactNode }) {
  const { user, isAdmin } = await getAdmin();
  const name = user ? ((user.user_metadata?.name as string | undefined) ?? user.email ?? "Astro") : null;
  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#ffe6e8_0%,#f5f5f5_55%)]">
      <NavBar userName={name} isAdmin={isAdmin} />
      <main className="pt-24 pb-16">{children}</main>
    </div>
  );
}
