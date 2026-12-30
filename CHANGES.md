# Changes

The shared record of what changed on this site. Both Diksha and Saprabh, and the AI tools they use, read this before starting and
add to it after every change. Newest first.

## How to add an entry

Put the new entry directly under the line "Entries start here". Keep it short and in plain words. Do not edit or delete older
entries. If something was undone, add a new entry that says so.

```md
### 2026-12-31, Diksha (Antigravity): short title

- **What:** what is different on the site now.
- **Why:** the reason, or what was asked for.
- **Files:** the main files touched.
- **Checked:** what was tested, and what was not.
- **For the other person:** anything to look at, decide or be careful with. Leave this line out if there is nothing.
```

## Entries start here

### 2026-12-20, Saprabh (Claude Code): the name in 3D (branch `threeJs` only)

- **What:** "DIKSHA MATIA" on Home is now made of thick 3D cut-out letters with cobalt sides and real shadows, drawn with three.js.
  The letters sway a little, lean away from the mouse and flip when clicked. The rest of the poster, the video and the scroll into
  "Before you ask" are the same as on `main`.
- **Why:** Saprabh wanted to experiment with three.js. A version that flew through a pink tunnel was tried and rejected.
- **Files:** `components/home/posterLetters.ts` (new), `content/poster-letters.json` (new, the letter shapes),
  `components/home/PosterStage.tsx`, `components/home/home.module.css`, `package.json`, `package-lock.json`, the docs.
- **Checked:** types, lint and build. Desktop and phone sizes, resizing, moving between pages, and the hoops into and out of Home.
  The flat name still shows with reduced motion, without WebGL and without JavaScript. Not tried on a real iPhone or in Safari.
- **For the other person:** Run `npm install` on this branch. Please look before we decide whether to merge it into `main`.

### 2026-12-19, Diksha (Antigravity): rewrite "Before you ask" for a more serious brand & marketing tone

- **What:** Replaced all six Q&As in `content/questions.ts`. Removed the kittens weakness joke and the research conference mention, and added direct recruiter questions covering what drives Diksha's marketing work and her consumer/D2C projects. Added a rule to `docs/DECISIONS.md` never to use em dashes in site copy.
- **Why:** Reviewers told Diksha the old "Before you ask" section (especially "What's your weakness? Kittens.") made the portfolio look less serious. Diksha also asked not to use em dashes in any copy.
- **Files:** `content/questions.ts`, `docs/DECISIONS.md`, `CHANGES.md`.
- **Checked:** types, lint and build.
- **For the other person:** Saprabh, note the new voice rule in `docs/DECISIONS.md`: no em dashes in site copy, and keep recruiter-facing sections serious and credible.

### 2026-12-19, Saprabh (Claude Code): new landing page background

- **What:** The pink striped panel behind Diksha on Home is gone. In its place, rings of cut paper spread slowly out from the hoop,
  centred on her waist (they stay still for people who turn motion off). "DIKSHA MATIA" now has a cobalt second ink, slightly out
  of register, like a two-colour print. The poster has crop marks in the corners and a printer's colour bar. A round cobalt sticker
  says "Open to brand & marketing roles". The video, the hoop and the hero sentences are unchanged.
  When you scroll, the sticker peels off and falls away before the hoop opens, so the hoop never cuts through it. The rings
  travel with the hoop to the middle of the screen and spread as it opens, so the two move as one.
- **Why:** Saprabh found the landing page background plain and wanted it to look more creative.
- **Files:** `components/art/Ripples.tsx` (new), `components/home/home.module.css`, `components/home/PosterStage.tsx`,
  `components/pages/Home.tsx`, `docs/DECISIONS.md`, `docs/PROJECT.md`.
- **Checked:** types, lint and build. Home at 1211, 768, 375 and 320 px wide with no sideways scrolling, the scroll into "Before
  you ask", and the Contact hoop opening on to Home. Not tried on a real iPhone.
- **For the other person:** Diksha, see if you like the sticker's wording. It only restates what "Before you ask" says.

### 2026-12-19, Saprabh (Claude Code): jewelry story order, résumé button, contact rule

- **What:** The Jewelry and Dropshipping pages now say the jewelry business was Diksha's first, and the team used it to scale up after
  RC cars and toys didn't work. The résumé button says "Open my résumé", because it opens Google Drive. `AGENTS.md` now says the
  contact details are approved, instead of telling tools never to publish them.
- **Why:** To match Diksha's answers in `docs/DECISIONS.md`.
- **Files:** `content/projects.ts`, `components/pages/Resume.tsx`, `components/pages/Contact.tsx`, `AGENTS.md`, `docs/DECISIONS.md`.
- **Checked:** types, lint and build. The Jewelry, Dropshipping, Résumé and Contact pages at desktop and phone widths.
- **For the other person:** Diksha, please read the new Jewelry page. The new hook is "It was mine *first*". Still waiting for you:
  what the dropshipping ads were (the "one sheet of paper" line is still there), the store name and Instagram page, and a new
  line for "Then I took the presentations into the room".

### 2026-12-17, Diksha (Antigravity): add LinkedIn profile link

- **What:** Added Diksha's LinkedIn URL to `content/site.ts` so it appears on the Contact and Résumé pages (opening in a new tab).
- **Why:** Diksha shared her LinkedIn profile to finish publishing her approved contact details.
- **Files:** `content/site.ts`, `components/pages/Resume.tsx`, `docs/DECISIONS.md`, `CHANGES.md`.
- **Checked:** types, lint and build.
- **For the other person:** Contact details, résumé link and the Tamil Nadu facility photo are now all in place. Copy updates for Dropshipping, Jewelry and Work, plus a real iPhone test, are still pending.

### 2026-12-17, Diksha (Antigravity): add phone, résumé link and Tamil Nadu facility photo

- **What:** Published Diksha's phone number and Google Drive résumé link in `content/site.ts` (opening external links in a new tab on Résumé and Contact). Enhanced `PXL_20250909_100457512.jpg` from `Grand Slam Fitness/Tamil Nadu Project ` to remove window glare and sharpen clarity, saved it as `public/images/tender-site.webp`, and replaced the illustration in the Tamil Nadu university tender story.
- **Why:** Diksha approved publishing her phone and résumé link and wanted a real (clarity-enhanced) Tamil Nadu project photo in the tender story.
- **Files:** `content/site.ts`, `components/pages/Resume.tsx`, `components/pages/Contact.tsx`, `content/media.ts`, `public/images/tender-site.webp`, `docs/DECISIONS.md`, `CHANGES.md`.
- **Checked:** types, lint and build.
- **For the other person:** LinkedIn URL is still pending, along with the Dropshipping/Jewelry/Work copy updates and a real iPhone check.

### 2026-12-17, Diksha (Antigravity): publish email address

- **What:** Added Diksha's approved Masters' Union email address to `content/site.ts`, so it now appears on the Contact and Résumé pages.
- **Why:** Diksha confirmed she wants `diksha.matia2027@mastersunion.org` visible on the site.
- **Files:** `content/site.ts`, `docs/DECISIONS.md`, `CHANGES.md`.
- **Checked:** types, lint and build.
- **For the other person:** Phone number, LinkedIn URL and résumé PDF link are still waiting to be added once Diksha shares/confirms them.

### 2026-12-16, Diksha (Antigravity): recorded answers to "Waiting for Diksha"

- **What:** Recorded Diksha's answers to all six items in "Waiting for Diksha" and corrected the jewelry business backstory (started before her MBA, then used when the dropshipping team pivoted). No contact details or site pages were changed yet.
- **Why:** To capture Diksha's decisions for both Diksha and Saprabh before making any edits to the site.
- **Files:** `docs/DECISIONS.md`, `CHANGES.md`.
- **Checked:** types, lint and build (documentation-only update; no site pages changed).
- **For the other person:** Saprabh, see the updated "Waiting for Diksha" section and jewelry backstory in `docs/DECISIONS.md`. Diksha also added Tamil Nadu project photos to `Grand Slam Fitness/`.

### 2026-12-15, Saprabh (Claude Code): guides and this change log

- **What:** Added `AGENTS.md` rules, `CLAUDE.md`, `docs/PROJECT.md`, `docs/DECISIONS.md` and this file. Removed an unused
  photo slot, `tenderEquipment`.
- **Why:** So Diksha and Saprabh can both work on the site, with different AI tools, without losing context.
- **Files:** the ones above, `README.md`, `content/media.ts`.
- **Checked:** types, lint and build.
- **For the other person:** Diksha, please go through "Waiting for Diksha" in `docs/DECISIONS.md`.

### 2026-12-15, Saprabh (Claude Code): hoop cursor only

- **What:** The normal cursor is hidden. The hoop cursor has a dot at the exact click point and stays above the book stories.
- **Why:** Saprabh wanted only the custom cursor.
- **Files:** `components/CursorRing.tsx`, `app/globals.css`, `components/HoopDoor.tsx`.
- **Checked:** Home, About, Contact and page changes. Reduced motion keeps the normal cursor.

### 2026-12-15, Saprabh (Claude Code): clear nav bar that hides

- **What:** The nav bar is transparent, with bare text links that turn dark or cream to suit the background. It hides on the way
  down a page and returns on the way up.
- **Why:** So the hoop animations run behind it, without the links sitting on top of the text. Paper scraps behind the links were
  tried first and removed.
- **Files:** `components/Header.tsx`, `components/useBarTone.ts`, `components/useBarHide.ts`, `app/globals.css`, and the top spacing of every page.
- **Checked:** every page at desktop and phone widths. Not on a real iPhone.

### 2026-12-15, Saprabh (Claude Code): Work as a story, clearer project flow

- **What:** Work is told in the order it happened, and the tender has its own story. Hoops inside a project or the tender lead back
  to Projects or Work. Each project ends with "More projects".
- **Why:** Going from one project into the next was confusing.
- **Files:** `content/work.ts`, `content/journey.ts`, `components/Story.tsx`, `components/pages/Work.tsx`, `components/pages/Project.tsx`.
- **Checked:** every hoop at desktop and phone widths.

### 2026-12-15, Saprabh (Claude Code): project stories and real reel covers

- **What:** The four projects are written as stories with photos and screenshots as evidence. Consumer Gossip shows the real reel covers.
- **Why:** Inspired by the storytelling on worksruthi.com. The illustrated covers felt random.
- **Files:** `content/projects.ts`, `content/media.ts`, `public/images/reels/`, `public/images/speakcoach/`.
- **Checked:** desktop and phone widths.

### 2026-12-14 to 2026-12-15, Saprabh (Claude Code): first version

- **What:** The whole site: Home with the hula hoop video, Work, Projects, About with the bookshelf, Résumé and Contact. Real photos
  from the dropshipping stall and Grand Slam Fitness. "Before you ask" on Home, which replaced a scene about the tender. A hoop in
  every footer that opens on to another page.
- **Why:** Diksha's portfolio for brand and marketing roles.
- **Checked:** types, lint, build, keyboard, reduced motion, no JavaScript, and sizes from 320 px phones to large desktops.
