import Link from "next/link";
import type { CSSProperties } from "react";
import { Cut } from "@/components/Cut";
import { ShelfCat } from "@/components/art/Small";
import { questions } from "@/content/questions";
import s from "./questions.module.css";

export function Questions() {
  return (
    <div className={`wrap ${s.questions}`}>
      <div className={s.side}>
        <h2 className={s.title}><Cut seed={8}>Before you ask</Cut></h2>
        <ShelfCat className={s.cat} />
      </div>
      <ol className={s.list}>
        {questions.map(({ q, a, link }, i) => (
          <li key={q} style={{ "--i": i } as CSSProperties}>
            <span className={`hand ${s.number}`} aria-hidden="true">{i + 1}</span>
            <h3>{q}</h3>
            <p>{a}</p>
            {link && (
              <p><Link href={link.href} className="link">{link.label}</Link></p>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
