import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { WorkPage } from "@/components/pages/Work";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Diksha Matia’s path from Dabur Research Foundation to sales and marketing at Grand Slam Fitness, and now Masters’ Union.",
  alternates: { canonical: "/work" },
};

export default function Work() {
  return (
    <PageShell at="/work">
      <WorkPage />
    </PageShell>
  );
}
