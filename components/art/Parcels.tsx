import { Svg } from "./Svg";
import { c, type ArtProps } from "./palette";

function Chute({ a, b }: { a: string; b: string }) {
  return (
    <>
      <path d="M-150 10L-30 190M-52 22L-12 190M52 22L12 190M150 10L30 190" stroke={c.ink} strokeWidth="4" />
      <path d="M-160 12C-160 -90 -84 -150 0 -150C86 -150 160 -90 160 12C140 -8 116 -8 104 12C92 30 64 32 52 12C38 -8 -38 -8 -52 12C-66 32 -92 30 -104 12C-118 -8 -140 -8 -160 12Z" fill={a} />
      <path d="M0 -150C-40 -110 -54 -50 -52 12C-66 32 -92 30 -104 12C-104 -60 -60 -126 0 -150ZM0 -150C40 -110 54 -50 52 12C64 32 92 30 104 12C104 -60 60 -126 0 -150Z" fill={b} />
    </>
  );
}
function Box({ tape }: { tape: string }) {
  return (
    <>
      <path d="M-78 190L60 184L66 296L-74 302Z" fill={c.kraft} />
      <path d="M60 184L96 170L100 276L66 296Z" fill="#b78545" />
      <path d="M-78 190L-38 174L96 170L60 184Z" fill="#e8c084" />
      <path d="M-22 188L10 186L12 236L-20 238Z" fill={tape} />
      <path d="M-54 272l34-1M-54 284l22-1" stroke={c.ink} strokeWidth="5" strokeLinecap="round" />
    </>
  );
}

/** Dropshipping, taken literally. */
export function Parcels(props: ArtProps) {
  return (
    <Svg box="0 0 1000 800" {...props}>
      <g transform="translate(220 250) rotate(-9)"><Chute a={c.cherry} b={c.cream} /><Box tape={c.cherry} /></g>
      <g transform="translate(770 190) rotate(8) scale(.82)"><Chute a={c.pink} b={c.cherry} /><Box tape={c.cobalt} /></g>
      <g transform="translate(540 440) rotate(-2) scale(1.1)">
        <Chute a={c.green} b={c.cream} />
        {/* the one that worked: opened, with the necklace */}
        <path d="M-82 204L70 198L76 322L-78 328Z" fill={c.kraft} />
        <path d="M70 198L108 182L112 300L76 322Z" fill="#b78545" />
        <path d="M-82 204L-132 168L-90 156L-40 190ZM70 198L132 208L150 188L108 182Z" fill="#e8c084" />
        <path d="M-44 190C-60 270 -10 296 10 296C40 296 74 262 52 186" stroke={c.gold} strokeWidth="11" strokeDasharray="3 13" strokeLinecap="round" fill="none" />
        <path d="M8 292L30 316L8 344L-14 316Z" fill={c.pink} stroke={c.gold} strokeWidth="7" strokeLinejoin="round" />
      </g>
      <path d="M690 560l9 26 26 9-26 9-9 26-9-26-26-9 26-9zM390 690l7 20 20 7-20 7-7 20-7-20-20-7 20-7z" fill={c.gold} />
    </Svg>
  );
}
