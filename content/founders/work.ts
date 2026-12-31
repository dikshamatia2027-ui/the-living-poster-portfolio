import * as base from "../work";
export * from "../work";

const { start, lab, slam } = base.workStory;
const [selling, telling, campaigns, results] = slam.beats;

export const workStory: typeof base.workStory = {
  hook: "I find what’s stuck *and fix it*",
  start: {
    ...start,
    hook: "I started with *four internships*",
    body: "I did them between 2019 and 2021, while I was studying life sciences. I got people to sign up, kept them engaged, and made hard science easy to read.",
  },
  lab: {
    ...lab,
    hook: "Then I fixed *how a lab ran*",
    body: [
      "At Dabur Research Foundation, I was Deputy Head of the Test Item Control Unit, managing a team of 4 to 5 people and coordinating inventory and distribution of research material across departments.",
      "Equipment was taking too long to come back into use. I fixed the workflow, coordinated the vendors and sorted out the issues, and turnaround time dropped by 67%.",
      "I also wrote 6+ standard operating procedures. The role taught me coordination, process discipline and operational ownership.",
    ],
  },
  slam: {
    hook: "Then I did *five jobs in one*",
    intro: "Grand Slam Fitness sells sports science equipment to institutions. My title said sales and marketing. The work was strategy, operations, marketing, partnerships and sales.",
    beats: [
      {
        label: "strategy",
        body: ["I took charge of selling to government institutions and looked for where demand was strong but we were not. I mapped South India city by city, then went there. We grew our presence across 11+ cities."],
      },
      {
        ...selling, label: "operations",
        body: ["I set up the meetings, demonstrated the machines in person and represented the company at national conferences. That generated 20+ enterprise opportunities."],
      },
      {
        ...telling, label: "marketing",
        body: ["I ran 15+ targeted campaigns, and wrote the brochures and sales presentations. Then I presented them myself."],
      },
      {
        ...campaigns, label: "partnerships",
        body: ["I ran quarterly business reviews with our global equipment partners and told them what customers were saying. Product adoption went up 25%."],
      },
      {
        ...results, label: "sales",
        body: [`I led a ₹${base.tender.value} university tender to the win. Sales conversions improved by 18%, and we built partnerships across 50+ institutional clients, with 32% growth year on year.`],
      },
    ],
  },
  now: {
    hook: "Now I want to do it *for a founder*",
    body: [
      "I’m at Masters’ Union, studying how technology and business fit together. I’m a core member of the Moderator Committee, and first runner-up at Startup Weekend.",
      "Next, I want a Founder’s Office or Chief of Staff role, where I can take on what matters most that week and see it through.",
    ],
  },
};
