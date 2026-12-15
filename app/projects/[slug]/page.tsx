import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { ProjectPage } from "@/components/pages/Project";
import { getProject, projects } from "@/content/projects";

export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: p.title, description: p.summary, alternates: { canonical: `/projects/${p.slug}` } } : {};
}

export default async function Page({ params }: PageProps<"/projects/[slug]">) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  return (
    <PageShell at={`/projects/${project.slug}`}>
      <ProjectPage project={project} />
    </PageShell>
  );
}
