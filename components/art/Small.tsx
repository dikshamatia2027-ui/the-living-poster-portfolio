import { Svg } from "./Svg";
import { c, type ArtProps } from "./palette";

/** Dumbbell, kettlebell and stopwatch. */
export function Equipment(props: ArtProps) {
  return (
    <Svg box="0 0 900 560" {...props}>
      <path d="M236 262C230 190 268 140 330 140S430 190 424 262" stroke={c.cobalt} strokeWidth="38" fill="none" />
      <path d="M214 250H446C458 250 464 262 458 274C486 306 500 346 496 390C492 444 464 490 432 508C420 516 408 518 396 518H264C252 518 240 516 228 508C196 490 168 444 164 390C160 346 174 306 202 274C196 262 202 250 214 250Z" fill={c.cobalt} />
      <path d="M446 250C458 250 464 262 458 274C486 306 500 346 496 390C492 444 464 490 432 508C420 516 408 518 396 518H330C420 490 450 380 410 250Z" fill={c.cobaltDeep} />
      <circle cx="326" cy="384" r="62" fill={c.cream} /><path d="M326 416C296 396 292 378 304 368C314 360 324 366 326 376C328 366 340 360 350 368C362 378 356 396 326 416Z" fill={c.cherry} />
      <g transform="translate(40 10) rotate(-16 620 400)">
        <path d="M480 386h300v34h-300z" fill={c.mist} />
        <rect x="486" y="306" width="46" height="192" rx="16" fill={c.cherry} /><rect x="442" y="336" width="42" height="134" rx="14" fill={c.cherryDeep} />
        <rect x="728" y="306" width="46" height="192" rx="16" fill={c.cherry} /><rect x="776" y="336" width="42" height="134" rx="14" fill={c.cherryDeep} />
      </g>
      <path d="M556 60h44v38h-44z" fill={c.ink} /><path d="M640 96l26 22-18 20-24-22z" fill={c.ink} />
      <circle cx="578" cy="196" r="108" fill={c.ink} /><circle cx="578" cy="196" r="88" fill={c.cream} />
      <path d="M578 124v18M578 250v18M506 196h18M632 196h18" stroke={c.ink} strokeWidth="9" strokeLinecap="round" />
      <path d="M578 196L622 150" stroke={c.cherry} strokeWidth="13" strokeLinecap="round" /><circle cx="578" cy="196" r="12" fill={c.cherry} />
    </Svg>
  );
}

/** Test tubes in a rack, for the lab years. */
export function Tubes(props: ArtProps) {
  const tubes: [number, string, string, number][] = [
    [90, c.cherry, c.cherryDeep, 250], [210, c.leaf, c.leafDeep, 190], [330, c.pink, "#e0708f", 290], [450, c.cobalt, c.cobaltDeep, 220],
  ];
  return (
    <Svg box="0 0 600 560" {...props}>
      <path d="M30 250L560 240L564 290L32 300Z" fill={c.kraft} />
      {tubes.map(([x, a, b, y], i) => (
        <g key={x} transform={`rotate(${[-2, 1, -1, 2][i]} ${x + 35} 300)`}>
          <path d={`M${x} 90h72v330c0 48-72 48-72 0z`} fill="#fffaf0" />
          <path d={`M${x + 8} ${y}q28-14 56 0V418c0 38-56 38-56 0z`} fill={a} />
          <path d={`M${x + 46} ${y - 6}q10 2 18 6V418c0 20-14 28-26 29c8-30 10-80 8-${447 - y + 6}z`} fill={b} />
          <rect x={x - 8} y="76" width="88" height="22" rx="8" fill="#fffaf0" stroke={c.mist} strokeWidth="4" />
          <circle cx={x + 26} cy={y + 60} r="6" fill={c.cream} /><circle cx={x + 34} cy={y + 96} r="4" fill={c.cream} />
        </g>
      ))}
      <path d="M26 296L568 286L572 338L28 348Z" fill="#c28c48" />
      <path d="M22 470L574 460L578 512L24 522Z" fill={c.kraft} />
      <path d="M22 300h30v214h-30zM546 290h30v214h-30z" fill="#b78545" />
    </Svg>
  );
}

/** Dog portrait, until the real foster dog arrives. */
export function Dog(props: ArtProps) {
  return (
    <Svg box="0 0 600 700" {...props}>
      <path d="M90 710C96 560 170 480 300 478C432 480 510 560 520 710Z" fill={c.kraft} />
      <path d="M520 710C510 590 466 520 400 494C430 560 436 640 430 710Z" fill="#b78545" />
      <path d="M150 190C120 90 110 50 130 34C180 50 230 110 256 160Z" fill="#b78545" />
      <path d="M440 190C480 110 540 100 566 130C560 190 520 220 470 250Z" fill="#b78545" />
      <path d="M160 130C150 90 144 70 146 60C176 80 204 110 222 144Z" fill={c.pink} />
      <path d="M132 290C126 180 200 120 300 120C404 120 476 180 470 290C466 370 430 430 390 470C340 510 262 510 214 470C172 430 136 370 132 290Z" fill={c.kraft} />
      <path d="M284 120C270 200 276 260 246 320C206 350 194 410 220 460C262 506 344 506 388 462C410 410 396 350 354 320C326 260 336 200 322 121C310 120 296 120 284 120Z" fill={c.cream} />
      <path d="M250 352C258 324 346 324 352 352C354 384 322 400 302 400C280 400 248 384 250 352Z" fill={c.ink} />
      <path d="M268 346q12-10 28-8" stroke={c.cream} strokeWidth="7" strokeLinecap="round" fill="none" />
      <path d="M302 400V424C284 450 252 446 240 428M302 424C320 450 352 446 366 426" stroke={c.ink} strokeWidth="9" strokeLinecap="round" fill="none" />
      <path d="M282 444C290 452 314 452 324 443C330 480 324 506 304 506C284 506 278 478 282 444Z" fill={c.pink} />
      <ellipse cx="208" cy="268" rx="24" ry="27" fill={c.ink} /><ellipse cx="394" cy="268" rx="24" ry="27" fill={c.ink} />
      <circle cx="201" cy="258" r="8" fill={c.cream} /><circle cx="387" cy="258" r="8" fill={c.cream} />
      <path d="M176 220q26-20 52-8M372 212q28-12 52 8" stroke="#8d612b" strokeWidth="10" strokeLinecap="round" fill="none" />
      <path d="M144 510C230 560 370 560 462 508L480 560C430 590 380 606 340 610L300 690L250 612C200 604 160 588 124 562Z" fill={c.cherry} />
      <g fill={c.cream}><circle cx="190" cy="562" r="10" /><circle cx="250" cy="578" r="10" /><circle cx="310" cy="586" r="10" /><circle cx="372" cy="574" r="10" /><circle cx="432" cy="552" r="10" /><circle cx="292" cy="634" r="9" /></g>
    </Svg>
  );
}

/** Cat that sits on the shelf. */
export function ShelfCat(props: ArtProps) {
  return (
    <Svg box="0 0 300 420" {...props}>
      <path d="M226 400C300 400 300 300 262 290C244 286 240 306 254 312C270 322 262 360 214 356Z" fill={c.ink} />
      <path d="M72 420C50 330 70 220 110 190H190C238 224 256 340 234 420Z" fill={c.ink} />
      <path d="M62 120C56 70 60 30 70 14C92 24 112 40 124 56C140 50 160 50 176 56C188 40 208 24 230 14C240 34 244 76 238 122C234 180 196 212 150 212C102 212 66 180 62 120Z" fill={c.ink} />
      <path d="M78 40C90 48 100 58 106 68L80 88C76 70 76 54 78 40ZM222 40C210 48 200 58 194 68L220 88C224 70 224 54 222 40Z" fill={c.pink} />
      <ellipse cx="112" cy="122" rx="23" ry="21" fill={c.leaf} /><ellipse cx="188" cy="122" rx="23" ry="21" fill={c.leaf} />
      <ellipse cx="114" cy="122" rx="7" ry="18" fill={c.ink} /><ellipse cx="186" cy="122" rx="7" ry="18" fill={c.ink} />
      <path d="M142 152h16l-8 10z" fill={c.pink} />
      <path d="M150 162q-8 14-20 8M150 162q8 14 20 8" stroke={c.cream} strokeWidth="4" fill="none" strokeLinecap="round" />
      <path d="M78 156l-44-8M80 168l-42 8M222 156l44-8M220 168l42 8" stroke={c.ink} strokeWidth="4" strokeLinecap="round" />
      <path d="M100 206C130 222 170 222 200 206L204 226C170 244 130 244 96 226Z" fill={c.cherry} />
      <circle cx="150" cy="244" r="13" fill={c.gold} />
      <path d="M126 420C122 380 122 350 130 320M176 420C180 380 180 350 172 320" stroke="#4a4039" strokeWidth="5" fill="none" strokeLinecap="round" />
    </Svg>
  );
}

/** Round-bottom flask for the shelf. */
export function Flask(props: ArtProps) {
  return (
    <Svg box="0 0 240 320" {...props}>
      <path d="M88 40h64l4 92C206 148 230 190 226 234C220 290 176 316 120 316S20 290 14 234C10 190 34 148 84 132Z" fill="#fffaf0" />
      <path d="M152 40l4 92C206 148 230 190 226 234C220 290 176 316 120 316C196 290 210 190 136 132V40Z" fill={c.mist} />
      <path d="M30 218C60 202 90 232 124 218S190 206 210 218C210 270 172 300 120 300S32 270 30 218Z" fill={c.leaf} />
      <rect x="74" y="22" width="92" height="24" rx="9" fill={c.cherry} />
      <circle cx="80" cy="254" r="9" fill="#d3e7a4" /><circle cx="104" cy="274" r="6" fill="#d3e7a4" /><circle cx="150" cy="250" r="7" fill="#d3e7a4" />
    </Svg>
  );
}

export function MiniHoop(props: ArtProps) {
  return (
    <Svg box="0 0 320 320" {...props}>
      <ellipse cx="160" cy="160" rx="138" ry="140" fill="none" stroke="var(--hoop, #c9162c)" strokeWidth="26" />
      <ellipse cx="160" cy="160" rx="138" ry="140" fill="none" stroke={c.cream} strokeWidth="26" pathLength="100" strokeDasharray="3 7" />
    </Svg>
  );
}

export function Cherries(props: ArtProps) {
  return (
    <Svg box="0 0 300 320" {...props}>
      <path d="M96 210C100 130 140 70 206 34M204 214C214 150 214 90 206 34" stroke={c.greenDeep} strokeWidth="12" fill="none" strokeLinecap="round" />
      <path d="M206 36C150 -6 70 4 34 52C92 78 160 74 206 36Z" fill={c.green} /><path d="M196 38C150 24 92 32 52 50" stroke={c.leaf} strokeWidth="5" fill="none" />
      <path d="M20 250C16 206 56 186 94 206C134 186 170 212 164 254C158 296 126 314 92 312C54 312 24 292 20 250Z" fill={c.cherry} />
      <path d="M134 250C132 208 168 190 204 210C242 190 280 212 276 256C270 298 238 314 204 312C166 312 138 292 134 250Z" fill={c.cherryDeep} />
      <ellipse cx="54" cy="236" rx="13" ry="18" fill={c.cream} transform="rotate(24 54 236)" /><ellipse cx="166" cy="240" rx="12" ry="17" fill={c.cream} transform="rotate(24 166 240)" />
    </Svg>
  );
}
