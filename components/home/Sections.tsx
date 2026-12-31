import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Cut } from "@/components/Cut";
import { Flamingos } from "@/components/art/Flamingos";
import { LabCoat } from "@/components/art/LabCoat";
import { StripeField } from "@/components/art/ReelCovers";
import { DikshaHoop, HopHoop, SeesawHoop, SpinHoop } from "@/components/home/HoopTricks";
import { ProjectCards } from "@/components/home/ProjectCards";
import { homeSections, projectCards, timeline, type HomeSection } from "@/content/home-sections";
import { heroLoop } from "@/content/media";
import { contact, site } from "@/content/site";
import { dabur, grandSlam, mastersUnion } from "@/content/work";
import s from "./sections.module.css";

/** The picture for each section, most with a trick for Diksha's hoop. Contact has the ways to reach her instead. */
const pictures: Record<HomeSection["id"], ReactNode> = {
  work: <Image src="/images/grand-slam/presenting.webp" width={2000} height={1333} alt="Diksha speaking into a microphone to a full room" sizes="(max-width: 800px) 100vw, 54vw" />,
  projects: (
    <SpinHoop box={[1200, 800]} pose={{ x: 338, y: 372, rx: 128, ry: 30, rot: 14 }} width={22}><Flamingos /></SpinHoop>
  ),
  about: heroLoop ? <DikshaHoop loop={heroLoop} /> : <LabCoat />,
  resume: (
    <SeesawHoop className={s.board}><div className={s.sheet}>
      <b>Diksha Matia</b>
      {[mastersUnion, grandSlam, dabur].map((job) => (
        <p key={job.company}><strong>{job.company}</strong>{job.role}<br />{job.dates}</p>
      ))}
    </div></SeesawHoop>
  ),
  contact: (
    <ul className={s.direct}>
      {contact.email && <li>Email<a href={`mailto:${contact.email}`}>{contact.email.split("@")[0]}@<wbr />{contact.email.split("@")[1]}</a></li>}
      {contact.phone && <li>Phone<a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a></li>}
      {contact.linkedin && (
        <li>LinkedIn<a href={contact.linkedin} target="_blank" rel="noopener noreferrer">{site.name}</a></li>
      )}
    </ul>
  ),
};

const button: Record<HomeSection["id"], string> = { work: "", projects: "paper", about: "ink", resume: "", contact: "paper" };

/** College to now, and what comes next. The hoop rolls along it. */
const Timeline = () => (
  <HopHoop>
    <ol className={s.timeline}>
      {timeline.map(({ when, where, what, link, pivot }) => (
        <li key={when} data-pivot={pivot}>
          <span className="hand">{when}</span>
          <strong className="display">{where}</strong>
          <p>{what}</p>
          {link && <Link href={link.href} className="link">{link.label}</Link>}
        </li>
      ))}
    </ol>
  </HopHoop>
);

/** One poster for each page in the menu. The whole poster opens that page, except in Projects, where the cards are for clicking. */
export function Sections() {
  return homeSections.map(({ id, href, title, line, points, action }, i) => (
    <section key={id} className={`wrap ${s.poster} ${s[id]}`} aria-labelledby={`to-${id}`}>
      {(id === "projects" || id === "contact") && (
        <StripeField className={s.ground} color="var(--stripe)" count={id === "projects" ? 9 : 10} wave={12} waves={1.5} seed={i + 4} />
      )}
      <div className={s.words}>
        <h2 id={`to-${id}`}><Cut seed={i + 21} loose={0.9}>{title}</Cut></h2>
        <p className="lede">{line}</p>
        {points && (
          <ul className={s.points}>
            {points.map(({ lead, text }) => (
              <li key={lead}>
                <strong className="display">{lead}</strong>
                {text && <span>{" "}{text}</span>}
              </li>
            ))}
          </ul>
        )}
        <Link href={href} className={s.open} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}><span className={`btn ${button[id]}`}>{action}</span></Link>
      </div>
      <div className={s.picture} aria-hidden={id === "projects" || id === "resume" ? true : undefined}>{pictures[id]}</div>
      {id === "work" && <div className={s.full}><Timeline /></div>}
      {id === "projects" && <div className={s.full}><ProjectCards cards={projectCards} /></div>}
    </section>
  ));
}
