import { social } from "@/content/site";

export const intro = [
  "I trained as a zoologist, with a minor in toxicology, and my first job was in a lab at Dabur Research Foundation. Then I went into sales at Grand Slam Fitness, where the thing under observation was people.",
  "Closing a deal was good. Working out why someone said yes was better. So I’m pivoting to marketing, where that question is the whole job, and studying technology and business management at Masters’ Union.",
];

export type Story = {
  id: string;
  title: string;
  body: string[];
  link?: { href: string; label: string };
};

/** The stories behind each item on the shelf. Layout lives in components/Bookshelf.tsx. */
export const stories = {
  kitten: {
    id: "kitten",
    title: "I Wanted to Eat a Kitten. Science Says That’s Normal",
    body: [
      "I saw a kitten and wanted to eat it. The urge has a name, cuteness aggression, and this piece looks at why the brain does it.",
      "Published on Medium, February 2026.",
    ],
    link: {
      href: "https://medium.com/@diksha39matia/i-wanted-to-eat-a-kitten-science-says-thats-normal-4fbfff68800b",
      label: "Read it on Medium",
    },
  },
  doomscrolling: {
    id: "doomscrolling",
    title: "Doomscrolling Trap of Dating Apps",
    body: [
      "Why an hour of swiping can leave you overstimulated and empty at once. I wrote about how the apps are built, and the older wiring they work on.",
      "Published on Medium, March 2026.",
    ],
    link: {
      href: "https://medium.com/@diksha39matia/doomscrolling-trap-of-dating-apps-19268dae71f4",
      label: "Read it on Medium",
    },
  },
  terpsichorean: {
    id: "terpsichorean",
    title: "Terpsichorean",
    body: [
      "I was a Core Member of Hansraj College’s choreography society. We put on an annual festival, and I led end-to-end planning across design, logistics and performers.",
      "I also asked companies for money. That came to ₹35K in sponsorships, years before selling was my job.",
    ],
  },
  toxicology: {
    id: "toxicology",
    title: "The lab years",
    body: [
      "My master’s was in zoology, with a minor in toxicology. I presented research at two national conferences and came first at one and second at the other.",
      "After that I was deputy head of a test item unit at Dabur Research Foundation. Then I left the lab for sales and marketing.",
    ],
  },
  hoop: {
    id: "hoop",
    title: "The hula hoop",
    body: [
      "I learned hula hooping from YouTube. During COVID I taught it online, so people learned it from a screen the same way I did.",
    ],
  },
  foster: {
    id: "foster",
    title: "The foster animals",
    body: ["I foster animals. There has been a cat and there has been a dog, and both deserve a spot on this page."],
  },
} satisfies Record<string, Story>;

export const mediumProfile = social.medium.href;
