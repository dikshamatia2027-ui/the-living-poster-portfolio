import { Cut } from "@/components/Cut";
import { skillGroups, skillsIntro, tools } from "@/content/skills";
import s from "./skillsband.module.css";

/** Living Poster "What I bring" band on the Work page: verified skills backed by real proof, plus tools. */
export function SkillsBand() {
  return (
    <section className={`wrap ${s.band}`} aria-labelledby="what-i-bring">
      <div className={s.head}>
        <h2 id="what-i-bring"><Cut seed={19} loose={0.6}>{skillsIntro.title}</Cut></h2>
        <p className="lede">{skillsIntro.line}</p>
      </div>

      <div className={s.grid}>
        {skillGroups.map((group) => (
          <div key={group.title} className={s.card} data-accent={group.accent}>
            <h3>{group.title}</h3>
            <ul className={s.tags}>
              {group.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
            <p className={s.proof}>{group.proof}</p>
          </div>
        ))}
      </div>

      <div className={s.toolsRow}>
        <span className={`hand ${s.toolsLabel}`}>Tools &amp; AI</span>
        <ul className={s.tools}>
          {tools.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
