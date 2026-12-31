/**
 * Central place for identity, contact details, social links and the résumé PDF.
 * Anything set to `null` is simply not rendered, so nothing is published by accident.
 */
export const site = {
  name: "Diksha Matia",
  description:
    "Diksha Matia is moving from sales to marketing. See the ₹2.3 crore tender she led, the AI app she launched, and what customers taught her.",
  /** Optional custom domain, e.g. "https://example.com". Falls back to the Vercel URL. */
  url: null as string | null,
  seeking: "Brand manager, marketing manager, and brand or marketing associate roles.",
};

/** Set these once Diksha has approved them for publication. */
export const contact: { email: string | null; phone: string | null; linkedin: string | null } = {
  email: "diksha.matia2027@mastersunion.org",
  phone: "+91 70429 74539",
  linkedin: "https://www.linkedin.com/in/diksha-matia/",
};

export const social = {
  instagram: {
    label: "Instagram",
    handle: "@diksha_matia",
    href: "https://www.instagram.com/diksha_matia/",
  },
  consumerGossip: {
    label: "Consumer Gossip",
    handle: "@theconsumergossip",
    href: "https://www.instagram.com/theconsumergossip/",
  },
  medium: {
    label: "Medium",
    handle: "@diksha39matia",
    href: "https://medium.com/@diksha39matia",
  },
};

/**
 * Put the approved public PDF in /public and set the path here,
 * e.g. "/diksha-matia-resume.pdf". The download links appear on their own.
 */
export const resumePdf: string | null =
  "https://drive.google.com/file/d/1hYUp7DmuuZ3tWcwTqwEURYBChFsgACru/view?usp=drive_link";

export const nav = [
  { href: "/work", label: "Work" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
  { href: "/resume", label: "Résumé" },
  { href: "/contact", label: "Contact" },
];
