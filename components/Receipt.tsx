"use client";

import Link from "next/link";
import { useState } from "react";
import { Rupee } from "@/components/Rupee";
import { lenses, receiptIntro } from "@/content/receipt";
import s from "./receipt.module.css";

/** A short version of the Work page, printed for whatever the reader cares about. */
export function Receipt() {
  const [at, setAt] = useState(0);
  // the first one is already printed when you arrive
  const [printed, setPrinted] = useState(false);
  const lens = lenses[at];
  return (
    <section className={s.band} aria-label="The 30-second version">
      <div className={`wrap ${s.row}`}>
        <div>
          <h2 className={s.title}>{receiptIntro.title}</h2>
          <p className="lede">{receiptIntro.line}</p>
          <div className={s.lenses} role="group" aria-label="Print the version about">
            {lenses.map((l, i) => (
              <button
                key={l.name}
                type="button"
                aria-pressed={i === at}
                className="btn paper"
                onClick={() => {
                  setAt(i);
                  setPrinted(true);
                }}
              >
                {l.name}
              </button>
            ))}
          </div>
        </div>
        <div className={s.printer}>
          <div className={s.window} aria-live="polite">
            <div key={lens.name} className={s.paper} data-printing={printed || undefined}>
              <p className={`display ${s.head}`}>Diksha Matia: {lens.name}</p>
              <p className={`hand ${s.line}`}>{lens.line}</p>
              <ul>
                {lens.items.map(({ value, text, href }) => (
                  <li key={text}>
                    <strong className="display">{value[0] === "₹" ? <Rupee amount={value.slice(1)} /> : value}</strong>
                    {href ? <Link href={href}>{text}</Link> : <span>{text}</span>}
                  </li>
                ))}
              </ul>
              <p className={s.total}>
                <span className="display">To redeem</span>
                <Link href="/contact" className="display">Get in touch</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
