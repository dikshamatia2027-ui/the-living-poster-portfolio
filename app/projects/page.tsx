import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { ProjectsPage } from "@/components/pages/Projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Consumer Gossip, SpeakCoach.live, a dropshipping challenge and an anti-tarnish jewelry business by Diksha Matia.",
  alternates: { canonical: "/projects" },
};

export default function Projects() {
  return (
    <PageShell at="/projects">
      <ProjectsPage />
    </PageShell>
  );
}
