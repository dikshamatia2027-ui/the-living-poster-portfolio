import { projects } from "./projects";
import { tender } from "./work";

/**
 * Every page has a hoop lying in its footer. Scroll past the end and it lifts up and opens on to another page.
 * There is one rule. On the main pages it goes to the next one in order (Home, Work, Projects, About, Résumé, Before you ask,
 * Contact), then round to Home again. Scrolling up at the very top goes back the same way.
 * On a story it goes back up to the page that story belongs to.
 */
export type Stop = {
  next: string;
  /** Name of that page, written under the hoop. */
  label: string;
  back?: boolean;
  /** Background at the top of that page, seen through the hoop. */
  beyond: string;
  /** Where the hoop lies along the footer, 0 to 1, and its tilt in degrees. */
  x: number;
  tilt: number;
};

const cream = "var(--cream)";
const spots = [
  { x: 0.2, tilt: 5 },
  { x: 0.85, tilt: -7 },
  { x: 0.45, tilt: 4 },
  { x: 0.7, tilt: -4 },
];

export const journey: Record<string, Stop> = {
  "/": { next: "/work", label: "Work", beyond: cream, x: 0.8, tilt: -6 },
  "/work": { next: "/projects", label: "Projects", beyond: cream, x: 0.15, tilt: 5 },
  "/projects": { next: "/about", label: "About", beyond: "var(--pink)", x: 0.55, tilt: -3 },
  "/about": { next: "/resume", label: "Résumé", beyond: cream, x: 0.95, tilt: 7 },
  "/resume": { next: "/before-you-ask", label: "Before you ask", beyond: "var(--cobalt)", x: 0.3, tilt: -5 },
  "/before-you-ask": { next: "/contact", label: "Contact", beyond: "var(--cherry)", x: 0.2, tilt: 5 },
  "/contact": { next: "/", label: "Home", beyond: cream, x: 0.65, tilt: 4 },
  [tender.href]: { next: "/work", label: "Work", back: true, beyond: cream, x: 0.75, tilt: -6 },
  ...Object.fromEntries(
    projects.map((p, i) => [
      `/projects/${p.slug}`,
      { next: "/projects", label: "Projects", back: true, beyond: cream, ...spots[i] },
    ]),
  ),
};

/** The main page whose hoop leads here, for scrolling back up. Home has none, so scrolling up there does nothing. */
export const previous = (at: string) =>
  at === "/" ? undefined : Object.keys(journey).find((from) => journey[from].next === at && !journey[from].back);
