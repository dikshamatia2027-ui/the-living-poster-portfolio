import { Questions } from "@/components/home/Questions";
import s from "@/components/home/home.module.css";

/** The six questions a recruiter would ask, just before Contact. Same look as the scene on Home. */
export function BeforeYouAskPage() {
  return (
    <section className={s.scene} aria-label="Before you ask">
      <Questions />
    </section>
  );
}
