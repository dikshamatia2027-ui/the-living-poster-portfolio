import { practice } from "./projects";
import { resumePdf } from "./site";
import { grandSlam, tender } from "./work";

/** `lead` is set large. */
export type Point = { lead: string; text?: string };

export type HomeSection = {
  id: "work" | "projects" | "about" | "resume" | "contact";
  href: string;
  title: string;
  line: string;
  /** Journey has `timeline` and Projects has `projectCards` instead. */
  points?: Point[];
  action: string;
};

/**
 * The posters under "What I've done" on Home, one for each item in the menu. Pictures are in components/home/Sections.tsx.
 * They tell one story, her pivot from sales to marketing: how she got here, how she practises, the proof, who she is, and what she wants.
 */
export const homeSections: HomeSection[] = [
  {
    id: "work", href: "/work", title: "Journey", action: "See my work",
    line: "Sales taught me why people say yes. Now I’m taking that into marketing.",
  },
  {
    id: "projects", href: "/projects", title: "Projects", action: "See all projects",
    line: "Outside a job, I practise marketing by making real things. Pick a card and flip it over.",
  },
  {
    id: "resume", href: resumePdf ?? "/work", title: "Résumé", action: "Open my résumé",
    line: "Proof from both sides: the marketing and the selling.",
    points: [
      { lead: "15+ campaigns", text: "built on customer insights, to bring in more qualified leads" },
      { lead: "25% more adoption", text: "of our products, through quarterly business reviews and market insights" },
      { lead: "18% more conversions", text: "through targeted prospecting and stronger customer relationships" },
      { lead: "National finalist", text: "among 3,798 teams at ISB’s Consulting Consortium" },
    ],
  },
  {
    id: "about", href: "/about", title: "About", action: "More about me",
    line: "I went from science to sales, and now to marketing. The question never changed: why do they do that?",
    points: [
      { lead: "Writer", text: "I publish on Medium about why people do the odd things they do." },
      { lead: "Hula hooper", text: "I learned it on YouTube, then taught it online during COVID." },
      { lead: "Foster home", text: "There has been a cat, and there has been a dog." },
    ],
  },
  {
    id: "contact", href: "/contact", title: "Contact", action: "Get in touch",
    line: "I want to help build a brand people choose on purpose.",
    points: [
      { lead: "The role I want", text: "Brand manager, marketing manager, or brand or marketing associate." },
      { lead: "What I bring", text: "Two and a half years of finding out, face to face, what customers care about." },
      { lead: "What I’m hoping for", text: "A team that lets me own a campaign, from the first insight to the final result." },
    ],
  },
];

export type Stop = { when: string; where: string; what: string; link?: { href: string; label: string }; /** From here on, the story is marketing. */ pivot?: boolean };

/** The timeline in Journey, oldest first. Dates and numbers come from the résumé. The hoop comes to rest on the last one. */
export const timeline: Stop[] = [
  { when: "2018 to 2021", where: "Hansraj College", what: "B.Sc. Life Sciences. I also raised ₹35K in sponsorships for our dance society." },
  { when: "2019 to 2021", where: "Four internships", what: "My start in marketing: social media and content at Woovly, Writm, Eprise Trends and Dr Microbiologist." },
  { when: "2021 to 2023", where: "Zoology master’s", what: "At Maharaja Sayajirao University, with a minor in toxicology. Two national research prizes." },
  { when: "2023 to 2024", where: "Dabur Research", what: "Deputy head of a lab unit. I cut equipment turnaround time by 67%." },
  {
    when: "2024 to 2026", where: "Grand Slam Fitness",
    what: `Sales, up close. I learned why people say yes, and brought in ₹${grandSlam.revenue} in annual revenue across multiple deals.`,
    link: { href: tender.href, label: `How I led a ₹${tender.value} tender` },
  },
  { when: "Now, the pivot", where: "Masters’ Union", what: "A PGP in Technology & Business Management, on my way into marketing.", pivot: true },
  { when: "Next", where: "Your brand?", what: "A brand or marketing role.", pivot: true },
];

export type ProjectCard = {
  href: string;
  title: string;
  /** Front of the card. */
  line: string;
  /** `focus` is the part of the picture to keep when it is cropped. */
  image: { src: string; width: number; height: number; alt: string; focus?: string };
  /** Back of the card. Keep it short, so it fits. */
  more: string[];
  result: string;
  /** Which part of marketing it was practice for. */
  practice: string;
  ground: "cherry" | "cobalt" | "cream" | "pink";
};

export const projectCards: ProjectCard[] = [
  {
    href: "/projects/krave-gtm", title: "KRAVE GTM Strategy", ground: "cream",
    line: "Protein that tastes like a real snack.",
    image: { src: "/images/krave/slide-01.webp", width: 2000, height: 1125, focus: "86% 50%", alt: "Packs of KRAVE protein chips, brownie and bar from the strategy deck" },
    more: ["A protein snack startup idea from Masters’ Union. We surveyed 51 people, found the gap, and planned the positioning, pricing and launch."],
    result: "The full 10-slide deck is inside.",
    practice: practice["krave-gtm"],
  },
  {
    href: "/projects/speakcoach-live", title: "SpeakCoach.live", ground: "cherry",
    line: "Say it badly here first.",
    image: { src: "/images/speakcoach/home.webp", width: 1920, height: 1140, focus: "0% 50%", alt: "The SpeakCoach home page" },
    more: ["Pick an interview, a pitch or a meeting, then talk. The app listens and tells you about your pace, filler words and clarity.", "Then it gives you one thing to fix."],
    result: "I came up with it and launched it.",
    practice: practice["speakcoach-live"],
  },
  {
    href: "/projects/consumer-gossip", title: "Consumer Gossip", ground: "cobalt",
    line: "It’s gossip, but about brands.",
    image: { src: "/images/reels/fred-again.webp", width: 360, height: 640, focus: "50% 22%", alt: "Cover of the Fred again.. reel, with Diksha talking to the camera" },
    more: ["Instagram reels on the marketing behind things everyone is talking about, like Fred again..’s India show and the Dyson Airwrap."],
    result: "I built an AI workflow that sends me ideas three times a week.",
    practice: practice["consumer-gossip"],
  },
  {
    href: "/projects/dropshipping-challenge", title: "Dropshipping Challenge", ground: "cream",
    line: "We got the product wrong first.",
    image: { src: "/images/dropshipping/selling.webp", width: 2000, height: 1333, focus: "50% 50%", alt: "Customers at the team’s brightly lit stall at night" },
    more: ["We started with RC cars and toys. They didn’t stick, so we switched to anti-tarnish jewelry and sold it online and at a stall."],
    result: "About ₹1.08 lakh in revenue, as a team.",
    practice: practice["dropshipping-challenge"],
  },
  {
    href: "/projects/anti-tarnish-jewelry", title: "Anti-tarnish jewelry", ground: "pink",
    line: "It was mine first.",
    image: { src: "/images/dropshipping/jewelry-trays.webp", width: 1152, height: 1536, focus: "50% 60%", alt: "Wooden trays of packaged earrings and a stand of gold necklaces" },
    more: ["I started this business before Masters’ Union and ran it by myself.", "When our dropshipping team needed a better product, we used it."],
    result: "Then a whole team helped it grow.",
    practice: practice["anti-tarnish-jewelry"],
  },
];
