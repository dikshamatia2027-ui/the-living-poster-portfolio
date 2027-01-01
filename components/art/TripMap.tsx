import { INDIA_PATHS } from "@/content/india-map";
import s from "./tripmap.module.css";

type City = {
  name: string;
  x: number;
  y: number;
  dx: number;
  dy: number;
  anchor: "start" | "middle" | "end";
  origin?: boolean;
  winner?: boolean;
};

/**
 * Accurate geographic map of India (Mercator projection, viewBox 0 0 640 720)
 * showing Delhi (starting base) and the 6 southern cities visited for the B2G outreach.
 */
const cities: City[] = [
  { name: "Delhi", x: 208.7, y: 230.2, dx: -16, dy: 5, anchor: "end", origin: true },
  { name: "Hyderabad", x: 234.3, y: 474.4, dx: 18, dy: 5, anchor: "start" },
  { name: "Bengaluru", x: 216.4, y: 565.8, dx: -18, dy: 5, anchor: "end" },
  { name: "Chennai", x: 269.9, y: 563.5, dx: 26, dy: 4, anchor: "start", winner: true },
  { name: "Puducherry", x: 260.7, y: 586.8, dx: 20, dy: 14, anchor: "start" },
  { name: "Trivandrum & Kovalam", x: 203.7, y: 657.4, dx: -18, dy: 6, anchor: "end" },
];

const ROUTE =
  "M208.7 230.2 L234.3 474.4 L216.4 565.8 L269.9 563.5 L260.7 586.8 L203.7 657.4";

export function TripMap() {
  const winner = cities.find((x) => x.winner) ?? cities[3];
  return (
    <svg
      viewBox="0 0 640 720"
      className={s.map}
      role="img"
      aria-label="Map of India showing the outreach trip from Delhi to Hyderabad, Bengaluru, Chennai, Puducherry, Trivandrum and Kovalam, highlighting Chennai where the university tender was won."
    >
      {/* Subtle offset base for Living Poster depth */}
      <g transform="translate(5 6)">
        {INDIA_PATHS.map((d, i) => (
          <path key={`s-${i}`} d={d} fill="var(--cobalt)" opacity="0.16" />
        ))}
      </g>

      {/* Accurate official outline of India */}
      <g>
        {INDIA_PATHS.map((d, i) => (
          <path key={`l-${i}`} d={d} fill="var(--paper)" stroke="var(--cobalt)" strokeWidth="1.8" strokeLinejoin="round" />
        ))}
      </g>

      {/* Clean static route line */}
      <path
        d={ROUTE}
        fill="none"
        stroke="var(--cobalt)"
        strokeWidth="3"
        strokeDasharray="6 7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* City pins and labels */}
      {cities.map((city) => (
        <g key={city.name} transform={`translate(${city.x} ${city.y})`}>
          {city.winner ? (
            <>
              <circle r="13" fill="none" stroke="var(--cherry)" strokeWidth="3.5" />
              <circle r="6" fill="var(--cherry)" stroke="var(--cream)" strokeWidth="2.2" />
            </>
          ) : (
            <circle
              r={city.origin ? 6 : 5}
              fill={city.origin ? "var(--cream)" : "var(--pink)"}
              stroke="var(--ink)"
              strokeWidth="2.4"
            />
          )}
          <text
            x={city.dx}
            y={city.dy}
            textAnchor={city.anchor}
            className={city.winner ? s.winnerName : s.name}
          >
            {city.name}
          </text>
        </g>
      ))}

      {/* Subtle handwritten note for Chennai */}
      <text x={winner.x + 26} y={winner.y - 18} className={s.yes}>
        they said yes
      </text>
    </svg>
  );
}
