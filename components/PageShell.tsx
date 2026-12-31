import { ViewTransition, type ReactNode } from "react";
import { Footer } from "@/components/Footer";

/**
 * Wraps every page. Links peel the old page off like a poster layer.
 * Only the Home hero uses the hula hoop animation; other pages end cleanly at the footer.
 */
export function PageShell({ children, at }: { children: ReactNode; at?: string }) {
  return (
    <ViewTransition
      enter={{ hoop: "none", default: "sheet-in" }}
      exit={{ hoop: "none", default: "sheet-out" }}
      default="none"
    >
      <div data-page="">
        <main id="main" tabIndex={-1} style={{ background: "var(--cream)" }}>{children}</main>
        <Footer call={at === "/"} />
      </div>
    </ViewTransition>
  );
}
