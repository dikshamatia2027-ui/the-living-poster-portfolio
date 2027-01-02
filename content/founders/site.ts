import * as base from "../site";
export * from "../site";

export const site: typeof base.site = {
  ...base.site,
  description:
    "Diksha Matia is looking for a Founder’s Office or Chief of Staff role. She led a ₹2.3 crore tender from first outreach to win, and launched an AI app.",
  seeking: "Founder’s Office and Chief of Staff roles.",
};

export const resumePdf: string | null = "/diksha-matia-founders-resume.pdf";
