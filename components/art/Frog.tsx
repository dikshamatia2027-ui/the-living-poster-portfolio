import { Svg } from "./Svg";
import { c, type ArtProps } from "./palette";

/** A frog who has clearly been practising. */
export function Frog(props: ArtProps) {
  return (
    <Svg box="0 0 800 800" {...props}>
      {/* body and bow tie */}
      <path d="M120 810C130 660 230 600 400 598C570 600 672 660 684 810Z" fill={c.green} />
      <path d="M560 630C640 660 676 720 684 810H590C596 740 590 680 560 630Z" fill={c.greenDeep} />
      <path d="M270 810C276 710 330 660 402 660C474 660 530 710 536 810Z" fill={c.cream} />
      {/* head */}
      <path d="M70 400C64 270 190 200 400 198C612 200 738 272 732 402C726 560 590 648 400 648C212 648 78 560 70 400Z" fill={c.green} />
      <path d="M732 402C726 560 590 648 400 648C330 648 266 636 214 612C480 620 640 520 668 290C712 320 734 358 732 402Z" fill={c.greenDeep} />
      {/* eyes */}
      <path d="M128 250C110 150 170 86 246 90C322 94 366 160 350 246Z" fill={c.green} />
      <path d="M452 246C436 160 484 92 558 90C634 88 692 154 674 252Z" fill={c.green} />
      <ellipse cx="240" cy="184" rx="74" ry="70" fill={c.cream} />
      <ellipse cx="564" cy="184" rx="74" ry="70" fill={c.cream} />
      <path d="M200 190a44 34 0 0 0 88 -4z" fill={c.ink} />
      <path d="M520 188a44 34 0 0 0 88 -2z" fill={c.ink} />
      <path d="M158 178C176 108 300 104 322 176C270 186 206 190 158 178Z" fill={c.leaf} />
      <path d="M482 176C502 104 628 108 646 178C598 190 534 188 482 176Z" fill={c.leaf} />
      {/* nostrils and cheeks */}
      <path d="M372 290l10 8M430 290l-10 8" stroke={c.ink} strokeWidth="9" strokeLinecap="round" />
      <ellipse cx="142" cy="386" rx="40" ry="28" fill={c.pink} />
      <ellipse cx="662" cy="384" rx="40" ry="28" fill={c.pink} />
      {/* mouth, wide open */}
      <path d="M150 372C230 344 320 336 402 336C486 336 574 344 652 370C650 500 548 586 402 588C254 588 154 500 150 372Z" fill={c.ink} />
      <path d="M248 538C286 470 350 452 402 478C458 450 524 470 558 534C516 570 462 588 402 588C340 588 290 570 248 538Z" fill={c.pink} />
      <path d="M402 480v62" stroke="#d96b8f" strokeWidth="8" strokeLinecap="round" />
      {/* bow tie */}
      <path d="M394 676L300 634C290 662 290 704 302 730ZM410 676L504 634C514 662 514 704 502 730Z" fill={c.pink} />
      <rect x="378" y="656" width="48" height="44" rx="14" fill={c.cream} />
      {/* microphone */}
      <g transform="rotate(14 560 640)">
        <path d="M534 560h60l-12 250h-36z" fill={c.cobalt} />
        <path d="M572 560h22l-12 250h-14z" fill={c.cobaltDeep} />
        <rect x="520" y="548" width="88" height="28" rx="10" fill={c.cream} />
        <path d="M508 486C506 432 532 406 564 406C598 406 622 434 620 486C620 526 598 550 564 550C530 550 508 526 508 486Z" fill={c.mist} />
        <path d="M530 420l68 110M512 456l60 92M560 408l58 92M598 418l-74 112M620 462l-58 86M566 408l-56 84" stroke={c.cobalt} strokeWidth="6" />
      </g>
      {/* hand on the mic */}
      <path d="M684 810C690 740 640 716 566 712" stroke={c.green} strokeWidth="64" fill="none" strokeLinecap="round" />
      <path d="M562 690L500 682M556 716L492 718M562 740L504 752" stroke={c.green} strokeWidth="28" strokeLinecap="round" />
    </Svg>
  );
}
