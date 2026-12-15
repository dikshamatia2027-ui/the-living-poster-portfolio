import type { CSSProperties } from "react";
import { rng } from "@/lib/wobble";

/** Text set as loose, hand-cut letters. Screen readers get the plain string. */
export function Cut({ children, seed = 1, loose = 1 }: { children: string; seed?: number; loose?: number }) {
  const r = rng(seed + children.length);
  return (
    <>
      <span className="sr-only">{children}</span>
      <span className="cut" aria-hidden="true">
        {children.split(" ").map((word, w) => (
          <span key={w}>
            {w > 0 && " "}
            <b>
              {[...word].map((ch, i) => (
                <i
                  key={i}
                  style={
                    {
                      "--r": ((r() - 0.5) * 5 * loose).toFixed(2),
                      "--y": ((r() - 0.5) * 0.045 * loose).toFixed(3),
                    } as CSSProperties
                  }
                >
                  {ch}
                </i>
              ))}
            </b>
          </span>
        ))}
      </span>
    </>
  );
}
