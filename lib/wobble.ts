/** Deterministic hand-cut geometry. Seeded, so server and client always agree. */
export function rng(seed: number) {
  let a = seed * 2654435761;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const n = (v: number) => Math.round(v * 10) / 10;

/** Smooth open run through points, as quadratic segments between midpoints. */
function run(pts: [number, number][]) {
  let d = "";
  for (let i = 1; i < pts.length - 1; i++) {
    const [x, y] = pts[i];
    const [nx, ny] = pts[i + 1];
    const last = i === pts.length - 2;
    d += `Q${n(x)} ${n(y)} ${n(last ? nx : (x + nx) / 2)} ${n(last ? ny : (y + ny) / 2)}`;
  }
  return d;
}

type StripeOptions = {
  w: number;
  h: number;
  count: number;
  seed?: number;
  jitter?: number;
  wave?: number;
  waves?: number;
  fill?: number;
};

/** Vertical stripes with slightly uneven, scissor-cut edges. */
export function stripes({ w, h, count, seed = 1, jitter = 3, wave = 0, waves = 2, fill = 0.5 }: StripeOptions) {
  const r = rng(seed);
  const pitch = w / count;
  const steps = wave ? waves * 6 : 7;
  let d = "";
  for (let i = 0; i < count; i++) {
    const x0 = i * pitch + (pitch * (1 - fill)) / 2 + (r() - 0.5) * jitter;
    const x1 = x0 + pitch * fill + (r() - 0.5) * jitter;
    const edge = (x: number) =>
      Array.from({ length: steps + 1 }, (_, k): [number, number] => [
        x + Math.sin((k / steps) * Math.PI * 2 * waves) * wave + (r() - 0.5) * jitter,
        (k / steps) * (h + 20) - 10,
      ]);
    const a = edge(x0);
    const b = edge(x1).reverse();
    d += `M${n(a[0][0])} ${n(a[0][1])}${run(a)}L${n(b[0][0])} ${n(b[0][1])}${run(b)}Z`;
  }
  return d;
}

/** Uneven checkerboard. */
export function checks(w: number, h: number, cols: number, rows: number, seed = 1, jitter = 4) {
  const r = rng(seed);
  const pts = Array.from({ length: rows + 1 }, (_, y) =>
    Array.from({ length: cols + 1 }, (_, x) => [
      n((x * w) / cols + (r() - 0.5) * jitter),
      n((y * h) / rows + (r() - 0.5) * jitter),
    ]),
  );
  let d = "";
  for (let y = 0; y < rows; y++)
    for (let x = y % 2; x < cols; x += 2)
      d += `M${pts[y][x]}L${pts[y][x + 1]}L${pts[y + 1][x + 1]}L${pts[y + 1][x]}Z`;
  return d;
}
