import Link from "next/link";
import type { ReactNode } from "react";
import { Cut } from "@/components/Cut";
import { projects } from "@/content/projects";
import { contact, resumePdf } from "@/content/site";
import { achievements, dabur, education, grandSlam, internships, leadership, skills, tender, volunteering } from "@/content/work";
import s from "@/app/resume/resume.module.css";

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className={s.block}>
      <h2>{title}</h2>
      <div className={s.items}>{children}</div>
    </section>
  );
}
const List = ({ points }: { points: ReactNode[] }) => <ul>{points.map((p, i) => <li key={i}>{p}</li>)}</ul>;

/** `opening` stops after the first screen. It is what the previous page's hoop opens on to. */
export function ResumePage({ opening }: { opening?: boolean }) {
  return (
    <>
      <div className={`wrap ${s.top}`}>
        <h1 className="title"><Cut seed={9}>Résumé</Cut></h1>
        <p className="lede">
          Sales and marketing professional with 2+ years turning product benefits into clear messages, campaigns and
          sales material. Generated ₹4.5 Cr+ annual revenue, lifted product adoption by 25%, launched SpeakCoach, and
          automated a 3x/week marketing insights workflow.
        </p>
        {resumePdf ? (
          <a
            href={resumePdf}
            {...(resumePdf.startsWith("http")
              ? { target: "_blank", rel: "noopener noreferrer" }
              : { download: true })}
            className="btn"
          >
            {resumePdf.startsWith("http") ? "Open my résumé" : "Download the PDF"}
          </a>
        ) : (
          <Link href="/contact" className="btn">Contact me</Link>
        )}
        {(contact.email || contact.linkedin) && (
          <ul>
            {contact.email && <li><a className="link" href={`mailto:${contact.email}`}>{contact.email}</a></li>}
            {contact.linkedin && (
              <li>
                <a className="link" href={contact.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </li>
            )}
          </ul>
        )}
      </div>

      <div className={`wrap ${s.sheet}`}>
        <Block title="Experience">
          <article className={s.item}>
            <h3>{grandSlam.company}</h3>
            <p className={s.meta}>{grandSlam.role}. {grandSlam.place}, {grandSlam.dates}</p>
            <List
              points={[
                `Brought in ₹${grandSlam.revenue} in annual revenue across multiple deals.`,
                <>
                  Led a single ₹{tender.value} tender for {tender.client}, from outreach to win.{" "}
                  <Link className="link" href={tender.href}>Read the case study</Link>
                </>,
                ...grandSlam.groups.flatMap((g) => g.points),
              ]}
            />
          </article>
          <article className={s.item}>
            <h3>{dabur.company}</h3>
            <p className={s.meta}>{dabur.role}. {dabur.place}, {dabur.dates}</p>
            <List points={dabur.points} />
          </article>
        </Block>
        {!opening && (
          <>
            <Block title="Internships">
              {internships.map((i) => (
                <article key={i.company} className={s.item}>
                  <h3>{i.company}</h3>
                  <p className={s.meta}>{i.role}, {i.year}</p>
                  <p>{i.body}</p>
                </article>
              ))}
            </Block>
            <Block title="Education">
              {education.map((e) => (
                <article key={e.school} className={s.item}>
                  <h3>{e.school}</h3>
                  <p className={s.meta}>{e.degree}, {e.dates}</p>
                  <p>{e.note}</p>
                </article>
              ))}
            </Block>
            <Block title="Projects">
              {projects.map((p) => (
                <article key={p.slug} className={s.item}>
                  <h3><Link href={`/projects/${p.slug}`}>{p.title}</Link></h3>
                  <p>{p.summary}</p>
                </article>
              ))}
            </Block>
            <Block title="Leadership">
              <article className={s.item}>
                <h3>{leadership.title}</h3>
                <p className={s.meta}>{leadership.place}, {leadership.dates}</p>
                <List points={leadership.points} />
              </article>
            </Block>
            <Block title="Volunteering">
              <article className={s.item}>
                <h3>{volunteering.title}</h3>
                <p className={s.meta}>{volunteering.place}, {volunteering.dates}</p>
                <List points={volunteering.points} />
              </article>
            </Block>
            <Block title="Achievements">
              <div className={s.item}><List points={achievements} /></div>
            </Block>
            <Block title="Skills">
              {Object.entries(skills).map(([k, v]) => (
                <div key={k} className={s.item}>
                  <h3>{k}</h3>
                  <p>{v}</p>
                </div>
              ))}
            </Block>
          </>
        )}
      </div>
    </>
  );
}
