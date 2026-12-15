import type { ReactNode } from "react";

/** Decorative by default. Pass `title` to expose the drawing as an image. */
export function Svg({
  box,
  className,
  title,
  slice,
  children,
}: {
  box: string;
  className?: string;
  title?: string;
  slice?: boolean;
  children: ReactNode;
}) {
  return (
    <svg
      viewBox={box}
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio={slice ? "xMidYMid slice" : undefined}
      {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}
    >
      {children}
    </svg>
  );
}
