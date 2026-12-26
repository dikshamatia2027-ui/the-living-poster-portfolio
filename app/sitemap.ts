import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { nav } from "@/content/site";
import { tender } from "@/content/work";
import { baseUrl } from "@/lib/url";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...nav.map((n) => n.href), "/before-you-ask", tender.href, ...projects.map((p) => `/projects/${p.slug}`)].map((path) => ({
    url: baseUrl + path,
  }));
}
