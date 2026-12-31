"use client";

import { useRef, type CSSProperties } from "react";
import { useAway } from "@/components/useAway";
import s from "./tripmap.module.css";
import { c } from "./palette";

/** In the order the story lists them. Kovalam and Trivandrum are neighbours, so they are nudged apart to be readable. */
const cities = [
  { name: "Chennai", x: 456, y: 425, dx: 64, dy: 8, anchor: "start" },
  { name: "Puducherry", x: 427, y: 494, dx: 30, dy: 14, anchor: "start" },
  { name: "Kovalam", x: 267, y: 712, dx: -34, dy: 34, anchor: "end" },
  { name: "Trivandrum", x: 255, y: 679, dx: -34, dy: 8, anchor: "end" },
  { name: "Bengaluru", x: 299, y: 430, dx: 0, dy: -28, anchor: "middle", inland: true },
  { name: "Hyderabad", x: 352, y: 156, dx: 0, dy: -28, anchor: "middle", inland: true },
] as { name: string; x: number; y: number; dx: number; dy: number; anchor: "start" | "middle" | "end"; inland?: boolean }[];

const LAND = "M18 56L24 105L42 180L54 242L72 279L90 316L114 366L132 434L162 496L192 539L216 614L234 682L261 716L297 733L333 691L378 660L402 660L384 626L402 595L435 595L435 552L434 494L456 453L461 423L462 391L447 335L450 285L480 254L516 248L546 223L582 198L585 177L642 136L690 99L726 56L660 37L600 59L528 34L456 56L384 31L312 53L234 34L156 56L84 37Z";
const ROUTE = "M456 425Q433 456 427 494Q316 580 267 712Q270 691 255 679Q306 559 299 430Q292 286 352 156";

/** South India as cut paper. The route draws itself, and the hoop lands on Chennai, where the university is. */
export function TripMap() {
  const ref = useRef<SVGSVGElement>(null);
  useAway(ref, 0.4, true);
  const [home] = cities;
  return (
    <svg
      ref={ref}
      viewBox="-60 20 800 730"
      className={s.map}
      role="img"
      aria-label={`Map of South India with the six cities of the trip: ${cities.map((x) => x.name).join(", ")}. A hula hoop circles Chennai, home of the university.`}
    >
      <path d={LAND} fill={c.leafDeep} transform="translate(7 9)" />
      <path d={LAND} fill="var(--green)" />
      <mask id="trip-route" maskUnits="userSpaceOnUse" x="-60" y="0" width="860" height="760">
        <path d={ROUTE} pathLength={1} className={s.reveal} fill="none" stroke="#fff" strokeWidth="24" />
      </mask>
      <path d={ROUTE} mask="url(#trip-route)" fill="none" stroke="var(--cream)" strokeWidth="6" strokeDasharray="4 15" strokeLinecap="round" />
      {cities.map((x, i) => (
        <g key={x.name} transform={`translate(${x.x} ${x.y})`}>
          <g className={s.stop} style={{ "--i": i } as CSSProperties}>
            <path d="M-13 -10L11 -13L13 11L-10 13Z" fill="var(--pink)" stroke="var(--ink)" strokeWidth="4" />
            <text x={x.dx} y={x.dy} textAnchor={x.anchor} className={s.name} fill={x.inland ? "var(--cream)" : "var(--ink)"}>
              {x.name}
            </text>
          </g>
        </g>
      ))}
      <g transform={`translate(${home.x} ${home.y})`}>
        <g className={s.hoop}>
          <ellipse rx="44" ry="25" transform="rotate(-12)" fill="none" stroke="var(--cream)" strokeWidth="11" />
          <ellipse rx="44" ry="25" transform="rotate(-12)" fill="none" stroke="var(--cherry)" strokeWidth="11" strokeDasharray="14 14" />
          <text x="58" y="-32" className={s.yes}>they said yes</text>
        </g>
      </g>
    </svg>
  );
}
