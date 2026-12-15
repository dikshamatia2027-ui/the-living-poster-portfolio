import { checks, stripes } from "@/lib/wobble";
import { Svg } from "./Svg";
import { c, type ArtProps } from "./palette";

/** Illustrated cover: speakers over a crowd. No real people are pictured. */
export function GigCover(props: ArtProps) {
  const hands = [40, 118, 196, 274, 350];
  return (
    <Svg box="0 0 390 600" slice {...props}>
      <rect width="390" height="600" fill={c.cobalt} />
      <path d="M195 250L-60 -60L60 -60ZM195 250L120 -60L230 -60ZM195 250L300 -60L420 -60ZM195 250L470 40L470 170Z" fill={c.pink} />
      <g transform="rotate(-2 195 290)">
        <rect x="92" y="120" width="208" height="330" fill={c.ink} />
        <path d="M300 120l22 14v322l-22-6z" fill={c.cherryDeep} />
        <circle cx="196" cy="190" r="46" fill={c.cherry} /><circle cx="196" cy="190" r="24" fill={c.cream} /><circle cx="196" cy="190" r="10" fill={c.ink} />
        <circle cx="196" cy="340" r="86" fill={c.cherry} /><circle cx="196" cy="340" r="60" fill={c.cream} /><circle cx="196" cy="340" r="30" fill={c.ink} />
        <circle cx="188" cy="331" r="9" fill={c.pink} />
      </g>
      <g strokeLinecap="round" fill="none">
        {hands.map((x, i) => {
          const y = 440 + (i % 2) * 34;
          const tone = [c.cream, c.kraft, c.pinkPale, "#9a6035", c.cream][i];
          return (
            <g key={x} stroke={tone}>
              <path d={`M${x} 620V${y + 30}`} strokeWidth="34" />
              <path d={`M${x - 14} ${y + 24}l-8-38M${x} ${y + 18}l0-46M${x + 13} ${y + 24}l9-38`} strokeWidth="11" />
            </g>
          );
        })}
      </g>
      <path d="M-10 572C50 548 90 590 150 566S260 590 310 562S380 576 410 560V620H-10Z" fill={c.cherry} />
    </Svg>
  );
}

/** Illustrated cover: one curl, one styling wand, no brand artwork. */
export function CurlCover(props: ArtProps) {
  return (
    <Svg box="0 0 390 600" slice {...props}>
      <rect width="390" height="600" fill={c.pink} />
      <path d={checks(390, 600, 6, 9, 4, 6)} fill={c.pinkPale} />
      <path d="M20 -20C40 60 60 100 150 130" stroke={c.ink} strokeWidth="92" fill="none" />
      <path d="M164 110L228 106L236 420L170 424Z" fill={c.cream} />
      <path d="M206 107L228 106L236 420L212 422Z" fill={c.mist} />
      <path d="M160 416L246 412L256 620L162 620Z" fill={c.cherry} />
      <path d="M222 413L246 412L256 620L228 620Z" fill={c.cherryDeep} />
      <rect x="180" y="450" width="26" height="58" rx="13" fill={c.cream} /><circle cx="193" cy="466" r="8" fill={c.ink} />
      <g fill="none" strokeLinecap="round">
        <path d="M110 150C170 190 250 180 290 130" stroke={c.ink} strokeWidth="58" />
        <path d="M104 236C170 280 250 266 296 212" stroke={c.ink} strokeWidth="58" />
        <path d="M104 324C170 368 250 354 296 300" stroke={c.ink} strokeWidth="58" />
        <path d="M290 130C330 170 130 190 104 236M296 212C330 260 130 280 104 324" stroke={c.ink} strokeWidth="26" />
        <path d="M296 300C370 330 350 420 310 430C270 438 270 390 300 392" stroke={c.ink} strokeWidth="34" />
        <g stroke={c.cherry} strokeWidth="7">
          <path d="M118 142C176 176 244 168 282 122M114 230C176 266 246 254 288 204M114 318C176 354 246 342 288 292" />
        </g>
        <path d="M60 10C80 70 100 88 160 116" stroke={c.cherry} strokeWidth="7" />
      </g>
      <path d="M72 420l10 30 30 10-30 10-10 30-10-30-30-10 30-10zM330 60l7 21 21 7-21 7-7 21-7-21-21-7 21-7z" fill={c.cream} />
    </Svg>
  );
}

export function StripeField({ className, color, count = 12, seed = 1, wave = 0, waves = 2, w = 1200, h = 800, fill, jitter = 7 }: {
  className?: string; color: string; count?: number; seed?: number; wave?: number; waves?: number; w?: number; h?: number; fill?: number; jitter?: number;
}) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className={className} preserveAspectRatio="none" aria-hidden="true">
      <path d={stripes({ w, h, count, seed, wave, waves, jitter, fill })} fill={color} />
    </svg>
  );
}
export function CheckField({ className, color, cols = 10, rows = 7, seed = 2 }: { className?: string; color: string; cols?: number; rows?: number; seed?: number }) {
  return (
    <svg viewBox="0 0 1000 700" className={className} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path d={checks(1000, 700, cols, rows, seed, 12)} fill={color} />
    </svg>
  );
}
