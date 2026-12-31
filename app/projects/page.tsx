import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { ProjectsPage } from "@/components/pages/Projects";
import { meta } from "@/content/pages";

export const metadata: Metadata = {
  title: "Projects",
  description: meta.projects,
  alternates: { canonical: "/projects" },
};

export default function Projects() {
  return (
    <PageShell at="/projects">
      <ProjectsPage />
    </PageShell>
  );
}
