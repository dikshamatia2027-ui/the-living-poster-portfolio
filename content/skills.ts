export type SkillGroup = {
  title: string;
  accent: "cherry" | "cobalt" | "green";
  skills: string[];
  proof: string;
};

export const skillsIntro = {
  title: "What I bring",
  line: "The exact skills and tools I use across brand, insights, and revenue.",
};

export const skillGroups: SkillGroup[] = [
  {
    title: "Marketing & Insights",
    accent: "cherry",
    skills: ["Campaign Management", "Market Research", "Consumer Insights", "Market Expansion"],
    proof: "25% higher product adoption, 11+ cities expanded, KRAVE GTM strategy and Consumer Gossip brand teardowns.",
  },
  {
    title: "Sales & Accounts",
    accent: "cobalt",
    skills: ["B2B Sales", "Business & Partnership Development", "Key Account Management", "Pipeline Management"],
    proof: "₹4.5 crore+ annual revenue, ₹2.3 crore TNPESU tender win, 50+ institutional clients and 18% higher conversions.",
  },
];

export const tools = [
  "Microsoft Excel",
  "Microsoft PowerPoint",
  "Canva",
  "Claude",
  "ChatGPT",
  "Lovable",
  "Gemini AI",
  "GitHub Actions",
];
