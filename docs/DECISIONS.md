# Decisions

What was decided for this site, and why. If a decision changes, edit it here and add an entry to `CHANGES.md`.

## What the site is for

The marketing site is for a **brand or marketing role**, and the founders site for a **Founder's Office or Chief of Staff role**. A recruiter
should understand which one quickly, open a case study in one click, and find
the résumé and contact pages from anywhere.

**There are two sites from this code**, decided on 2026-12-31: marketing, and one for Founder's Office and Chief of Staff roles. They share
everything but wording, and both are published from `main`. This file describes the marketing site. The design and the facts apply to both, but the
sales to marketing story does not apply to the founders site.

## The Founder's Office site

- **The message:** "founders have the ideas. i get them done." It is for both Founder's Office and Chief of Staff roles.
- **Clear before clever.** Saprabh asked for simple and impactful: anyone opening it must know at once who she is and what to hire her for. So the
  hero names the roles, and the labels are plain words. Do not swap them for wordplay.
- **The proof is Grand Slam Fitness**, told as five jobs in one: strategy, operations, marketing, partnerships and sales.
- **It never says she is moving into marketing.** "Wears multiple hats" and "gets things done" are shown through real work, not claimed as slogans.
- **Projects run in this order:** Dropshipping Challenge, SpeakCoach.live, KRAVE, Consumer Gossip.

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
| **₹1.5 lakh** | Revenue of the dropshipping challenge, **made by the team in two months**, selling Diksha's anti-tarnish jewelry online and at six pop-up stalls in Delhi and Gurugram, ending at the Dropshipping Mela at CyberCity on 6 September 2026. Confirmed by Saprabh on 2026-12-31; it replaces the older ₹1.08 lakh. Always say it was a team result |
| The jewelry business | Diksha started and ran it herself before her MBA. The team's first products, RC cars and toys, did not stick, so they got behind her jewelry and made more than she had alone. No figure is given for her solo time, so do not state one. It is **one project** with the dropshipping challenge, because they are one story, and it is called **"Dropshipping Challenge"**. Do not split them again. The tagline is "Toys lost their shine. My jewelry didn't": Saprabh found "It was mine first" and the lone magpie on pink too weak |
| Other job numbers | All in `content/work.ts`. They come from the résumé Saprabh supplied on 2026-12-31. It no longer mentions 100% GLP compliance, "6" conferences or a 20% engagement rise at Dr Microbiologist, so the site does not either |
| SpeakCoach.live | Diksha conceptualised and launched it. The résumé says "7+" speaking metrics and the live site says six, so the page gives no number |

## Page by page

**Home.** The video of Diksha hula hooping has its background removed and loops in the hero. Scrolling sends the poster through the
hoop and opens on to "What I've done", six proof points that link to the work (the tender, Grand Slam Fitness, campaigns,
SpeakCoach, Consumer Gossip, the dropshipping challenge). This used to open on to "Before you ask", but a reviewer said visitors
want to see the work first, so the questions moved onto the About page below "Off the clock". Pets stay out of the hero. Behind her, rings of cut paper spread out from
the hoop, centred on her waist and following the hoop to the middle when it opens (they replaced a pink striped panel, which looked too plain). The name has a second, cobalt ink
printed slightly out of register, and the poster has printer's crop marks (the side colour bar was removed after mentor review). A round sticker says she is open to
brand and marketing roles, so a recruiter knows within a second. The video and the hoop animation were liked and stay as they are.
The name is in 3D, which Saprabh likes. **Do not add a tunnel, a hole or a fly-through:** one was tried in
pink and rejected, because it looked sexual.
One poster for each page follows "What I've done", in this order: Journey (a timeline that links to Work),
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

**Consumer Gossip.** Embeds the two Instagram reels directly on the page so visitors can watch without clicking away (with a secondary Instagram link).

**SpeakCoach.live.** Embeds a live interactive preview of SpeakCoach.live directly on the page.

**Résumé.** The standalone `/resume` page was removed after mentor review because Work and the direct Google Drive résumé PDF link already cover it. The Résumé item in the top nav and on Home opens the Google Drive PDF directly in a new tab.

**About.** A bookshelf. Each object opens a short story. This is where the pets live. Below "Off the clock", it includes the "Before you ask" section (six serious recruiter questions), so visitors do not have to scroll through an extra page to read them.

## How it moves

- **Home's footer is a curtain call:** a closing line and three animals holding the social links. It has no contact links, because
  Home's own Contact section comes just before it. Other pages have a quiet footer.
- **The hula hoop animation lives on the Home hero only.** Footer-to-next-page hoop transitions were removed after mentor review because scrolling from page to page felt like an endless scroll. Every page now ends cleanly at a quiet footer (without the large repeated Contact/Résumé footer block).
- **"More projects"** at the end of each project lets people choose the next one.
- **The nav bar is clear**, so animations run behind it to the top of the window. The links are bare text, with no paper or box
  behind them, and each turns dark or cream to suit what is behind it.
- **The nav bar hides while scrolling down** and returns on scrolling up. It stays at the top of a page and while a hoop opens.
- **The cursor is a small hoop with a dot** at the exact click point, and the normal cursor is hidden. People who ask their device
  for less motion, and touch screens, keep the normal behaviour.

## Must keep working

Reduced motion, keyboard use, native scrolling, reading without JavaScript, and phones down to 320 px with no sideways scrolling.

## Waiting for Diksha

**For the Founder's Office site:**
- Approve the hero, "What I'm hoping for" on Home, and the closing lines on Work. Saprabh and Claude wrote them.
- Is there a separate résumé for it? The site opens the marketing one for now.
- What kind of company, and any story from outside Grand Slam Fitness that shows running something across teams?

**For the marketing site:**

1. **Email, phone and LinkedIn:** Done — Diksha's Masters' Union email, phone number and LinkedIn profile are all published in `content/site.ts`.
2. **Public résumé PDF:** Published in `content/site.ts` using Diksha's Google Drive link (opens in a new tab).
3. **Tamil Nadu university photos:** Diksha added 12 real facility photos in `Grand Slam Fitness/Tamil Nadu Project `. Enhanced `PXL_20250909_100457512.jpg` (removed window glare and sharpened clarity without altering equipment or adding people), saved as `public/images/tender-site.webp`, and added it to `tenderSite` in `content/media.ts` to replace the drawing in the tender story.
4. **Copy checks:**
   - **Dropshipping:** "Our first products weren't the ones that stuck" is true (started with RC cars and toys before pivoting to jewelry). **Done:** the "media spend" line is gone and the page says they ran ads. Diksha will check what ad details/content she has. She also has a dropshipping Instagram page to link.
   - **Jewelry:** She started and ran the jewelry business herself before her MBA, and the team used her existing business to scale up when they pivoted in the dropshipping challenge. **Done:** the Jewelry and Dropshipping pages now tell it in that order. Still to do: the store name, once Diksha confirms the spelling.
   - **Work:** "Then I took the presentations into the room" felt weird. **Done:** it is now "Then I presented them myself."
5. **Consumer Gossip reel covers:** Keep the original Instagram thumbnails and link directly to her Instagram.
6. **Real iPhone test:** Not tested on a real iPhone yet.
