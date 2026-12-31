import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { ResumePage } from "@/components/pages/Resume";

export const metadata: Metadata = {
  title: "Résumé",
  description: "Diksha Matia’s résumé: from sales to marketing, with experience, education, projects and skills.",
  alternates: { canonical: "/resume" },
};

export default function Resume() {
  return (
    <PageShell at="/resume">
      <ResumePage />
    </PageShell>
  );
}
