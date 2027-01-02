import type { SkillGroup } from "../skills";
export * from "../skills";

export const skillsIntro = {
  title: "What I bring",
  line: "Strategy, operations, revenue and AI tools, all backed by real work.",
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Strategy & Operations",
    accent: "cobalt",
    skills: ["Market Research", "Market Expansion", "Stakeholder Management", "Process Improvement", "SOPs"],
    proof: "67% faster lab turnaround and 6+ SOPs at Dabur, 25+ stakeholders coordinated at Hansraj, and ISB Consulting Consortium national finalist.",
  },
  {
    title: "Growth & Sales",
    accent: "cherry",
    skills: ["B2B Sales", "Business & Partnership Development", "Key Account Management", "Campaign Management"],
    proof: "₹4.5 crore+ annual revenue, ₹2.3 crore TNPESU tender win, 32% YoY division growth and ₹1.5 lakh Dropshipping Challenge pivot.",
  },
];
