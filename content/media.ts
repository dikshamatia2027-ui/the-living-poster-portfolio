/**
 * Every swappable image on the site.
 *
 * Leave a slot as `null` to show the illustration drawn for it. To use a real photo,
 * drop the file in /public/images and fill the slot in:
 *
 *   tenderSite: { src: "/images/tender-site.jpg", width: 2400, height: 1600, alt: "..." },
 */
import hoopPath from "./hero-loop.json";

export type Media = { src: string; width: number; height: number; alt: string; caption?: string };
type Slot = Media | null;

/** Hoop position in the 600 x 900 hero box: x, y, half width, half height, tilt. A negative half height means its top edge is nearest. */
export type HoopPose = number[];
export type Loop = { src: string; fps: number; still: Media; hoop: HoopPose[] };

/**
 * The looping cut-out in the hero. `src` has the picture in its top half and a black and white
 * transparency mask in its bottom half. `hoop` has one position per video frame, traced from the
 * real hoop. Set this to null to go back to `heroPortrait`.
 */
export const heroLoop: Loop | null = {
  src: "/video/diksha-hoop-hd.mp4",
  fps: 24,
  still: {
    src: "/images/diksha-hoop-still-hd.webp",
    width: 1152,
    height: 1152,
    alt: "Diksha Matia hula hooping, smiling, in a navy polo shirt and wide beige trousers",
  },
  hoop: hoopPath,
};

/** Where the hoop sits on the portrait, in a 600 x 900 box. Adjust it if the photo changes. */
export const portraitHoop = { x: 298, y: 662, rx: 306, ry: 66, rot: -7 };

export const media = {
  /**
   * Cut-out portrait (transparent PNG or WebP, about 600 x 900, cropped at the thigh).
   * It replaces the lab-coat figure, and the hoop still passes behind and in front of it.
   */
  heroPortrait: {
    src: "/images/diksha-hero.webp",
    width: 1200,
    height: 1800,
    alt: "Diksha Matia smiling, in a black blazer and pink top, with an illustrated hula hoop around the waist",
  } as Slot,

  tenderSite: {
    src: "/images/tender-site.webp",
    width: 1152,
    height: 864,
    alt: "The High Performance Sports Science Center floor at Tamil Nadu Physical Education and Sports University, with a lifting platform and strength equipment installed",
  } as Slot,

  fredAgainReel: {
    src: "/images/reels/fred-again.webp",
    width: 360,
    height: 640,
    alt: "Reel cover: a concert crowd above Diksha talking to the camera, titled Fred Again x Marketing",
  } as Slot,
  dysonReel: {
    src: "/images/reels/dyson.webp",
    width: 360,
    height: 640,
    alt: "Reel cover: Diksha talking to the camera above a picture of the Dyson Airwrap and its attachments",
  } as Slot,
  speakCoach: null as Slot,
  dropshipping: {
    src: "/images/dropshipping/team.webp",
    width: 2000,
    height: 1333,
    alt: "The team in matching black T-shirts behind a night-market stall with trays of jewelry",
  } as Slot,
  jewelry: null as Slot,
  kraveCover: {
    src: "/images/krave/slide-01.webp",
    width: 2000,
    height: 1125,
    alt: "KRAVE GTM Strategy cover slide showing Protein Chips, Protein Brownie and Protein Bar packs",
  } as Slot,

  terpsichoreanEvent: null as Slot,
  fosterCat: null as Slot,
  fosterDog: null as Slot,
};
