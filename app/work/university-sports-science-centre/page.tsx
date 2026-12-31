import type { Metadata } from "next";
import Link from "next/link";
import { PageShell } from "@/components/PageShell";
import { Rupee } from "@/components/Rupee";
import { Ending, Hook, Intro, StoryBeat } from "@/components/Story";
import { StripeField } from "@/components/art/ReelCovers";
import { TripMap } from "@/components/art/TripMap";
import { Equipment } from "@/components/art/Small";
import { Tortoise } from "@/components/art/Tortoise";
import { Picture } from "@/components/Picture";
import { media } from "@/content/media";
import { grandSlam, tender } from "@/content/work";
import s from "../work.module.css";

export const metadata: Metadata = {
  title: tender.title,
  description: tender.summary,
  alternates: { canonical: tender.href },
};

/** Evidence for a beat: a map of the trip, and the drawing next to "show them", or a real photo if one is supplied in content/media.ts. */
const evidence: Record<string, React.ReactNode> = {
  "six cities, face to face": <TripMap />,
  "show them": (
    <Picture
      media={media.tenderSite}
      art={<Equipment title="Illustration of a kettlebell, a stopwatch and a dumbbell" />}
      sizes="(max-width: 800px) 92vw, 560px"
    />
  ),
};

export default function Tender() {
  return (
    <PageShell at={tender.href}>
      <article>
        <header className={`wrap ${s.result}`}>
          <StripeField className={s.ground} color="#1f3aa6" count={9} wave={14} waves={1} seed={6} />
          <div className={s.resultWords}>
            <Link href="/work" className="link">All work</Link>
            <h1>
              <span className={s.name}>{tender.title}<span className="sr-only">: </span></span>
              <Hook>{tender.hook}</Hook>
            </h1>
            <p className="lede">This is how Grand Slam Fitness won a ₹{tender.value} tender.</p>
          </div>
          <Tortoise title="Illustration of a tortoise in a headband, running on a treadmill" />
        </header>
        <Intro lines={tender.intro} />
        {tender.beats.map((b) => <StoryBeat key={b.label} beat={b} art={evidence[b.label]} />)}
        <Ending ground={s.win}>
          <h2>We won it</h2>
          <p className={`display ${s.won}`}><Rupee amount={tender.value} /></p>
          <p className="lede">
            It was a sale. What won it was knowing the audience and giving them proof, and that’s what I’m taking into
            marketing.
          </p>
          <p className="lede">
            ₹{tender.value} is the value of this one tender. Across multiple deals at {grandSlam.company}, I brought in ₹
            {grandSlam.revenue} in annual revenue.
          </p>
          <Link href="/work#grand-slam" className="btn paper">See the whole role</Link>
        </Ending>
      </article>
    </PageShell>
  );
}
