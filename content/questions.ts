import { tender } from "@/content/work";

export type Question = { q: string; a: string; link?: { href: string; label: string } };

/** "Before you ask" on the home page. Six fit the layout: 1 to 3 on the left, 4 to 6 on the right. */
export const questions: Question[] = [
  {
    q: "What kind of roles are you looking for?",
    a: "Brand management and marketing roles. I’m currently doing my PGP in Technology & Business Management at Masters’ Union, building on two and a half years in B2B sales and marketing.",
  },
  {
    q: "What’s your track record so far?",
    a: "I started with marketing and content internships in 2019, worked in a GLP research lab at Dabur, and spent two and a half years at Grand Slam Fitness. Across multiple deals there, I brought in ₹4.5 crore+ in annual revenue and built 50+ institutional partnerships.",
  },
  {
    q: "Can you own a big deal end to end?",
    a: `Yes. I led a ₹${tender.value} tender for ${tender.client}’s ${tender.centre}, from first stakeholder outreach and product demos through to winning the bid.`,
    link: { href: tender.href, label: "Read the case study" },
  },
  {
    q: "Why does a science background help in brand and marketing?",
    a: "It trains you to observe carefully, question assumptions, and back up claims with evidence. At Grand Slam Fitness, that helped me turn technical product specs into clear customer benefits.",
  },
  {
    q: "What part of marketing do you actually love doing?",
    a: "Figuring out why people choose one brand over another, and turning that insight into a clear story. That is what drives my campaigns, my brand breakdowns on Consumer Gossip, and my essays on Medium.",
    link: { href: "/work", label: "See my work" },
  },
  {
    q: "Have you worked on consumer brands too, or only B2B?",
    a: "Both. Outside B2B, I started my own anti-tarnish jewelry store before my MBA, conceptualised and launched an AI speaking app called SpeakCoach.live, and break down brand strategy and consumer psychology on Consumer Gossip and Medium.",
    link: { href: "/projects", label: "Explore my projects" },
  },
];
