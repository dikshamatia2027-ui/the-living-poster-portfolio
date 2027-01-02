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

### 2027-01-02, Diksha (Antigravity): add "At a glance" project strips and update Home footer to "Still here? Gimme work." with pleading sticker

- **What:** Added a 4-column Living Poster "At a glance" spec strip (`My role`, `Focus`, `Outcome`, `Tools`) right below the hero on all 5 project pages across both portfolios. Updated the Home Curtain Call footer headline to "Still here? Gimme work." paired with a custom Living Poster cut-paper pleading face badge inside a hula-hoop ring, replaced the personal Instagram and Medium footer cards with LinkedIn ("the resume side") and GitHub ("the AI builds") alongside Consumer Gossip ("the gossip"), and removed Diksha's personal Instagram handle from the Contact drawer and `/contact` page (keeping Consumer Gossip).
- **Why:** Diksha wanted busy recruiters to get every project's role, outcome, and tools in 3 seconds, asked for "Still here? Gimme work." with a cute pleading emoticon in our Living Poster theme, and wanted her personal Instagram removed everywhere in favour of Consumer Gossip, LinkedIn, and GitHub.
- **Files:** `content/projects.ts`, `components/pages/Project.tsx`, `components/projects/projects.module.css`, `components/CurtainCall.tsx`, `components/ContactDrawer.tsx`, `components/pages/Contact.tsx`, `CHANGES.md`.
- **Checked:** types, lint, `npm run build`, `npm run build:founders`, and both sites in the browser at desktop and phone (390 px) widths.

### 2027-01-02, Diksha (Antigravity): wire both updated résumé PDFs and add "What I bring" skills & tools band on Work

- **What:** Added Diksha's updated Marketing résumé (`public/diksha-matia-resume.pdf`) to the Marketing site and her separate Founder's Office résumé (`public/diksha-matia-founders-resume.pdf`) to the Founder's Office site, so every Résumé link opens the matching PDF directly from the site. Added a Living Poster "What I bring" skills & tools section (`SkillsBand.tsx`) below the 30-second receipt on `/work`, using the exact skills and tools from each résumé (Marketing & Insights + Sales & Accounts on Marketing; Strategy & Operations + Growth & Sales on Founder's Office; plus Excel, PowerPoint, Canva, Claude, ChatGPT, Lovable, Gemini AI, and GitHub Actions).
- **Why:** Diksha uploaded both updated résumés, completing the pending Founder's Office résumé item and giving her verified skills and tools list for the "What I bring" section.
- **Files:** `public/diksha-matia-resume.pdf` (new), `public/diksha-matia-founders-resume.pdf` (new), `content/site.ts`, `content/founders/site.ts`, `content/skills.ts` (new), `content/founders/skills.ts` (new), `components/SkillsBand.tsx` (new), `components/skillsband.module.css` (new), `components/pages/Work.tsx`, `docs/DECISIONS.md`, `CHANGES.md`.
- **Checked:** types, lint, `npm run build`, `npm run build:founders`, and both sites in the browser at desktop and phone (390 px) widths.

### 2027-01-01, Saprabh (Claude Code): new founders link preview, and merged with Diksha's map

- **What:** The founders link preview picture shows Diksha's new hero instead of the old one. Saprabh had also redrawn the India map, but Diksha had pushed
  her own accurate one first, so hers is the one in use.
- **Why:** The old preview did not match the site. Both people wanted a properly shaped map with readable city names.
- **Files:** `content/founders/pages.ts`, `public/share/proof.png` (replaces `done.png`), `docs/DECISIONS.md`.
- **Checked:** types, lint and both builds, and the map and Home project cards on both sites at 1440 and 390 px wide. Not tried in Safari or on a real iPhone.

### 2027-01-01, Diksha (Antigravity): fix Radar thumbnail, upgrade Home Projects 2+3 card layout & image fit, replace Projects birds, fix India map & font

- **What:** Replaced the Home Projects 5-card grid with **The Rehearsal Mirror & Barre** (`ProjectCards.tsx`, `cards.module.css`): five tall, equal-height dance-studio mirror panels behind a warm wooden barre rail, with gentle auto-choreography (steps through the 5 mirrors every 2.5s and pauses on hover/focus), a gliding overhead studio spotlight, and a subtle polished studio floor sheen underneath. Swapped the Dropshipping Challenge Home card image to the "open for business" team photo (`team.webp`). Designed a custom Living Poster architecture diagram (`radar-card.webp`) directly from Diksha's `theconsumergossip-radar` GitHub README and linked the repo on `/projects/consumer-gossip-radar`. Replaced the two flamingos in the Home Projects header with a new cut-paper launch blueprint & megaphone illustration (`ProjectsArt.tsx`), and showed both flamingos cleanly in the Consumer Gossip footer card. Also fixed the India map (accurate static official outline in warm paper & cobalt), switched the accent/caption font to `Space Grotesk` bold (`700`), added all three exact unedited Tamil Nadu centre visuals with bolded key points, removed "15+ campaigns", renamed the Home "Résumé" section to "Track Record", and replaced "Writer" with "Consumer Gossip" in About.
- **Why:** Diksha flagged the wrong Radar thumbnail, cropped card images, uneven 5-card grid, irrelevant birds in the Projects header, cut-off bird in the footer, rough green animated map, light font, campaign count, and "Writer" in About.
- **Files:** `components/art/ProjectsArt.tsx` (new), `public/images/radar-card.webp` (new), `public/images/radar-readme.webp` (new), `components/home/Sections.tsx`, `components/home/ProjectCards.tsx`, `components/home/cards.module.css`, `app/layout.tsx`, `app/globals.css`, `content/india-map.ts` (new), `components/art/TripMap.tsx`, `components/art/tripmap.module.css`, `components/Story.tsx`, `components/CurtainCall.tsx`, `components/curtaincall.module.css`, `public/images/grand-slam/tn-transformation.webp` (new), `public/images/grand-slam/tn-evolution-hpc.webp` (new), `public/images/grand-slam/tn-evolution-ceb.webp` (new), `content/media.ts`, `content/projects.ts`, `content/work.ts`, `content/founders/work.ts`, `content/home-sections.ts`, `content/founders/home-sections.ts`, `content/receipt.ts`, `content/highlights.ts`, `docs/PROJECT.md`, `CHANGES.md`.
- **Checked:** types, lint, `npm run build`, `npm run build:founders`, and both sites in the browser at desktop and phone (390 px) widths.

### 2026-12-31, Diksha (Antigravity): add quick "Let's talk" contact drawer and one-click Copy email button

- **What:** Clicking "Contact" in the top bar from any page now opens a slide-over Living Poster contact drawer ("Let's talk") with a one-click Copy email button, direct "Write to me" mail link, phone, LinkedIn, Résumé PDF, and Instagram/Consumer Gossip links (without Medium), without leaving the page. Also added a one-click Copy email button on the `/contact` page. Works on both the Marketing and Founder's Office sites, closes with Escape or clicking outside, and falls back to `/contact` if JavaScript is off.
- **Why:** Diksha wanted a low-friction way for recruiters to copy her email or reach her from any page without losing their place.
- **Files:** `components/ContactDrawer.tsx` (new), `components/contact-drawer.module.css` (new), `components/CopyEmailButton.tsx` (new), `components/Header.tsx`, `components/pages/Contact.tsx`, `app/contact/contact.module.css`, `docs/PROJECT.md`, `CHANGES.md`.
- **Checked:** types, lint, `npm run build`, `npm run build:founders`, and both sites in the browser at desktop and phone (390 px) widths.

### 2026-12-31, Diksha (Antigravity): separate Consumer Gossip Radar into its own project and tighten KRAVE wording

- **What:** Split the AI marketing insights workflow ("Consumer Gossip Radar", built with Gemini AI and GitHub Actions) out of Consumer Gossip into its own fifth project at `/projects/consumer-gossip-radar` on both portfolios, with a new cut-paper radar illustration and its own flip card on Home. Updated the Home project cards grid so five cards align cleanly from the left (3 on top, 2 below). Removed mentions of "51 people" / "n=51" and "10-slide deck" from KRAVE copy across both sites while keeping all 10 slide images intact.
- **Why:** Diksha asked to separate the automation project from Consumer Gossip so the projects fill out the left side cleanly, and to remove the "51 people" and "10-slide deck" phrases on KRAVE because they sounded childish.
- **Files:** `components/art/Radar.tsx` (new), `content/projects.ts`, `content/founders/projects.ts`, `content/home-sections.ts`, `content/founders/home-sections.ts`, `content/founders/highlights.ts`, `content/founders/receipt.ts`, `components/projects/art.tsx`, `components/projects/projects.module.css`, `components/pages/Projects.tsx`, `components/projects/SlideBoard.tsx`, `components/home/cards.module.css`, `docs/DECISIONS.md`, `docs/PROJECT.md`, `CHANGES.md`.
- **Checked:** types, lint, `npm run build`, `npm run build:founders`, and both sites in the browser at desktop and phone (390 px) widths.

### 2026-12-31, Diksha (Antigravity): update Founder's Office copy, Dropshipping link, full India map, and humanise Marketing lines

- **What:** Updated the Founder's Office hero, "What I'm hoping for", Dabur (managing a team of 4 to 5 people) and Hansraj Terpsichorean (25+ teams) stories in Diksha's voice. On Dropshipping Challenge (shared by both sites), confirmed ₹1.5 lakh, removed the line saying the team made more than she had alone, and added the `@project_heist_` Instagram link. Replaced the South-India-only TripMap with a full map of India showing the trip from Delhi to the six southern cities. Rewrote four lines on About, Work, and the Home Curtain Call footer that felt too AI-written.
- **Why:** Diksha reviewed both sites side by side and answered all open questions in `docs/DECISIONS.md`.
- **Files:** `content/founders/pages.ts`, `content/founders/home-sections.ts`, `content/founders/work.ts`, `content/projects.ts`, `content/about.ts`, `content/work.ts`, `components/CurtainCall.tsx`, `components/art/TripMap.tsx`, `docs/DECISIONS.md`, `CHANGES.md`.
- **Checked:** types, lint, `npm run build` and `npm run build:founders`.
- **For the other person:** Saprabh, Diksha will share a separate Founder's Office résumé PDF link later. Note that `TripMap` now shows all of India and the "made more than I ever had alone" line is gone per her feedback.

### 2026-12-31, Saprabh (Claude Code): both sites are on `main` and on Vercel

- **What:** The two-site work below is merged into `main`, so the `two-portfolios` branch is finished. The live links and the Vercel setup are now
  in `AGENTS.md` and `README.md`. Nothing on the sites changed.
- **Why:** So both AI tools know where each site lives. A push was blocked today because the repository had been made private.
- **Files:** `AGENTS.md`, `README.md`, `docs/DECISIONS.md`.
- **Checked:** the notes against the project and the live links.
- **For the other person:** Keep the GitHub repository public, or Vercel blocks Saprabh's commits.

### 2026-12-31, Saprabh (Claude Code): the Founder's Office site is written (branch `two-portfolios`)

- **What:** The founders site has its own hero, sticker, Home sections, timeline, Work story, receipt, "Before you ask", About intro, project order,
  page descriptions and link preview picture. The marketing site is unchanged.
- **Why:** Diksha wants both Founder's Office and Chief of Staff roles. Saprabh asked for it to be simple, and clear about what to hire her for.
- **Files:** `content/founders/` (all new), `public/share/done.png` (new), the docs.
- **Checked:** types, lint and both builds, every founders page at 1440, 820, 390 and 320 px wide, the flip cards and links. No line says she is
  moving into marketing. The marketing pages' HTML is still the same. Not tried in Safari, on a real iPhone or on Vercel.
- **For the other person:** Diksha, run `npm run dev:founders` and check the wording sounds like you. It still opens your marketing résumé. The
  questions for you are in `docs/DECISIONS.md`.

### 2026-12-31, Saprabh (Claude Code): one codebase, two sites (branch `two-portfolios`)

- **What:** The setting `PORTFOLIO` now picks between the marketing site and a Founder's Office site. The design, photos and facts are shared.
  Founders wording goes in `content/founders/`. Wording that sat inside
  components, such as the hero, page descriptions and "Marketing practice", moved to `content/pages.ts`. New commands: `npm run dev:founders` and
  `npm run build:founders`. `AGENTS.md` has new rules about which site a change applies to.
- **Why:** Diksha is applying for Founder's Office and Chief of Staff roles too, and wants changes to reach both sites at once.
- **Files:** `next.config.ts`, `scripts/founders.mjs`, `content/pages.ts` and `content/founders/` (new), `package.json`, imports in `content/`,
  the pages that used the moved wording, `public/share/poster.png` (was `app/opengraph-image.png`), the docs.
- **Checked:** types, lint and both builds. The marketing pages' HTML is the same as before, apart from the sharing image's address. Trial
  founders wording showed only on the founders site. Not deployed to Vercel yet.

### 2026-12-31, Saprabh (Claude Code): jewelry and dropshipping are one project, with ₹1.5 lakh in two months

- **What:** The Jewelry and Dropshipping pages are now one project, "Dropshipping Challenge", at `/projects/dropshipping-challenge`. New
  tagline: "Toys lost their shine. My jewelry didn't." The story: the wrong bet (RC cars and toys), the plot twist (Diksha already had a jewelry
  business), take two, the street, and "our shortest ad" (the Excuse me brother sign). A new drawing shows the magpie running the night stall
  while an RC car sleeps out front. The old jewelry address goes to this page. The team's revenue is ₹1.5 lakh in two months, not
  ₹1.08 lakh, everywhere on the site, and the key numbers hang as price tags on a string. There are now four projects.
- **Why:** Saprabh said they are one project, gave the new figure, and wanted a more creative tagline and story. A teammate's portfolio
  was a source for the six stalls and the Dropshipping Mela date.
- **Files:** `content/projects.ts`, `content/home-sections.ts`, `content/highlights.ts`, `content/media.ts`, `next.config.ts`,
  `components/art/NightStall.tsx` (new), `components/art/Magpie.tsx` (now only used inside the stall), `components/projects/` (`PriceTags.tsx`
  and `pricetags.module.css` are new), `components/pages/Project.tsx`, `components/pages/Projects.tsx`, `components/home/cards.module.css`, the docs.
- **Checked:** types, lint and build, the project page, Projects and the Home cards at 1440, 820, 390 and 320 px wide, and the old address.
  Not tried in Safari or on a real iPhone.
- **For the other person:** Diksha, please confirm ₹1.5 lakh and check that your résumé says the same. The page also says the team made more
  than you had made alone. The jewelry Instagram page is still missing: send the link and it can go on the page.

### 2026-12-31, Saprabh (Claude Code): `main` and `threeJs` brought together

- **What:** Diksha's four December updates and the `threeJs` work are now one site. Where they clashed:
  - **From Diksha:** "What I've done" is what the hoop on Home opens on to, "Before you ask" is on About, the Résumé page is gone, hoops are gone
    from the end of pages, and KRAVE, the playable reels and the SpeakCoach embed are in.
  - **From Saprabh:** the 3D name, the Home sections after "What I've done", the curtain call footer on Home (now without the hoop), the pivot
    wording, the receipt and the trip map.
  - **New:** KRAVE has a flip card on Home and a "Marketing practice" line. Home's Résumé section opens the PDF.
- **Why:** Saprabh asked for Diksha's changes to come into `threeJs`, and then for that to go into `main`.
- **Files:** `components/Footer.tsx`, `components/CurtainCall.tsx`, `components/PageShell.tsx`, `components/pages/Home.tsx`,
  `components/home/Sections.tsx`, `components/home/cards.module.css`, `content/home-sections.ts`, `content/projects.ts`, the docs.
- **Checked:** types, lint and build, every page at 1440, 820, 390 and 320 px wide, the flip cards and the links. Not tried in Safari or on a
  real iPhone.
- **For the other person:** older entries below that say "`threeJs` only" are now on the whole site. `components/HoopDoor.tsx` and
  `content/journey.ts` are no longer used by any page.

### 2026-12-31, Saprabh (Claude Code): a recruiter receipt and a trip map, from Diksha's ideas (branch `threeJs` only)

- **What:** Two things built from Diksha's list of ideas.
  - **Receipt on Work:** "Short on time?" prints a four-line receipt for Brand, Growth or Sales. It joins the ideas "Pick your lens" and
    "30-second receipt". The words and numbers are in `content/receipt.ts`.
  - **Map in the tender story:** the six-city trip draws itself across South India, and the hoop lands on Chennai.
- **Why:** Saprabh asked to take ideas from Diksha's message. The Work page is long, so it needed a quick version at the top.
- **Files:** `content/receipt.ts`, `components/Receipt.tsx`, `components/receipt.module.css`, `components/art/TripMap.tsx`,
  `components/art/tripmap.module.css`, `components/useAway.ts` (all new), `components/pages/Work.tsx`, `components/CurtainCall.tsx`, the
  tender page, the docs.
- **Checked:** types, lint and build, mouse and keyboard, reduced motion, and 320 to 1440 px wide. Not tried in Safari or on a real iPhone.
- **For the other person:** Diksha, please check the map. It draws the cities in the order the story lists them, puts Kovalam next to
  Trivandrum (not the Kovalam near Chennai), and marks Chennai as where the university is. One line about each city would let us make the
  pins clickable. A 20-second recording of your voice would make the voice intro possible.
  Not built: peel cards (Home already has flipping cards) and stamps on Contact (Saprabh wants Contact plain).

### 2026-12-31, Saprabh (Claude Code): a curtain call in Home's footer (branch `threeJs` only)

- **What:** Home's footer now says "Still here? That's usually a yes." and three animals pop up holding the social links: the flamingo has
  Consumer Gossip, the cat has Medium and the dog has Instagram. They jump up when pointed at. The hoop to Work is still there.
- **Why:** Saprabh said the shorter footer looked empty and asked for something creative.
- **Files:** `components/CurtainCall.tsx` and `components/curtaincall.module.css` (new), `components/Footer.tsx`,
  `components/art/Flamingos.tsx`, the docs.
- **Checked:** types, lint and build, every footer link, the hoop from Home to Work, and 320 to 1440 px wide. Not tried in Safari or on a
  real iPhone.
- **For the other person:** Diksha, please check the closing line and the three small notes, in `components/CurtainCall.tsx`.

### 2026-12-31, Saprabh (Claude Code): shorter footer on Home (branch `threeJs` only)

- **What:** Home's footer now has only the social links and the hoop. The big Contact and Résumé links, the email and LinkedIn are gone from
  it, because Home already has those sections. Other pages keep the full footer, as the menu hides while scrolling down.
- **Why:** Saprabh noticed the footer repeated the sections above it.
- **Files:** `components/Footer.tsx`, `components/HoopDoor.tsx`, `app/globals.css`, the docs.
- **Checked:** types, lint and build, the hoop from Home to Work, and 320 to 1440 px wide. Not tried in Safari or on a real iPhone.
- **For the other person:** Diksha's footer on `main` drops the big links on every page. Decide which to keep when the branches are merged.

### 2026-12-31, Saprabh (Claude Code): Diksha's clip moved to About, plain Contact on Home (branch `threeJs` only)

- **What:** On Home, the clip of Diksha hula hooping is now in About, in place of the lab coat and dog. Contact is a plain section with her
  email, phone and LinkedIn beside the text.
- **Why:** Saprabh asked for the clip in About and a normal contact section.
- **Files:** `components/home/Sections.tsx`, `components/home/sections.module.css`, `components/home/HoopTricks.tsx`, the docs.
- **Checked:** types, lint and build, every link in both sections, and 320 to 1440 px wide. Not tried in Safari or on a real iPhone.

### 2026-12-31, Saprabh (Claude Code): the whole site tells the pivot from sales to marketing (branch `threeJs` only)

- **What:** Every page now carries one story: marketing internships, a lab, then sales, where Diksha learned why people say yes, and now a
  move into marketing. Work is headed "I'm moving from sales *to marketing*" and tells Grand Slam Fitness as selling, then telling, then "the part
  that hooked me". The Home timeline marks "Now, the pivot" in red. Each project says which part of marketing it was practice for. The
  tender ending, About, Résumé, Contact and the search descriptions match. Marketing points come before sales points on Résumé.
- **Why:** Saprabh asked for the whole portfolio to show Diksha pivoting from sales to marketing.
- **Files:** `content/*.ts` except `questions.ts`, `components/pages/*.tsx`, `components/home/ProjectCards.tsx`, `components/home/Sections.tsx`,
  the page descriptions in `app/`, the docs.
- **Checked:** types, lint and build, and the pages at 1440, 390 and 320 px wide. Not tried in Safari or on a real iPhone.
- **For the other person:** Diksha, these lines say how you feel, so please check them: "Closing a deal was good. Working out why someone
  said yes was better." (About), "the part that hooked me" and "In sales, I met customers one at a time." (Work). The hero sentences
  and "Before you ask" were not changed.

### 2026-12-31, Saprabh (Claude Code): Journey timeline and flipping project cards on Home (branch `threeJs` only)

- **What:** The Work poster on Home is now "Journey", a timeline from college to "Your brand?". The hoop rolls along it as you scroll (down
  it on tablets and phones). Projects now has four paper cards with pictures. Clicking one flips it over to tell a little more, with
  a link to its story. About moved to just before Contact and now says writer, hula hooper and foster home. "Before you ask" was not changed.
- **Why:** Saprabh asked for a timeline, project cards that flip, and About near the bottom.
- **Files:** `components/home/ProjectCards.tsx` and `components/home/cards.module.css` (new), `content/home-sections.ts`,
  `components/home/Sections.tsx`, `components/home/sections.module.css`, `components/home/HoopTricks.tsx`,
  `components/home/tricks.module.css`, the docs.
- **Checked:** types, lint and build, flipping by mouse, keyboard and touch, every link, 320 to 1440 px wide, reduced motion and no
  JavaScript. Not tried in Safari or on a real iPhone.
- **For the other person:** Diksha, please check the words on the cards and the timeline, in `content/home-sections.ts`.

### 2026-12-31, Saprabh (Claude Code): one hoop, five tricks on Home (branch `threeJs` only)

- **What:** Diksha's hoop now plays its way down the posters under "Before you ask". It drops over the lab coat and spins (About), hops
  down the numbers (Work), spins round a flamingo's neck (Projects), rolls along the top of the résumé sheet, which tips under it
  (Résumé), and ends with the clip of Diksha hula hooping (Contact). Scrolling moves it, and it slows to a stop on its own.
- **Why:** Saprabh asked for more animation on the second page that is creative, unique and Diksha's own.
- **Files:** `components/home/HoopTricks.tsx` and `components/home/tricks.module.css` (new), `components/home/Sections.tsx`,
  `components/home/sections.module.css`, `components/art/Flamingos.tsx` (parts named so they can move), the docs.
- **Checked:** types, lint and build, every poster link, 320 to 1440 px wide, about 60 frames a second in Chrome on a Mac, reduced
  motion, and no JavaScript. Not tried in Safari or on a real iPhone.
- **For the other person:** "Before you ask" was not touched.

### 2026-12-31, Saprabh (Claude Code): Diksha's story from the new résumé (branch `threeJs` only)

- **What:** The Home posters below "Before you ask" now tell a story with bold bullet points: About (who she is), Work (what she does),
  Projects (what she starts on her own), Résumé (proof) and Contact (what she wants). About moved to the front, with the lab coat drawing.
  Work, About, Résumé, Contact and two projects were updated to match the résumé. Added: the Woovly internship, exact internship dates,
  volunteering, the Consumer Gossip Radar and her Core Member role. **"Before you ask" was not changed.**
- **Why:** Saprabh asked for clear, impactful storytelling from the new résumé, and for "Before you ask" to stay as it is.
- **Files:** `content/home-sections.ts`, `components/home/Sections.tsx`, `components/home/sections.module.css`, `content/work.ts`,
  `content/about.ts`, `content/projects.ts`, `content/site.ts`, `components/pages/Contact.tsx`, `components/pages/Resume.tsx`,
  `app/work/page.tsx`, the docs.
- **Checked:** types, lint and build, every poster link, and the Home posters from 320 to 1440 px wide. Not tried on a real iPhone.
- **For the other person:** Diksha, please check the lines written in your voice, above all "The work I want" and "What I'm hoping for" on
  the Contact poster. Your fuller tender story from `main` is used here. Claims the new résumé dropped (100% GLP, "6" conferences,
  20% engagement) are gone from this branch but are still on `main`.

### 2026-12-31, Saprabh (Claude Code): posters for every page on Home (branch `threeJs` only)

- **What:** After "Before you ask", Home now has one large poster each for Work, Projects, About, Résumé and Contact. Clicking anywhere on
  a poster opens that page. Work also links straight to the ₹2.3 crore tender, and Projects links straight to each of the four projects.
- **Why:** Saprabh wanted visitors to be able to go to every part of the portfolio from Home.
- **Files:** `components/home/Sections.tsx`, `components/home/sections.module.css` and `content/home-sections.ts` (all new),
  `components/pages/Home.tsx`, the docs.
- **Checked:** types, lint and build. Every poster link, and the layout from 320 to 1440 px wide. Not tried on a real iPhone.
- **For the other person:** Diksha, please check the short lines on the posters. They are in `content/home-sections.ts`.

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
