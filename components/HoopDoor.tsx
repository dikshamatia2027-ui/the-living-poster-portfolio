"use client";
import { useReducedMotion } from "motion/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { arcs, HoopPaths, mix, seg } from "@/components/home/hoop";
import type { Stop } from "@/content/journey";
import s from "./hoopdoor.module.css";

type Props = { at: string; stop: Stop; opening: ReactNode; children: ReactNode };

/** The hoop lying on the floor, in its own 400 x 130 box. */
const REST = { w: 400, h: 130, rx: 180, ry: 46, stroke: 16 };
/** Up to here it stands up off the floor. After that it opens. */
const RISE = 0.3;

/** Pages left through a hoop, so scrolling up at the top can go back through it. */
const trail: string[] = [];
let arriving: { to: string; up: boolean } | null = null;

/**
 * Leaves a hoop lying in the footer. At rest it is an ordinary link, with the name of the page it opens on to. When there is room
 * and motion is welcome, the end of the page pins, the hoop stands up with the next page showing through it,
 * then opens until that page fills the window, and the real page takes its place.
 */
export function HoopDoor({ at, stop, opening, children }: Props) {
  const track = useRef<HTMLDivElement>(null);
  const page = useRef<HTMLDivElement>(null);
  const runway = useRef<HTMLDivElement>(null);
  const rest = useRef<SVGSVGElement>(null);
  const hint = useRef<HTMLSpanElement>(null);
  const over = useRef<HTMLDivElement>(null);
  const beyond = useRef<HTMLDivElement>(null);
  const inside = useRef<HTMLDivElement>(null);
  const ring = useRef<SVGSVGElement>(null);
  const [near, setNear] = useState(false);
  const reduced = useReducedMotion();
  const router = useRouter();
  const { next, tilt } = stop;

  useLayoutEffect(() => {
    const t = track.current!;
    const pg = page.current!;
    let live = false, leaving = false;
    let start = 0, length = 1, w = 0, h = 0, x0 = 0, y0 = 0, scale = 1;
    let lastY = window.scrollY, lastWheel = 0;

    const came = arriving?.to === at ? arriving : null;
    if (!came) trail.length = 0;
    const settled = setTimeout(() => {
      if (arriving === came) arriving = null;
    }, 400);

    const render = (p: number) => {
      const shown = p > 0.002;
      rest.current!.style.opacity = hint.current!.style.opacity = shown ? "0" : "";
      over.current!.style.visibility = shown ? "visible" : "hidden";
      if (!shown) return;

      const rise = seg(p, 0, RISE);
      const open = seg(p, RISE * 0.8, 0.94) ** 1.5;
      const r0 = REST.rx * scale;
      const r2 = Math.hypot(w, h) / 2 + 70;
      const rx = mix(r0 * mix(1, 1.3, rise), r2, open);
      const ry = rx * mix(mix(REST.ry / REST.rx, 0.86, rise), 1, open);
      const cx = mix(x0, w / 2, open);
      const cy = mix(y0 - rise * r0 * 1.1, h / 2, open);
      const rot = mix(tilt, 0, Math.max(rise * 0.6, open));
      const { front, back, full } = arcs(cx, cy, rx, ry, rot);
      ring.current!.querySelectorAll("g").forEach((g, i) => {
        g.setAttribute("stroke-width", String(mix(REST.stroke * scale * mix(1, 1.4, rise), 60, open)));
        g.querySelectorAll("path").forEach((path) => path.setAttribute("d", open < 1 ? [back, front][i] : ""));
      });
      beyond.current!.style.clipPath = open < 1 ? `path("${full}")` : "none";
      beyond.current!.style.opacity = String(seg(p, 0, 0.12));
      inside.current!.style.opacity = String(seg(p, 0.04, 0.4));
    };

    /** How far the hoop climbs while standing up, so there must be room above it. */
    const r0Lift = (width: number) => (width / REST.w) * REST.rx * 2.4;

    const update = () => {
      const y = window.scrollY;
      const before = lastY;
      lastY = y;
      t.style.setProperty("--spin", String(-y / 60));
      if (!live || leaving) return;
      if (y > start - h * 1.5) setNear(true);
      const p = Math.min(1, Math.max(0, (y - start) / length));
      // A leap to the very end (a reload, the Back button) stops at the end of this page.
      if (p > 0.9 && !came?.up && y - before > length * 0.6) return window.scrollTo(0, start);
      render(p);
      if (p < 1 || y <= before) return;
      leaving = true;
      trail.push(at);
      arriving = { to: next, up: false };
      router.push(next, { transitionTypes: ["hoop"] });
    };

    const measure = () => {
      t.removeAttribute("data-live");
      live = false;
      pg.style.top = "";
      render(0);
      if (reduced) return;
      t.setAttribute("data-live", "");
      const box = over.current!.getBoundingClientRect();
      w = box.width;
      h = box.height;
      const size = pg.offsetHeight;
      const paper = pg.getBoundingClientRect();
      const hoop = rest.current!.getBoundingClientRect();
      scale = hoop.width / REST.w;
      x0 = hoop.left + hoop.width / 2;
      y0 = hoop.top - paper.top + hoop.height / 2 - size + h;
      // Short windows that cannot show the footer, and the room above it, keep the hoop as a plain link.
      if (h < 460 || size < h || y0 - hoop.height / 2 - r0Lift(hoop.width) < 0) return t.removeAttribute("data-live");
      live = true;
      pg.style.top = `${h - size}px`;
      start = size - h;
      length = runway.current!.offsetHeight - 2;
      if (arriving?.up && came) {
        setNear(true);
        window.scrollTo(0, start + length - 3);
        lastY = window.scrollY;
        render((lastY - start) / length);
        return;
      }
      const p = (window.scrollY - start) / length;
      if (p > 0.9) window.scrollTo(0, start);
      else render(Math.max(0, p));
    };

    if (came && !came.up) {
      window.scrollTo(0, 0);
      lastY = 0;
    }
    measure();

    const onWheel = (e: WheelEvent) => {
      const fresh = e.timeStamp - lastWheel > 200;
      lastWheel = e.timeStamp;
      // A new upward scroll at the very top goes back through the hoop that led here.
      if (e.deltaY >= 0 || e.ctrlKey || !fresh || window.scrollY > 0 || leaving || !trail.length) return;
      leaving = true;
      const to = trail.pop()!;
      arriving = { to, up: true };
      router.push(to, { scroll: false, transitionTypes: ["hoop"] });
    };
    const onKey = (e: KeyboardEvent) => {
      // "Go to the end" means the end of this page, not the next one.
      const end = e.key === "End" || (e.key === "ArrowDown" && e.metaKey);
      if (!end || !live || e.defaultPrevented || document.querySelector(":popover-open:not(.cursor)")) return;
      e.preventDefault();
      window.scrollTo(0, start);
    };
    const onFocus = (e: FocusEvent) => {
      if (live && window.scrollY > start + length * 0.02 && (e.target as Element).matches(":focus-visible")) window.scrollTo(0, start);
    };
    let lastW = window.innerWidth, lastH = window.innerHeight;
    const onResize = () => {
      // Ignore the small height changes mobile toolbars cause while scrolling.
      if (window.innerWidth === lastW && Math.abs(window.innerHeight - lastH) < 120) return;
      lastW = window.innerWidth;
      lastH = window.innerHeight;
      measure();
    };
    let size = pg.offsetHeight;
    const grown = new ResizeObserver(() => {
      if (pg.offsetHeight === size) return;
      size = pg.offsetHeight;
      measure();
    });
    grown.observe(pg);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    pg.addEventListener("focusin", onFocus);
    return () => {
      clearTimeout(settled);
      grown.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      pg.removeEventListener("focusin", onFocus);
    };
  }, [at, next, tilt, reduced, router]);

  const { w, h, rx, ry, stroke } = REST;
  const { back, front } = arcs(w / 2, h / 2, rx, ry, tilt);
  const vars = { "--beyond": stop.beyond, "--x": stop.x } as CSSProperties;

  return (
    <div ref={track} className={s.track} style={vars}>
      <div ref={page} className={s.page} data-page="">
        {children}
        <Footer brief={at === "/"}>
          <Link href={next} className={s.link}>
            <svg ref={rest} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
              <HoopPaths d={[back, front]} width={stroke} />
            </svg>
            <span ref={hint} className={`hand ${s.hint}`}>{stop.back ? "back to" : "next:"} {stop.label}</span>
          </Link>
        </Footer>
      </div>
      <div ref={runway} className={s.runway} />
      <div ref={over} className={s.over} aria-hidden="true" inert>
        <div ref={beyond} className={s.beyond} data-clip="">
          <div ref={inside}>{near && opening}</div>
        </div>
        <svg ref={ring}><HoopPaths d={["", ""]} /></svg>
      </div>
    </div>
  );
}
