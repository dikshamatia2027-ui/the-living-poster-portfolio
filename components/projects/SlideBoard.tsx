"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { Slide } from "@/content/projects";
import s from "./slideboard.module.css";

/**
 * Option 3: Pinboard contact sheet for a slide deck.
 * All slides render as-is in a 2-column grid (1-column on phones) with handwritten labels.
 * Clicking any slide opens a full-screen lightbox with Previous, Next, Close and keyboard support.
 */
export function SlideBoard({ slides }: { slides: Slide[] }) {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") setOpen((i) => (i === null ? null : (i + 1) % slides.length));
      if (e.key === "ArrowLeft") setOpen((i) => (i === null ? null : (i - 1 + slides.length) % slides.length));
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, slides.length]);

  const active = open !== null ? slides[open] : null;

  return (
    <section className={`wrap ${s.board}`} aria-label="Pitch deck slides">
      <div className={s.head}>
        <div>
          <p className={`hand ${s.eyebrow}`}>the full deck, pinned to the wall</p>
          <h2 className={s.title}>All {slides.length} GTM slides</h2>
        </div>
        <p className={s.tip}>Click any slide to view full-screen</p>
      </div>

      <ol className={s.grid}>
        {slides.map((slide, i) => (
          <li key={slide.src} className={`${s.item} ${i % 2 === 0 ? s.tiltA : s.tiltB}`}>
            <button
              type="button"
              className={s.card}
              onClick={() => setOpen(i)}
              aria-label={`Open slide ${i + 1} of ${slides.length}: ${slide.label} full-screen`}
            >
              <div className={s.frame}>
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  width={slide.width}
                  height={slide.height}
                  sizes="(max-width: 800px) 94vw, 46vw"
                  className={s.img}
                />
              </div>
              <span className={s.meta}>
                <span className={s.note}>
                  <span className={s.num}>{String(i + 1).padStart(2, "0")}</span> {slide.note}
                </span>
                <span className={s.zoom}>Zoom</span>
              </span>
            </button>
          </li>
        ))}
      </ol>

      {active && open !== null &&
        createPortal(
          <div
            className={s.backdrop}
            role="dialog"
            aria-modal="true"
            aria-label={`Slide ${open + 1} of ${slides.length}: ${active.label}`}
            onClick={() => setOpen(null)}
          >
            <div className={s.modal} onClick={(e) => e.stopPropagation()}>
              <div className={s.bar}>
                <span className={s.counter}>
                  Slide {open + 1} of {slides.length}: {active.label}
                </span>
                <div className={s.controls}>
                  <button
                    type="button"
                    className={s.ctrl}
                    onClick={() => setOpen((open - 1 + slides.length) % slides.length)}
                  >
                    Prev
                  </button>
                  <button
                    type="button"
                    className={s.ctrl}
                    onClick={() => setOpen((open + 1) % slides.length)}
                  >
                    Next
                  </button>
                  <button
                    type="button"
                    className={`${s.ctrl} ${s.close}`}
                    onClick={() => setOpen(null)}
                  >
                    Close
                  </button>
                </div>
              </div>
              <div className={s.stage}>
                <Image
                  src={active.src}
                  alt={active.alt}
                  width={active.width}
                  height={active.height}
                  sizes="96vw"
                  className={s.fullImg}
                  priority
                />
              </div>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
