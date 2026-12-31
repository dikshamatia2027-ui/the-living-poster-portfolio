# Working on Diksha Matia's portfolio

This file is for any AI tool working here: Claude Code, Antigravity or another. Two people work on this site, each with their own
AI tool: **Diksha**, whose portfolio it is, and **Saprabh**, who is building it with her. Neither tool can see the other's chats.
These files are the only shared memory, so keep them true.

| File | What it is for |
| --- | --- |
| `AGENTS.md` | How to work here. You are reading it |
| `CHANGES.md` | What changed, newest first. **Read it at the start, add to it after every change** |
| `docs/DECISIONS.md` | What was decided and why, the facts that are safe to use, and the open questions |
| `docs/PROJECT.md` | How the site is built, and how to do common edits |
| `README.md` | Running, deploying, and the list of content files and photo slots |

## Two sites, one codebase

This code makes two portfolios: **marketing** (brand and marketing roles) and **founders** (Founder's Office and Chief of Staff roles).
The setting `PORTFOLIO` picks one. They share the design, animations, photos and facts. Only wording differs, and the founders wording is in
`content/founders/`. Read `content/founders/README.md` before adding to it.

- Design changes, fixes, photos and facts apply to **both**. Never copy a page or component to make a founders version.
- Wording about her career goal applies **only to the site the person named**. If it is unclear which one, ask.
- Changing a file in `content/` also changes the founders site wherever it has no wording of its own. Check both.
- Neither site may link to or mention the other.
- Both sites come from the same branch, `main`. Do not make a branch for each site. Every push to `main` updates both live sites.
- **The GitHub repository must stay public.** Diksha's free Vercel plan blocks Saprabh's commits when it is private.

| Site | See it on your computer | Live |
| --- | --- | --- |
| Marketing | `npm run dev`, then http://localhost:3000 | https://dikshamatia.vercel.app |
| Founder's Office | `npm run dev:founders`, then http://localhost:3001 | https://dikshamatia-office.vercel.app |

## 1. Every time you start

Do this before the first edit of a session, even for a small request.

1. Run `git status`. If there are uncommitted changes, they are someone's unfinished work. Never discard them. Say what they are,
   and if they are not yours, ask before going on.
2. Pull the latest code with `git pull`. If it refuses because of uncommitted changes, ask whether to commit them first. If GitHub
   has no commits yet, there is nothing to pull, so carry on.
3. Read the entries in `CHANGES.md` that are new since this person last worked here, and run `git log --oneline -10`.
4. If `package-lock.json` changed, run `npm install`.
5. Tell the person in a sentence or two what the other one changed. If nothing did, say so.
6. Read `docs/DECISIONS.md` before changing any wording, design or animation. Read the part of `docs/PROJECT.md` about the
   area you are changing.

## 2. While you work

- Change only what was asked for. The other person may be working on something else at the same moment.
- If a request goes against something in `docs/DECISIONS.md`, say so in one sentence, then do what the person decides. If the
  decision changes, update that file.
- If the same files were changed recently by the other person, look at what they did before editing.
- Use only facts from `docs/DECISIONS.md`, the content files, or what Diksha tells you. Never invent numbers, quotes, clients,
  dates or photos.

## 3. After every change

1. Run the checks. All four must pass.

   ```bash
   npx tsc --noEmit
   npm run lint
   npm run build
   npm run build:founders
   ```

2. Look at the page on both sites, in a browser at desktop width and at phone width (about 390 px). If you changed a page's first screen, its
   footer or the hoops, also scroll through the end of the page before it.
3. Add an entry at the top of `CHANGES.md`, using the format in that file. Do this even if the person did not ask for it.
4. If the change makes `README.md`, `docs/PROJECT.md` or `docs/DECISIONS.md` untrue, correct them in the same change.

## 4. Sharing the work

- Commit and push only when the person asks.
- The `CHANGES.md` entry goes in the same commit as the change it describes.
- Before pushing, run `git pull` again. If both people changed the same lines, keep both intentions. If you cannot keep both, show
  the person the two versions and ask. Then run the checks again.
- `CHANGES.md` will often clash, because both people add to the top. Keep **both** entries in full, newest first, and remove the
  conflict marks. Nobody needs to be asked about that one.
- Never force push, and never rewrite commits that are already on GitHub.
- Small edits can go straight to `main`. For something big, or if both people are working at once, make a branch and open a
  pull request, so the other person can look first.

## 5. Never do these without being told to

- **Diksha's email, phone number, LinkedIn and résumé link are published with her approval.** They live in `content/site.ts`.
  Do not remove or change them unless she asks. Do not add any other personal details, such as a home address or a
  personal email, without her approval.
- Do not change the marketing site's hero sentences or "me, a former lab coat". They are exact, including the lowercase.
- Do not mix up the three money figures. See `docs/DECISIONS.md`.
- Do not show likes, views or comment counts.
- Do not alter a real person's face, body or actions in a photo or video.
- Do not delete `Dropshipping/` or `Grand Slam Fitness/`. They hold the original photos.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
