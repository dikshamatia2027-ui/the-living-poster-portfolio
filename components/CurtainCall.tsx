"use client";

import { useRef } from "react";
import { Cut } from "@/components/Cut";
import { Flamingos } from "@/components/art/Flamingos";
import { Dog, ShelfCat } from "@/components/art/Small";
import { useAway } from "@/components/useAway";
import { contact, social } from "@/content/site";
import s from "./curtaincall.module.css";

/** Who holds which link: the flamingo gossips, the cat holds LinkedIn, the dog holds GitHub. */
const cast = [
  { ...social.consumerGossip, note: "the gossip", art: <Flamingos />, look: s.flamingo },
  {
    href: contact.linkedin ?? "https://www.linkedin.com/in/diksha-matia/",
    label: "LinkedIn",
    note: "the resume side",
    art: <ShelfCat />,
    look: s.cat,
  },
  {
    href: "https://github.com/dikshamatia2027-ui",
    label: "GitHub",
    note: "the AI builds",
    art: <Dog />,
    look: s.dog,
  },
];

/** Cute Living Poster cut-paper pleading face inside a cherry hula-hoop badge. */
function PleadingBadge() {
  return (
    <svg
      viewBox="0 0 180 180"
      className={s.badge}
      role="img"
      aria-label="Cute pleading face sticker inside a hula hoop"
    >
      {/* Cherry & cream striped hoop ring */}
      <circle cx="90" cy="90" r="80" fill="#2442b5" stroke="#faf1de" strokeWidth="7" />
      <circle cx="90" cy="90" r="80" fill="none" stroke="#c9162c" strokeWidth="7" strokeDasharray="16 14" />
      {/* Cut-paper round face */}
      <path
        d="M42 94C40 64 62 42 90 42C118 42 140 64 138 94C136 124 116 142 90 142C64 142 44 124 42 94Z"
        fill="#faf1de"
        stroke="#19130f"
        strokeWidth="4.5"
      />
      {/* Rosy pink cheeks */}
      <ellipse cx="58" cy="103" rx="11" ry="7" fill="#f593b3" opacity="0.85" />
      <ellipse cx="122" cy="103" rx="11" ry="7" fill="#f593b3" opacity="0.85" />
      {/* Worried upturned eyebrows */}
      <path d="M56 72Q68 68 76 62" fill="none" stroke="#19130f" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M124 72Q112 68 104 62" fill="none" stroke="#19130f" strokeWidth="4.5" strokeLinecap="round" />
      {/* Big glossy puppy-dog eyes */}
      <circle cx="70" cy="88" r="11.5" fill="#19130f" />
      <circle cx="110" cy="88" r="11.5" fill="#19130f" />
      {/* Big eye sparkles */}
      <circle cx="66" cy="84" r="4.2" fill="#faf1de" />
      <circle cx="74" cy="92" r="2" fill="#faf1de" />
      <circle cx="106" cy="84" r="4.2" fill="#faf1de" />
      <circle cx="114" cy="92" r="2" fill="#faf1de" />
      {/* Little shiny tear drops */}
      <path d="M59 99C56 104 59 108 62 106C65 104 63 100 59 99Z" fill="#f593b3" stroke="#19130f" strokeWidth="2" />
      <path d="M121 99C124 104 121 108 118 106C115 104 117 100 121 99Z" fill="#f593b3" stroke="#19130f" strokeWidth="2" />
      {/* Tiny pleading pout */}
      <path d="M78 118Q90 110 102 118" fill="none" stroke="#19130f" strokeWidth="4.5" strokeLinecap="round" />
    </svg>
  );
}

/** The footer of Home: a closing line with a pleading badge, and the animals popping up along the bottom. */
export function CurtainCall() {
  const ref = useRef<HTMLUListElement>(null);
  useAway(ref, 0.45);

  return (
    <footer className={`footer wrap ${s.call}`}>
      <div className={s.heading}>
        <p className={`display ${s.line}`}>
          <span className={s.kicker}>Still here?</span>
          <Cut seed={31} loose={0.8}>Gimme work.</Cut>
        </p>
        <PleadingBadge />
      </div>
    <ul ref={ref} className={s.cast}>
      {cast.map(({ href, label, note, art, look }) => (
        <li key={href}>
          <a href={href} target="_blank" rel="noopener noreferrer" className={look}>
            <span className={s.rise}><span className={s.animal}>{art}</span></span>
            <span className={s.sign}>
              <strong className="display">{label}</strong>
              <span className="hand">{note}</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
    </footer>
  );
}
