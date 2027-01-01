import { c } from "./palette";
import { Svg } from "./Svg";

/**
 * Cut-paper Living Poster illustration for the Projects section:
 * a tilted launch blueprint, a bold megaphone, a spark star, and floating signal waves.
 */
export function ProjectsArt({ className, title }: { className?: string; title?: string }) {
  return (
    <Svg box="0 0 1200 760" className={className} title={title}>
      {/* Tilted cream blueprint sheet behind */}
      <g transform="rotate(-6 540 420)">
        <path
          d="M170 150L780 132L796 632L154 646Z"
          fill={c.ink}
          opacity="0.18"
          transform="translate(14 18)"
        />
        <path
          d="M170 150L780 132L796 632L154 646Z"
          fill={c.cream}
          stroke={c.ink}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        {/* Blueprint grid lines & wireframe blocks */}
        <path d="M210 218H560" stroke={c.cobalt} strokeWidth="14" strokeLinecap="round" />
        <path d="M210 264H440" stroke={c.pink} strokeWidth="10" strokeLinecap="round" />
        <path
          d="M210 318L470 312L476 472L206 478Z"
          fill={c.paper}
          stroke={c.ink}
          strokeWidth="6"
          strokeLinejoin="round"
        />
        {/* Mini bar chart / growth curve inside blueprint */}
        <path d="M242 444L242 396M294 444L294 370M346 444L346 384M398 444L398 340" stroke={c.cobalt} strokeWidth="22" strokeLinecap="square" />
        <path d="M236 392L294 362L346 376L406 326" fill="none" stroke={c.cherry} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        {/* Sticky note on blueprint */}
        <path
          d="M524 304L730 296L742 486L516 496Z"
          fill={c.pink}
          stroke={c.ink}
          strokeWidth="6"
          strokeLinejoin="round"
        />
        <path d="M556 356H692M556 396H664M556 436H640" stroke={c.ink} strokeWidth="9" strokeLinecap="round" />
      </g>

      {/* Cut-paper launch megaphone on the right */}
      <g transform="translate(520 140) rotate(-14)">
        {/* Handle */}
        <path
          d="M150 286L218 282L236 426L164 434Z"
          fill={c.ink}
          stroke={c.ink}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        {/* Back cap */}
        <path
          d="M72 206L156 186L164 316L78 302Z"
          fill={c.cobalt}
          stroke={c.ink}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        {/* Main cone */}
        <path
          d="M154 184L446 76L466 376L162 316Z"
          fill={c.cherry}
          stroke={c.ink}
          strokeWidth="8"
          strokeLinejoin="round"
        />
        {/* Cream stripe on cone */}
        <path d="M266 144L322 124L336 348L278 336Z" fill={c.cream} />
        {/* Bell rim */}
        <ellipse cx="456" cy="226" rx="34" ry="150" fill={c.pink} stroke={c.ink} strokeWidth="8" />
        <ellipse cx="454" cy="226" rx="16" ry="104" fill={c.ink} />
        {/* Sound / launch rays */}
        <path
          d="M524 146L596 96M536 226L624 222M524 306L598 352"
          stroke={c.cream}
          strokeWidth="12"
          strokeLinecap="round"
        />
      </g>

      {/* Cut-paper spark stars */}
      <path
        d="M920 112L940 164L994 176L942 198L930 252L904 202L850 192L900 166Z"
        fill={c.pink}
        stroke={c.ink}
        strokeWidth="6"
        strokeLinejoin="round"
      />
      <path
        d="M136 530L152 566L190 574L154 590L146 628L128 592L90 584L124 566Z"
        fill={c.cherry}
        stroke={c.ink}
        strokeWidth="6"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
