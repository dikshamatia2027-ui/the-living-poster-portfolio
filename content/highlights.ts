import type { Question } from "@/content/questions";
import { grandSlam, tender } from "@/content/work";

/**
 * "What I've done" on the home page: what the hoop opens on to, so a visitor sees the work first.
 * Six fit the layout: 1 to 3 on the left, 4 to 6 on the right. Facts only from docs/DECISIONS.md and content/work.ts.
 */
export const highlights: Question[] = [
  {
    q: `Won a ₹${tender.value} university tender`,
    a: `I led Grand Slam Fitness’s bid for the ${tender.centre} at ${tender.client}, from mapping South India to the award.`,
    link: { href: tender.href, label: "Read the case study" },
  },
  {
    q: `Brought in ₹${grandSlam.revenue} a year in B2B sales`,
    a: "Across multiple deals at Grand Slam Fitness, with 50+ institutional clients, 32% year-on-year growth and a presence in 11+ cities.",
    link: { href: "/work#grand-slam", label: "See the role" },
  },
  {
    q: "Built insight-led B2B campaigns",
    a: "Plus the brochures, sales decks, content themes and social calendars behind them. Product adoption rose 25% and conversions 18%.",
    link: { href: "/work", label: "See my work" },
  },
  {
    q: "Launched SpeakCoach.live",
    a: "An AI public speaking platform I conceptualised and launched, for practising interviews, pitches and presentations out loud.",
    link: { href: "/projects/speakcoach-live", label: "See the project" },
  },
  {
    q: "Built Consumer Gossip",
    a: "Reels on brands and consumer psychology, fed by an AI insights workflow I automated with Gemini and GitHub Actions.",
    link: { href: "/projects/consumer-gossip", label: "See the project" },
  },
  {
    q: "Turned a team challenge around",
    a: "When our first products didn’t sell, the team moved to the anti-tarnish jewelry business I already ran. Together we made ₹1.5 lakh in two months.",
    link: { href: "/projects/dropshipping-challenge", label: "See the project" },
  },
];
