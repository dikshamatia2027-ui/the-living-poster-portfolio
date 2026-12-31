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

## The story

**Diksha is pivoting from sales to marketing.** Every page should support it. She met marketing first (four internships), worked in a
lab, then learned in sales why people say yes, and is now taking that into marketing at Masters' Union and after. Projects are practice for
parts of marketing. Do not claim she is new to marketing: her job was "Sales & Marketing" and she ran 15+ campaigns.

## Facts that are safe to use

| Fact | Use it like this |
| --- | --- |
| **₹2.3 crore** | One tender only: Tamil Nadu Physical Education and Sports University, High Performance Sports Science Center. Diksha led it at Grand Slam Fitness, from first outreach to the win |
| **₹4.5 crore+** | Annual revenue at Grand Slam Fitness **across multiple deals**. Never describe it as the tender |
| **About ₹1.08 lakh** | Revenue of the dropshipping challenge, **made by the team**. Never describe it as the jewelry business |
| The jewelry business | Diksha started and ran it herself before her MBA; when the dropshipping team pivoted, they used her existing business to scale it up. No separate revenue figure is given, so do not state one |
| Other job numbers | All in `content/work.ts`. They come from the résumé Saprabh supplied on 2026-12-31. It no longer mentions 100% GLP compliance, "6" conferences or a 20% engagement rise at Dr Microbiologist, so the site does not either |
| SpeakCoach.live | Diksha conceptualised and launched it. The résumé says "7+" speaking metrics and the live site says six, so the page gives no number |

## Page by page

**Home.** The video of Diksha hula hooping has its background removed and loops in the hero. Scrolling sends the poster through the
hoop and opens on to "Before you ask", six questions a recruiter would ask. An earlier scene about the ₹2.3 crore tender was
replaced by these questions because it felt awkward. Pets stay out of the hero. Behind her, rings of cut paper spread out from
the hoop, centred on her waist and following the hoop to the middle when it opens (they replaced a pink striped panel, which looked too plain). The name has a second, cobalt ink
printed slightly out of register, and the poster has printer's crop marks and a colour bar. A round sticker says she is open to
brand and marketing roles, so a recruiter knows within a second. The video and the hoop animation were liked and stay as they are.
On the `threeJs` branch the name is in 3D, which Saprabh likes. **Do not add a tunnel, a hole or a fly-through:** one was tried in
pink and rejected, because it looked sexual.
On the same branch, one poster for each page follows "Before you ask", in this order: Journey (a timeline that links to Work),
Projects (four cards that flip over when clicked), Résumé, About, Contact. Saprabh asked for the timeline, the cards and that order.
Saprabh does not want the wording of "Before you ask" changed. The posters share **one animated idea, Diksha's hoop doing a different
trick in each**, ending with Diksha herself in About. Contact is plain on purpose. Add to that idea rather than adding unrelated effects. The hoop winds down when scrolling stops.

**Receipt on Work.** A short version for busy recruiters, printed for Brand, Growth or Sales. It must only repeat facts found elsewhere on
the site, four lines each. Sales is framed as what she brings into marketing.

**Work.** Told in the order it happened, under "I’m moving from sales *to marketing*": internships, the lab, Grand Slam Fitness,
Masters' Union. The timeline at the top matches the order of the sections. The tender has its own page, "One good meeting wasn't
*enough*".

**Projects.** Each one is a story: a hook, a short intro, steps with handwritten labels, evidence next to each step, and an honest
ending. The structure was inspired by worksruthi.com. Only the way of telling was borrowed. Do not copy its words or artwork.

**Consumer Gossip.** Uses the real covers of the two reels, not illustrations.

**About.** A bookshelf. Each object opens a short story. This is where the pets live.

## How it moves

- **Home's footer is a curtain call:** a closing line, three animals holding the social links, and the hoop. It has no Contact or
  Résumé links, because its own Résumé and Contact sections come just before it. Other pages
  also have Contact and Résumé links there.
- **The hoop lies in the footer of every page.** Scroll past the end and it lifts up, opens and shows the next page. It should feel
  casual, like something left on the floor. An earlier version had its own big striped section, and that was rejected.
- **One rule for where hoops lead.** On the six menu pages the hoop goes to the next page in the menu, then back round to Home.
  Inside a project or the tender story it goes **back** to Projects or Work. It used to go from one project to the next, and that
  was confusing. The destination is written under the hoop.
- **"More projects"** at the end of each project lets people choose the next one.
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
   - **Dropshipping:** "Our first products weren't the ones that stuck" is true (started with RC cars and toys before pivoting to jewelry). **Done:** the "media spend" line is gone and the page says they ran ads. Diksha will check what ad details/content she has. She also has a dropshipping Instagram page to link.
   - **Jewelry:** She started and ran the jewelry business herself before her MBA, and the team used her existing business to scale up when they pivoted in the dropshipping challenge. **Done:** the Jewelry and Dropshipping pages now tell it in that order. Still to do: the store name, once Diksha confirms the spelling.
   - **Work:** "Then I took the presentations into the room" felt weird. **Done:** it is now "Then I presented them myself."
5. **Consumer Gossip reel covers:** Keep the original Instagram thumbnails and link directly to her Instagram.
6. **Real iPhone test:** Not tested on a real iPhone yet.
