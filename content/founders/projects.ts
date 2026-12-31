import type { Project, ProjectSlug } from "../projects";
import * as base from "../projects";
export * from "../projects";

export const practice: typeof base.practice = {
  "dropshipping-challenge": "started a business, then helped a team change course and grow it",
  "speakcoach-live": "took a product from idea to launch",
  "krave-gtm": "worked with a team on research, pricing and a launch plan",
  "consumer-gossip": "started a content project and automated its research",
};
export const projectsIntro = "Things I started myself, or built with a team.";

const get = (slug: ProjectSlug) => base.projects.find((p) => p.slug === slug)!;
const gossip = get("consumer-gossip");
const [show, hair, radar] = gossip.beats;

/** The projects that show building and running things come first. The stories are shared, apart from what is changed here. */
export const projects: Project[] = [
  get("dropshipping-challenge"),
  get("speakcoach-live"),
  {
    ...get("krave-gtm"),
    ground: "cream",
    summary: "A launch plan for our protein snack startup idea at Masters’ Union: the customer research, the pricing and a five-phase roadmap.",
    intro: [
      "KRAVE is a protein snack startup idea we built as a team at Masters’ Union.",
      "The full 10-slide deck is below. It goes from a survey of 51 people to the market, the pricing and a five-phase launch plan.",
    ],
  },
  {
    ...gossip,
    summary: "My Instagram project about why people buy what they buy, with an AI workflow I built to do the research three times a week.",
    intro: [
      "Consumer Gossip is my Instagram project about brands and why people buy what they buy.",
      "I make the reels. I didn’t want to start from a blank page every week, so I built something to do the research.",
    ],
    beats: [radar, show, hair],
  },
];

export const getProject: typeof base.getProject = (slug) => projects.find((p) => p.slug === slug);
