import type { CSSProperties } from "react";
import { rng } from "@/lib/wobble";

const n = (v: number) => Math.round(v * 10) / 10;

/** A closed, hand-cut circle of radius r around 0,0, as a smooth path. */
function roundCut(r: number, seed: number, jitter: number, steps = 56) {
  const rand = rng(seed);
  const pts = Array.from({ length: steps }, (_, i) => {
    const a = (i / steps) * Math.PI * 2;
    const k = r + (rand() - 0.5) * jitter;
    return [Math.cos(a) * k, Math.sin(a) * k] as const;
  });
  const mid = (i: number) => {
    const [x, y] = pts[i % steps];
    const [nx, ny] = pts[(i + 1) % steps];
    return [(x + nx) / 2, (y + ny) / 2] as const;
  };
  let d = `M${n(mid(0)[0])} ${n(mid(0)[1])}`;
  for (let i = 1; i <= steps; i++) {
    const [x, y] = pts[i % steps];
    const [mx, my] = mid(i);
    d += `Q${n(x)} ${n(y)} ${n(mx)} ${n(my)}`;
  }
  return d + "Z";
}

/** Where the rings start, as a share of the full radius. */
export const RIPPLE_CORE = 0.34;

/**
 * Rings of cut paper spreading out from where the hoop spins, like the hoop's own echo.
 * Every ring is its own layer, so the browser can move them without repainting.
 * Without motion they stay put as a target.
 */
export function Ripples({ className, ringClass, count = 5, seed = 7 }: { className?: string; ringClass?: string; count?: number; seed?: number }) {
  return (
    <div className={className} aria-hidden="true">
      <svg viewBox="-100 -100 200 200">
        <path d={roundCut(RIPPLE_CORE * 100, seed, 2.2)} fill="var(--pink)" />
      </svg>
      {Array.from({ length: count }, (_, i) => {
        const at = (i + 0.5) / count;
        const style = {
          "--i": i,
          "--n": count,
          "--s": (RIPPLE_CORE + (1 - RIPPLE_CORE) * at).toFixed(3),
          "--o": (1 - at * 0.8).toFixed(2),
        } as CSSProperties;
        return (
          <svg key={i} viewBox="-100 -100 200 200" className={ringClass} style={style}>
            <path
              d={roundCut(97, seed + i * 11, 2.6) + roundCut(88, seed + i * 11 + 5, 2.6)}
              fill="var(--pink)"
              fillRule="evenodd"
            />
          </svg>
        );
      })}
    </div>
  );
}
