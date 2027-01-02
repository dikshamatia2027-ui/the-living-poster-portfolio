"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { Cut } from "@/components/Cut";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { StripeField } from "@/components/art/ReelCovers";
import { contact, resumePdf, site, social } from "@/content/site";
import s from "./contact-drawer.module.css";

export const CONTACT_DRAWER_ID = "contact-drawer";

export function ContactDrawer() {
  const ref = useRef<HTMLDivElement>(null);
  const path = usePathname();

  useEffect(() => {
    const el = ref.current;
    if (el && el.matches(":popover-open")) el.hidePopover();
  }, [path]);

  const direct = [
    contact.phone && { href: `tel:${contact.phone.replace(/\s/g, "")}`, label: "Phone", note: contact.phone },
    contact.linkedin && { href: contact.linkedin, label: "LinkedIn", note: "Profile and work history" },
    resumePdf && { href: resumePdf, label: "Résumé", note: "Open my résumé PDF" },
  ].filter((x) => !!x);

  const socials = [
    { href: social.consumerGossip.href, label: social.consumerGossip.label },
    { href: "https://github.com/dikshamatia2027-ui", label: "GitHub" },
  ];

  return (
    <div
      ref={ref}
      id={CONTACT_DRAWER_ID}
      popover="auto"
      role="dialog"
      aria-labelledby="contact-drawer-title"
      className={s.drawer}
    >
      <StripeField className={s.ground} color="#bd1428" count={8} wave={10} waves={1.5} seed={19} />
      <div className={s.inner}>
        <div className={s.top}>
          <h2 id="contact-drawer-title">
            <Cut seed={12}>Let’s talk</Cut>
          </h2>
          <button type="button" popoverTarget={CONTACT_DRAWER_ID} popoverTargetAction="hide" className={s.close}>
            Close
          </button>
        </div>

        <p className={s.seeking}>
          I’m looking for {site.seeking.startsWith("Founder") ? site.seeking : site.seeking.charAt(0).toLowerCase() + site.seeking.slice(1)} Tell me what you’re working on.
        </p>

        {contact.email && (
          <div className={s.emailBox}>
            <span className={`hand ${s.kicker}`}>Email</span>
            <a href={`mailto:${contact.email}`} className={s.address}>
              {contact.email}
            </a>
            <div className={s.actions}>
              <CopyEmailButton email={contact.email} className="btn paper" />
              <a href={`mailto:${contact.email}`} className="btn ink">
                Write to me
              </a>
            </div>
          </div>
        )}

        <ul className={s.list}>
          {direct.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                {...(item.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                <strong>
                  <Cut seed={item.label.length} loose={0.6}>
                    {item.label}
                  </Cut>
                </strong>
                <span>{item.note}</span>
              </a>
            </li>
          ))}
        </ul>

        <div className={s.foot}>
          {socials.map((item) => (
            <a key={item.href} href={item.href} target="_blank" rel="noopener noreferrer" className="link">
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
