import { Svg } from "./Svg";
import { c, type ArtProps } from "./palette";

/** A magpie with excellent taste. */
export function Magpie(props: ArtProps) {
  return (
    <Svg box="0 0 800 900" {...props}>
      {/* tail */}
      <path d="M520 620C620 700 700 800 740 920H620C590 830 530 760 440 700Z" fill={c.cobaltDeep} />
      {/* body */}
      <path d="M250 330C150 420 130 600 190 740C220 810 250 860 270 910H560C600 780 620 640 560 500C530 420 480 360 440 320Z" fill={c.ink} />
      <path d="M232 470C160 560 180 720 252 800C330 850 420 800 430 700C440 590 370 470 232 470Z" fill={c.cream} />
      <path d="M252 800C330 850 420 800 430 700C434 650 422 600 396 556C396 680 350 760 252 800Z" fill={c.mist} />
      {/* wing */}
      <path d="M420 440C540 440 640 560 650 720C654 790 640 850 610 900C560 830 470 760 430 660C400 580 396 500 420 440Z" fill={c.cobalt} />
      <path d="M448 470C530 480 588 540 606 620C550 610 480 560 448 470Z" fill={c.cream} />
      <path d="M470 630C530 690 590 720 632 780M486 700C530 750 580 780 618 840" stroke={c.mist} strokeWidth="7" fill="none" strokeLinecap="round" />
      {/* head */}
      <path d="M210 260C206 150 286 90 372 96C466 102 520 176 510 266C500 362 420 410 346 404C268 398 214 344 210 260Z" fill={c.ink} />
      <path d="M226 218L78 262C66 268 66 280 80 284L222 310C236 284 238 250 226 218Z" fill={c.ink} />
      <path d="M72 274C120 274 180 274 232 268" stroke={c.cobalt} strokeWidth="7" strokeLinecap="round" />
      {/* eye */}
      <ellipse cx="324" cy="222" rx="40" ry="42" fill={c.cream} />
      <circle cx="312" cy="224" r="20" fill={c.ink} />
      <circle cx="305" cy="216" r="6" fill={c.cream} />
      <path d="M278 194C300 168 344 166 368 190L366 208C340 192 304 194 282 210Z" fill={c.cobalt} />
      <path d="M368 190l28-14M370 206l28-2" stroke={c.cobalt} strokeWidth="8" strokeLinecap="round" />
      {/* necklace in the beak */}
      <path d="M112 276C60 400 80 560 150 600C220 560 220 400 150 280" stroke={c.gold} strokeWidth="15" strokeDasharray="1 21" strokeLinecap="round" fill="none" />
      <path d="M150 596L190 636L150 694L110 636Z" fill={c.cherry} stroke={c.gold} strokeWidth="10" strokeLinejoin="round" />
      <path d="M150 604L166 636L150 676L134 636Z" fill={c.pink} />
      {/* shine */}
      <path d="M62 640l9 27 27 9-27 9-9 27-9-27-27-9 27-9zM236 470l6 18 18 6-18 6-6 18-6-18-18-6 18-6z" fill={c.gold} />
    </Svg>
  );
}
