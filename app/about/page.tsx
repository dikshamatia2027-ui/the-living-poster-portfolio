import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { AboutPage } from "@/components/pages/About";

export const metadata: Metadata = {
  title: "About",
  description:
    "From science to sales, and now to marketing. A bookshelf of Diksha Matia’s writing, choreography, hula hooping and foster animals.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <PageShell at="/about">
      <AboutPage />
    </PageShell>
  );
}
