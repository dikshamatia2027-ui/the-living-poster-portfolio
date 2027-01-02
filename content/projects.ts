import type { EmbedConfig } from "@/components/projects/LiveEmbed";
import type { Beat } from "@/content/story";
import { social } from "@/content/site";

export type ProjectSlug =
  | "consumer-gossip"
  | "consumer-gossip-radar"
  | "speakcoach-live"
  | "dropshipping-challenge"
  | "krave-gtm";

export type Slide = {
  src: string;
  width: number;
  height: number;
  alt: string;
  label: string;
  note: string;
};

/** A key number. A value that starts with ₹ gets the drawn rupee sign. */
export type Fact = { value: string; text: string };
export type GlanceItem = { label: string; value: string };

export type Project = {
  slug: ProjectSlug;
  title: string;
  /** One line for search results. */
  summary: string;
  ground: "green" | "cherry" | "cobalt" | "cream" | "pink";
  /** The opening line. The part between asterisks is set in handwriting. */
  hook: string;
  /** 3-second poster stamp shown right below the hero. */
  glance?: GlanceItem[];
  intro: string[];
  /** Three key numbers, shown as price tags under the intro. */
  facts?: Fact[];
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
  "consumer-gossip-radar": "automating weekly marketing research with AI",
  "speakcoach-live": "taking a product from idea to launch",
  "dropshipping-challenge": "product choice, pricing, and selling online and in person",
  "krave-gtm": "positioning, pricing and go-to-market strategy",
};
export const projectsIntro = "Outside a job, I practise marketing by making real things and seeing if people want them.";

const stall = "/images/dropshipping";

export const projects: Project[] = [
  {
    slug: "consumer-gossip",
    title: "Consumer Gossip",
    summary: "My Instagram project about brands, marketing and why people buy what they buy.",
    ground: "green",
    hook: "It’s gossip, but about *brands*",
    glance: [
      { label: "My role", value: "Creator & Host" },
      { label: "Focus", value: "Brand Teardowns & Consumer Psychology" },
      { label: "Outcome", value: "Short-form Instagram Reels on why people buy" },
      { label: "Tools", value: "Instagram, Consumer Gossip Radar" },
    ],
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
    ],
    ending: {
      line: "There’s more gossip where that came from.",
      link: { href: social.consumerGossip.href, label: "Follow Consumer Gossip" },
    },
  },
  {
    slug: "consumer-gossip-radar",
    title: "Consumer Gossip Radar",
    summary: "An AI marketing insights automation built with Gemini AI and GitHub Actions that sends source-cited insights and Reel scripts three times a week.",
    ground: "pink",
    hook: "Three emails a week, *zero blank pages*",
    glance: [
      { label: "My role", value: "Builder & Designer" },
      { label: "Focus", value: "Automated Market Intelligence Pipeline" },
      { label: "Outcome", value: "3x/week source-cited insights & Reel scripts to Gmail" },
      { label: "Tools", value: "Gemini AI, GitHub Actions, RSS + Search Grounding" },
    ],
    intro: [
      "Running a weekly brand content channel means constantly tracking campaigns, trends and consumer stories before they go stale.",
      "I built The Consumer Gossip Radar to automate that research pipeline so verified insights and ready-to-record Reel scripts land in my inbox every Monday, Wednesday and Friday at 8 AM IST (or on demand for any custom topic).",
    ],
    link: { href: "https://github.com/dikshamatia2027-ui/theconsumergossip-radar", label: "View on GitHub" },
    beats: [
      {
        label: "the workflow",
        body: [
          "The pipeline runs on GitHub Actions and scans global and Indian marketing publications alongside Google News RSS feeds and live Gemini Search grounding, automatically filtering out paywalls and extracting full article text.",
          "It then runs a 3-stage fact-checked Gemini pipeline: Source Audit (separating full-text evidence from leads), Editorial & Hook Strategy (surfacing 4 to 5 high-signal insights and brand contrast angles), and Script Generation (0 to 3 second hooks, 45 to 70 second spoken scripts, B-roll cues and captions).",
        ],
        shots: [
          {
            src: "/images/radar-card.webp",
            width: 1600,
            height: 1000,
            wide: true,
            note: "the automated 3-stage pipeline",
            alt: "Living Poster architecture diagram of The Consumer Gossip Radar showing the 3x/week GitHub Actions trigger, Global and India RSS feeds, 3-stage fact-checked Gemini LLM pipeline, citation gate and Gmail briefing delivery",
          },
        ],
      },
      {
        label: "source-cited output",
        body: [
          "Before anything hits my inbox, a citation and formatting gate strips unverified source IDs, attaches an open-license Wikimedia Commons visual, and delivers a clean HTML briefing to Gmail.",
        ],
      },
    ],
    ending: {
      line: "Research automated. Storytelling stays human.",
      link: { href: "/projects/consumer-gossip", label: "See the reels it powers" },
    },
  },
  {
    slug: "speakcoach-live",
    title: "SpeakCoach.live",
    summary: "An AI public speaking platform I launched, for practising out loud before it counts.",
    ground: "cherry",
    hook: "Say it badly *here* first",
    glance: [
      { label: "My role", value: "Conceptualised & Launched" },
      { label: "Focus", value: "AI Public Speaking Practice Platform" },
      { label: "Outcome", value: "Live web app with scenario practice & real-time feedback" },
      { label: "Tools", value: "Lovable, AI Speech Analysis" },
    ],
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
    summary: "One team, two months and a product that flopped. Then we got behind the jewelry business I already had, and made ₹1.5 lakh.",
    ground: "cobalt",
    hook: "Toys lost their shine. My jewelry *didn’t*",
    glance: [
      { label: "My role", value: "Business Owner & Team Lead (Sourcing, Pricing & Sales)" },
      { label: "Focus", value: "Product Pivot & Offline Pop-Up Sales" },
      { label: "Outcome", value: "₹1.5 lakh team revenue in 2 months across 6 stalls" },
      { label: "Tools", value: "Instagram, Pop-Up Merchandising, Pricing & Sourcing" },
    ],
    intro: [
      "The challenge at Masters’ Union: build a dropshipping business as a team, and make it grow.",
      "We bet on the wrong product. Then we found the right one, and it had been mine all along.",
    ],
    link: { href: "https://www.instagram.com/project_heist_/", label: "See @project_heist_ on Instagram" },
    facts: [
      { value: "₹1.5 lakh", text: "in revenue, as a team" },
      { value: "6", text: "pop-up stalls" },
      { value: "2", text: "months" },
    ],
    beats: [
      {
        label: "the wrong bet",
        body: [
          "We opened with RC cars and toys. They didn’t stick.",
          "We could have pushed them harder. We changed the product instead.",
        ],
        shots: [
          {
            src: `${stall}/team-closeup.webp`, width: 1280, height: 960, wide: true, note: "still smiling",
            alt: "Diksha and the team behind their stall at night, holding up a tote bag with a white cat on it",
          },
        ],
      },
      {
        label: "the plot twist",
        body: [
          "I already had a product. Before Masters’ Union, I had started an anti-tarnish jewelry business and ran it by myself: earrings, necklaces and bracelets.",
          "So I put it on the table, and my one-person business became the whole team’s.",
        ],
        shots: [
          {
            src: `${stall}/jewelry-trays.webp`, width: 1152, height: 1536, note: "on the table",
            alt: "Wooden trays of packaged earrings and a stand of gold necklaces laid out on artificial grass",
          },
        ],
      },
      {
        label: "take two",
        body: [
          "We worked through where to source it, what to charge and how to sell it online. We ran ads. We added tote bags with cats on them, because cats.",
        ],
        shots: [
          {
            src: `${stall}/tote-bags.webp`, width: 1280, height: 960, wide: true, note: "exhibit A",
            alt: "Three canvas tote bags printed with cats, hanging in a row",
          },
        ],
      },
      {
        label: "then, the street",
        body: [
          "Online, people scroll past you. At a stall they walk past you, and you can see their faces while they do it. We set up six, across Delhi and Gurugram.",
          "The last was the Dropshipping Mela at CyberCity, on 6 September 2026.",
        ],
        shots: [
          {
            src: `${stall}/selling.webp`, width: 2000, height: 1333, wide: true, note: "these ones stopped",
            alt: "Customers leaning over a brightly lit stall of jewelry and bags at night while the team serves them",
          },
          {
            src: `${stall}/team.webp`, width: 2000, height: 1333, wide: true, note: "open for business",
            alt: "The team in matching black T-shirts behind a night-market stall with trays of jewelry",
          },
        ],
      },
      {
        label: "our shortest ad",
        body: [
          "Every ad has one first job: make a stranger stop. Ours was a sheet of pink paper, one marker and three words. “Excuse me brother.”",
        ],
        shots: [
          {
            src: `${stall}/sign.webp`, width: 1152, height: 1536, note: "it’s hard to walk past",
            alt: "Diksha and a teammate holding cat tote bags and a handmade sign that says Excuse me brother",
          },
        ],
      },
    ],
    ending: {
      line: "₹1.5 lakh. No tarnish.",
      body: "Two months, six stalls across Delhi and Gurugram, and one team behind the jewelry I had already started. When people walk past, look at what’s on the table before you blame the people.",
      link: { href: "https://www.instagram.com/project_heist_/", label: "See @project_heist_ on Instagram" },
    },
  },
  {
    slug: "krave-gtm",
    title: "KRAVE GTM Strategy",
    summary: "A go-to-market strategy for our protein snacking startup idea at Masters’ Union, covering need gap, STP, positioning, 4Ps and launch roadmap.",
    ground: "green",
    hook: "Protein that tastes like a *real snack*",
    glance: [
      { label: "My role", value: "Co-Strategist (Positioning, Pricing & Launch)" },
      { label: "Focus", value: "Go-To-Market & Category Positioning" },
      { label: "Outcome", value: "Complete GTM strategy & 5-phase launch roadmap" },
      { label: "Tools", value: "Market Research, STP, Pricing & Channel Strategy" },
    ],
    intro: [
      "KRAVE is a protein snacking startup idea we built at Masters’ Union, focused on marketing and go-to-market strategy.",
      "The strategy deck below walks through our need gap analysis, consumer research, market scanning, STP, positioning map, 4Ps, and launch roadmap.",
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
        alt: "Slide 2: Need Gap Analysis showing protein consumption gap data and primary market survey findings",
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
