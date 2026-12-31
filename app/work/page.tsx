import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { WorkPage } from "@/components/pages/Work";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Diksha Matia is moving from sales to marketing. See the ₹4.5 crore+ in annual revenue, the campaigns and the customers behind it.",
  alternates: { canonical: "/work" },
};

export default function Work() {
  return (
    <PageShell at="/work">
      <WorkPage />
    </PageShell>
  );
}
