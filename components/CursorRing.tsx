"use client";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useRef } from "react";

const spring = { stiffness: 900, damping: 50, mass: 0.5 };

/**
 * The cursor: a dot at the exact point, with a small hoop swinging after it. It replaces the normal cursor only
 * while it is really showing, so touch, reduced motion and no JavaScript keep the normal one.
 */
export function CursorRing() {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, spring);
  const sy = useSpring(y, spring);

  useEffect(() => {
    const ok = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const el = ref.current!;
    const root = document.documentElement;
    const off = () => {
      el.removeAttribute("data-on");
      root.removeAttribute("data-own-cursor");
    };
    const move = (e: PointerEvent) => {
      if (!ok.matches || e.pointerType !== "mouse") return off();
      x.set(e.clientX);
      y.set(e.clientY);
      if (!el.hasAttribute("data-on")) {
        sx.jump(e.clientX);
        sy.jump(e.clientY);
        if (!el.matches(":popover-open")) el.showPopover();
        el.setAttribute("data-on", "");
        root.setAttribute("data-own-cursor", "");
      }
      el.toggleAttribute("data-over", !!(e.target as Element).closest?.("a, button"));
    };
    // It is a popover itself, so it can be put back on top whenever another one opens.
    const raise = (e: Event) => {
      if (e.target === el || (e as ToggleEvent).newState !== "open" || !el.matches(":popover-open")) return;
      el.hidePopover();
      el.showPopover();
    };
    window.addEventListener("pointermove", move, { passive: true });
    root.addEventListener("pointerleave", off);
    document.addEventListener("toggle", raise, true);
    return () => {
      off();
      window.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", off);
      document.removeEventListener("toggle", raise, true);
    };
  }, [x, y, sx, sy]);

  return (
    <div ref={ref} className="cursor" popover="manual" aria-hidden="true">
      <motion.div className="ring" style={{ x: sx, y: sy }} />
      <motion.div className="dot" style={{ x, y }} />
    </div>
  );
}
