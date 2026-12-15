import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { HomePage } from "@/components/pages/Home";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  return (
    <PageShell at="/">
      <HomePage />
    </PageShell>
  );
}
