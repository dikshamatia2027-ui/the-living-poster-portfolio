import Link from "next/link";
import { Cut } from "@/components/Cut";
import { Ending, Hook, Intro, StoryBeat } from "@/components/Story";
import { CheckField, StripeField } from "@/components/art/ReelCovers";
import { ProjectArt } from "@/components/projects/art";
import { LiveEmbed } from "@/components/projects/LiveEmbed";
import { PriceTags } from "@/components/projects/PriceTags";
import { SlideBoard } from "@/components/projects/SlideBoard";
import s from "@/components/projects/projects.module.css";
import { practiceLabel } from "@/content/pages";
import { practice, projects, type Project } from "@/content/projects";

const isDark = (p: Project) => ["green", "cherry", "cobalt"].includes(p.ground);

/** The story, told in order, then how it turned out, then the other projects. */
export function ProjectPage({ project: p }: { project: Project }) {
  const i = projects.indexOf(p);
  const btn = `btn ${isDark(p) ? "paper" : ""}`;
  const { line, body, link } = p.ending;
  return (
    <article>
      <header className={`wrap ${s.hero} ${s[p.ground]}`} data-slug={p.slug}>
        {p.ground === "cream" ? (
          <CheckField className={s.ground} color="var(--g2)" />
        ) : (
          <StripeField className={s.ground} color="var(--g2)" count={9} wave={i === 1 ? 26 : 5} seed={i + 2} />
        )}
        <div className={s.words}>
          <Link href="/projects" className={`link ${s.up}`}>All projects</Link>
          <h1>
            <span className={s.name}><Cut seed={i + 11} loose={0.8}>{p.title}</Cut><span className="sr-only">: </span></span>
            <span className={s.hook}><Hook>{p.hook}</Hook></span>
          </h1>
          {p.link && <a href={p.link.href} className={btn}>{p.link.label}</a>}
        </div>
        <div className={s.art}><ProjectArt slug={p.slug} preload /></div>
      </header>
      {p.glance && p.glance.length > 0 && (
        <dl className={`wrap ${s.glance}`} aria-label="Project at a glance">
          {p.glance.map((item) => (
            <div key={item.label}>
              <dt className="hand">{item.label}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      )}
      <Intro lines={p.intro} />
      {p.facts && <PriceTags facts={p.facts} />}
      {p.embed && <LiveEmbed embed={p.embed} />}
      {p.beats.length > 0 && <div>{p.beats.map((b) => <StoryBeat key={b.label} beat={b} />)}</div>}
      {p.slides && p.slides.length > 0 && <SlideBoard slides={p.slides} />}
      <Ending ground={s[p.ground]}>
        <h2>{line}</h2>
        {body && <p className="lede">{body}</p>}
        <p className="lede"><strong>{practiceLabel}</strong> {practice[p.slug]}.</p>
        {link && <Link href={link.href} className={btn}>{link.label}</Link>}
      </Ending>
      <nav className={`wrap ${s.more}`} aria-labelledby="more">
        <h2 id="more">More projects</h2>
        <ul>
          {projects.filter((o) => o !== p).map((o) => (
            <li key={o.slug}>
              <Link href={`/projects/${o.slug}`}>
                <span className="display">{o.title}</span>
                <span>{o.hook.replaceAll("*", "")}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </article>
  );
}
