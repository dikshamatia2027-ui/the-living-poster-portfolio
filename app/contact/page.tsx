import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { ContactPage } from "@/components/pages/Contact";
import { meta } from "@/content/pages";

export const metadata: Metadata = {
  title: "Contact",
  description: meta.contact,
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <PageShell at="/contact">
      <ContactPage />
    </PageShell>
  );
}
