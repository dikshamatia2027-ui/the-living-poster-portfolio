"use client";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { practiceLabel } from "@/content/pages";
import type { ProjectCard } from "@/content/home-sections";
import s from "./cards.module.css";

const never = () => () => {};

/** Paper cards for the projects. Clicking one flips it over to tell a little more. Without JavaScript each is a plain link. */
export function ProjectCards({ cards }: { cards: ProjectCard[] }) {
  const [open, setOpen] = useState<string | null>(null);
  const live = useSyncExternalStore(never, () => true, () => false);
  const list = useRef<HTMLUListElement>(null);

  /** The side that was just hidden can no longer hold the keyboard focus, so it moves to the other one. */
  const turn = (href: string, over: boolean) => {
    setOpen(over ? href : null);
    requestAnimationFrame(() => {
      const card = list.current?.querySelector(`[data-card="${href}"]`);
      card?.querySelector<HTMLElement>(over ? "[data-back]" : "[data-front]")?.focus({ preventScroll: true });
    });
  };

  return (
    <ul ref={list} className={s.cards}>
      {cards.map(({ href, title, line, image, more, result, practice, ground }, i) => {
        const over = open === href;
        const front = (
          <>
            <span className={s.photo}>
              <Image src={image.src} width={image.width} height={image.height} alt={image.alt} sizes="(max-width: 800px) 78vw, (max-width: 1100px) 44vw, 24vw" style={{ objectPosition: image.focus }} />
            </span>
            <strong className="display">{title}</strong>
            <span className={s.line}>{line}</span>
            <span className={`hand ${s.hint}`} aria-hidden="true">{live ? "flip me over" : "read the story"}</span>
          </>
        );
        return (
          <li
            key={href}
            data-card={href}
            data-over={over || undefined}
            className={s.card}
            style={{ "--tilt": `${[-1.6, 1.2, -0.8, 1.8][i % 4]}deg` } as CSSProperties}
            onKeyDown={(e) => {
              if (e.key === "Escape" && over) turn(href, false);
            }}
          >
            <div className={s.turner}>
              {live ? (
                <button type="button" data-front="" className={`${s.face} ${s.front}`} aria-expanded={over} inert={over} onClick={() => turn(href, true)}>
                  {front}
                </button>
              ) : (
                <Link href={href} className={`${s.face} ${s.front}`}>{front}</Link>
              )}
              <div
                data-back=""
                role="group"
                aria-label={`More about ${title}`}
                tabIndex={-1}
                inert={!over}
                className={`${s.face} ${s.back} ${s[ground]}`}
                onClick={(e) => {
                  if (!(e.target as Element).closest("a, button")) turn(href, false);
                }}
              >
                <h3>{title}</h3>
                {more.map((t) => <p key={t}>{t}</p>)}
                <p className={`display ${s.result}`}>{result}</p>
                <p><strong>{practiceLabel}</strong> {practice}.</p>
                <div className={s.actions}>
                  <Link href={href} className={s.read}>Read the story<span className="sr-only">: {title}</span></Link>
                  <button type="button" className={`hand ${s.again}`} onClick={() => turn(href, false)}>flip back</button>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
