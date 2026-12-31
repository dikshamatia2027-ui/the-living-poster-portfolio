"use client";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import type { HoopPose, Loop } from "@/content/media";
import { HeroLoop, HOOP_EVENT, type HoopEvent } from "./HeroLoop";
import { arcs, HoopPaths, mix, seg } from "./hoop";
import s from "./tricks.module.css";

/**
 * One hoop, four tricks. Diksha's hoop plays its way down the posters on Home: along a timeline, round a flamingo's neck,
 * across the top of a résumé, and last of all round Diksha.
 * Scrolling is what moves it. When the scrolling stops, it winds down, as a real one does.
 */

const clamp = (v: number) => Math.min(1, Math.max(0, v));

/** Moves both halves of a hoop. `root` holds one drawing behind the figure and one in front. */
function place(root: HTMLElement, x: number, y: number, rx: number, ry: number, rot: number) {
  const { back, front } = arcs(x, y, rx, ry, rot);
  root.querySelectorAll("[data-half]").forEach((half, i) => {
    half.querySelectorAll("path").forEach((path) => path.setAttribute("d", i ? front : back));
  });
}

type Pose = { x: number; y: number; rx: number; ry: number; rot: number };

function Around({ box, pose, width, children }: { box: [number, number]; pose: Pose; width: number; children: ReactNode }) {
  const { back, front } = arcs(pose.x, pose.y, pose.rx, pose.ry, pose.rot);
  const half = (d: string) => (
    <svg data-half="" className={s.half} viewBox={`0 0 ${box[0]} ${box[1]}`} aria-hidden="true"><HoopPaths d={[d]} width={width} /></svg>
  );
  return <>{half(back)}{children}{half(front)}</>;
}

/** The hoop drops over a drawing and spins. Scrolling, or pointing at the poster, keeps it going. */
export function SpinHoop({ box, pose, width, className = "", children }: {
  box: [number, number]; pose: Pose; width: number; className?: string; children: ReactNode;
}) {
  const root = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { x, y, rx, ry, rot } = pose;

  useEffect(() => {
    if (reduced) return;
    const el = root.current!;
    const poster = el.closest("section")!;
    let raf = 0, last = 0, energy = 0, phase = 0, spin = 0, drop = 0, seen = false, lastY = window.scrollY;
    el.dataset.waiting = "";

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      drop = Math.min(1, drop + dt / 0.9);
      energy *= Math.exp(-dt / 1.1);
      const a = Math.min(1, energy * 1.4) * seg(drop, 0.5, 1);
      phase += dt * (3 + 5 * Math.min(1, energy));
      spin += dt * 14 * Math.min(1, energy);
      // Falls, bounces once, settles.
      const fall = drop < 0.6 ? 1 - (drop / 0.6) ** 2 : -Math.sin(((drop - 0.6) / 0.4) * Math.PI) * 0.05;
      place(
        el,
        x + Math.cos(phase) * rx * 0.15 * a,
        y - fall * (y + 80) + Math.sin(phase) * ry * 0.3 * a,
        rx,
        ry * (1 + 0.22 * a * Math.sin(phase * 1.3)),
        rot + Math.sin(phase + 0.8) * 7 * a,
      );
      el.style.setProperty("--spin", String(-spin));
      poster.style.setProperty("--sway", (-Math.cos(phase) * a).toFixed(3));
      raf = drop < 1 || energy > 0.02 ? requestAnimationFrame(frame) : 0;
    };
    const push = (by: number) => {
      energy = Math.min(1.5, energy + by);
      if (!seen || raf) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const onScroll = () => {
      const by = Math.abs(window.scrollY - lastY) / 500;
      lastY = window.scrollY;
      if (seen) push(by);
    };
    const onPoint = () => push(1);
    const watch = new IntersectionObserver(([entry]) => {
      const now = entry.intersectionRatio >= 0.35;
      if (now && !seen) {
        seen = true;
        delete el.dataset.waiting;
        push(1.2);
      } else if (!entry.isIntersecting) {
        seen = false;
        cancelAnimationFrame(raf);
        raf = 0;
      }
    }, { threshold: [0, 0.35] });
    watch.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });
    poster.addEventListener("pointerenter", onPoint);
    return () => {
      watch.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      poster.removeEventListener("pointerenter", onPoint);
      delete el.dataset.waiting;
      place(el, x, y, rx, ry, rot);
      poster.style.removeProperty("--sway");
    };
  }, [reduced, x, y, rx, ry, rot]);

  return (
    <div ref={root} className={`${s.around} ${className}`}>
      <Around box={box} pose={pose} width={width}>{children}</Around>
    </div>
  );
}

/** A flat hoop seen from the front, for rolling and hopping. */
const Ring = () => (
  <svg viewBox="0 0 100 100" aria-hidden="true">
    <HoopPaths d={["M50 8A42 42 0 1 1 49.9 8Z"]} width={13} />
  </svg>
);

/** Calls `draw` whenever the page scrolls or changes size, while `el` is near the window. */
function onScrollNear(el: HTMLElement, draw: () => void) {
  let raf = 0, near = false;
  const queue = () => {
    if (near) raf ||= requestAnimationFrame(() => ((raf = 0), draw()));
  };
  const watch = new IntersectionObserver(([entry]) => {
    near = entry.isIntersecting;
    queue();
  }, { rootMargin: "20% 0px" });
  watch.observe(el);
  window.addEventListener("scroll", queue, { passive: true });
  window.addEventListener("resize", queue);
  return () => {
    watch.disconnect();
    cancelAnimationFrame(raf);
    window.removeEventListener("scroll", queue);
    window.removeEventListener("resize", queue);
  };
}

/**
 * Wraps a list. The hoop goes from one point to the next as the page scrolls, and each one jumps when it lands. It rolls along
 * a list set out in a row, and hops down one set out in a column.
 */
export function HopHoop({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const hoop = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const el = root.current!;
    const ring = hoop.current!;
    const points = [...el.querySelectorAll("li")];
    const stop = onScrollNear(el, () => {
      const h = window.innerHeight;
      const top = el.getBoundingClientRect().top;
      const xs = points.map((li) => li.offsetLeft);
      const ys = points.map((li) => li.offsetTop);
      const n = points.length - 1;
      const row = ys[n] - ys[0] < 40;
      // In a column, the hoop is on the point two thirds of the way down the window.
      const at = Math.min(n, (row ? (h * 0.86 - top) / (h * 0.52) : (h * 0.68 - top) / Math.max(1, ys[n])) * n);
      const i = Math.max(0, Math.min(n - 1, Math.floor(at)));
      const t = seg(at - i, 0.2, 0.85);
      const x = mix(xs[i], xs[i + 1], t);
      const y = at < 0 ? ys[0] + at * 90 : mix(ys[i], ys[i + 1], t) - Math.sin(t * Math.PI) * (row ? 12 : 26);
      const turn = row && at >= 0 ? (x / (ring.offsetWidth / 2)) * 57.3 : at * 200;
      ring.style.opacity = String(clamp(1 + at * 2.5));
      ring.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${turn.toFixed(1)}deg)`;
      points.forEach((li, k) => li.toggleAttribute("data-hit", at >= 0 && k <= i + (t > 0.95 ? 1 : 0)));
    });
    return () => {
      stop();
      ring.removeAttribute("style");
      points.forEach((li) => li.removeAttribute("data-hit"));
    };
  }, [reduced]);

  return (
    <div ref={root} className={s.hops}>
      {children}
      <span ref={hoop} className={s.hopper} aria-hidden="true"><Ring /></span>
    </div>
  );
}

/** The hoop rolls along the top of a sheet of paper, which tips under it, then drops off the end. */
export function SeesawHoop({ className = "", children }: { className?: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const hoop = useRef<HTMLSpanElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const el = root.current!;
    const ring = hoop.current!;
    const stop = onScrollNear(el, () => {
      const h = window.innerHeight;
      const top = el.getBoundingClientRect().top;
      const p = clamp((h * 0.92 - top) / (h * 0.72));
      const size = ring.offsetWidth;
      const roll = p < 0.78 ? p / 0.78 : 1;
      const off = clamp((p - 0.78) / 0.22);
      const x = mix(0, el.offsetWidth - size, roll) + off * size * 1.1;
      ring.style.transform = `translate(${x.toFixed(1)}px, ${(off * off * (el.offsetHeight + size * 2)).toFixed(1)}px) rotate(${((x / (size / 2)) * 57.3).toFixed(1)}deg)`;
      el.style.setProperty("--tip", `${mix(mix(-3.5, 5, roll), 2, seg(off, 0, 0.5)).toFixed(2)}deg`);
    });
    return () => {
      stop();
      ring.removeAttribute("style");
      el.removeAttribute("style");
    };
  }, [reduced]);

  return (
    <div ref={root} className={`${s.seesaw} ${className}`}>
      <span ref={hoop} className={s.roller} aria-hidden="true"><Ring /></span>
      {children}
    </div>
  );
}

/** Diksha, hula hooping. The same clip as the hero, loaded only when it is close. The drawn hoop follows the real one. */
export function DikshaHoop({ loop }: { loop: Loop }) {
  const root = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);
  const [x, y, rx, ry, rot] = loop.hoop[0];

  useEffect(() => {
    const el = root.current!;
    let spin = 0;
    const follow = (e: Event) => {
      const [hx, hy, hrx, hry, hrot]: HoopPose = (e as HoopEvent).detail;
      place(el, hx, hy, hrx, hry, hrot);
      spin += 0.9;
      el.style.setProperty("--spin", String(-spin));
    };
    const watch = new IntersectionObserver(([entry]) => entry.isIntersecting && setNear(true), { rootMargin: "60% 0px" });
    watch.observe(el);
    el.addEventListener(HOOP_EVENT, follow);
    return () => {
      watch.disconnect();
      el.removeEventListener(HOOP_EVENT, follow);
    };
  }, []);

  return (
    <div ref={root} className={`${s.around} ${s.diksha}`} style={{ "--spin": 0 } as CSSProperties}>
      <Around box={[600, 900]} pose={{ x, y, rx, ry, rot }} width={20}><HeroLoop loop={loop} frozen={!near} /></Around>
    </div>
  );
}
