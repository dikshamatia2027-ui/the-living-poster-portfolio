import type { CSSProperties, ReactNode } from "react";
import { Flask, MiniHoop, ShelfCat } from "@/components/art/Small";
import { mediumProfile, stories, type Story } from "@/content/about";
import s from "./bookshelf.module.css";

type Key = keyof typeof stories;
/** Sizes are in shelf units, so the whole case scales together. */
type Item =
  | { kind: "book"; story: Key; spine: string; type?: number; w: number; h: number; bg: string; fg: string }
  | { kind: "object"; story: Key; art: ReactNode; w: number }
  | { kind: "deco"; w: number; h: number; bg: string; band?: string; lean?: boolean }
  | { kind: "profile"; w: number; h: number; bg: string; fg: string };

const items: Item[] = [
  { kind: "book", story: "kitten", spine: "I Wanted to Eat a Kitten", w: 5.6, h: 16.4, bg: "var(--cherry)", fg: "var(--cream)" },
  { kind: "book", story: "doomscrolling", spine: "Doomscrolling Trap of Dating Apps", type: 1.62, w: 5.2, h: 14.6, bg: "var(--cobalt)", fg: "var(--pink-pale)" },
  { kind: "deco", w: 1.9, h: 15.6, bg: "var(--green)", band: "var(--cream)" },
  { kind: "deco", w: 2.6, h: 12.4, bg: "var(--cream)", band: "var(--cherry)" },
  { kind: "object", story: "foster", art: <ShelfCat />, w: 11.4 },
  { kind: "profile", w: 3.8, h: 16, bg: "var(--ink)", fg: "var(--cream)" },
  { kind: "deco", w: 2.2, h: 13.6, bg: "var(--cherry-deep)", band: "var(--pink-pale)", lean: true },
  // the second shelf starts here on wide screens
  { kind: "object", story: "toxicology", art: <Flask />, w: 10 },
  { kind: "deco", w: 2, h: 13, bg: "var(--cobalt)", band: "var(--cream)" },
  { kind: "book", story: "terpsichorean", spine: "Terpsichorean", w: 4, h: 16.8, bg: "var(--green)", fg: "var(--cream)" },
  { kind: "deco", w: 2.8, h: 14.4, bg: "var(--ink)", band: "var(--pink)" },
  { kind: "object", story: "hoop", art: <MiniHoop />, w: 13 },
  { kind: "deco", w: 2, h: 15, bg: "var(--cherry)", band: "var(--cream)" },
  { kind: "deco", w: 2, h: 12, bg: "var(--cream)", band: "var(--green)" },
];

function StoryPage({ story }: { story: Story }) {
  const id = `story-${story.id}`;
  return (
    <div id={id} popover="auto" role="dialog" aria-labelledby={`${id}-t`} className={s.page}>
      <h2 id={`${id}-t`}>{story.title}</h2>
      {story.body.map((p) => <p key={p}>{p}</p>)}
      <div className={s.row}>
        {story.link && <a href={story.link.href} className="btn">{story.link.label}</a>}
        <button type="button" popoverTarget={id} popoverTargetAction="hide" className={s.close}>Close</button>
      </div>
    </div>
  );
}

function Shelf() {
  return (
    <ul className={s.shelf}>
      {items.map((it, i) => {
        const style = { "--w": it.w, "--type": "type" in it ? it.type : undefined, "--h": "h" in it ? it.h : undefined, "--bg": "bg" in it ? it.bg : undefined, "--fg": "fg" in it ? it.fg : undefined } as CSSProperties;
        if (it.kind === "deco")
          return (
            <li key={i} className={s.deco} style={{ ...style, "--band": it.band } as CSSProperties} data-lean={it.lean || undefined} aria-hidden="true">
              <span />
            </li>
          );
        if (it.kind === "profile")
          return (
            <li key={i} style={style}>
              <a href={mediumProfile} className={s.book}><span>More on Medium</span></a>
            </li>
          );
        const target = `story-${stories[it.story].id}`;
        return (
          <li key={i} style={style}>
            <button type="button" popoverTarget={target} aria-haspopup="dialog" className={it.kind === "book" ? s.book : s.object} aria-label={it.kind === "object" ? stories[it.story].title : undefined}>
              {it.kind === "book" ? <span>{it.spine}</span> : it.art}
            </button>
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Uses the browser's own popover, so every story opens by click, tap, Enter or Space
 * and closes with Escape, even before any JavaScript has loaded.
 */
export function Bookshelf() {
  return (
    <div className={s.case}>
      <Shelf />
      {Object.values(stories).map((story) => <StoryPage key={story.id} story={story} />)}
    </div>
  );
}
