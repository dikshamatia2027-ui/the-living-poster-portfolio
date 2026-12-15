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
