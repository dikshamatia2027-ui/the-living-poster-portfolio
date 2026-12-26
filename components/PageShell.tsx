import { ViewTransition, type ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { HoopDoor } from "@/components/HoopDoor";
import { AboutPage } from "@/components/pages/About";
import { BeforeYouAskPage } from "@/components/pages/BeforeYouAsk";
import { ContactPage } from "@/components/pages/Contact";
import { HomePage } from "@/components/pages/Home";
import { ProjectsPage } from "@/components/pages/Projects";
import { ResumePage } from "@/components/pages/Resume";
import { WorkPage } from "@/components/pages/Work";
import { journey } from "@/content/journey";

/** The top of a page, as seen through the hoop on the page before it. */
function Opening({ href }: { href: string }) {
  switch (href) {
    case "/": return <HomePage opening />;
    case "/work": return <WorkPage opening />;
    case "/projects": return <ProjectsPage opening />;
    case "/about": return <AboutPage />;
    case "/resume": return <ResumePage opening />;
    case "/before-you-ask": return <BeforeYouAskPage />;
    case "/contact": return <ContactPage />;
  }
}

/**
 * Wraps every page. Links peel the old page off like a poster layer. Scrolling past the end goes
 * through the hoop instead, which does its own animation, so the peel stays out of the way.
 */
export function PageShell({ children, at }: { children: ReactNode; at?: string }) {
  const stop = at ? journey[at] : undefined;
  const main = <main id="main" tabIndex={-1} style={{ background: "var(--cream)" }}>{children}</main>;
  return (
    <ViewTransition
      enter={{ hoop: "none", default: "sheet-in" }}
      exit={{ hoop: "none", default: "sheet-out" }}
      default="none"
    >
      {at && stop ? (
        <HoopDoor
          at={at}
          stop={stop}
          opening={
            <>
              <Opening href={stop.next} />
              {/* tall windows see a little past it, on to what comes next there */}
              <div style={{ height: "50vh", background: stop.next === "/work" ? "var(--pink)" : "var(--ink)" }} />
            </>
          }
        >
          {main}
        </HoopDoor>
      ) : (
        <div data-page="">{main}<Footer /></div>
      )}
    </ViewTransition>
  );
}
