import { Picture } from "@/components/Picture";
import { Flamingos } from "@/components/art/Flamingos";
import { Frog } from "@/components/art/Frog";
import { Magpie } from "@/components/art/Magpie";
import { Parcels } from "@/components/art/Parcels";
import { media } from "@/content/media";
import type { ProjectSlug } from "@/content/projects";

export function ProjectArt({ slug, decorative, preload }: { slug: ProjectSlug; decorative?: boolean; preload?: boolean }) {
  const t = (title: string) => (decorative ? undefined : title);
  switch (slug) {
    case "consumer-gossip":
      return <Flamingos title={t("Illustration of one flamingo whispering to another")} />;
    case "speakcoach-live":
      return <Picture preload={preload} media={media.speakCoach} art={<Frog title={t("Illustration of a frog in a bow tie speaking into a microphone")} />} />;
    case "dropshipping-challenge":
      return <Picture preload={preload} media={media.dropshipping} art={<Parcels title={t("Illustration of parcels on parachutes, one of them holding a necklace")} />} />;
    case "anti-tarnish-jewelry":
      return <Picture preload={preload} media={media.jewelry} art={<Magpie title={t("Illustration of a magpie holding a gold necklace in its beak")} />} />;
    case "krave-gtm":
      return <Picture preload={preload} media={media.kraveCover} art={null} />;
  }
}
