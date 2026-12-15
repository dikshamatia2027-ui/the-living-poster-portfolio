import { Svg } from "./Svg";
import { c, type ArtProps } from "./palette";

/** Slow and steady: a tortoise on a treadmill. */
export function Tortoise(props: ArtProps) {
  return (
    <Svg box="30 100 980 620" {...props}>
      {/* treadmill, far side */}
      <path d="M842 606L908 250" stroke={c.mist} strokeWidth="30" strokeLinecap="round" />
      {/* belt */}
      <path d="M96 618L920 593C958 593 962 657 922 661L100 688C52 690 50 620 96 618Z" fill={c.ink} />
      <path d="M92 664L926 637C942 637 946 659 922 661L100 688C76 688 70 666 92 664Z" fill={c.cherry} />
      <path d="M150 632l60-2M290 628l60-2M430 624l60-2M570 619l60-2M700 615l60-2M840 611l50-2" stroke="#6b625a" strokeWidth="7" strokeLinecap="round" />
      <circle cx="104" cy="653" r="16" fill={c.cream} />
      <circle cx="918" cy="627" r="16" fill={c.cream} />

      {/* far legs */}
      <path d="M292 470C282 530 246 548 236 576" stroke={c.leafDeep} strokeWidth="62" strokeLinecap="round" fill="none" />
      <path d="M560 470C590 520 622 520 640 556" stroke={c.leafDeep} strokeWidth="62" strokeLinecap="round" fill="none" />
      <path d="M190 596C186 570 206 560 230 562L262 586C280 592 284 614 268 618L206 620C194 620 190 610 190 596Z" fill={c.cherryDeep} />
      <path d="M600 572C606 548 628 538 648 546L690 572C708 580 706 604 690 604L620 606C604 606 598 592 600 572Z" fill={c.cherryDeep} />

      {/* tail */}
      <path d="M196 440C160 452 136 478 122 500C160 504 196 492 226 470Z" fill={c.leaf} />
      {/* neck and head */}
      <path d="M570 420C640 420 640 340 664 268" stroke={c.leaf} strokeWidth="80" strokeLinecap="round" fill="none" />
      <path d="M602 440C680 420 676 350 694 290" stroke={c.leafDeep} strokeWidth="18" strokeLinecap="round" fill="none" />
      <path d="M602 226C598 158 654 126 712 132C772 138 810 174 806 220C802 268 752 286 700 284C642 282 606 270 602 226Z" fill={c.leaf} />
      <path d="M806 220C802 268 752 286 700 284C676 283 656 280 640 272C720 270 770 244 806 220Z" fill={c.leafDeep} />
      {/* headband */}
      <path d="M606 196C662 160 734 150 786 168L796 190C736 174 664 186 603 224Z" fill={c.cherry} />
      <path d="M610 204C570 190 530 198 500 180C530 220 566 226 604 222ZM608 212C576 220 552 244 520 244C556 262 592 250 612 224Z" fill={c.cherry} />
      <path d="M640 190l12-7 6 22-12 7zM692 170l12-3 4 22-12 3zM746 163l12 1 2 22-12-1z" fill={c.cream} />
      {/* face */}
      <ellipse cx="736" cy="212" rx="19" ry="20" fill={c.cream} />
      <circle cx="743" cy="214" r="10" fill={c.ink} />
      <path d="M714 204C724 190 748 188 760 200L758 208C744 202 728 204 716 212Z" fill={c.leafDeep} />
      <path d="M734 254C756 256 778 250 794 238" stroke={c.ink} strokeWidth="7" strokeLinecap="round" fill="none" />
      <ellipse cx="692" cy="244" rx="17" ry="11" fill={c.pink} />
      <path d="M590 120c-4 24-14 36-26 34s-10-24 26-34z" fill={c.mist} />

      {/* shell */}
      <path d="M170 464C158 296 276 196 404 198C532 200 626 306 622 456C520 498 270 506 170 464Z" fill={c.green} />
      <path d="M622 456C520 498 270 506 170 464C169 450 169 436 170 424C290 470 500 470 600 360C616 390 623 422 622 456Z" fill={c.greenDeep} />
      <g fill={c.pink}>
        <path d="M356 244L444 242L484 310L444 378L352 380L312 312Z" />
        <path d="M330 250L290 310L222 312C244 282 284 256 330 250Z" />
        <path d="M468 246L506 306L576 312C554 282 518 254 468 246Z" />
        <path d="M208 334L290 332L328 396L300 440C262 438 222 432 194 422C196 388 200 360 208 334Z" />
        <path d="M508 328L586 334C596 360 602 390 602 414C568 428 532 436 496 440L466 392Z" />
        <path d="M350 400L446 398L474 442C432 448 366 448 324 442Z" />
      </g>
      <g fill={c.cherry}>
        <circle cx="398" cy="312" r="20" /><circle cx="252" cy="386" r="13" /><circle cx="544" cy="384" r="13" />
      </g>
      <path d="M164 458C270 502 520 496 630 450C644 462 640 482 624 488C510 522 280 526 172 494C156 486 154 468 164 458Z" fill={c.cream} />

      {/* near legs, running */}
      <path d="M248 496C250 540 320 548 338 566" stroke={c.leaf} strokeWidth="66" strokeLinecap="round" fill="none" />
      <path d="M520 494C520 540 466 548 452 566" stroke={c.leaf} strokeWidth="66" strokeLinecap="round" fill="none" />
      <path d="M296 576C300 550 326 540 350 548L394 578C414 586 412 612 396 612L318 616C302 616 292 600 296 576Z" fill={c.cherry} />
      <path d="M294 602L408 596C408 608 402 613 396 613L318 617C304 617 296 612 294 602Z" fill={c.cream} />
      <path d="M338 556l16 16M352 552l16 14" stroke={c.cream} strokeWidth="6" strokeLinecap="round" />
      <path d="M408 574C412 548 438 538 462 546L506 576C526 584 524 610 508 610L430 614C414 614 404 598 408 574Z" fill={c.cherry} />
      <path d="M406 600L520 594C520 606 514 611 508 611L430 615C416 615 408 610 406 600Z" fill={c.cream} />
      <path d="M450 554l16 16M464 550l16 14" stroke={c.cream} strokeWidth="6" strokeLinecap="round" />

      {/* console, near side */}
      <path d="M872 624L934 262" stroke={c.cream} strokeWidth="32" strokeLinecap="round" />
      <path d="M918 372L800 386" stroke={c.cream} strokeWidth="24" strokeLinecap="round" />
      <path d="M870 168L976 186C986 188 990 196 988 206L974 284C972 294 964 298 954 296L850 278C840 276 836 268 838 258L852 182C854 172 860 167 870 168Z" fill={c.cherry} />
      <path d="M856 236l22 4 12-26 14 50 14-26 34 6" stroke={c.cream} strokeWidth="7" fill="none" strokeLinejoin="round" strokeLinecap="round" />
    </Svg>
  );
}
