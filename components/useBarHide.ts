import { useEffect, type RefObject } from "react";

/** Scrolling this far in one direction counts as meaning it. */
const NUDGE = 12;

/** A hoop scene is playing: something is being shown through a hoop, or is about to be. */
const hoopPlaying = () =>
  [...document.querySelectorAll<HTMLElement>("[data-clip]")].some(
    (layer) => /^(path|circle)/.test(layer.style.clipPath) && getComputedStyle(layer).visibility !== "hidden",
  );

/**
 * Slides the nav bar away while reading down a page and brings it back on the way up. It stays put at the top
 * of a page and while a hoop opens. Keyboard focus brings it back too, in globals.css.
 */
export function useBarHide(bar: RefObject<HTMLElement | null>, path: string) {
  useEffect(() => {
    const el = bar.current!;
    const top = () => Math.min(Math.max(0, window.scrollY), document.documentElement.scrollHeight - window.innerHeight);
    let turn = top(); // where the current direction began
    let last = turn, raf = 0;
    el.toggleAttribute("data-away", false);

    const update = () => {
      raf = 0;
      const y = top();
      const down = y > last;
      if (y !== last && down !== last > turn) turn = last;
      last = y;
      if (y < el.offsetHeight || hoopPlaying()) {
        turn = y;
        el.toggleAttribute("data-away", false);
      } else if (Math.abs(y - turn) > NUDGE) el.toggleAttribute("data-away", y > turn);
    };
    // A frame later, once the hoop scenes have drawn this scroll position.
    const queue = () => {
      raf ||= requestAnimationFrame(() => (raf = requestAnimationFrame(update)));
    };
    window.addEventListener("scroll", queue, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", queue);
    };
  }, [bar, path]);
}
