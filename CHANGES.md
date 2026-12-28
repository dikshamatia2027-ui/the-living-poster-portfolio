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

### 2026-12-28, Diksha (Antigravity): mentor review cleanup (Home-only hoop, cleaner footer, remove Résumé page, embed Reels & SpeakCoach)

- **What:** Kept the hula hoop animation on the Home hero only and removed footer hoop transitions from every page to eliminate the endless-scroll feel. Removed the large repeated Contact/Résumé block from the footer and removed the 4-colour printer bar on the right edge of the Home landing page. Removed the standalone `/resume` page and wired the top-nav Résumé link and Home button directly to Diksha's Google Drive résumé PDF. Embedded Instagram Reels directly on Consumer Gossip and added a live interactive SpeakCoach.live embed on the SpeakCoach project page.
- **Why:** Mentor review feedback: avoid endless scroll, remove distracting repeated footer links and unused Home colour bars, avoid duplicating Work with a separate Résumé page, and embed work on-page instead of sending visitors away to external links.
- **Files:** `components/PageShell.tsx`, `components/Footer.tsx`, `app/globals.css`, `components/home/home.module.css`, `components/Header.tsx`, `components/pages/Home.tsx`, `content/site.ts`, `content/journey.ts`, removed `app/resume/` and `components/pages/Resume.tsx`, `components/Story.tsx`, `components/story.module.css`, `components/projects/LiveEmbed.tsx` (new), `components/projects/liveembed.module.css` (new), `content/projects.ts`, `components/pages/Project.tsx`, `docs/DECISIONS.md`, `docs/PROJECT.md`, `CHANGES.md`.
- **Checked:** types, lint, build, and browser check at desktop and phone widths.
- **For the other person:** Saprabh, several earlier decisions changed based on mentor feedback (Home-only hoop, no `/resume` page, no printer colour bar, embedded Reels and SpeakCoach). See `docs/DECISIONS.md`.

### 2026-12-28, Diksha (Antigravity): add KRAVE GTM Strategy project with Option 3 pinboard slide gallery

- **What:** Added a fifth project, KRAVE GTM Strategy (`/projects/krave-gtm`), exported slides 1 to 10 untouched from `Krave Protein - Google Slides.pdf` into `public/images/krave/slide-01.webp` through `slide-10.webp`, and built a Pinboard Contact Sheet gallery (`SlideBoard`) with click-to-zoom full-screen lightbox and keyboard navigation.
- **Why:** Diksha wanted to showcase her Masters' Union marketing and GTM startup deck as-is (slides 1 to 10) using the Option 3 pinboard layout.
- **Files:** `components/projects/SlideBoard.tsx` (new), `components/projects/slideboard.module.css` (new), `public/images/krave/slide-01.webp`..`slide-10.webp` (new), `content/projects.ts`, `content/media.ts`, `content/journey.ts`, `components/projects/art.tsx`, `components/projects/projects.module.css`, `components/pages/Projects.tsx`, `components/pages/Project.tsx`, `docs/PROJECT.md`, `CHANGES.md`.
- **Checked:** types, lint, build, and browser check at desktop and phone widths.

### 2026-12-26, Diksha (Antigravity): move "Before you ask" onto the About page

- **What:** Placed the "Before you ask" section directly on the About page below "Off the clock" (above the footer), and removed the standalone `/before-you-ask` route so visitors do not have to scroll through an extra hoop. The hoop cycle is back to the six menu pages (Home, Work, Projects, About, Résumé, Contact).
- **Why:** Diksha wanted "Before you ask" as a band on the About page below "Off the clock" rather than an extra page requiring more scrolling.
- **Files:** `components/pages/About.tsx`, `content/journey.ts`, `components/PageShell.tsx`, `app/sitemap.ts`, removed `app/before-you-ask/page.tsx` and `components/pages/BeforeYouAsk.tsx`, `docs/DECISIONS.md`, `docs/PROJECT.md`, `README.md`, `CHANGES.md`.
- **Checked:** types, lint, build, and browser check at desktop and phone widths.

### 2026-12-26, Diksha (Antigravity): work first on Home, "Before you ask" moved, slower and reversible scrolling

- **What:** The Home hoop now opens on to "What I've done", six proof points that link to the tender, Grand Slam Fitness,
  campaigns, SpeakCoach, Consumer Gossip and the dropshipping challenge. "Before you ask" moved to its own page,
  `/before-you-ask`, between Résumé and Contact (reached through the hoops, not the menu). The Home scene and every footer hoop
  now take longer to scroll through. Scrolling up at the very top of any main page (except Home) goes back to the page before it
  and smoothly animates the hoop closing back into that page's footer, even if the visitor came by the menu, and on touch screens too.
- **Why:** A reviewer told Diksha that visitors want to see the work first, that "Before you ask" should be second to last, that
  the scroll animations were too fast, and that there was no way to scroll back.
- **Files:** `content/highlights.ts` (new), `components/pages/BeforeYouAsk.tsx` (new), `app/before-you-ask/page.tsx` (new),
  `components/home/Questions.tsx`, `components/pages/Home.tsx`, `content/journey.ts`, `components/PageShell.tsx`,
  `components/HoopDoor.tsx`, `components/hoopdoor.module.css`, `components/home/home.module.css`, `app/sitemap.ts`,
  `docs/DECISIONS.md`, `docs/PROJECT.md`, `README.md`.
- **Checked:** types, lint and build.
- **For the other person:** Saprabh, this touches the hoop code (`HoopDoor.tsx`, `journey.ts`). If your `threeJs` branch changes
  those, please check before merging. The hero sentence is unchanged; Diksha may rewrite it in her own words later.

### 2026-12-25, Diksha (Antigravity): sync updated résumé details and deepen Tamil Nadu tender story

- **What:** Rewrote the Tamil Nadu university tender case study in `content/work.ts` with Diksha's real B2G story (South India market mapping, 6-city trip, stakeholder meetings, research papers and OEM demos). Synced the site with Diksha's updated résumé PDF: new professional summary on Résumé, updated Terpsichorean role from General Secretary to Core Member, added Woovly internship and Leaders For Tomorrow volunteering, updated internship details and skills headings, and added The Consumer Gossip Radar (3x/week Gemini AI + GitHub Actions workflow) to the Consumer Gossip project page.
- **Why:** Diksha shared the full Tamil Nadu tender story and uploaded her updated résumé PDF.
- **Files:** `content/work.ts`, `content/about.ts`, `content/projects.ts`, `components/pages/Resume.tsx`, `CHANGES.md`.
- **Checked:** types, lint and build.
- **For the other person:** Saprabh, Diksha also got portfolio review feedback to rethink the hero line, move "Before you ask" later in the flow, slow down scroll animations, and make reverse scrolling smoother. Waiting for Diksha's go-ahead on those structural changes before touching layout or `AGENTS.md`.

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
