import { grandSlam, tender } from "@/content/work";

/** One printed line. A value that starts with ₹ gets the drawn rupee sign. */
export type Line = { value: string; text: string; href?: string };
export type Lens = { name: string; line: string; items: Line[] };

export const receiptIntro = {
  title: "Short on time?",
  line: "Pick what you care about, and I’ll print you a version that takes 30 seconds.",
};

/** The receipt on the Work page. Every number is also on the résumé: change both together. Keep four lines each. */
export const lenses: Lens[] = [
  {
    name: "Brand",
    line: "Finding the story, and telling it clearly.",
    items: [
      { value: "B2B", text: "insight-led campaigns, brochures and sales decks at Grand Slam" },
      { value: "60+", text: "social posts for an apparel label. Engagement rose 18%" },
      { value: "40+", text: "articles that made hard science easy to read" },
      { value: "1", text: "Instagram project on why people buy: Consumer Gossip", href: "/projects/consumer-gossip" },
    ],
  },
  {
    name: "Growth",
    line: "Getting people to notice, try and sign up.",
    items: [
      { value: "20%", text: "more sign-ups at Writm, and 25% more campaign reach" },
      { value: "25%", text: "more product adoption at Grand Slam Fitness" },
      { value: "11+", text: "cities, by finding the right customers in each" },
      { value: "1", text: "AI app, from idea to launch: SpeakCoach.live", href: "/projects/speakcoach-live" },
    ],
  },
  {
    name: "Sales",
    line: "What I’m bringing with me into marketing.",
    items: [
      { value: `₹${grandSlam.revenue}`, text: "in annual revenue, across multiple deals" },
      { value: `₹${tender.value}`, text: "university tender I led, from outreach to win", href: tender.href },
      { value: "50+", text: "institutional clients" },
      { value: "18%", text: "better sales conversions" },
    ],
  },
];
