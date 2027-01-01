# How the site is built

Next.js 16 (App Router), React 19, TypeScript, CSS Modules and the `motion` library. No Tailwind, no database, and one environment
variable, `PORTFOLIO`. Every page is built ahead of time. To run it, see `README.md`.

## Pages

| Address | Page body | Words |
| --- | --- | --- |
| `/` | `components/pages/Home.tsx` | `hero` in `content/pages.ts`, `content/highlights.ts` ("What I've done") and `content/home-sections.ts` |
| `/work` | `components/pages/Work.tsx` | `workStory` in `content/work.ts` |
| `/work/university-sports-science-centre` | `app/work/university-sports-science-centre/page.tsx` | `tender` in `content/work.ts` |
| `/projects` | `components/pages/Projects.tsx` | `content/projects.ts` |
| `/projects/...` (five) | `components/pages/Project.tsx` | `content/projects.ts` |
| `/about` | `components/pages/About.tsx` | `content/about.ts`, plus `content/questions.ts` ("Before you ask") |
| `/contact` | `components/pages/Contact.tsx` | `content/site.ts` |

Files in `app/` wrap the body in `PageShell`. Their descriptions are in `content/pages.ts`. The bodies live in `components/pages/`. Some take an
`opening` option, meaning "only the first screen", left from when hoops at the end of pages showed the next one. Nothing uses it now.

## The two sites

`next.config.ts` reads `PORTFOLIO`. For `founders`, each file in `content/founders/` replaces the file of the same name in `content/`, by
changing what `@/content/...` points to. So always import content as `@/content/...`, never `./...`, except when a founders file starts from its
shared one. The unused wording never reaches the browser. `scripts/founders.mjs` sets `PORTFOLIO` for the `:founders` commands, and that site
builds into `.next-founders`, so both can run at once.

## Common edits

**Change some words.** Find the page above and edit its content file. The same fact can appear on Work, Résumé and Home, so search
for it first.

**Change a hook or a step in a story.** In `content/projects.ts` or `content/work.ts`. Text between asterisks, as in
`"Say it badly *here* first"`, is shown in handwriting. Each step (`beat`) has a `label`, a `body`, and optional `shots` (photos).
A photo with `wide: true` gets most of the row. `note` is the handwritten line under it.

**Add or replace a photo.**
1. Save it as WebP in `public/images/...`, about 2000 px on the long side.
2. Add it to the right `shots` list, or fill its slot in `content/media.ts`.
3. Give the real `width` and `height`, and an `alt` that describes what can be seen.

**Add a project.** Add it to `projects` in `content/projects.ts` and its slug to `ProjectSlug`. Add its picture to
`components/projects/art.tsx`, its place on the index to `components/projects/projects.module.css`, and a position to `spots` in
`content/journey.ts`. Then check `slice(0, 3)` and `count` in `components/pages/Projects.tsx`.

**Publish contact details or the résumé PDF, once Diksha approves.** Fill them in in `content/site.ts`. They appear by themselves.

**Change the menu order.** Edit `nav` in `content/site.ts` and `journey` in `content/journey.ts` together.

## Look and feel

Colours and sizes are at the top of `app/globals.css`: `--cream`, `--paper`, `--ink`, `--cherry`, `--cherry-deep`, `--pink`,
`--pink-pale`, `--green`, `--cobalt`. Use these, not new colours.

| Font | Used for |
| --- | --- |
| Londrina Solid | Headlines (`display`). It has no rupee sign, so use the `Rupee` component for large amounts |
| Anek Latin | Reading text |
| Space Grotesk (bold) | Accent labels and photo captions (`hand`) |

Shared pieces: `Cut` (hand-cut lettering), `Hook`, `StoryBeat` and `Ending` (in `components/Story.tsx`), `Picture` (photo, or
illustration if there is none), `StripeField` and `CheckField` (backgrounds), `Ripples` (the rings behind Diksha on Home), and the `btn`, `btn paper` and `btn ink` buttons.

## The moving parts

These depend on each other, so test scrolling after touching any of them.

| File | What it does |
| --- | --- |
| `components/home/PosterStage.tsx` | The scene on Home, where the poster goes through the hoop |
| `components/home/Sections.tsx` | The posters under "What I've done", one for each menu item. Their words are in `content/home-sections.ts` |
| `components/home/ProjectCards.tsx` | The Rehearsal Mirror & Barre on Home: five tall studio mirror panels behind a wooden barre rail. Words, pictures and the timeline are in `content/home-sections.ts` |
| `components/home/HoopTricks.tsx` | The hoop's trick in each poster: `SpinHoop`, `HopHoop`, `SeesawHoop` and `DikshaHoop`. With reduced motion or no JavaScript they are still pictures |
| `components/home/posterLetters.ts` | The 3D name on Home (three.js). `PosterStage` loads it after the page, and the flat name stays if it cannot run. It measures the flat name, so change size and position in the CSS |
| `content/poster-letters.json` | Outlines of the letters in "DIKSHA MATIA", taken from Londrina Solid Black. A letter that is not in this file will not show in 3D |
| `components/home/HeroLoop.tsx` | The looping cut-out video, and the hoop that follows it |
| `components/Receipt.tsx` | The receipt on Work. Its words are in `content/receipt.ts` |
| `components/art/TripMap.tsx` | The six-city map in the tender story |
| `components/CurtainCall.tsx` | The closing line and the animals with the social links, in Home's footer |
| `components/HoopDoor.tsx`, `content/journey.ts` | Not used now. They were the hoops at the end of every page |
| `components/PageShell.tsx` | Wraps each page and adds its footer |
| `components/useBarTone.ts` | Turns each nav link dark or cream |
| `components/useBarHide.ts` | Hides and shows the nav bar |
| `components/CursorRing.tsx` | The hoop cursor |
| `components/ContactDrawer.tsx`, `components/CopyEmailButton.tsx` | Slide-over "Let's talk" contact drawer opened from the Contact nav link on any page, plus one-click Copy email |

Easy things to break:

- The nav bar floats over the page. Every page needs `--header` of extra space above its first line.
- `data-clip` marks the layers shown through a hoop. The nav bar code relies on it.
- The cursor is a popover, so it can sit above the book stories. Code that looks for open popovers must leave out `.cursor`.

## Photos and video

- `Dropshipping/` and `Grand Slam Fitness/` are the original photos. The site uses the smaller copies in `public/images/`.
- `public/images/reels/` holds the two reel covers from Instagram. `public/images/speakcoach/` holds screenshots of the live site.
- `public/video/diksha-hoop-hd.mp4` has the picture in its top half and the cut-out mask in its bottom half. The position of the
  real hoop in each frame is in `content/hero-loop.json`. A new video needs both made again. The tools used to make them are not in
  this repository.

## What to test after a bigger change

1. `npx tsc --noEmit`, `npm run lint`, `npm run build`.
2. Scroll slowly down Home, through the hoop and every section, to the footer.
3. Flip each project card on Home, and follow its link.
4. The browser's Back button, the Tab key, and the End key (it should stop at the end of the page, not jump to the next one).
5. Phone width, and reduced motion turned on.
