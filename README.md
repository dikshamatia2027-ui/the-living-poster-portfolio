# Diksha Matia, portfolio

Next.js App Router, React and TypeScript. Every page is prerendered. One codebase makes two
sites, marketing and Founder's Office, and the environment variable `PORTFOLIO` picks which.

## Working on this together

Diksha and Saprabh both edit this site, each with their own AI tool. Antigravity reads `AGENTS.md` by itself, and
Claude Code reads it through `CLAUDE.md`. To be safe, start each session with:

> Read AGENTS.md, pull the latest code, and tell me what changed since I last worked on this.

When a change is finished and you want to share it:

> Update CHANGES.md, then commit and push this.

- [CHANGES.md](CHANGES.md): what changed, newest first
- [docs/DECISIONS.md](docs/DECISIONS.md): what was decided and why, safe facts, and questions waiting for Diksha
- [docs/PROJECT.md](docs/PROJECT.md): how it is built, and how to make common edits

**First time on a new computer:** install [Node.js](https://nodejs.org) (version 22 or newer) and Git, then:

```bash
git clone https://github.com/dikshamatia2027-ui/the-living-poster-portfolio.git
cd the-living-poster-portfolio
npm install
npm run dev
```

## Run it

```bash
npm install
npm run dev              # marketing, http://localhost:3000
npm run dev:founders     # Founder's Office, http://localhost:3001
npm run lint
npx tsc --noEmit
npm run build
npm run build:founders
```

## Deploy on Vercel

Import this repository **twice**, as two projects, both from `main`. Accept the Next.js defaults, and add one environment variable to each:

| Vercel project | `PORTFOLIO` | Live |
| --- | --- | --- |
| Marketing site | `marketing` (also the default if it is not set) | https://dikshamatia.vercel.app |
| Founder's Office site | `founders` | https://dikshamatia-office.vercel.app |

Both are in Diksha's Vercel account, on the free plan. Keep the GitHub repository public: when it is private, that plan shows "Deployment
Blocked" for any commit that is not Diksha's.

Every push to `main` then updates both. After changing the variable, redeploy. Any other value stops the build.

Canonical and sharing URLs use each project's own production domain. Leave `url` in `content/site.ts` as `null`: a value there
would apply to both sites, unless `content/founders/site.ts` sets its own.

## Edit the content

| What | Where |
| --- | --- |
| Email, phone, LinkedIn, social links, résumé PDF path | `content/site.ts` |
| Jobs, the tender case study, education, skills | `content/work.ts` |
| Project stories and reels | `content/projects.ts` |
| About text and bookshelf stories | `content/about.ts` |
| Photos | `content/media.ts` |
| Home's first screen, page titles and descriptions, the lines about her goal | `content/pages.ts` |
| Anything only the Founder's Office site should say | `content/founders/` |
| "Before you ask" questions (on About, below "Off the clock") | `content/questions.ts` |
| "What I've done" on Home | `content/highlights.ts` |
| Timeline, flip cards and the other Home sections | `content/home-sections.ts` |
| The receipt on Work | `content/receipt.ts` |

**Contact details.** `email`, `phone` and `linkedin` start as `null`, so they are not shown. Fill one in and it appears
on Contact. They also appear in Home's Contact section, and email and LinkedIn in the footer.

**Résumé PDF.** Put the approved public PDF in `public/`, then set `resumePdf` in `content/site.ts`, for example
`"/diksha-matia-resume.pdf"`. The Résumé links in the menu, on Home and on Contact then open it.

**Photos.** Put files in `public/images/` and fill in the matching slot in `content/media.ts` with `src`, `width`,
`height` and `alt`. An empty slot shows its illustration or nothing at all.

| Slot | Appears on | When empty |
| --- | --- | --- |
| `heroPortrait` | Home, only if `heroLoop` is `null`. Transparent cut-out, about 600 x 900 | Lab coat illustration. Move the hoop with `portraitHoop` |
| `tenderSite` | Tender case study | Equipment illustration |
| `fredAgainReel`, `dysonReel` | Consumer Gossip. The reel covers, portrait 9:16 | Illustrated covers |
| `speakCoach`, `dropshipping` | Projects and each project page | Illustrations |
| `terpsichoreanEvent` | About, below the bookshelf | Nothing |
| `fosterCat` | About, beside the bookshelf | Nothing (an illustrated cat sits on the shelf) |
| `fosterDog` | About, lower section | Dog illustration |

**Hero loop.** `heroLoop` in `content/media.ts` is the 2.4 second hula hoop clip. `public/video/diksha-hoop-hd.mp4` has the
picture in its top half and a transparency mask in its bottom half, which keeps it small and works without special video
formats. `content/hero-loop.json` holds the hoop's position for each frame, so a new clip needs a new file there too.
Visitors who prefer reduced motion get the still picture. Set `heroLoop` to `null` to bring back the portrait photo.

**Project stories.** Each project in `content/projects.ts` has a `hook` (the part between asterisks is set in handwriting), an
`intro`, a list of `beats` (a small label, a few sentences, and pictures with handwritten notes) and an `ending`.

**Work stories.** `workStory` in `content/work.ts` is the Work page in the order it happened, and `tender` holds the tender
story. They use the same `hook` and `beats` format. The rest of the file holds the plain facts.

The sharing image is `public/share/poster.png`, set in `content/pages.ts`. It shows the hero sentences, so a site with a different hero needs its own.

## How it is built

- `components/art/` holds the original illustrations as SVG components. `lib/wobble.ts` draws the uneven stripes and checks.
- `components/home/PosterStage.tsx` is the hoop scene. It starts as two plain sections and becomes a pinned scene only if
  the content fits the window and the visitor has not asked for reduced motion.
- The nav bar is clear and floats over the page, so every page adds `--header` of space above its first line. The links are bare
  text. `components/useBarTone.ts` turns each one ink or cream to suit what is behind it, even through an opening hoop.
  `components/useBarHide.ts` slides the bar away on the way down a page and brings it back on the way up.
- `components/pages/` holds the page bodies.
- `components/Bookshelf.tsx` uses native popovers, so stories open without JavaScript.
- Page changes use React's `ViewTransition`. The styles are in `app/globals.css` under `sheet-out`.
