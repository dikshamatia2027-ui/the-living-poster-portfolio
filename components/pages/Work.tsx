import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { Cut } from "@/components/Cut";
import { Receipt } from "@/components/Receipt";
import { Rupee } from "@/components/Rupee";
import { SkillsBand } from "@/components/SkillsBand";
import { Hook, StoryBeat } from "@/components/Story";
import { StripeField } from "@/components/art/ReelCovers";
import { Tubes } from "@/components/art/Small";
import { Tortoise } from "@/components/art/Tortoise";
import { dabur, grandSlam, internships, mastersUnion, tender, workStory as story } from "@/content/work";
import s from "@/app/work/work.module.css";

const path = [
  { id: "start", name: "Internships", when: "2019 to 2021", color: "#ecb73c" },
  { id: "dabur", name: dabur.company, when: "2023 to 2024", color: "var(--green)" },
  { id: "grand-slam", name: grandSlam.company, when: "2024 to 2026", color: "var(--cherry)" },
  { id: "masters-union", name: mastersUnion.company, when: "Now", color: "var(--cobalt)" },
];

/** A chapter opens with where, then a line of story, then the plain facts of the role. */
function Chapter({ name, hook, children }: { name: string; hook: string; children?: ReactNode }) {
  return (
    <>
      <h2 className={s.chapter}>
        <span className={s.name}>{name}<span className="sr-only">: </span></span>
        <Hook>{hook}</Hook>
      </h2>
      {children && <p className={s.role}>{children}</p>}
    </>
  );
}

/** `opening` stops after the first screen. It is what the previous page's hoop opens on to. */
export function WorkPage({ opening }: { opening?: boolean }) {
  return (
    <>
      <div className={`wrap ${s.top}`}>
        <h1>
          <span className={`title ${s.title}`}><Cut seed={4}>Work</Cut></span>
          <span className="sr-only">: </span>
          <span className={s.hook}><Hook>{story.hook}</Hook></span>
        </h1>
        <nav aria-label="Career path">
          <ol className={s.path}>
            {path.map((p) => (
              <li key={p.id} style={{ "--c": p.color } as CSSProperties}>
                <a href={`#${p.id}`}><strong>{p.name}</strong>{p.when}</a>
              </li>
            ))}
          </ol>
        </nav>
      </div>

      <Receipt />
      <SkillsBand />

      <section id="start" className={`wrap ${s.start}`}>
        <div>
          <Chapter name="Internships" hook={story.start.hook} />
          <p className="lede">{story.start.body}</p>
        </div>
        <ol>
          {internships.toReversed().map((i) => (
            <li key={i.company}>
              <h3 className="h3">{i.company}</h3>
              <p className={s.role}>{i.role}, {i.year}</p>
              <p>{i.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="dabur" className={`wrap ${s.stop}`}>
        <Tubes className={`settle ${s.art}`} title="Illustration of four test tubes in a wooden rack" />
        <div>
          <Chapter name={dabur.company} hook={story.lab.hook}>{dabur.role}. {dabur.place}, {dabur.dates}.</Chapter>
          <div className={s.telling}>{story.lab.body.map((t) => <p key={t}>{t}</p>)}</div>
        </div>
      </section>

      {!opening && (
        <>
          <section id="grand-slam" className={s.slam}>
            <div className="wrap">
              <Chapter name={grandSlam.company} hook={story.slam.hook}>
                {grandSlam.role}. {grandSlam.place}, {grandSlam.dates}.
              </Chapter>
              <p className={`display ${s.amount}`}><Rupee amount={grandSlam.revenue} /></p>
              <div className={s.spread}>
                <p className={s.amountNote}>{grandSlam.revenueNote}</p>
                <p className="lede">{story.slam.intro}</p>
              </div>
            </div>
            <div className={s.beats}>
              {story.slam.beats.map((b) => <StoryBeat key={b.label} beat={b} level="h3" />)}
            </div>
          </section>

          <Link href={tender.href} className={`wrap ${s.tender}`}>
            <StripeField className={s.ground} color="#1f3aa6" count={9} wave={14} waves={1} seed={6} />
            <div>
              <h3><Hook>{tender.hook}</Hook></h3>
              <p className="lede">{tender.summary}</p>
              <p className={s.btnRow}><span className="btn paper">Read the story</span></p>
            </div>
            <Tortoise title="Illustration of a tortoise in a headband, running on a treadmill" />
          </Link>

          <section id="masters-union" className={s.now}>
            <div className={`wrap ${s.stop}`}>
              <div>
                <Chapter name={mastersUnion.company} hook={story.now.hook}>
                  {mastersUnion.role}. {mastersUnion.place}, {mastersUnion.dates}.
                </Chapter>
              </div>
              <div>
                {story.now.body.map((t) => <p key={t} className="lede">{t}</p>)}
                <p className={s.btnRow}><Link href="/contact" className="btn paper">Get in touch</Link></p>
              </div>
            </div>
          </section>
        </>
      )}
    </>
  );
}
