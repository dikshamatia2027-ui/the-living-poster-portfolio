"use client";

import { useRef, type CSSProperties } from "react";
import { useAway } from "@/components/useAway";
import s from "./tripmap.module.css";
import { c } from "./palette";

/**
 * Full map of India as cut paper, showing Delhi (starting base) and the 6 southern cities of the trip.
 * Kovalam and Trivandrum are neighbours, so their labels are nudged apart for readability.
 */
const cities = [
  { name: "Delhi", x: 312, y: 248, dx: -24, dy: 6, anchor: "end", origin: true },
  { name: "Hyderabad", x: 344, y: 542, dx: 24, dy: 6, anchor: "start", inland: true },
  { name: "Bengaluru", x: 314, y: 656, dx: -24, dy: 6, anchor: "end", inland: true },
  { name: "Chennai", x: 394, y: 656, dx: 56, dy: 6, anchor: "start", winner: true },
  { name: "Puducherry", x: 382, y: 696, dx: 26, dy: 12, anchor: "start" },
  { name: "Trivandrum", x: 300, y: 766, dx: -26, dy: 0, anchor: "end" },
  { name: "Kovalam", x: 308, y: 786, dx: -26, dy: 24, anchor: "end" },
] as {
  name: string;
  x: number;
  y: number;
  dx: number;
  dy: number;
  anchor: "start" | "middle" | "end";
  inland?: boolean;
  origin?: boolean;
  winner?: boolean;
}[];

/** Clean cut-paper silhouette of India (from Jammu & Kashmir to Kanyakumari and the Northeast). */
const LAND =
  "M278 36L318 24L356 44L388 68L374 108L392 140L366 172L394 212L448 244L508 268L556 268L588 244L626 248L668 228L698 256L682 292L648 318L656 356L628 386L608 358L586 376L568 338L540 326L534 368L508 398L484 446L448 494L422 544L402 606L398 662L380 718L348 776L316 804L296 782L276 724L254 654L232 574L214 484L176 462L144 434L154 398L128 382L150 356L192 356L166 312L192 268L226 226L252 178L244 132L262 84Z";

const ROUTE =
  "M312 248Q324 396 344 542Q328 600 314 656Q356 664 394 656Q388 676 382 696Q342 732 300 766Q304 776 308 786";

/** Full map of India as cut paper. The route draws itself from Delhi to the six southern cities, and the hoop lands on Chennai. */
export function TripMap() {
  const ref = useRef<SVGSVGElement>(null);
  useAway(ref, 0.4, true);
  const winner = cities.find((x) => x.winner) ?? cities[3];
  return (
    <svg
      ref={ref}
      viewBox="60 10 680 825"
      className={s.map}
      role="img"
      aria-label={`Map of India showing the trip from Delhi across the six southern cities: ${cities
        .filter((x) => !x.origin)
        .map((x) => x.name)
        .join(", ")}. A hula hoop circles Chennai, home of the university.`}
    >
      <path d={LAND} fill={c.leafDeep} transform="translate(7 9)" />
      <path d={LAND} fill="var(--green)" />
      <mask id="trip-route" maskUnits="userSpaceOnUse" x="60" y="0" width="680" height="840">
        <path d={ROUTE} pathLength={1} className={s.reveal} fill="none" stroke="#fff" strokeWidth="24" />
      </mask>
      <path
        d={ROUTE}
        mask="url(#trip-route)"
        fill="none"
        stroke="var(--cream)"
        strokeWidth="6"
        strokeDasharray="4 15"
        strokeLinecap="round"
      />
      {cities.map((x, i) => (
        <g key={x.name} transform={`translate(${x.x} ${x.y})`}>
          <g className={s.stop} style={{ "--i": i } as CSSProperties}>
            <path
              d="M-11 -9L9 -11L11 9L-9 11Z"
              fill={x.origin ? "var(--cream)" : "var(--pink)"}
              stroke="var(--ink)"
              strokeWidth="3.5"
            />
            <text
              x={x.dx}
              y={x.dy}
              textAnchor={x.anchor}
              className={s.name}
              fill={x.inland || x.origin ? "var(--cream)" : "var(--ink)"}
            >
              {x.name}
            </text>
          </g>
        </g>
      ))}
      <g transform={`translate(${winner.x} ${winner.y})`}>
        <g className={s.hoop}>
          <ellipse rx="40" ry="23" transform="rotate(-12)" fill="none" stroke="var(--cream)" strokeWidth="10" />
          <ellipse rx="40" ry="23" transform="rotate(-12)" fill="none" stroke="var(--cherry)" strokeWidth="10" strokeDasharray="13 13" />
          <text x="52" y="-28" className={s.yes}>they said yes</text>
        </g>
      </g>
    </svg>
  );
}
