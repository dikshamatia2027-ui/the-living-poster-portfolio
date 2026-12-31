import type { Media } from "@/content/media";

/** `note` is the handwritten line under a picture. `wide` gives it most of the row. */
export type Shot = Media & { note?: string; wide?: boolean };

/** One step of a story: a small label, a few sentences, and whatever shows it happened. */
export type Beat = {
  label: string;
  body: string[];
  shots?: Shot[];
  /** A reel, shown by its cover. Covers are the slots of the same name in content/media.ts. */
  reel?: { key: "fredAgainReel" | "dysonReel"; title: string; href: string };
};
