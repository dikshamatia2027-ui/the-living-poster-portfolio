"use client";
import { useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import { HOOP_EVENT, type HoopEvent } from "./HeroLoop";
import { arcs, HoopPaths, mix, seg } from "./hoop";
import type { PosterLetters } from "./posterLetters";
import s from "./home.module.css";

type Hoop = { x: number; y: number; rx: number; ry: number; rot: number };
type Props = { hoop: Hoop; sheet: ReactNode; name: ReactNode; sticker?: ReactNode; copy: ReactNode; figure: ReactNode; scene?: ReactNode };

/** Hoop thickness on the figure, in the 600 x 900 box. */
const HOOP = 18;
/**
 * The hoop scene. Server-rendered as two ordinary sections (poster, then story).
 * When there is room and motion is welcome, it becomes one pinned stage: the coat drops
 * out of the hoop, the hoop tips towards the reader, and the questions settle in behind it.
 * Without a scene it is just the poster, which is what another page's hoop shows before it opens on to Home.
 */
export function PosterStage({ hoop, sheet, name, sticker, copy, figure, scene }: Props) {
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const figureRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const lettersBox = useRef<HTMLDivElement>(null);
  const draw = useRef<(() => void) | null>(null);
  const progress = useRef(0);
  const energy = useRef(1);

  /** Scroll position where the scene starts, and how far it runs. */
  const range = useRef({ start: 0, length: 1 });
  const progressAt = (y: number) => Math.min(1, Math.max(0, (y - range.current.start) / range.current.length));

  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => {
    const p = progressAt(y);
    if (p === progress.current) return;
    energy.current = Math.min(1, energy.current + Math.abs(p - progress.current) * 5);
    progress.current = p;
    draw.current?.();
  });

  // Decide between the pinned stage and the plain two-section layout.
  const frozen = !scene;
  useLayoutEffect(() => {
    if (frozen) return;
    const t = track.current!;
    const st = stage.current!;
    const fig = figureRef.current!;
    const q = <E extends Element>(name: string) => st.querySelector<E>(`[data-part="${name}"]`)!;
    const el = {
      poster: q<HTMLElement>("poster"),
      sheet: q<HTMLElement>("sheet"),
      name: q<HTMLElement>("name"),
      copy: q<HTMLElement>("copy"),
      scene: q<HTMLElement>("scene"),
      back: q<SVGElement>("back"),
      front: q<SVGElement>("front"),
      top: q<SVGElement>("top"),
    };
    const moved = [el.sheet, el.name, el.copy, fig, el.scene];
    let pose = hoop, filmed = false;
    let w = 0, h = 0, figX = 0, figY = 0, scale = 1, drop = 0;
    let raf = 0, last = 0, phase = 0, spin = 0;
    let letters: PosterLetters | null = null;
    let asked = false, over = false;

    const flatten = () => {
      t.removeAttribute("data-3d");
      letters?.dispose();
      letters = null;
      lettersBox.current?.replaceChildren();
    };
    /** Swaps the flat name for the 3D one. three.js loads after the page, so nothing waits for it. */
    const thicken = async () => {
      if (asked) return;
      asked = true;
      const box = lettersBox.current!;
      try {
        const [{ createPosterLetters }] = await Promise.all([import("./posterLetters"), document.fonts?.ready]);
        if (over) return;
        const canvas = document.createElement("canvas");
        box.replaceChildren(canvas);
        letters = createPosterLetters({
          canvas, stage: st, name: el.name, onLost: flatten,
          visible: () => progress.current < 0.95 && t.hasAttribute("data-live"),
        });
        t.setAttribute("data-3d", "");
        measure();
      } catch {
        flatten(); // no WebGL: the flat name stays
      }
    };

    const reset = () => moved.forEach((m) => m.removeAttribute("style"));

    const setPaths = (svg: SVGElement, ds: string[], width: number) =>
      svg.querySelectorAll("g").forEach((g, i) => {
        g.setAttribute("stroke-width", String(width));
        g.querySelectorAll("path").forEach((path) => path.setAttribute("d", ds[i] ?? ""));
      });

    const render = () => {
      const p = progress.current;
      const e = energy.current;
      const off = seg(p, 0, 0.32); // the coat drops away
      const open = seg(p, 0.24, 0.8) ** 1.5; // the hoop tips open and comes forward
      const iris = seg(p, 0.24, 0.38);

      const waistX = figX + pose.x * scale;
      const waistY = figY + pose.y * scale;
      const r1 = Math.min(w, h) * (w < 700 ? 0.36 : 0.27);
      const r2 = Math.hypot(w, h) / 2 + 70;
      const rx = mix(mix(pose.rx * scale, r1, off), r2, open);
      const ry = rx * mix(mix(pose.ry / pose.rx, 0.6, off), 1, open);
      const swing = filmed ? 0 : e * (1 - off); // filmed movement needs no extra sway
      const cx = mix(mix(waistX, w * 0.52, off), w / 2, open) + Math.cos(phase) * 12 * scale * swing;
      const cy = mix(mix(waistY, h * 0.44, off), h / 2, open) + Math.sin(phase) * 5 * scale * swing;
      const rot = mix(mix(pose.rot, 26, off), 0, open) + Math.sin(phase) * 5 * swing;
      const width = mix(mix(HOOP * scale, 24, off), 60, open);
      const { front, back, full } = arcs(cx, cy, rx, ry, rot);

      const detached = off >= 0.86; // the flask has cleared the hoop by now
      setPaths(el.back, detached ? [] : [back], width);
      setPaths(el.front, detached ? [] : [front], width);
      setPaths(el.top, detached && p < 0.98 ? [back, front] : [], width);
      st.style.setProperty("--spin", String(-spin));
      st.style.setProperty("--off", off.toFixed(3));

      fig.style.transform = `translate(${-Math.cos(phase) * 16 * scale * swing}px, ${off * drop}px) rotate(${Math.cos(phase) * -1.6 * swing + off * 5}deg)`;
      el.name.style.transform = `translateY(${off * h * 0.012}px)`;
      // The rings travel with the hoop: they leave the waist, reach the middle and spread as it opens.
      const restX = figX + hoop.x * scale;
      const restY = figY + hoop.y * scale;
      const ringX = mix(mix(restX, w * 0.52, off), w / 2, open) - restX;
      const ringY = mix(mix(restY, h * 0.44, off), h / 2, open) - restY;
      el.sheet.style.transform = `translate(${ringX.toFixed(1)}px, ${ringY.toFixed(1)}px) scale(${(1 + open * 0.7).toFixed(3)})`;
      el.copy.style.transform = `translateX(${-off * w * 0.025}px)`;

      if (iris <= 0) el.scene.style.clipPath = "circle(0)";
      else if (open >= 1) el.scene.style.clipPath = "none";
      else el.scene.style.clipPath = `path("${iris >= 1 ? full : arcs(cx, cy, rx * iris, ry * iris, rot).full}")`;
      el.scene.style.setProperty("--in", String(seg(p, 0.3, 1)));
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      const e = energy.current;
      phase += dt * 5.4;
      spin += dt * 16 * e;
      energy.current = e * Math.exp(-dt / 1.5);
      render();
      raf = energy.current > 0.008 && !document.hidden ? requestAnimationFrame(tick) : 0;
      if (!raf) energy.current = 0;
    };
    const kick = () => {
      if (!t.hasAttribute("data-live") || raf) return;
      last = 0;
      raf = requestAnimationFrame(tick);
    };

    const measure = () => {
      reset();
      letters?.stop();
      t.removeAttribute("data-live");
      if (reduced) return;
      t.setAttribute("data-live", "");
      w = st.clientWidth;
      h = el.top.getBoundingClientRect().height;
      // Short or zoomed-in windows keep the plain layout so nothing is cut off.
      const nameBox = el.name.getBoundingClientRect();
      const copyBox = el.copy.getBoundingClientRect();
      const posterBox = el.poster.getBoundingClientRect();
      const fits =
        copyBox.top >= nameBox.bottom - 4 &&
        copyBox.bottom <= posterBox.bottom + 1;
      if (!fits || h < 480) return t.removeAttribute("data-live");
      range.current = {
        // measured inside the page, which may itself be pinned while its last hoop opens
        start: t.getBoundingClientRect().top - t.closest("[data-page]")!.getBoundingClientRect().top,
        length: t.offsetHeight - st.offsetHeight,
      };
      progress.current = progressAt(window.scrollY);
      const box = fig.getBoundingClientRect();
      const origin = st.getBoundingClientRect();
      scale = box.width / 600;
      figX = box.left - origin.left;
      figY = box.top - origin.top;
      drop = h - (box.top - origin.top) + 90 * scale;
      letters?.resize();
      letters?.start();
      thicken();
      render();
      kick();
    };

    draw.current = () => {
      if (!t.hasAttribute("data-live")) return;
      if (!raf) render();
      letters?.start();
      kick();
    };
    measure();

    let lastW = window.innerWidth;
    let lastH = window.innerHeight;
    const onResize = () => {
      // Ignore the small height changes mobile toolbars cause while scrolling.
      if (window.innerWidth === lastW && Math.abs(window.innerHeight - lastH) < 120) return;
      lastW = window.innerWidth;
      lastH = window.innerHeight;
      measure();
    };
    window.addEventListener("resize", onResize);
    document.fonts?.ready.then(measure);
    const hula = () => {
      energy.current = 1;
      kick();
    };
    fig.addEventListener("pointerenter", hula);

    // With the video running, the hoop follows the one Diksha is really spinning.
    const stills = fig.querySelectorAll<SVGElement>("[data-still]");
    const follow = (event: Event) => {
      const [x, y, rx, ry, rot] = (event as HoopEvent).detail;
      pose = { x, y, rx, ry, rot };
      filmed = true;
      spin += 0.9;
      if (t.hasAttribute("data-live")) return render();
      const { back, front } = arcs(x, y, rx, ry, rot);
      st.style.setProperty("--spin", String(-spin));
      setPaths(stills[0], [back], HOOP);
      setPaths(stills[1], [front], HOOP);
    };
    fig.addEventListener(HOOP_EVENT, follow);
    return () => {
      over = true;
      flatten();
      cancelAnimationFrame(raf);
      raf = 0;
      draw.current = null;
      window.removeEventListener("resize", onResize);
      fig.removeEventListener("pointerenter", hula);
      fig.removeEventListener(HOOP_EVENT, follow);
      reset();
      t.removeAttribute("data-live");
    };
  }, [reduced, hoop, frozen]);

  // The sheet is centred on the waist. CSS has a close guess; this makes it exact on every layout.
  useLayoutEffect(() => {
    const poster = stage.current!.querySelector<HTMLElement>('[data-part="poster"]')!;
    const fig = figureRef.current!;
    const zone = fig.parentElement!;
    const place = () => {
      const p = poster.getBoundingClientRect();
      const z = zone.getBoundingClientRect();
      // offsets ignore the transforms the scene puts on the figure
      const x = z.left - p.left + fig.offsetLeft + fig.offsetWidth * (hoop.x / 600);
      const y = z.top - p.top + fig.offsetTop + fig.offsetWidth * 1.5 * (hoop.y / 900);
      poster.style.setProperty("--wx", `${Math.round(x)}px`);
      poster.style.setProperty("--wy", `${Math.round(y)}px`);
    };
    place();
    const watch = new ResizeObserver(place);
    watch.observe(poster);
    watch.observe(zone);
    return () => watch.disconnect();
  }, [hoop]);

  // Keyboard focus moves the scene to wherever the focused link can be seen.
  useEffect(() => {
    const t = track.current!;
    const onFocus = (e: FocusEvent) => {
      if (!t.hasAttribute("data-live") || !(e.target as Element).matches(":focus-visible")) return;
      const target = e.target as Element;
      const inScene = !!target.closest('[data-part="scene"]');
      if (inScene && progress.current < 1) {
        window.scrollTo(0, range.current.start + range.current.length);
        if (target.getBoundingClientRect().bottom > window.innerHeight) target.scrollIntoView({ block: "center" });
      }
      if (!inScene && progress.current > 0.2) window.scrollTo(0, 0);
    };
    t.addEventListener("focusin", onFocus);
    return () => t.removeEventListener("focusin", onFocus);
  }, []);

  const still = arcs(hoop.x, hoop.y, hoop.rx, hoop.ry, hoop.rot);
  return (
    <section ref={track} className={s.track} aria-label="Introduction">
      <div ref={stage} className={s.stage}>
        <div className={s.poster} data-part="poster">
          <div className={s.sheet} data-part="sheet">{sheet}</div>
          {scene && <div ref={lettersBox} className={s.letters} aria-hidden="true" />}
          <div className={s.name} data-part="name">{name}{sticker}</div>
          <div className={s.copy} data-part="copy">{copy}</div>
          <svg className={s.hoop} data-part="back" aria-hidden="true"><HoopPaths d={[""]} /></svg>
          <div className={s.zone}>
            <div ref={figureRef} className={s.figure}>
              <svg viewBox="0 0 600 900" className={s.still} data-still="" aria-hidden="true"><HoopPaths d={[still.back]} width={HOOP} /></svg>
              {figure}
              <svg viewBox="0 0 600 900" className={s.still} data-still="" aria-hidden="true"><HoopPaths d={[still.front]} width={HOOP} /></svg>
            </div>
          </div>
          <svg className={s.hoop} data-part="front" aria-hidden="true"><HoopPaths d={[""]} /></svg>
        </div>
        {scene && <div className={s.scene} data-part="scene" data-clip="">{scene}</div>}
        <svg className={`${s.hoop} ${s.top}`} data-part="top" aria-hidden="true"><HoopPaths d={["", ""]} /></svg>
      </div>
    </section>
  );
}
