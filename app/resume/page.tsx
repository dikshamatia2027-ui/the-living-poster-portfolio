import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { ResumePage } from "@/components/pages/Resume";

export const metadata: Metadata = {
  title: "Résumé",
  description: "Diksha Matia’s experience, education, projects and skills in sales and marketing.",
  alternates: { canonical: "/resume" },
};

export default function Resume() {
  return (
    <PageShell at="/resume">
      <ResumePage />
    </PageShell>
  );
}
