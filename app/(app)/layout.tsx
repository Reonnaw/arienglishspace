import StructuredShell from "@/components/structured-shell";

export default function AppGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <StructuredShell>{children}</StructuredShell>;
}
