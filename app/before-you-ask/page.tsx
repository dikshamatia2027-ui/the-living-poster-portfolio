import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { BeforeYouAskPage } from "@/components/pages/BeforeYouAsk";

export const metadata: Metadata = {
  title: "Before you ask",
  description: "Answers to the questions recruiters ask Diksha Matia most: roles, track record, the ₹2.3 crore tender and more.",
  alternates: { canonical: "/before-you-ask" },
};

export default function BeforeYouAsk() {
  return (
    <PageShell at="/before-you-ask">
      <BeforeYouAskPage />
    </PageShell>
  );
}
