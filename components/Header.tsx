"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, type MouseEvent } from "react";
import { CONTACT_DRAWER_ID, ContactDrawer } from "@/components/ContactDrawer";
import { nav, resumePdf, site } from "@/content/site";
import { useBarHide } from "./useBarHide";
import { useBarTone } from "./useBarTone";

export function Header() {
  const path = usePathname();
  const bar = useRef<HTMLElement>(null);
  useBarTone(bar);
  useBarHide(bar, path);

  const openContact = (e: MouseEvent<HTMLAnchorElement>) => {
    if (path === "/contact" || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    const drawer = document.getElementById(CONTACT_DRAWER_ID);
    if (!drawer || !("showPopover" in drawer)) return;
    e.preventDefault();
    (drawer as HTMLElement).showPopover();
  };

  return (
    <>
      <header ref={bar} className="header wrap">
        <Link href="/" className="brand" aria-label={`${site.name}, home`}>
          {site.name}
        </Link>
        <nav aria-label="Main">
          <ul>
            {nav.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  onClick={href === "/contact" ? openContact : undefined}
                  aria-haspopup={href === "/contact" && path !== "/contact" ? "dialog" : undefined}
                  aria-current={path === href ? "page" : path.startsWith(href + "/") ? "true" : undefined}
                >
                  {label}
                </Link>
              </li>
            ))}
            {resumePdf && (
              <li>
                <a href={resumePdf} target="_blank" rel="noopener noreferrer">
                  Résumé
                </a>
              </li>
            )}
          </ul>
        </nav>
      </header>
      <ContactDrawer />
    </>
  );
}
