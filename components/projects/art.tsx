import { Picture } from "@/components/Picture";
import { Flamingos } from "@/components/art/Flamingos";
import { Frog } from "@/components/art/Frog";
import { NightStall } from "@/components/art/NightStall";
import { Radar } from "@/components/art/Radar";
import { media } from "@/content/media";
import type { ProjectSlug } from "@/content/projects";

export function ProjectArt({ slug, decorative, preload }: { slug: ProjectSlug; decorative?: boolean; preload?: boolean }) {
  const t = (title: string) => (decorative ? undefined : title);
  switch (slug) {
    case "consumer-gossip":
      return <Flamingos title={t("Illustration of one flamingo whispering to another")} />;
    case "consumer-gossip-radar":
      return <Radar title={t("Illustration of a cut-paper radar dish sending out signal arcs and weekly notes")} />;
    case "speakcoach-live":
      return <Picture preload={preload} media={media.speakCoach} art={<Frog title={t("Illustration of a frog in a bow tie speaking into a microphone")} />} />;
    case "dropshipping-challenge":
      return <Picture preload={preload} media={media.dropshipping} art={<NightStall title={t("Illustration of a magpie selling necklaces at a night stall, with a sign that says Excuse me brother and a toy car asleep in front")} />} />;
    case "krave-gtm":
      return <Picture preload={preload} media={media.kraveCover} art={null} />;
  }
}
