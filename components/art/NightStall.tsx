import { Magpie } from "./Magpie";
import { Svg } from "./Svg";
import { c, type ArtProps } from "./palette";

const hand = { fontFamily: "var(--font-hand), cursive" };

/** The team's stall at night. The magpie sells jewelry, and the RC car nobody bought is asleep out front. */
export function NightStall(props: ArtProps) {
  return (
    <Svg box="0 0 1200 900" {...props}>
      {/* inside */}
      <path d="M124 200H1076V660H124Z" fill={c.pink} />
      <g transform="translate(372 176) scale(.6)"><Magpie /></g>
      {/* a cat tote on a hook */}
      <g transform="rotate(-4 236 300)">
        <path d="M196 424C186 330 212 292 236 292S288 330 278 424" stroke={c.kraft} strokeWidth="12" fill="none" />
        <path d="M156 408L318 404L326 606L150 610Z" fill={c.cream} />
        <path d="M184 436L292 434L295 566L182 568Z" fill={c.cherry} />
        <path d="M204 548C200 508 200 480 206 456L226 474H252L270 454C278 482 278 510 272 548Z" fill={c.ink} />
        <circle cx="225" cy="500" r="9" fill={c.leaf} /><circle cx="253" cy="500" r="9" fill={c.leaf} />
      </g>
      {/* necklaces on hooks */}
      <path d="M868 250V330M960 250V310M1038 250V336" stroke={c.ink} strokeWidth="5" />
      <path d="M868 330C826 400 838 470 868 484C898 470 910 400 868 330M1038 336C1002 396 1010 462 1038 474C1066 462 1074 396 1038 336" stroke={c.gold} strokeWidth="11" strokeDasharray="1 16" strokeLinecap="round" fill="none" />
      <path d="M960 310C912 390 926 480 960 496C994 480 1008 390 960 310" stroke={c.gold} strokeWidth="11" strokeDasharray="1 16" strokeLinecap="round" fill="none" />
      <path d="M868 482l18 20-18 28-18-28zM1038 472l18 20-18 28-18-28z" fill={c.cobalt} /><path d="M960 494l22 24-22 34-22-34z" fill={c.cherry} />
      {/* counter */}
      <path d="M100 640H1100L1112 900H88Z" fill={c.green} />
      <path d="M100 640H1100L1101 676H99Z" fill={c.greenDeep} />
      <path d="M66 622L1134 616L1138 652L62 656Z" fill={c.kraft} />
      <path d="M800 574l48 -3l3 58l-49 3z" fill={c.cream} /><circle cx="817" cy="600" r="6" fill={c.gold} /><circle cx="835" cy="599" r="6" fill={c.gold} /><path d="M866 574l48 -3l3 58l-49 3z" fill={c.cream} /><circle cx="883" cy="600" r="6" fill={c.gold} /><circle cx="901" cy="599" r="6" fill={c.gold} /><path d="M932 574l48 -3l3 58l-49 3z" fill={c.cream} /><circle cx="949" cy="600" r="6" fill={c.gold} /><circle cx="967" cy="599" r="6" fill={c.gold} /><path d="M998 574l48 -3l3 58l-49 3z" fill={c.cream} /><circle cx="1015" cy="600" r="6" fill={c.gold} /><circle cx="1033" cy="599" r="6" fill={c.gold} />
      {/* poles and awning */}
      <path d="M104 200h24v424h-24zM1072 200h24v420h-24z" fill={c.cream} />
      <path d="M170 60L277 60L210 214A65 46 0 0 1 80 214Z" fill={c.cherry} />
      <path d="M277 60L385 60L340 214A65 46 0 0 1 210 214Z" fill={c.cream} />
      <path d="M385 60L492 60L470 214A65 46 0 0 1 340 214Z" fill={c.cherry} />
      <path d="M492 60L600 60L600 214A65 46 0 0 1 470 214Z" fill={c.cream} />
      <path d="M600 60L707 60L730 214A65 46 0 0 1 600 214Z" fill={c.cherry} />
      <path d="M707 60L815 60L860 214A65 46 0 0 1 730 214Z" fill={c.cream} />
      <path d="M815 60L922 60L990 214A65 46 0 0 1 860 214Z" fill={c.cherry} />
      <path d="M922 60L1030 60L1120 214A65 46 0 0 1 990 214Z" fill={c.cream} />
      <path d="M166 44L1034 40L1038 66L162 70Z" fill={c.ink} />
      <path d="M80 250L150 270L262 292L375 270L487 292L600 270L712 292L825 270L937 292L1050 270L1120 250" stroke={c.ink} strokeWidth="4" fill="none" />
      <circle cx="150" cy="286" r="15" fill={c.gold} /><circle cx="262" cy="308" r="15" fill={c.gold} /><circle cx="375" cy="286" r="15" fill={c.gold} /><circle cx="487" cy="308" r="15" fill={c.gold} /><circle cx="712" cy="308" r="15" fill={c.gold} /><circle cx="825" cy="286" r="15" fill={c.gold} /><circle cx="937" cy="308" r="15" fill={c.gold} /><circle cx="1050" cy="286" r="15" fill={c.gold} />
      {/* the sign: the real one is pink paper and one marker */}
      <g transform="rotate(-3 420 780)">
        <path d="M152 700L690 694L696 862L146 868Z" fill={c.pinkPale} />
        <text x="421" y="768" textAnchor="middle" fontSize="66" fill={c.green} style={hand}>EXCUSE ME</text>
        <text x="421" y="840" textAnchor="middle" fontSize="66" fill={c.green} style={hand}>BROTHER</text>
      </g>
      {/* the RC car, off duty */}
      <path d="M1064 790L1096 660" stroke={c.ink} strokeWidth="6" strokeLinecap="round" /><circle cx="1096" cy="658" r="9" fill={c.cherry} />
      <path d="M770 850C766 812 784 796 822 792L870 742H1000L1044 792C1096 796 1112 812 1110 850Z" fill={c.mist} />
      <path d="M850 792L886 758H930V792ZM948 758H990L1018 792H948Z" fill={c.ink} />
      <path d="M770 850C768 834 770 822 776 814H1106C1110 826 1111 838 1110 850Z" fill="#9fb2dc" />
      <path d="M786 822q16 12 32 0" stroke={c.ink} strokeWidth="6" fill="none" strokeLinecap="round" />
      <circle cx="856" cy="852" r="44" fill={c.ink} /><circle cx="1030" cy="852" r="44" fill={c.ink} />
      <circle cx="856" cy="852" r="17" fill={c.cream} /><circle cx="1030" cy="852" r="17" fill={c.cream} />
      <g fill={c.cream} style={hand}>
        <text x="776" y="776" fontSize="42">z</text><text x="746" y="740" fontSize="54">z</text><text x="792" y="716" fontSize="66">z</text>
      </g>
    </Svg>
  );
}
