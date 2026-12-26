import { Bookshelf } from "@/components/Bookshelf";
import { Cut } from "@/components/Cut";
import { Picture } from "@/components/Picture";
import { Dog } from "@/components/art/Small";
import { Questions } from "@/components/home/Questions";
import homeStyles from "@/components/home/home.module.css";
import { intro } from "@/content/about";
import { media } from "@/content/media";
import { social } from "@/content/site";
import s from "@/app/about/about.module.css";

/** `opening` stops after the top screen. It is what the previous page's hoop opens on to. */
export function AboutPage({ opening }: { opening?: boolean }) {
  return (
    <>
      <section className={`wrap ${s.wall}`}>
        <div className={s.intro}>
          <h1><Cut seed={6}>About</Cut></h1>
          {intro.map((p) => <p key={p}>{p}</p>)}
          <p className={`hand ${s.hint}`}>take something off the shelf</p>
          {media.fosterCat && (
            <div className={s.catPhoto}><Picture media={media.fosterCat} art={null} sizes="260px" /></div>
          )}
        </div>
        <Bookshelf />
      </section>

      {media.terpsichoreanEvent && (
        <section className={`wrap ${s.event}`}>
          <div className="settle"><Picture media={media.terpsichoreanEvent} art={null} sizes="100vw" /></div>
        </section>
      )}

      <section className={`wrap ${s.rest}`}>
        <div className={s.words}>
          <h2 className="h2">Off the clock</h2>
          <p className="lede">Music, cooking, books, and whichever animal I’m fostering.</p>
          <a href={social.instagram.href} className="link">{social.instagram.handle} on Instagram</a>
        </div>
        <div className={s.dog}>
          <Picture media={media.fosterDog} art={<Dog title="Illustration of a tan and white dog in a red spotted bandana" />} sizes="480px" />
        </div>
      </section>

      {!opening && (
        <section className={homeStyles.scene} aria-label="Before you ask">
          <Questions />
        </section>
      )}
    </>
  );
}
