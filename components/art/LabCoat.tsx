import { Svg } from "./Svg";
import { c, type ArtProps } from "./palette";

/** Waist of the figure in its own 600 x 900 box. The hoop is measured from here. */
export const WAIST = { x: 303, y: 655, rx: 262, ry: 62, rot: -7 };

/** A lab coat with a round-bottom flask for a head, mid hula hoop. */
export function LabCoat(props: ArtProps) {
  return (
    <Svg box="0 0 600 900" {...props}>
      {/* arms, raised */}
      <g fill="none" strokeLinejoin="round">
        <path d="M222 462C150 520 72 470 74 356" stroke="#fffaf0" strokeWidth="88" />
        <path d="M186 528C112 540 44 470 46 372" stroke={c.mist} strokeWidth="26" />
        <path d="M386 462C462 516 536 452 530 338" stroke="#fffaf0" strokeWidth="88" />
        <path d="M404 520C492 548 572 462 566 352" stroke={c.mist} strokeWidth="20" />
      </g>
      {/* gloves */}
      <g fill="none" stroke={c.cobalt} strokeLinecap="round">
        <path d="M74 344V300" strokeWidth="66" />
        <path d="M52 286L34 236M70 280L64 220M90 282L96 224" strokeWidth="21" />
        <path d="M104 304L134 272" strokeWidth="22" />
        <path d="M531 326V282" strokeWidth="66" />
        <path d="M510 266L500 208M530 262L534 200M552 268L570 214" strokeWidth="21" />
        <path d="M502 288L470 258" strokeWidth="22" />
      </g>
      <path d="M28 350q46 16 94-2v20q-48 16-94 2z" fill={c.cobaltDeep} />
      <path d="M484 332q46 16 94-2v20q-48 16-94 2z" fill={c.cobaltDeep} />

      {/* coat body */}
      <path
        d="M216 424C180 446 170 492 178 560C184 612 196 634 190 682C180 762 150 838 136 905L478 905C466 832 440 764 426 690C418 640 428 604 432 560C440 488 424 440 388 424Z"
        fill="#fffaf0"
      />
      <path
        d="M388 424C424 440 440 488 432 560C428 604 418 640 426 690C440 764 466 832 478 905H398C396 830 384 760 380 690C376 630 396 560 392 500Z"
        fill={c.mist}
      />
      {/* shirt */}
      <path d="M244 420L302 596L362 420Z" fill={c.cherry} />
      <path d="M262 470l80-2-6 20-66 1zM275 512l54-1-6 19-42 1zM289 552l27-1-6 19-15 1z" fill={c.pink} />
      {/* lapels */}
      <path d="M250 412L206 436L228 500L208 514L302 612L262 470Z" fill="#fffaf0" stroke={c.cobalt} strokeWidth="5" strokeLinejoin="round" />
      <path d="M356 412L398 436L378 500L398 514L302 612L342 470Z" fill="#e6edfb" stroke={c.cobalt} strokeWidth="5" strokeLinejoin="round" />
      <path d="M302 612C306 700 298 800 304 905" fill="none" stroke={c.cobalt} strokeWidth="5" />
      <g fill={c.cobalt}>
        <ellipse cx="322" cy="722" rx="9" ry="10" />
        <ellipse cx="324" cy="796" rx="10" ry="9" />
        <ellipse cx="326" cy="868" rx="9" ry="10" />
      </g>
      {/* hip pockets */}
      <path d="M182 762l82 6-5 98-96-8" fill="none" stroke={c.cobalt} strokeWidth="5" strokeLinejoin="round" />
      <path d="M356 770l76-8 20 96-92 8z" fill="none" stroke={c.cobalt} strokeWidth="5" strokeLinejoin="round" />
      {/* pens */}
      <path d="M190 736l14-1 6 60-14 1z" fill={c.cherry} />
      <path d="M216 728l14 1-2 66-14-1z" fill={c.green} />
      <path d="M180 762l84 6-1 22-85-7z" fill="#fffaf0" stroke={c.cobalt} strokeWidth="5" strokeLinejoin="round" />

      {/* flask: glass shell */}
      <path
        d="M260 62L264 118C176 138 132 200 136 278C140 366 214 426 304 424C394 422 464 362 466 274C468 198 420 138 342 118L346 62Z"
        fill="#fffaf0"
      />
      <path d="M244 40C280 32 326 32 362 40L360 68C324 76 282 76 246 68Z" fill="#fffaf0" />
      <path d="M246 60C282 68 324 68 360 60V68C324 76 282 76 246 68Z" fill={c.mist} />
      <path d="M342 118C420 138 468 198 466 274C464 362 394 422 304 424C398 396 438 330 430 262C424 200 392 150 342 118Z" fill={c.mist} />
      {/* liquid */}
      <path d="M156 244C190 226 220 258 262 244C308 228 342 260 384 246C410 238 430 234 446 244C456 330 396 404 302 404C212 404 148 332 156 244Z" fill={c.leaf} />
      <path d="M446 244C456 330 396 404 302 404C276 404 252 398 232 388C330 388 404 330 404 242C420 236 434 236 446 244Z" fill={c.leafDeep} />
      <g fill="#d3e7a4">
        <circle cx="206" cy="352" r="11" />
        <circle cx="232" cy="372" r="6" />
        <circle cx="372" cy="362" r="8" />
        <circle cx="402" cy="330" r="5" />
      </g>
      {/* stem and leaf out of the neck */}
      <path d="M302 190C296 130 312 60 350 10" fill="none" stroke={c.greenDeep} strokeWidth="10" strokeLinecap="round" />
      <path d="M346 14C378 -18 438 -12 470 18C430 48 378 48 346 14Z" fill={c.green} />
      <path d="M352 14C390 8 430 10 462 18" stroke={c.leaf} strokeWidth="4" fill="none" />
      {/* sunglasses */}
      <g transform="rotate(-5 300 240)">
        <path d="M128 226l40 4v24l-44-8zM476 226l-40 4v24l44-8z" fill={c.cherry} />
        <rect x="158" y="192" width="132" height="98" rx="47" fill={c.cherry} />
        <rect x="312" y="190" width="132" height="98" rx="47" fill={c.cherry} />
        <path d="M284 228q17-13 34 0v16q-17-10-34 0z" fill={c.cherry} />
        <rect x="174" y="207" width="100" height="68" rx="33" fill={c.ink} />
        <rect x="328" y="205" width="100" height="68" rx="33" fill={c.ink} />
        <path d="M198 220l20-3-10 26-18 2zM224 216l9-1-11 26-8 1zM352 218l20-3-10 26-18 2zM378 214l9-1-11 26-8 1z" fill={c.cream} />
      </g>
      {/* mouth, cheeks */}
      <path d="M272 332C290 352 326 350 344 324" fill="none" stroke={c.ink} strokeWidth="9" strokeLinecap="round" />
      <ellipse cx="212" cy="316" rx="20" ry="13" fill={c.pink} />
      <ellipse cx="396" cy="308" rx="20" ry="13" fill={c.pink} />
      {/* glass highlight */}
      <path d="M160 214C170 186 188 166 208 154" fill="none" stroke={c.pinkPale} strokeWidth="9" strokeLinecap="round" />
    </Svg>
  );
}
