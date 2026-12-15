import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { ContactPage } from "@/components/pages/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description: "How to reach Diksha Matia about brand and marketing roles.",
  alternates: { canonical: "/contact" },
};

export default function Contact() {
  return (
    <PageShell at="/contact">
      <ContactPage />
    </PageShell>
  );
}
