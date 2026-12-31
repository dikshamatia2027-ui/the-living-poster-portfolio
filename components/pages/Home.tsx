import Link from "next/link";
import { Cut } from "@/components/Cut";
import { Picture } from "@/components/Picture";
import { LabCoat, WAIST } from "@/components/art/LabCoat";
import { Ripples } from "@/components/art/Ripples";
import { HeroLoop } from "@/components/home/HeroLoop";
import { PosterStage } from "@/components/home/PosterStage";
import { Questions } from "@/components/home/Questions";
import { Sections } from "@/components/home/Sections";
import { highlights } from "@/content/highlights";
import s from "@/components/home/home.module.css";
import { heroLoop, media, portraitHoop } from "@/content/media";
import { resumePdf, site } from "@/content/site";
import { tender } from "@/content/work";

const [x, y, rx, ry, rot] = heroLoop?.hoop[0] ?? [];
const still = heroLoop ? { x, y, rx, ry, rot } : media.heroPortrait ? portraitHoop : WAIST;

/** `opening` stops after the first screen. It is what the previous page's hoop opens on to. */
export function HomePage({ opening }: { opening?: boolean }) {
  return (
    <>
      <PosterStage
        hoop={still}
        sheet={<Ripples className={s.ripples} ringClass={s.ring} />}
        name={
          <h1>
            <Cut seed={3} loose={1.1}>{site.name}</Cut>
          </h1>
        }
        sticker={<p className={s.sticker}><span>Open to</span> brand &amp; marketing <span>roles</span></p>}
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
              {resumePdf && (
                <a href={resumePdf} target="_blank" rel="noopener noreferrer" className="btn ink">
                  View résumé
                </a>
              )}
            </div>
            <p className={s.first}>
              Now pivoting from sales to marketing. Start with the <Link href={tender.href} className="link">₹{tender.value} university tender</Link>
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
        scene={opening ? undefined : <Questions title="What I’ve done" items={highlights} />}
      />
      {!opening && <Sections />}
    </>
  );
}
