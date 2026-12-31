import type { Question } from "../questions";
import { grandSlam, tender } from "@/content/work";

export const highlights: Question[] = [
  {
    q: `Led a ₹${tender.value} tender, start to finish`,
    a: `I found the opportunity, met the decision-makers and won it for Grand Slam Fitness at ${tender.client}.`,
    link: { href: tender.href, label: "Read the case study" },
  },
  {
    q: `Brought in ₹${grandSlam.revenue} a year`,
    a: "Across multiple deals at Grand Slam Fitness, with 50+ institutional clients and 32% year-on-year growth.",
    link: { href: "/work#grand-slam", label: "See the role" },
  },
  {
    q: "Cut a lab’s turnaround time by 67%",
    a: "At Dabur Research Foundation, equipment took too long to come back into use. I fixed the workflow and wrote 6+ procedures.",
    link: { href: "/work#dabur", label: "See how" },
  },
  {
    q: "Launched an AI app",
    a: "SpeakCoach.live helps people practise speaking out loud. I came up with it and took it live.",
    link: { href: "/projects/speakcoach-live", label: "Try it" },
  },
  {
    q: "Started a business, then grew it with a team",
    a: "I ran a jewelry business by myself. Later a team got behind it, and together we made ₹1.5 lakh in two months.",
    link: { href: "/projects/dropshipping-challenge", label: "Read the story" },
  },
  {
    q: "Automated my own research",
    a: "I built an AI workflow with Gemini and GitHub Actions. Three times a week it emails me ideas, with sources.",
    link: { href: "/projects/consumer-gossip-radar", label: "See the project" },
  },
];
