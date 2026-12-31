import { Svg } from "./Svg";
import { c, type ArtProps } from "./palette";

/** Two flamingos, one secret. `solo` draws only the one telling it. */
export function Flamingos({ solo, ...props }: ArtProps & { solo?: boolean }) {
  return (
    <Svg box={solo ? "-14 70 680 730" : "0 0 1200 800"} {...props}>
      {/* right bird, listening */}
      {!solo && <g data-bird="listening">
      <path d="M1230 570C1120 470 930 500 880 640C858 702 866 760 876 810H1230Z" fill={c.cherry} />
      <path d="M1230 620C1150 580 1010 600 960 700C946 732 944 770 946 810H1230Z" fill={c.cherryDeep} />
      <path d="M980 620C880 660 800 590 850 480C890 390 960 340 900 250C880 220 850 206 800 216" stroke={c.cherry} strokeWidth="76" fill="none" strokeLinecap="round" />
      <path d="M712 220C712 160 764 130 820 134C880 138 924 180 918 232C912 286 862 306 806 300C752 296 712 274 712 220Z" fill={c.cherry} />
      <path d="M726 190C690 196 650 224 648 274C646 310 664 330 682 334C690 300 716 284 752 282Z" fill={c.cream} />
      <path d="M660 252C650 264 646 288 652 306C658 324 670 334 682 334C688 310 700 296 716 288C696 284 672 272 660 252Z" fill={c.ink} />
      {/* big eye */}
      <circle cx="800" cy="204" r="32" fill={c.cream} />
      <circle cx="788" cy="206" r="16" fill={c.ink} />
      <circle cx="783" cy="200" r="5" fill={c.cream} />
      <path d="M768 168C782 154 806 152 822 162" stroke={c.ink} strokeWidth="8" fill="none" strokeLinecap="round" />
      <path d="M832 190l22-12M836 204l26-2M832 218l22 10" stroke={c.ink} strokeWidth="6" strokeLinecap="round" />
      </g>}

      {/* left bird, telling */}
      <g data-bird="telling">
      <path d="M350 810C364 750 368 676 344 610C296 492 170 474 92 540C48 578 40 640 -12 676C26 682 34 704 20 742C12 766 18 792 34 810Z" fill={c.pink} />
      <path d="M266 810C272 750 262 690 226 650C176 600 110 606 76 644C96 660 92 682 66 700C88 712 86 734 62 752C78 766 84 788 80 810Z" fill="#e8739a" />
      <path d="M230 600C340 660 440 580 384 460C340 366 270 300 330 200C352 164 392 148 440 160" stroke={c.pink} strokeWidth="80" fill="none" strokeLinecap="round" />
      <path d="M356 180C350 122 400 84 462 84C526 84 570 122 568 174C566 228 518 252 460 250C402 248 360 232 356 180Z" fill={c.pink} />
      <path d="M552 138C598 136 642 154 650 198C656 230 644 252 628 262C612 232 586 222 546 226Z" fill={c.cream} />
      <path d="M640 170C654 186 660 214 650 236C645 250 637 258 628 262C618 242 602 232 584 227C608 218 628 198 640 170Z" fill={c.ink} />
      {/* sunglasses */}
      <path d="M420 148L350 138L350 152L420 168Z" fill={c.cobalt} />
      <path d="M412 124C444 110 506 112 538 126C546 168 524 196 480 196C432 196 408 168 412 124Z" fill={c.cobalt} />
      <path d="M428 136C456 126 500 128 524 138C528 166 510 182 480 182C446 182 428 164 428 136Z" fill={c.ink} />
      <path d="M446 142l20-3-10 28-12-6z" fill={c.cream} />
      {/* whispering wing */}
      <path d="M330 640C420 600 470 480 560 400C580 384 600 392 596 412C622 400 636 414 624 434C644 430 654 446 638 462C590 530 500 690 350 730Z" fill="#e8739a" />
      <path d="M596 412C560 440 540 466 524 490M624 434C590 462 566 490 550 514" stroke={c.pinkPale} strokeWidth="6" fill="none" strokeLinecap="round" />
      </g>
      {/* the secret */}
      {!solo && <g data-secret="" fill="none" stroke={c.cream} strokeWidth="11" strokeLinecap="round">
        <path d="M604 92c10-22 26-22 34-4s24 18 34-4" />
        <path d="M624 50c10-22 26-22 34-4s24 18 34-4" />
      </g>}
    </Svg>
  );
}
