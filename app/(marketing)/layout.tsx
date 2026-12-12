import StructuredShell from "@/components/structured-shell";

export default function MarketingGroupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <StructuredShell>{children}</StructuredShell>;
}
