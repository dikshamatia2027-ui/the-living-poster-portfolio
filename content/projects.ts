import type { Beat } from "./story";
import { social } from "./site";

export type ProjectSlug =
  | "consumer-gossip"
  | "speakcoach-live"
  | "dropshipping-challenge"
  | "anti-tarnish-jewelry";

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
  /** How it turned out: one big line, then an optional link. */
  ending: { line: string; body?: string; link?: { href: string; label: string } };
  link?: { href: string; label: string };
};

const stall = "/images/dropshipping";

export const projects: Project[] = [
  {
    slug: "consumer-gossip",
    title: "Consumer Gossip",
    summary: "My Instagram project about brands, marketing and why people buy what they buy.",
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
    ],
    ending: {
      line: "There’s more gossip where that came from.",
      link: { href: social.consumerGossip.href, label: "Follow Consumer Gossip" },
    },
  },
  {
    slug: "speakcoach-live",
    title: "SpeakCoach.live",
    summary: "An AI-powered app for practising public speaking before it counts.",
    ground: "cherry",
    hook: "Say it badly *here* first",
    intro: [
      "You can rehearse a speech in your head all week. At some point you have to open your mouth.",
      "SpeakCoach.live is for practising that part. It’s an AI-powered public speaking app, and I conceptualised and launched it.",
    ],
    link: { href: "https://speakcoach.live/", label: "Open SpeakCoach.live" },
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
        body: ["So we changed the product. The store moved to anti-tarnish jewelry, and we worked through where to source it, what to charge and how to sell it online."],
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
        label: "the ad campaign",
        body: ["One sheet of pink paper, one marker, three words. It said “Excuse me brother.”"],
        shots: [
          {
            src: `${stall}/sign.webp`, width: 1152, height: 1536, note: "media spend: one sheet of paper",
            alt: "Diksha and a teammate holding cat tote bags and a handmade sign that says Excuse me brother",
          },
        ],
      },
    ],
    ending: {
      line: "About ₹1.08 lakh in revenue, as a team.",
      body: "The challenge ended there. I kept selling the jewelry.",
      link: { href: "/projects/anti-tarnish-jewelry", label: "What happened next" },
    },
  },
  {
    slug: "anti-tarnish-jewelry",
    title: "Anti-tarnish jewelry",
    summary: "The side business I carried on by myself after the team challenge ended.",
    ground: "pink",
    hook: "The challenge ended. I *didn’t*",
    intro: [
      "This starts where the dropshipping challenge stops. Our team had tried other products, then moved to anti-tarnish jewelry.",
      "When it was over, I carried on selling it by myself.",
    ],
    beats: [
      {
        label: "same product, smaller team",
        body: ["It’s an independent side business now, and I run it myself. The challenge was the team’s. This one is mine."],
        shots: [
          {
            src: `${stall}/team-closeup.webp`, width: 1280, height: 960, wide: true, note: "before: all of us",
            alt: "Diksha and the team behind their stall at night, holding up a tote bag with a white cat on it",
          },
        ],
      },
    ],
    ending: {
      line: "A team project became my own business.",
      link: { href: "/projects/dropshipping-challenge", label: "Read how it started" },
    },
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
