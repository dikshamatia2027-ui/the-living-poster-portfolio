import type { HomeSection, Stop } from "../home-sections";
import * as base from "../home-sections";
import { resumePdf } from "@/content/site";
import { grandSlam, tender } from "@/content/work";
export * from "../home-sections";

export const homeSections: HomeSection[] = [
  {
    id: "work", href: "/work", title: "Journey", action: "See my work",
    line: "A lab taught me process. Sales taught me people. A founder needs both.",
  },
  {
    id: "projects", href: "/projects", title: "Projects", action: "See all projects",
    line: "Things I started myself, or built with a team. Pick a card and flip it over.",
  },
  {
    id: "resume", href: resumePdf ?? "/work", title: "Track Record", action: "Open my résumé",
    line: "What moved because I was in the room.",
    points: [
      { lead: `₹${grandSlam.revenue}`, text: "in annual revenue, across multiple deals" },
      { lead: "67% less waiting", text: "for lab equipment, after I fixed the workflow" },
      { lead: "25% more adoption", text: "of our products, through quarterly reviews with global partners" },
      { lead: "National finalist", text: "among 3,798 teams at ISB’s Consulting Consortium" },
    ],
  },
  {
    id: "about", href: "/about", title: "About", action: "More about me",
    line: "I’m curious about people, and I like learning things from scratch.",
    points: base.homeSections.find((s) => s.id === "about")!.points,
  },
  {
    id: "contact", href: "/contact", title: "Contact", action: "Get in touch",
    line: "Have something important that nobody has time for? Give it to me.",
    points: [
      { lead: "The role I want", text: "Founder’s Office or Chief of Staff." },
      { lead: "What I bring", text: "Strategy, operations, marketing, partnerships and sales, all from real work." },
      { lead: "What I’m hoping for", text: "Any fast-moving founder who needs someone to own messy, cross-team problems from start to finish." },
    ],
  },
];

const cards = base.projectCards;
const card = (slug: string) => cards.find((c) => c.href.endsWith(slug))!;
export const projectCards: typeof cards = [
  card("dropshipping-challenge"),
  card("speakcoach-live"),
  card("consumer-gossip-radar"),
  card("krave-gtm"),
  card("consumer-gossip"),
];

/** Same stops and dates as the shared timeline, with what she took from each. */
const changes: Record<string, Partial<Stop>> = {
  "Hansraj College": { what: "B.Sc. Life Sciences. Coordinated 25+ teams, vendors and logistics for our annual dance festival and raised ₹35K in sponsorships." },
  "Four internships": { what: "Social media and content at Woovly, Writm, Eprise Trends and Dr Microbiologist." },
  "Grand Slam Fitness": {
    what: `Many jobs in one. I brought in ₹${grandSlam.revenue} in annual revenue across multiple deals.`,
    link: { href: tender.href, label: `How I led a ₹${tender.value} tender` },
  },
  "Masters’ Union": { when: "Now", what: "A PGP in Technology & Business Management." },
  "Your brand?": { where: "Your company?", what: "Founder’s Office or Chief of Staff." },
};
export const timeline: Stop[] = base.timeline.map((stop) => ({ ...stop, ...changes[stop.where] }));
