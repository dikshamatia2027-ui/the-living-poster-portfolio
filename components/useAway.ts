import { useEffect, type RefObject } from "react";

/**
 * Marks an element with data-away while it is out of sight, so CSS can bring it in when it arrives.
 * Without JavaScript the mark is never set, and everything is simply there. `once` stops after the first arrival.
 */
export function useAway(ref: RefObject<Element | null>, threshold: number, once = false) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const seen = new IntersectionObserver(([e]) => {
      el.toggleAttribute("data-away", !e.isIntersecting);
      if (once && e.isIntersecting) seen.disconnect();
    }, { threshold });
    seen.observe(el);
    return () => seen.disconnect();
  }, [ref, threshold, once]);
}
