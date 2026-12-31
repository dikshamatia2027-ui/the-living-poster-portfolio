"use client";

import { useRef } from "react";
import { Cut } from "@/components/Cut";
import { Flamingos } from "@/components/art/Flamingos";
import { Dog, ShelfCat } from "@/components/art/Small";
import { useAway } from "@/components/useAway";
import { social } from "@/content/site";
import s from "./curtaincall.module.css";

/** Who holds which link: the flamingo gossips, the cat is there for the kitten essay, the dog is one of Diksha's fosters. */
const cast = [
  { ...social.consumerGossip, note: "the gossip", art: <Flamingos solo />, look: s.flamingo },
  { ...social.medium, note: "longer reads", art: <ShelfCat />, look: s.cat },
  { ...social.instagram, note: "the rest of me", art: <Dog />, look: s.dog },
];

/** The footer of Home: a closing line, and the animals popping up along the bottom, each holding a social link. */
export function CurtainCall() {
  const ref = useRef<HTMLUListElement>(null);
  useAway(ref, 0.45);

  return (
    <footer className={`footer wrap ${s.call}`}>
    <p className={`display ${s.line}`}><Cut seed={31} loose={0.8}>Still here? That’s usually a yes.</Cut></p>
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
