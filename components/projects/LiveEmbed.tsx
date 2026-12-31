import s from "./liveembed.module.css";

export type EmbedConfig = {
  src: string;
  title: string;
  eyebrow: string;
  heading: string;
};

/**
 * Framed live embed for interactive web projects (such as SpeakCoach.live),
 * so recruiters can try the product directly inside the portfolio without clicking away.
 */
export function LiveEmbed({ embed }: { embed: EmbedConfig }) {
  return (
    <section className={`wrap ${s.section}`} aria-label={embed.heading}>
      <div className={s.head}>
        <div>
          <p className={`hand ${s.eyebrow}`}>{embed.eyebrow}</p>
          <h2 className={s.title}>{embed.heading}</h2>
        </div>
        <a href={embed.src} target="_blank" rel="noopener noreferrer" className="link">
          Open full site
        </a>
      </div>
      <div className={s.frame}>
        <div className={s.bar} aria-hidden="true">
          <span className={s.dots}>
            <span />
            <span />
            <span />
          </span>
          <span className={s.url}>{embed.src.replace(/^https?:\/\//, "").replace(/\/$/, "")}</span>
        </div>
        <iframe
          src={embed.src}
          title={embed.title}
          className={s.iframe}
          loading="lazy"
          allow="microphone; clipboard-write"
        />
      </div>
    </section>
  );
}
