import type { Lens } from "../receipt";
import { grandSlam, tender } from "@/content/work";
export * from "../receipt";

export const lenses: Lens[] = [
  {
    name: "Strategy",
    line: "Finding out where to go next.",
    items: [
      { value: "11+", text: "cities reached, by finding the right customers in each" },
      { value: "6", text: "southern cities visited to meet decision-makers", href: tender.href },
      { value: "GTM", text: "full launch strategy built for KRAVE, from positioning to channels", href: "/projects/krave-gtm" },
      { value: "Finalist", text: "among 3,798 teams at ISB’s Consulting Consortium" },
    ],
  },
  {
    name: "Operations",
    line: "Making things run without the drama.",
    items: [
      { value: "67%", text: "less equipment turnaround time at Dabur" },
      { value: "6+", text: "standard operating procedures written" },
      { value: "25+", text: "stakeholders coordinated for a college festival" },
      { value: "3x", text: "a week, an AI workflow I built does my research", href: "/projects/consumer-gossip-radar" },
    ],
  },
  {
    name: "Revenue",
    line: "Bringing in the money.",
    items: [
      { value: `₹${grandSlam.revenue}`, text: "in annual revenue, across multiple deals" },
      { value: `₹${tender.value}`, text: "university tender I led, from outreach to win", href: tender.href },
      { value: "50+", text: "institutional clients" },
      { value: "18%", text: "better sales conversions" },
    ],
  },
];
