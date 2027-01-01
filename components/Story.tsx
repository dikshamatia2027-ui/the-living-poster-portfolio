import Image from "next/image";
import type { ReactNode } from "react";
import type { Beat } from "@/content/story";
import s from "./story.module.css";

/** An opening line with the part between asterisks in handwriting. */
export function Hook({ children }: { children: string }) {
  return children.split("*").map((part, i) => (i % 2 ? <em key={i} className={`hand ${s.hand}`}>{part}</em> : part));
}

export const Intro = ({ lines }: { lines: string[] }) => (
  <div className={`wrap ${s.intro}`}>{lines.map((t) => <p key={t}>{t}</p>)}</div>
);

/** Renders **bold** spans inside story paragraphs. */
function RichText({ text }: { text: string }) {
  return text.split(/\*\*(.+?)\*\*/g).map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part));
}

/** `level` is the heading level of the label, so stories can sit inside a longer page. `art` is drawn evidence. */
export function StoryBeat({ beat, level: Label = "h2", art }: { beat: Beat; level?: "h2" | "h3"; art?: ReactNode }) {
  const { reel, shots } = beat;
  // One upright picture or embedded reel sits beside the text. Anything wider goes underneath.
  const beside = reel || (shots?.length === 1 && !shots[0].wide);
  const reelEmbed = reel ? `${reel.href.replace(/\/$/, "")}/embed/` : null;
  return (
    <section className={`wrap ${s.beat}`} data-beside={beside ? "" : undefined}>
      <Label className={`hand ${s.label}`}>{beat.label}</Label>
      <div className={s.telling}>
        {beat.body.map((t) => <p key={t}><RichText text={t} /></p>)}
        {reel && (
          <p className={s.reelLink}>
            <a href={reel.href} target="_blank" rel="noopener noreferrer" className="link">
              Open on Instagram<span className="sr-only">: {reel.title}</span>
            </a>
          </p>
        )}
      </div>
      {reel && reelEmbed && (
        <div className={s.reelEmbed}>
          <iframe
            src={reelEmbed}
            title={`Instagram Reel: ${reel.title}`}
            className={s.reelFrame}
            loading="lazy"
            allow="encrypted-media; picture-in-picture"
            allowFullScreen
          />
        </div>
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
