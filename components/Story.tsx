import Image from "next/image";
import type { ReactNode } from "react";
import { Picture } from "@/components/Picture";
import { CurlCover, GigCover } from "@/components/art/ReelCovers";
import { media } from "@/content/media";
import type { Beat } from "@/content/story";
import s from "./story.module.css";

/** An opening line with the part between asterisks in handwriting. */
export function Hook({ children }: { children: string }) {
  return children.split("*").map((part, i) => (i % 2 ? <em key={i} className={`hand ${s.hand}`}>{part}</em> : part));
}

export const Intro = ({ lines }: { lines: string[] }) => (
  <div className={`wrap ${s.intro}`}>{lines.map((t) => <p key={t}>{t}</p>)}</div>
);

const covers = {
  fredAgainReel: <GigCover title="Illustrated cover: a tall speaker above raised hands" />,
  dysonReel: <CurlCover title="Illustrated cover: a dark curl wound around a styling wand" />,
};

/** `level` is the heading level of the label, so stories can sit inside a longer page. `art` is drawn evidence. */
export function StoryBeat({ beat, level: Label = "h2", art }: { beat: Beat; level?: "h2" | "h3"; art?: ReactNode }) {
  const { reel, shots } = beat;
  // One upright picture sits beside the text, as a reel does. Anything wider goes underneath.
  const beside = reel || (shots?.length === 1 && !shots[0].wide);
  return (
    <section className={`wrap ${s.beat}`} data-beside={beside ? "" : undefined}>
      <Label className={`hand ${s.label}`}>{beat.label}</Label>
      <div className={s.telling}>
        {beat.body.map((t) => <p key={t}>{t}</p>)}
        {reel && (
          <a href={reel.href} className="btn">Watch the reel<span className="sr-only">: {reel.title}</span></a>
        )}
      </div>
      {reel && (
        <a href={reel.href} className={s.cover} tabIndex={-1} aria-hidden="true">
          <Picture media={media[reel.key]} art={covers[reel.key]} sizes="(max-width: 800px) 72vw, 320px" />
        </a>
      )}
      {art && <div className={`settle ${s.drawn}`}>{art}</div>}
      {shots && (
        <div className={s.shots}>
          {shots.map((shot) => (
            <figure key={shot.src} data-wide={shot.wide || undefined}>
              <Image
                className="settle"
                src={shot.src}
                width={shot.width}
                height={shot.height}
                alt={shot.alt}
                sizes={`(max-width: 800px) 92vw, ${shot.wide ? 64 : 34}vw`}
              />
              {shot.note && <figcaption className="hand">{shot.note}</figcaption>}
            </figure>
          ))}
        </div>
      )}
    </section>
  );
}

/** The last band of a story. `ground` sets its colours. */
export function Ending({ ground, children }: { ground: string; children: ReactNode }) {
  return <section className={`wrap ${s.ending} ${ground}`}>{children}</section>;
}
