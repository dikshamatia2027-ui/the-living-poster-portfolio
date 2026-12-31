import { existsSync, readdirSync } from "node:fs";
import type { NextConfig } from "next";

/**
 * One codebase, two sites. PORTFOLIO picks whose wording is used: "marketing" (the default) or "founders".
 * For "founders", a file in content/founders/ takes the place of the file with the same name in content/.
 */
const portfolio = process.env.PORTFOLIO || "marketing";
if (portfolio !== "marketing" && portfolio !== "founders") {
  throw new Error(`PORTFOLIO is "${portfolio}". It must be "marketing" or "founders".`);
}

const wording: Record<string, string> = {};
if (portfolio === "founders") {
  for (const file of readdirSync("content/founders").filter((f) => f.endsWith(".ts"))) {
    if (!existsSync(`content/${file}`)) throw new Error(`content/founders/${file} replaces nothing: there is no content/${file}.`);
    wording[`@/content/${file.slice(0, -3)}`] = `./content/founders/${file}`;
  }
}

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // its own folder, so both sites can run at once on one computer. Vercel builds each site separately and expects .next
  distDir: portfolio === "founders" && !process.env.VERCEL ? ".next-founders" : ".next",
  turbopack: { resolveAlias: wording },
  // the jewelry page became part of the dropshipping one
  redirects: () => [
    { source: "/projects/anti-tarnish-jewelry", destination: "/projects/dropshipping-challenge", permanent: true },
  ],
};

export default nextConfig;
