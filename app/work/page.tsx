import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { WorkPage } from "@/components/pages/Work";
import { meta } from "@/content/pages";

export const metadata: Metadata = {
  title: "Work",
  description: meta.work,
  alternates: { canonical: "/work" },
};

export default function Work() {
  return (
    <PageShell at="/work">
      <WorkPage />
    </PageShell>
  );
}
