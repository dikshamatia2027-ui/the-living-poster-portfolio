import Image from "next/image";
import type { ReactNode } from "react";
import type { Media } from "@/content/media";

/** A photo if one has been supplied in content/media.ts, otherwise the illustration. */
export function Picture({
  media,
  art,
  sizes = "(max-width: 800px) 100vw, 50vw",
  className,
  preload,
}: {
  media: Media | null;
  art: ReactNode;
  sizes?: string;
  className?: string;
  preload?: boolean;
}) {
  if (!media) return art;
  return (
    <Image
      className={className}
      src={media.src}
      width={media.width}
      height={media.height}
      alt={media.alt}
      sizes={sizes}
      preload={preload}
      style={{ width: "100%", height: "100%", objectFit: "cover" }}
    />
  );
}
