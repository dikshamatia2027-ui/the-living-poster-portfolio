import Link from "next/link";
import { Cut } from "@/components/Cut";
import { CheckField, StripeField } from "@/components/art/ReelCovers";
import { Hook } from "@/components/Story";
import { ProjectArt } from "@/components/projects/art";
import s from "@/components/projects/projects.module.css";
import { projects, projectsIntro } from "@/content/projects";

/** `opening` stops after the first screen. It is what the previous page's hoop opens on to. */
export function ProjectsPage({ opening }: { opening?: boolean }) {
  return (
    <>
      <div className={`wrap ${s.top}`}>
        <h1 className="title"><Cut seed={7}>Projects</Cut></h1>
        <p className="lede">{projectsIntro}</p>
      </div>
      <div className={s.index}>
        {projects.slice(0, opening ? 3 : undefined).map((p, i) => (
          <Link key={p.slug} href={`/projects/${p.slug}`} data-slug={p.slug} className={`wrap ${s.entry} ${s[p.ground]}`}>
            {p.slug === "dropshipping-challenge" ? (
              <CheckField className={s.ground} color="var(--g2)" />
            ) : (
              <StripeField className={s.ground} color="var(--g2)" count={[11, 9, 0, 6, 8][i]} wave={i === 1 ? 26 : 5} seed={i + 2} />
            )}
            <div className={s.words}>
              <h2><Cut seed={i + 11} loose={0.8}>{p.title}</Cut></h2>
              <p className={`display ${s.hook}`}><Hook>{p.hook}</Hook></p>
              <p>{p.summary}</p>
            </div>
            <div className={s.art}><ProjectArt slug={p.slug} decorative /></div>
          </Link>
        ))}
      </div>
    </>
  );
}
