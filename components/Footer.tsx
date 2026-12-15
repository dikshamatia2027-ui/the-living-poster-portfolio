import Link from "next/link";
import { contact, social } from "@/content/site";

import type { ReactNode } from "react";

/** `children` is the hoop that leads to the next page, lying at the edge of the footer. */
export function Footer({ children }: { children?: ReactNode }) {
  return (
    <footer className="footer wrap">
      <p className="big">
        <Link href="/contact">Contact</Link>
        <Link href="/resume">Résumé</Link>
      </p>
      <ul className="small">
        {contact.email && (
          <li>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </li>
        )}
        {contact.linkedin && (
          <li>
            <a href={contact.linkedin}>LinkedIn</a>
          </li>
        )}
        {Object.values(social).map((s) => (
          <li key={s.href}>
            <a href={s.href}>{s.label}</a>
          </li>
        ))}
      </ul>
      {children && <div className="footer-door">{children}</div>}
    </footer>
  );
}
