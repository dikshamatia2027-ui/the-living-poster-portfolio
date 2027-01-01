"use client";

import { useRef, type CSSProperties } from "react";
import { useAway } from "@/components/useAway";
import s from "./tripmap.module.css";
import { c } from "./palette";

/**
 * Full map of India as cut paper, showing Delhi (starting base) and the 6 southern cities of the trip.
 * Kovalam and Trivandrum are neighbours, so they are nudged apart for readability.
 */
const cities = [
  { name: "Delhi", x: 301, y: 254, dx: 17, dy: 42, anchor: "start", origin: true },
  { name: "Hyderabad", x: 335, y: 562, dx: 150, dy: 13, anchor: "start", line: 140 },
  { name: "Bengaluru", x: 312, y: 684, dx: -92, dy: 13, anchor: "end", line: -82 },
  { name: "Chennai", x: 378, y: 681, dx: 54, dy: 6, anchor: "start", winner: true },
  { name: "Puducherry", x: 366, y: 717, dx: 26, dy: 16, anchor: "start" },
  { name: "Trivandrum", x: 294, y: 796, dx: -26, dy: 2, anchor: "end" },
  { name: "Kovalam", x: 302, y: 817, dx: -26, dy: 24, anchor: "end" },
] as {
  name: string;
  x: number;
  y: number;
  dx: number;
  dy: number;
  anchor: "start" | "middle" | "end";
  /** Cities inland have their name outside the coast, joined by a line this long, because a name on the land runs off its edge. */
  line?: number;
  origin?: boolean;
  winner?: boolean;
}[];

/**
 * India's outline, drawn from real longitudes and latitudes and following the boundary India officially uses (all of Jammu & Kashmir, Ladakh
 * and Arunachal Pradesh). The cities are placed the same way: x = 70 + (longitude - 68.1) * 25.4, y = 20 + (37.1 - latitude) * 27.5.
 */
const LAND =
  "M184 43L200 31L220 27L238 21L256 26L270 34L286 43L304 53L322 64L340 57L360 54L378 64L380 78L368 92L360 105L342 113L345 125L354 133L359 144L345 151L335 147L337 163L342 177L363 191L378 200L398 210L383 221L379 237L375 247L398 261L424 273L449 285L474 287L492 298L518 305L551 313L577 313L579 295L579 273L594 268L599 287L602 302L622 305L653 303L678 301L680 287L669 281L670 273L691 272L708 256L734 243L762 240L782 230L792 243L814 262L805 277L808 292L782 295L759 309L757 325L744 347L747 353L734 380L714 380L711 405L707 427L701 436L693 432L691 411L686 389L677 391L669 409L661 402L656 389L660 378L675 372L683 364L689 354L678 348L640 349L623 344L622 328L614 322L600 317L588 317L580 329L599 344L599 349L584 357L577 364L594 376L593 394L600 408L603 430L602 445L581 445L574 439L558 449L549 457L548 471L536 492L510 499L495 515L472 540L457 554L431 581L406 591L393 606L378 611L374 631L375 655L380 674L379 691L369 713L368 732L369 757L355 758L346 776L350 784L332 791L326 806L310 818L295 809L284 790L276 765L266 732L251 710L240 686L230 647L215 617L205 589L197 559L191 526L188 507L188 477L191 463L184 446L183 428L176 438L173 454L162 464L141 470L121 461L98 432L93 424L113 423L130 409L108 413L90 408L78 395L71 387L88 372L111 375L134 372L145 365L136 339L122 328L121 310L106 298L118 279L136 277L167 272L192 244L205 218L233 191L234 167L253 153L235 138L221 130L212 125L209 105L206 92L216 79L200 64L184 54Z";

/** Andaman and Nicobar, and Lakshadweep. */
const ISLANDS = "M698 669l6 -3l4 22l-7 2ZM693 696l6 -3l4 24l-7 2ZM691 742l6 -3l4 9l-7 2ZM724 842l6 -3l4 13l-7 2ZM187 732l6 -3l4 6l-7 2ZM195 762l6 -3l4 6l-7 2Z";

const ROUTE = "M301 254Q296 408 335 562L312 684L378 681L366 717L294 796L302 817";

/** Full map of India as cut paper. The route draws itself from Delhi to the six southern cities, and the hoop lands on Chennai. */
export function TripMap() {
  const ref = useRef<SVGSVGElement>(null);
  useAway(ref, 0.4, true);
  const winner = cities.find((x) => x.winner) ?? cities[3];
  return (
    <svg
      ref={ref}
      viewBox="0 10 830 845"
      className={s.map}
      role="img"
      aria-label={`Map of India showing the trip from Delhi across the six southern cities: ${cities
        .filter((x) => !x.origin)
        .map((x) => x.name)
        .join(", ")}. A hula hoop circles Chennai, home of the university.`}
    >
      <path d={LAND} fill={c.leafDeep} transform="translate(7 9)" />
      <path d={LAND + ISLANDS} fill="var(--green)" />
      <mask id="trip-route" maskUnits="userSpaceOnUse" x="0" y="0" width="830" height="860">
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
            {x.line && <path d={`M0 0H${x.line}`} stroke="var(--ink)" strokeWidth="3.5" />}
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
              fill={x.origin ? "var(--cream)" : "var(--ink)"}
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
