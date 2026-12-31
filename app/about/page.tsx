import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { AboutPage } from "@/components/pages/About";
import { meta } from "@/content/pages";

export const metadata: Metadata = {
  title: "About",
  description: meta.about,
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <PageShell at="/about">
      <AboutPage />
    </PageShell>
  );
}
