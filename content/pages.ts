/**
 * Wording that belongs to a page rather than to a job or a project: search titles and descriptions, the first screen of Home,
 * and the lines that say what she is looking for. The Founder's Office site can replace it in content/founders/pages.ts.
 */

/** What Google and link previews show. */
export const meta = {
  /** Follows her name in the browser tab on Home. */
  title: "brand and marketing",
  shareImage: "/share/poster.png",
  shareImageAlt: "Diksha Matia hula hooping with a striped red hoop, beside the name Diksha Matia in red cut-out letters.",
  work: "Diksha Matia is moving from sales to marketing. See the ₹4.5 crore+ in annual revenue, the campaigns and the customers behind it.",
  projects:
    "How Diksha Matia practises marketing: Consumer Gossip, SpeakCoach.live, a dropshipping jewelry business and the KRAVE go-to-market strategy.",
  about:
    "From science to sales, and now to marketing. A bookshelf of Diksha Matia’s writing, choreography, hula hooping and foster animals.",
  contact: "How to reach Diksha Matia about brand and marketing roles.",
};

/** The first screen of Home. The marketing sentences and caption are exact, including the lowercase. */
export const hero = {
  lines: ["i went from studying toxins to studying audiences.", "turns out both react to the right formula."],
  caption: "me, a former lab coat",
  /** The sticker reads "Open to ... roles". */
  openTo: "brand & marketing",
  /** Followed by a link to the tender story. */
  startWith: "Now pivoting from sales to marketing. Start with the",
};

/** Comes before "I’m looking for", which is followed by `seeking` in content/site.ts. */
export const contactIntro = "I’m moving from sales to marketing, and I’m bringing what customers taught me.";

/** What each project was practice for. The words after it are `practice` in content/projects.ts. */
export const practiceLabel = "Marketing practice:";

/** The lesson at the end of the tender story. */
export const tenderLesson =
  "It was a sale. What won it was knowing the audience and giving them proof, and that’s what I’m taking into marketing.";
