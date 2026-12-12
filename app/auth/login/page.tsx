import AuthForm from "@/components/auth-form";

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return <AuthForm mode="login" notice={error === "link" ? "That link has expired. Please log in or sign up again." : undefined} />;
}
