import { stories } from "./about";
import { tender } from "./work";

export type Question = { q: string; a: string; link?: { href: string; label: string } };

/** "Before you ask" on the home page. Six fit the layout: 1 to 3 on the left, 4 to 6 on the right. */
export const questions: Question[] = [
  {
    q: "What are you looking for?",
    a: "A brand or marketing role. I’m at Masters’ Union right now, studying technology and business management.",
  },
  {
    q: "How long have you been at this?",
    a: "Since 2019, when I was a marketing intern. The longest stretch was two and a half years in sales and marketing at Grand Slam Fitness.",
  },
  {
    q: "Can you actually sell?",
    a: `I led a ₹${tender.value} university tender, from the first outreach to the win.`,
    link: { href: tender.href, label: "Read the case study" },
  },
  {
    q: "What good is a zoology degree in marketing?",
    a: "Good practice for explaining things. I came first presenting research at one national conference, and second at another.",
  },
  {
    q: "What do you do when it isn’t working?",
    a: "Change it. Our dropshipping team dropped its first products, switched to anti-tarnish jewelry and made about ₹1.08 lakh.",
    link: { href: "/projects/dropshipping-challenge", label: "See the project" },
  },
  {
    q: "What’s your weakness?",
    a: "Kittens. I wrote a whole article on why I want to eat them. Science says that’s normal.",
    link: { href: stories.kitten.link.href, label: "Read it on Medium" },
  },
];
