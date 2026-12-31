import type { Project, ProjectSlug } from "../projects";
import * as base from "../projects";
export * from "../projects";

export const practice: typeof base.practice = {
  "dropshipping-challenge": "started a business, then helped a team change course and grow it",
  "speakcoach-live": "took a product from idea to launch",
  "consumer-gossip-radar": "automated a 3x/week research workflow from scratch",
  "krave-gtm": "worked with a team on research, pricing and a launch plan",
  "consumer-gossip": "built a repeatable brand-analysis content channel",
};
export const projectsIntro = "Things I started myself, or built with a team.";

const get = (slug: ProjectSlug) => base.projects.find((p) => p.slug === slug)!;

/** The projects that show building and running things come first. The stories are shared, apart from what is changed here. */
export const projects: Project[] = [
  get("dropshipping-challenge"),
  get("speakcoach-live"),
  get("consumer-gossip-radar"),
  {
    ...get("krave-gtm"),
    ground: "cream",
    summary: "A launch plan for our protein snack startup idea at Masters’ Union: customer research, positioning, pricing and a five-phase roadmap.",
    intro: [
      "KRAVE is a protein snack startup idea we built as a team at Masters’ Union.",
      "The strategy deck below goes from customer research and market sizing to positioning, pricing and a five-phase launch plan.",
    ],
  },
  get("consumer-gossip"),
];

export const getProject: typeof base.getProject = (slug) => projects.find((p) => p.slug === slug);
