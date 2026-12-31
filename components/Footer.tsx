import { CurtainCall } from "@/components/CurtainCall";
import { contact, social } from "@/content/site";

import type { ReactNode } from "react";

/** Quiet footer with direct contact and social links. On Home, `call` swaps them for the curtain call, as Contact comes just before it. */
export function Footer({ children, call }: { children?: ReactNode; call?: boolean }) {
  if (call) return <CurtainCall />;
  return (
    <footer className="footer wrap">
      <ul className="small">
        {contact.email && (
          <li>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </li>
        )}
        {contact.linkedin && (
          <li>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          </li>
        )}
        {Object.values(social).map((s) => (
          <li key={s.href}>
            <a href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
          </li>
        ))}
      </ul>
      {children && <div className="footer-door">{children}</div>}
    </footer>
  );
}
