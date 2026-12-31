import type { EmbedConfig } from "@/components/projects/LiveEmbed";
import type { Beat } from "./story";
import { social } from "./site";

export type ProjectSlug =
  | "consumer-gossip"
  | "speakcoach-live"
  | "dropshipping-challenge"
  | "anti-tarnish-jewelry"
  | "krave-gtm";

export type Slide = {
  src: string;
  width: number;
  height: number;
  alt: string;
  label: string;
  note: string;
};

export type Project = {
  slug: ProjectSlug;
  title: string;
  /** One line for search results. */
  summary: string;
  ground: "green" | "cherry" | "cream" | "pink";
  /** The opening line. The part between asterisks is set in handwriting. */
  hook: string;
  intro: string[];
  beats: Beat[];
  /** Optional full slide deck shown as a pinboard gallery with full-screen zoom. */
  slides?: Slide[];
  /** Optional live embedded web app so visitors can try it right on the page. */
  embed?: EmbedConfig;
  /** How it turned out: one big line, then an optional link. */
  ending: { line: string; body?: string; link?: { href: string; label: string } };
  link?: { href: string; label: string };
};

/** The story behind the projects: each one was practice for a part of marketing. */
export const practice: Record<ProjectSlug, string> = {
  "consumer-gossip": "consumer insight and content",
  "speakcoach-live": "taking a product from idea to launch",
  "dropshipping-challenge": "product choice, pricing and selling online",
  "anti-tarnish-jewelry": "running something of my own",
  "krave-gtm": "positioning, pricing and go-to-market strategy",
};
export const projectsIntro = "Outside a job, I practise marketing by making real things and seeing if people want them.";

const stall = "/images/dropshipping";

export const projects: Project[] = [
  {
    slug: "consumer-gossip",
    title: "Consumer Gossip",
    summary: "My Instagram project about why people buy what they buy, with an AI workflow that does the research three times a week.",
    ground: "green",
    hook: "It’s gossip, but about *brands*",
    intro: [
      "Consumer Gossip is my Instagram project about brands, marketing and why people buy what they buy.",
      "I make the reels. Each one takes a brand or a campaign everyone is talking about and gets into the marketing behind it. Here are two.",
    ],
    link: { href: social.consumerGossip.href, label: "See the profile on Instagram" },
    beats: [
      {
        label: "the sold-out show",
        body: [
          "Fred again..’s India presale sold out in 15 minutes. The reel looks at how a global music campaign went local to get there: newspaper front pages, street art by Painter Kafeel and a cricket jersey.",
          "Then fans reached the venue in Gurugram, and getting through the gates was its own story. Hype brings people to the door. What happens at the door is what they remember.",
        ],
        reel: { key: "fredAgainReel", title: "Fred again..", href: "https://www.instagram.com/reel/DgpJKvGSR2F/" },
      },
      {
        label: "the famous hair tool",
        body: [
          "Everyone has heard of the Dyson Airwrap. So I asked the rude question: is it worth the hype?",
          "The reel gets into the consumer psychology behind it, and the marketing that made a hair tool this famous.",
        ],
        reel: { key: "dysonReel", title: "Dyson Airwrap", href: "https://www.instagram.com/reel/DZKgkUABIT0/" },
      },
      {
        label: "the radar behind it",
        body: [
          "To keep ideas coming without starting from a blank page every week, I built The Consumer Gossip Radar: an AI marketing insights workflow that runs on Gemini AI and GitHub Actions.",
          "Three times a week, it emails me marketing insights and Reel scripts, with the sources cited.",
        ],
      },
    ],
    ending: {
      line: "There’s more gossip where that came from.",
      link: { href: social.consumerGossip.href, label: "Follow Consumer Gossip" },
    },
  },
  {
    slug: "speakcoach-live",
    title: "SpeakCoach.live",
    summary: "An AI public speaking platform I launched, for practising out loud before it counts.",
    ground: "cherry",
    hook: "Say it badly *here* first",
    intro: [
      "You can rehearse a speech in your head all week. At some point you have to open your mouth.",
      "SpeakCoach.live is for practising that part. It’s an AI-powered public speaking app, and I conceptualised and launched it.",
    ],
    link: { href: "https://speakcoach.live/", label: "Open SpeakCoach.live" },
    embed: {
      src: "https://speakcoach.live/",
      title: "SpeakCoach.live interactive public speaking app",
      eyebrow: "try it right here",
      heading: "Live preview of SpeakCoach.live",
    },
    beats: [
      {
        label: "pick a room",
        body: [
          "You choose what you’re about to walk into: an interview, a presentation, a meeting, a pitch. The app gives you a prompt, such as “Tell me about yourself,” and a time to aim for. Then you talk.",
        ],
        shots: [
          {
            src: "/images/speakcoach/home.webp", width: 1920, height: 1140, wide: true, note: "the front door",
            alt: "The SpeakCoach home page, with the line Practise public speaking out loud and a sample coaching report",
          },
        ],
      },
      {
        label: "hear the truth",
        body: [
          "It listens, then tells you how it went: your pace, your filler words, how clear you were. It quotes your own sentences back to you, ums included, and gives you one thing to fix next.",
        ],
        shots: [
          {
            src: "/images/speakcoach/report.webp", width: 1590, height: 985, wide: true, note: "a sample report",
            alt: "A sample SpeakCoach report scoring pace, filler words, clarity and vocabulary, with one drill to try next",
          },
        ],
      },
      {
        label: "go again",
        body: ["Then you do it again. Each attempt is compared with the last one, so you can see whether you got better instead of guessing."],
      },
    ],
    ending: {
      line: "It’s live. Go on, say something.",
      link: { href: "https://speakcoach.live/", label: "Try SpeakCoach.live" },
    },
  },
  {
    slug: "dropshipping-challenge",
    title: "Dropshipping Challenge",
    summary: "A team challenge that found its product on the second try and made about ₹1.08 lakh.",
    ground: "cream",
    hook: "We got the product *wrong* first",
    intro: [
      "The challenge: build a dropshipping business as a team, and make it grow.",
      "I was part of the team that built and ran it. Our first products weren’t the ones that stuck.",
    ],
    beats: [
      {
        label: "take two",
        body: ["So we changed the product. We had started with RC cars and toys. We switched to anti-tarnish jewelry, from the business I already ran, and worked through where to source it, what to charge and how to sell it online."],
        shots: [
          {
            src: `${stall}/jewelry-trays.webp`, width: 1152, height: 1536, note: "the second idea",
            alt: "Wooden trays of packaged earrings and a stand of gold necklaces laid out on artificial grass",
          },
          {
            src: `${stall}/tote-bags.webp`, width: 1280, height: 960, wide: true, note: "cat tote bags, also on sale",
            alt: "Three canvas tote bags printed with cats, hanging in a row",
          },
        ],
      },
      {
        label: "offline, too",
        body: ["We also sold face to face. Online, people scroll past you. At a stall they walk past you, and you can see their faces while they do it."],
        shots: [
          {
            src: `${stall}/selling.webp`, width: 2000, height: 1333, wide: true, note: "these ones stopped",
            alt: "Customers leaning over a brightly lit stall of jewelry and bags at night while the team serves them",
          },
        ],
      },
      {
        label: "and one more sign",
        body: ["We ran ads. At the stall, we had one sheet of pink paper, one marker and three words: “Excuse me brother.”"],
        shots: [
          {
            src: `${stall}/sign.webp`, width: 1152, height: 1536, note: "it’s hard to walk past",
            alt: "Diksha and a teammate holding cat tote bags and a handmade sign that says Excuse me brother",
          },
        ],
      },
    ],
    ending: {
      line: "About ₹1.08 lakh in revenue, as a team.",
      body: "The jewelry came from a business I started before the challenge.",
      link: { href: "/projects/anti-tarnish-jewelry", label: "Where the jewelry came from" },
    },
  },
  {
    slug: "anti-tarnish-jewelry",
    title: "Anti-tarnish jewelry",
    summary: "My own anti-tarnish jewelry business, which our dropshipping team later used to scale up.",
    ground: "pink",
    hook: "It was mine *first*",
    intro: [
      "Before I joined Masters’ Union, I started an anti-tarnish jewelry business and ran it by myself.",
      "Then it got a bigger team.",
    ],
    beats: [
      {
        label: "then, a whole team",
        body: [
          "In the dropshipping challenge, our team started with RC cars and toys. They weren’t the ones that stuck.",
          "So we switched to my jewelry, and used the business I already had to scale it up together.",
        ],
        shots: [
          {
            src: `${stall}/team-closeup.webp`, width: 1280, height: 960, wide: true, note: "the bigger team",
            alt: "Diksha and the team behind their stall at night, holding up a tote bag with a white cat on it",
          },
        ],
      },
    ],
    ending: {
      line: "It started as mine. Then a whole team helped it grow.",
      link: { href: "/projects/dropshipping-challenge", label: "Read the team’s side" },
    },
  },
  {
    slug: "krave-gtm",
    title: "KRAVE GTM Strategy",
    summary: "A go-to-market strategy for our protein snacking startup idea at Masters’ Union, covering need gap, STP, positioning, 4Ps and launch roadmap.",
    ground: "green",
    hook: "Protein that tastes like a *real snack*",
    intro: [
      "KRAVE is a protein snacking startup idea we built at Masters’ Union, focused on marketing and go-to-market strategy.",
      "The full 10-slide deck below walks through our need gap analysis, primary consumer survey (n=51), market scanning, STP, positioning map, 4Ps, and launch roadmap, presented as-is.",
    ],
    beats: [],
    slides: [
      {
        src: "/images/krave/slide-01.webp",
        width: 2000,
        height: 1125,
        label: "KRAVE GTM Strategy",
        note: "Cover and hero line-up",
        alt: "Slide 1: KRAVE GTM Strategy cover for the protein snacking startup showing Protein Chips, Protein Brownie and Protein Bar",
      },
      {
        src: "/images/krave/slide-02.webp",
        width: 2000,
        height: 1125,
        label: "Need Gap Analysis",
        note: "Need gap and primary survey",
        alt: "Slide 2: Need Gap Analysis showing protein consumption gap data and primary market survey findings from 51 respondents",
      },
      {
        src: "/images/krave/slide-03.webp",
        width: 2000,
        height: 1125,
        label: "Market Scanning & SWOT",
        note: "Market insights and SWOT",
        alt: "Slide 3: Market Scanning with market insights, SWOT analysis, risk vs opportunity matrix and protein category direction",
      },
      {
        src: "/images/krave/slide-04.webp",
        width: 2000,
        height: 1125,
        label: "STP Analysis",
        note: "STP analysis, market sizing and UVP",
        alt: "Slide 4: STP Analysis with TAM, SAM, SOM market sizing, category points of parity, points of difference and unique value proposition",
      },
      {
        src: "/images/krave/slide-05.webp",
        width: 2000,
        height: 1125,
        label: "Positioning Map",
        note: "Positioning map",
        alt: "Slide 5: Positioning Map comparing functional nutrition, everyday healthy, traditional indulgence and indulgent nutrition brands",
      },
      {
        src: "/images/krave/slide-06.webp",
        width: 2000,
        height: 1125,
        label: "Marketing Mix: Product",
        note: "Product levels and hero SKUs",
        alt: "Slide 6: Marketing Mix Product slide covering expected, augmented and potential product levels, hero SKUs and extension roadmap",
      },
      {
        src: "/images/krave/slide-07.webp",
        width: 2000,
        height: 1125,
        label: "Marketing Mix: Price & Place",
        note: "Pricing ladder and channel guard",
        alt: "Slide 7: Marketing Mix Price and Place slide showing pricing ladder, distribution matrix and channel-conflict guard",
      },
      {
        src: "/images/krave/slide-08.webp",
        width: 2000,
        height: 1125,
        label: "Marketing Mix: Promotion",
        note: "Promotion model and line mix",
        alt: "Slide 8: Marketing Mix Promotion slide detailing the 6M promotion model, promotion tools by objective and BTL, TTL and ATL mix",
      },
      {
        src: "/images/krave/slide-09.webp",
        width: 2000,
        height: 1125,
        label: "GTM Launch Roadmap",
        note: "Five-phase launch roadmap",
        alt: "Slide 9: GTM Launch Roadmap across five phases from pre-launch to scale and retention with phase targets",
      },
      {
        src: "/images/krave/slide-10.webp",
        width: 2000,
        height: 1125,
        label: "Pre-Launch & Post-Launch Tactics",
        note: "Pre-launch and post-launch tactics",
        alt: "Slide 10: Pre-launch and post-launch tactics table with targets across sampling, waitlist, creators, quick commerce and referrals",
      },
    ],
    ending: {
      line: "Prove taste and repeat first, then scale distribution.",
      link: { href: "/projects", label: "See all projects" },
    },
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
