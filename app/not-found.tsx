import type { Metadata } from "next";
import Link from "next/link";
import { Cut } from "@/components/Cut";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <PageShell>
      <div className="wrap" style={{ paddingBlock: "14vh", display: "grid", gap: 28, justifyItems: "start" }}>
        <h1 className="title" style={{ color: "var(--cherry)" }}><Cut seed={4}>Not on this poster</Cut></h1>
        <p className="lede">There’s no page at this address.</p>
        <Link href="/work" className="btn">Explore my work</Link>
      </div>
    </PageShell>
  );
}
