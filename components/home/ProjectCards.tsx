"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { ProjectCard } from "@/content/home-sections";
import s from "./cards.module.css";

/**
 * The Rehearsal Mirror & Barre: five tall dance-studio mirror panels behind a wooden barre rail.
 * Auto-choreography gently steps through the 5 mirrors until hovered or focused, with an overhead
 * studio spotlight and subtle floor sheen. Clicking any mirror opens its project story directly.
 */
export function ProjectCards({ cards }: { cards: ProjectCard[] }) {
  const [active, setActive] = useState<number>(0);
  const [paused, setPaused] = useState<boolean>(false);

  useEffect(() => {
    if (paused || cards.length <= 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      setActive((prev) => (prev + 1) % cards.length);
    }, 2500);
    return () => window.clearInterval(id);
  }, [paused, cards.length]);

  const spotLeft = `${((active + 0.5) / Math.max(cards.length, 1)) * 100}%`;

  return (
    <div
      className={s.studio}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false);
      }}
    >
      {/* Overhead warm studio spotlight gliding onto the active mirror */}
      <div className={s.spotlight} style={{ left: spotLeft }} aria-hidden="true" />

      <ul className={s.wall}>
        {cards.map(({ href, title, line, image, result }, i) => {
          const isActive = active === i;
          return (
            <li key={href} className={s.panel} data-active={isActive || undefined}>
              <Link
                href={href}
                className={s.mirror}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
              >
                <div className={s.mirrorTop}>
                  <span className={`hand ${s.num}`}>{String(i + 1).padStart(2, "0")}</span>
                  <span className={s.photo} data-fit={image.fit}>
                    <Image
                      src={image.src}
                      width={image.width}
                      height={image.height}
                      alt={image.alt}
                      sizes="(max-width: 800px) 78vw, (max-width: 1100px) 32vw, 20vw"
                      style={{ objectPosition: image.focus }}
                    />
                  </span>
                  <strong className="display">{title}</strong>
                  <span className={s.line}>{line}</span>
                </div>

                {/* Intentional clear band where the wooden studio barre crosses */}
                <span className={s.barreGap} aria-hidden="true" />

                <div className={s.mirrorFoot}>
                  <span className={s.result}>{result}</span>
                  <span className={`hand ${s.cta}`}>Read the story →</span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>

      {/* Warm wooden dance-studio barre running cleanly across the clear gap */}
      <div className={s.barre} aria-hidden="true">
        <span className={s.bracket} />
        <span className={s.bracket} />
        <span className={s.bracket} />
      </div>

      {/* Subtle polished dance-studio floor sheen below the mirrors */}
      <div className={s.floorSheen} aria-hidden="true" />
    </div>
  );
}
