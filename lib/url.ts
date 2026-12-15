import { site } from "@/content/site";

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const baseUrl = site.url ?? (host ? `https://${host}` : "http://localhost:3000");
