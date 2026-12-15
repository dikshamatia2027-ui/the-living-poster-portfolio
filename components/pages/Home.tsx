import Link from "next/link";
import { Cut } from "@/components/Cut";
import { Picture } from "@/components/Picture";
import { LabCoat, WAIST } from "@/components/art/LabCoat";
import { StripeField } from "@/components/art/ReelCovers";
import { HeroLoop } from "@/components/home/HeroLoop";
import { PosterStage } from "@/components/home/PosterStage";
import { Questions } from "@/components/home/Questions";
import s from "@/components/home/home.module.css";
import { heroLoop, media, portraitHoop } from "@/content/media";
import { site } from "@/content/site";
import { tender } from "@/content/work";

const [x, y, rx, ry, rot] = heroLoop?.hoop[0] ?? [];
const still = heroLoop ? { x, y, rx, ry, rot } : media.heroPortrait ? portraitHoop : WAIST;

/** `opening` stops after the first screen. It is what the previous page's hoop opens on to. */
export function HomePage({ opening }: { opening?: boolean }) {
  return (
    <>
      <PosterStage
        hoop={still}
        sheet={<StripeField color="var(--pink-pale)" count={8} w={900} h={900} wave={10} waves={1.5} seed={5} fill={0.46} />}
        name={
          <h1>
            <Cut seed={3} loose={1.1}>{site.name}</Cut>
          </h1>
        }
        copy={
          <>
            <p className={s.opening}>
              <span>i went from studying toxins to studying audiences.</span>{" "}
              <span>turns out both react to the right formula.</span>
            </p>
            <p className={`hand ${s.caption}`}>
              me, a former lab coat
              <svg viewBox="0 0 80 30" aria-hidden="true">
                <path d="M3 20C22 4 48 4 74 15M62 4l13 11-15 9" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </p>
            <div className={s.actions}>
              <Link href="/work" className="btn">Explore my work</Link>
              <Link href="/resume" className="btn ink">View résumé</Link>
            </div>
            <p className={s.first}>
              Start with the <Link href={tender.href} className="link">₹{tender.value} university tender</Link>
            </p>
          </>
        }
        figure={
          heroLoop ? <HeroLoop loop={heroLoop} frozen={opening} /> : <Picture
            media={media.heroPortrait}
            art={<LabCoat title="Illustration of a lab coat with a flask for a head, in red sunglasses, hula hooping" />}
            sizes="(max-width: 800px) 60vw, 40vw"
            preload
          />
        }
        scene={opening ? undefined : <Questions />}
      />
    </>
  );
}
