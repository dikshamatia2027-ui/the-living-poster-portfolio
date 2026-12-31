import type { Question } from "../questions";
import { tender } from "@/content/work";
export * from "../questions";

export const questions: Question[] = [
  {
    q: "What role are you looking for?",
    a: "Founder’s Office or Chief of Staff. I’m currently doing my PGP in Technology & Business Management at Masters’ Union.",
  },
  {
    q: "Why this kind of role?",
    a: "Because I like getting things done, and I don’t mind which hat I wear to do it. At Grand Slam Fitness I worked across strategy, marketing, partnerships and sales, and I liked having all of it.",
  },
  {
    q: "Can you own something end to end?",
    a: `Yes. I led a ₹${tender.value} tender for ${tender.client}, from mapping the market to winning the bid.`,
    link: { href: tender.href, label: "Read the case study" },
  },
  {
    q: "Can you fix how things run?",
    a: "Yes. At Dabur Research Foundation I cut equipment turnaround time by 67%, by fixing the workflow and coordinating vendors. I also wrote 6+ procedures, so nobody had to ask twice.",
    link: { href: "/work#dabur", label: "See my work" },
  },
  {
    q: "Have you built anything yourself?",
    a: "Yes. I started an anti-tarnish jewelry business before my MBA, and I launched an AI speaking app called SpeakCoach.live.",
    link: { href: "/projects", label: "Explore my projects" },
  },
  {
    q: "Why does a science background help?",
    a: "It taught me to check before I claim. I look at the evidence first, then say what I think we should do.",
  },
];
