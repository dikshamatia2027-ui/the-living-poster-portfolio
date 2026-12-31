import { CopyEmailButton } from "@/components/CopyEmailButton";
import { Cut } from "@/components/Cut";
import { StripeField } from "@/components/art/ReelCovers";
import { MiniHoop } from "@/components/art/Small";
import { contactIntro } from "@/content/pages";
import { contact, resumePdf, site, social } from "@/content/site";
import s from "@/app/contact/contact.module.css";

export function ContactPage() {
  const direct = [
    contact.email && { href: `mailto:${contact.email}`, label: "Email", note: contact.email, isEmail: true },
    contact.phone && { href: `tel:${contact.phone.replace(/\s/g, "")}`, label: "Phone", note: contact.phone },
    contact.linkedin && { href: contact.linkedin, label: "LinkedIn", note: "Profile and work history" },
    resumePdf && { href: resumePdf, label: "Résumé", note: resumePdf.startsWith("http") ? "Open my résumé" : "Download the PDF" },
  ].filter((x) => !!x);
  const links = [
    ...direct,
    { href: social.instagram.href, label: social.instagram.label, note: `Message me at ${social.instagram.handle}` },
    { href: social.consumerGossip.href, label: social.consumerGossip.label, note: "Reels about brands and marketing" },
    { href: social.medium.href, label: social.medium.label, note: "Longer writing" },
  ];
  return (
    <>
      <div className={`wrap ${s.page}`}>
        <StripeField className={s.ground} color="#bd1428" count={10} wave={12} waves={1.5} seed={14} />
        <div>
          <h1 className="title"><Cut seed={12}>Contact</Cut></h1>
          <p className="lede">{contactIntro} I’m looking for {site.seeking.startsWith("Founder") ? site.seeking : site.seeking.charAt(0).toLowerCase() + site.seeking.slice(1)} Tell me what you’re working on.</p>
          <ul className={s.list}>
            {links.map((l) => (
              <li key={l.href}>
                <div className={s.itemRow}>
                  <a
                    href={l.href}
                    {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    <strong><Cut seed={l.label.length} loose={0.7}>{l.label}</Cut></strong> {l.note}
                  </a>
                  {"isEmail" in l && l.isEmail && contact.email && (
                    <CopyEmailButton email={contact.email} className={`btn paper ${s.copyBtn}`} />
                  )}
                </div>
              </li>
            ))}
          </ul>
        </div>
        <div className={s.art}><MiniHoop /></div>
      </div>
    </>
  );
}
