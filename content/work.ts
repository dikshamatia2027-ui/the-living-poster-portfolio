import type { Beat } from "./story";

export const tender = {
  href: "/work/university-sports-science-centre",
  title: "Upgrading a university sports science centre",
  client: "Tamil Nadu Physical Education and Sports University",
  centre: "High Performance Sports Science Center",
  value: "2.3 crore",
  summary:
    "I led a ₹2.3 crore university tender at Grand Slam Fitness, from the first stakeholder outreach to the win.",
  hook: "One good meeting wasn’t *enough*",
  intro: [
    "Tamil Nadu Physical Education and Sports University wanted to upgrade its High Performance Sports Science Center. The upgrade went to tender.",
    "I led the work on it at Grand Slam Fitness, from the first hello to the win.",
  ],
  beats: [
    {
      label: "hello",
      body: ["It started with outreach. I made the first contact with the university’s stakeholders and opened the conversation about the upgrade."],
    },
    {
      label: "hello again",
      body: ["And again. It took more than one good meeting, so I kept going back and kept the conversation moving."],
    },
    {
      label: "show them",
      body: ["Talking only gets you so far. I took the stakeholders through product demonstrations, so they could see what the upgrade would involve."],
    },
  ] as Beat[],
};

/** The Work page, told in the order it happened. Photos sit next to the part they show. */
const photos = "/images/grand-slam";
export const workStory = {
  hook: "I took a detour *through a lab*",
  start: {
    hook: "It started with *marketing*",
    body: "I got my first marketing internship in 2019, while I was studying life sciences. Two more followed: social media, then healthcare writing.",
  },
  lab: {
    hook: "Then I put on a *lab coat*",
    body: [
      "My first job after a master’s in zoology was at Dabur Research Foundation. I was Deputy Head of the Test Item Control Unit, so I looked after test items, the equipment around them and the paperwork that keeps a lab audit-ready.",
      "I fixed the workflow and coordinated the vendors, and equipment turnaround time dropped by 67%.",
      "I also wrote 6+ standard operating procedures and kept the unit at 100% GLP (good laboratory practice) compliance. It’s good training for explaining things clearly.",
    ],
  },
  slam: {
    hook: "Then I got on the *treadmill*",
    intro: "Grand Slam Fitness sells fitness equipment to institutions. I sold it, and made the marketing that got us into the room.",
    beats: [
      {
        label: "first, the brochure",
        body: [
          "I wrote product brochures and presentations that turned features into customer benefits, and set the content themes and social calendars around what the audience cared about.",
          "Then I took the presentations into the room.",
        ],
        shots: [
          {
            src: `${photos}/presenting.webp`, width: 2000, height: 1333, wide: true, note: "me, with the microphone",
            alt: "Diksha speaking into a microphone to a seated audience that fills the room",
          },
        ],
      },
      {
        label: "then, the rowing machine",
        body: [
          "A brochure can’t tell you what a rowing machine feels like. So I demonstrated the products, and represented the company at 6 national conferences. That opened 20+ enterprise opportunities.",
        ],
        shots: [
          {
            src: `${photos}/rower-demo.webp`, width: 1280, height: 960, wide: true, note: "go on, try it",
            alt: "Diksha standing beside a man in uniform who is trying out a rowing machine",
          },
          {
            src: `${photos}/conference-stall.webp`, width: 800, height: 1066, note: "at our stall",
            alt: "Diksha with two colleagues at a stall signed Grand Slam Fitness, New Delhi, with treadmills behind them",
          },
        ],
      },
      {
        label: "and a lot of listening",
        body: [
          "I ran 15+ targeted marketing campaigns built on customer insight. I also shared quarterly reviews and market insight with our global equipment partners.",
          "Product adoption went up 25%. Targeted prospecting improved conversions by 18%.",
        ],
        shots: [
          {
            src: `${photos}/outdoor-demo.webp`, width: 2000, height: 910, wide: true, note: "talking it through",
            alt: "Diksha holding a tablet, talking with a group in sports and rescue uniforms beside the equipment",
          },
        ],
      },
      {
        label: "where it got us",
        body: ["Partnerships across 50+ institutional clients, growing 32% year on year, and growth opportunities in 11+ cities."],
        shots: [
          {
            src: `${photos}/group.webp`, width: 2000, height: 1333, wide: true, note: "after the session",
            alt: "Diksha with a large group standing together after a session indoors",
          },
        ],
      },
    ] as Beat[],
  },
  now: {
    hook: "Now I’m back in *class*",
    body: [
      "I’m at Masters’ Union, studying how technology and business fit together. I’m a core member of the Moderator Committee, and first runner-up at Startup Weekend.",
      "After this, I want to work in brand or marketing.",
    ],
  },
};

export const grandSlam = {
  company: "Grand Slam Fitness",
  role: "Business Development Executive, Sales & Marketing",
  dates: "January 2024 to June 2026",
  place: "Noida",
  revenue: "4.5 crore+",
  revenueNote: "in annual revenue, across multiple deals",
  intro:
    "I sold to institutions and made the marketing that got us into the room: campaigns, brochures, presentations and social calendars.",
  groups: [
    {
      title: "Winning the room",
      points: [
        "Built partnerships across 50+ institutional clients, with 32% year-on-year growth.",
        "Demonstrated products and represented the company at 6 national conferences, which opened 20+ enterprise opportunities.",
        "Improved conversions by 18% through targeted prospecting.",
      ],
    },
    {
      title: "Reading the audience",
      points: [
        "Ran 15+ targeted marketing campaigns built on customer insight.",
        "Increased product adoption by 25% through quarterly reviews and market insight shared with global OEM partners.",
        "Identified customer segments and growth opportunities across 11+ cities.",
      ],
    },
    {
      title: "Saying it clearly",
      points: [
        "Wrote product brochures and presentations that turned features into customer benefits.",
        "Set content themes and social calendars around what the audience cared about.",
      ],
    },
  ],
};

export const dabur = {
  company: "Dabur Research Foundation",
  role: "Deputy Head, Test Item Control Unit",
  dates: "June 2023 to January 2024",
  place: "Delhi",
  intro:
    "My first job after a master’s in zoology. I looked after test items, the equipment around them and the paperwork that keeps a lab audit-ready.",
  points: [
    "Cut equipment turnaround time by 67% by fixing the workflow and coordinating vendors.",
    "Wrote 6+ standard operating procedures for inventory and product distribution.",
    "Kept the unit at 100% GLP (good laboratory practice) compliance.",
  ],
};

export const mastersUnion = {
  company: "Masters’ Union",
  role: "PGP in Technology & Business Management",
  dates: "2026 to present",
  place: "Gurugram",
  intro: "I’m here now, studying how technology and business fit together.",
  points: ["Core member of the Moderator Committee.", "First runner-up at Startup Weekend."],
};

export const internships = [
  {
    company: "Dr Microbiologist",
    role: "Content Intern",
    year: "2021",
    body: "Wrote 40+ research-backed healthcare articles. Audience engagement rose 20%.",
  },
  {
    company: "Eprise Trends",
    role: "Social Media Intern",
    year: "2020",
    body: "Planned and scheduled 60+ social posts. Audience engagement rose 18%.",
  },
  {
    company: "Writm",
    role: "Marketing Intern",
    year: "2019",
    body: "Worked on targeted content and campaign messaging. Reach rose 25% and sign-ups 20%.",
  },
];

export const education = [
  {
    school: "Masters’ Union, Gurugram",
    degree: "PGP in Technology & Business Management",
    dates: "2026 to present",
    note: "Core member, Moderator Committee. First runner-up, Startup Weekend.",
  },
  {
    school: "Maharaja Sayajirao University, Vadodara",
    degree: "M.Sc. Zoology, minor in Toxicology",
    dates: "2021 to 2023",
    note: "CGPA 7.8/10. First and second place at national research conferences.",
  },
  {
    school: "Hansraj College, University of Delhi",
    degree: "B.Sc. Life Sciences",
    dates: "2018 to 2021",
    note: "CGPA 8.23/10. General Secretary of Terpsichorean, the choreography society.",
  },
];

export const achievements = [
  "National finalist among 3,798 teams, Consulting Consortium, ISB.",
  "First place for research presentation, National Conference on Biotechnology in Drug Delivery.",
  "Second place for research presentation, National Symposium on Pharmaceutical Technologies.",
];

export const leadership = {
  title: "General Secretary, Terpsichorean",
  place: "Choreography society, Hansraj College",
  dates: "2018 to 2020",
  points: [
    "Led end-to-end planning of the annual choreography festival across design, logistics and performance teams.",
    "Secured ₹35K in sponsorships and coordinated 25+ stakeholders.",
  ],
};

export const skills = {
  Marketing: "Campaign management, consumer insights, market research, market expansion",
  Commercial: "B2B sales, business development, key accounts, partnerships, pipeline and stakeholder management",
  Tools: "Microsoft Excel, Microsoft PowerPoint, Canva, Google Analytics",
};
