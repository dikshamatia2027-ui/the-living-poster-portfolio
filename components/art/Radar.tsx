import { Svg } from "./Svg";
import { c, type ArtProps } from "./palette";

/** Cut-paper radar dish and signal arcs for The Consumer Gossip Radar automation project. */
export function Radar({ className, title }: ArtProps) {
  return (
    <Svg box="0 0 560 440" className={className} title={title}>
      {/* Stand */}
      <path d="M238 398L274 282L306 286L334 398Z" fill={c.ink} />
      <path d="M188 392L384 388L392 418L180 416Z" fill={c.cobalt} stroke={c.ink} strokeWidth="6" />
      {/* Radar dish */}
      <path
        d="M150 202C184 302 316 332 396 248L244 128C194 146 164 170 150 202Z"
        fill={c.cream}
        stroke={c.ink}
        strokeWidth="7"
        strokeLinejoin="round"
      />
      <path d="M174 204C204 282 308 304 374 240L248 148Z" fill={c.pinkPale} />
      {/* Antenna needle */}
      <path d="M278 214L356 124" stroke={c.ink} strokeWidth="8" strokeLinecap="round" />
      <circle cx="362" cy="118" r="15" fill={c.cherry} stroke={c.ink} strokeWidth="6" />
      {/* Signal arcs */}
      <path d="M396 86C424 102 440 132 436 166" fill="none" stroke={c.cobalt} strokeWidth="8" strokeLinecap="round" />
      <path d="M424 54C468 78 492 126 486 178" fill="none" stroke={c.cherry} strokeWidth="8" strokeLinecap="round" strokeDasharray="16 14" />
      <path d="M454 24C510 56 540 118 532 188" fill="none" stroke={c.ink} strokeWidth="6" strokeLinecap="round" strokeDasharray="8 16" />
      {/* Three weekly note slips */}
      <g transform="translate(88 78) rotate(-8)">
        <rect width="74" height="52" fill={c.gold} stroke={c.ink} strokeWidth="5" />
        <path d="M14 20H58M14 34H44" stroke={c.ink} strokeWidth="5" strokeLinecap="round" />
      </g>
      <g transform="translate(66 286) rotate(6)">
        <rect width="76" height="52" fill={c.cream} stroke={c.ink} strokeWidth="5" />
        <path d="M14 20H60M14 34H48" stroke={c.cherry} strokeWidth="5" strokeLinecap="round" />
      </g>
    </Svg>
  );
}
