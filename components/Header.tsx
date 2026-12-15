"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { nav, site } from "@/content/site";
import { useBarHide } from "./useBarHide";
import { useBarTone } from "./useBarTone";

export function Header() {
  const path = usePathname();
  const bar = useRef<HTMLElement>(null);
  useBarTone(bar);
  useBarHide(bar, path);
  return (
    <header ref={bar} className="header wrap">
      <Link href="/" className="brand" aria-label={`${site.name}, home`}>
        {site.name}
      </Link>
      <nav aria-label="Main">
        <ul>
          {nav.map(({ href, label }) => (
            <li key={href}>
              <Link href={href} aria-current={path === href ? "page" : path.startsWith(href + "/") ? "true" : undefined}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
