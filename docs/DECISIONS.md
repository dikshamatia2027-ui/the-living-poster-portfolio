# Decisions

What was decided for this site, and why. If a decision changes, edit it here and add an entry to `CHANGES.md`.

## What the site is for

Diksha wants a **brand or marketing role**. A recruiter should understand that quickly, open a case study in one click, and find
the résumé and contact pages from anywhere.

## The idea: "The Living Poster"

The site looks like a hand-printed poster that moves. A hula hoop is the thread through it, because Diksha hula hoops: she learned
it from YouTube and taught it online during COVID.

- Warm cream paper, near-black ink, and cherry as the strongest colour. Pink, green and cobalt appear in large flat areas.
- Very large display type, uneven cut-paper edges, hand-drawn stripes and checks, a light print grain.
- Original illustrations: gossiping flamingos, a frog with a microphone, a magpie with a necklace, a tortoise on a treadmill.
- **Avoid:** rows of rounded cards, gradients, glass effects, drop shadows, dashboard styling, small filler labels, stock photos.

## Voice

First person, plain, confident and credible. Short sentences. Start with what is interesting, then prove it. If a detail is not known,
write less rather than guess. **Never use em dashes (`—`) in site copy.** Keep playful or personal details (like the kittens article)
on the About page, not in recruiter-facing sections like "Before you ask".

## Facts that are safe to use

| Fact | Use it like this |
| --- | --- |
| **₹2.3 crore** | One tender only: Tamil Nadu Physical Education and Sports University, High Performance Sports Science Center. Diksha led it at Grand Slam Fitness, from first outreach to the win |
| **₹4.5 crore+** | Annual revenue at Grand Slam Fitness **across multiple deals**. Never describe it as the tender |
| **About ₹1.08 lakh** | Revenue of the dropshipping challenge, **made by the team**. Never describe it as the jewelry business |
| The jewelry business | Diksha started and ran it herself before her MBA; when the dropshipping team pivoted, they used her existing business to scale it up. No separate revenue figure is given, so do not state one |
| Other job numbers | All in `content/work.ts`. They come from the résumé |
| SpeakCoach.live | Diksha conceptualised and launched it. The résumé says "7+" speaking metrics and the live site says six, so the page gives no number |

## Page by page

**Home.** The video of Diksha hula hooping has its background removed and loops in the hero. Scrolling sends the poster through the
hoop and opens on to "What I've done", six proof points that link to the work (the tender, Grand Slam Fitness, campaigns,
SpeakCoach, Consumer Gossip, the dropshipping challenge). This used to open on to "Before you ask", but a reviewer said visitors
want to see the work first, so the questions moved to their own page just before Contact. Pets stay out of the hero. Behind her, rings of cut paper spread out from
the hoop, centred on her waist and following the hoop to the middle when it opens (they replaced a pink striped panel, which looked too plain). The name has a second, cobalt ink
printed slightly out of register, and the poster has printer's crop marks and a colour bar. A round sticker says she is open to
brand and marketing roles, so a recruiter knows within a second. The video and the hoop animation were liked and stay as they are.

**Before you ask.** Its own page at `/before-you-ask`, second to last, between Résumé and Contact. Six serious recruiter questions.
It is reached through the hoops, not the menu, so the menu stays short.

**Work.** Told in the order it happened, under "I took a detour *through a lab*": internships, the lab, Grand Slam Fitness,
Masters' Union. The timeline at the top matches the order of the sections. The tender has its own page, "One good meeting wasn't
*enough*".

**Projects.** Each one is a story: a hook, a short intro, steps with handwritten labels, evidence next to each step, and an honest
ending. The structure was inspired by worksruthi.com. Only the way of telling was borrowed. Do not copy its words or artwork.

**Consumer Gossip.** Uses the real covers of the two reels, not illustrations.

**About.** A bookshelf. Each object opens a short story. This is where the pets live.

## How it moves

- **The hoop lies in the footer of every page.** Scroll past the end and it lifts up, opens and shows the next page. It should feel
  casual, like something left on the floor. An earlier version had its own big striped section, and that was rejected.
- **One rule for where hoops lead.** On the main pages the hoop goes to the next page (Home, Work, Projects, About, Résumé, Before
  you ask, Contact), then back round to Home.
  Inside a project or the tender story it goes **back** to Projects or Work. It used to go from one project to the next, and that
  was confusing. The destination is written under the hoop.
- **"More projects"** at the end of each project lets people choose the next one.
- **Scrolling up at the very top of a page goes back** to the page before it, with the hoop closing in reverse. This works even if
  the visitor arrived by the menu, and on touch screens (a drag down from the top). Home has no page before it.
- **The scroll scenes are slower than they were.** A reviewer found them too fast, so the Home scene and every footer hoop take
  longer to scroll through (`home.module.css` and `hoopdoor.module.css`).
- **The nav bar is clear**, so animations run behind it to the top of the window. The links are bare text, with no paper or box
  behind them, and each turns dark or cream to suit what is behind it.
- **The nav bar hides while scrolling down** and returns on scrolling up. It stays at the top of a page and while a hoop opens.
- **The cursor is a small hoop with a dot** at the exact click point, and the normal cursor is hidden. People who ask their device
  for less motion, and touch screens, keep the normal behaviour.

## Must keep working

Reduced motion, keyboard use, native scrolling, reading without JavaScript, and phones down to 320 px with no sideways scrolling.

## Waiting for Diksha

1. **Email, phone and LinkedIn:** Done — Diksha's Masters' Union email, phone number and LinkedIn profile are all published in `content/site.ts`.
2. **Public résumé PDF:** Published in `content/site.ts` using Diksha's Google Drive link (opens in a new tab).
3. **Tamil Nadu university photos:** Diksha added 12 real facility photos in `Grand Slam Fitness/Tamil Nadu Project `. Enhanced `PXL_20250909_100457512.jpg` (removed window glare and sharpened clarity without altering equipment or adding people), saved as `public/images/tender-site.webp`, and added it to `tenderSite` in `content/media.ts` to replace the drawing in the tender story.
4. **Copy checks:**
   - **Dropshipping:** "Our first products weren't the ones that stuck" is true (started with RC cars and toys before pivoting to jewelry). "media spend: one sheet of paper" needs updating because they did run ads — Diksha will check what ad details/content she has. She also has a dropshipping Instagram page to link.
   - **Jewelry:** She started and ran the jewelry business herself before her MBA, and the team used her existing business to scale up when they pivoted in the dropshipping challenge. **Done:** the Jewelry and Dropshipping pages now tell it in that order. Still to do: the store name, once Diksha confirms the spelling.
   - **Work:** "Then I took the presentations into the room" feels a bit weird — replace with something more direct.
5. **Consumer Gossip reel covers:** Keep the original Instagram thumbnails and link directly to her Instagram.
6. **Real iPhone test:** Not tested on a real iPhone yet.
