import s from "./home.module.css";

export const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const seg = (p: number, a: number, b: number) => {
  const t = Math.min(1, Math.max(0, (p - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/** Two half-ellipses, so the hoop can pass behind the figure and in front of it. With a negative ry the upper one is in front. */
export function arcs(cx: number, cy: number, rx: number, signedRy: number, deg: number) {
  const ry = Math.abs(signedRy);
  const a = (deg * Math.PI) / 180;
  const dx = Math.cos(a) * rx;
  const dy = Math.sin(a) * rx;
  const r = `A${rx} ${ry} ${deg} 0 1 `;
  const right = `${cx + dx} ${cy + dy}`;
  const left = `${cx - dx} ${cy - dy}`;
  const lower = `M${right}${r}${left}`;
  const upper = `M${left}${r}${right}`;
  const [front, back] = signedRy < 0 ? [upper, lower] : [lower, upper];
  return { front, back, full: `M${right}${r}${left}${r}${right}Z` };
}

export function HoopPaths({ d, width }: { d: string[]; width?: number }) {
  return d.map((path, i) => (
    <g key={i} fill="none" strokeWidth={width}>
      <path className={s.hoopBase} d={path} />
      <path className={s.hoopTape} d={path} pathLength={50} />
    </g>
  ));
}
