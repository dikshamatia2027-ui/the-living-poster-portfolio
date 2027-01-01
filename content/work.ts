import type { Beat } from "@/content/story";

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
    "Tamil Nadu Physical Education and Sports University was planning to upgrade its High Performance Sports Science Center.",
    "I led the B2G effort for Grand Slam Fitness, from mapping South India to winning the ₹2.3 crore tender.",
  ],
  beats: [
    {
      label: "map the market",
      body: [
        "Right after finishing my training at Grand Slam Fitness, I took charge of the **B2G segment** and looked for markets where sports science equipment had strong demand but our presence was still low. **South India** stood out.",
        "For **10 to 15 days**, I mapped every booming southern city: the **top 10 sports science centres, hospitals, universities, and upcoming government initiatives**. Then I reached out to each one and asked to meet in person.",
      ],
    },
    {
      label: "six cities, face to face",
      body: [
        "I travelled across **Chennai, Puducherry, Kovalam, Trivandrum, Bengaluru, and Hyderabad** to meet decision-makers directly. One of those visits was **Tamil Nadu Physical Education and Sports University**.",
        "I met the **Head of the Sports Science Department, the Head of Exercise Physiology, and the Dean**, learned about their planned centre upgrade, and shared our proposal.",
      ],
    },
    {
      label: "the real hurdle",
      body: [
        "Back in Delhi, two challenges were clear. **Government procurement moves slowly**, and trusting a brand that was new to them with a budget this size was a big ask.",
        "I stayed in touch **every two weeks**, not with generic follow-ups, but with real updates on our technology and product upgrades.",
      ],
    },
    {
      label: "show them",
      body: [
        "To earn their confidence, I leaned on evidence. I shared **published research papers and articles** backing the equipment, invited their team to **see the machines in person**, and set up **direct online meetings with our global OEM partners**.",
        "That sustained, proof-led effort paid off. The university released the **₹2.3 crore tender**, and **Grand Slam Fitness won the award**.",
      ],
      shots: [
        {
          src: "/images/grand-slam/tn-evolution-hpc.webp",
          width: 2000,
          height: 1413,
          wide: true,
          note: "Evolution of High Performance Centre",
          alt: "Evolution of High Performance Centre at Tamil Nadu Physical Education and Sports University, showing the construction stages and completed strength, turf and cardio floor",
        },
        {
          src: "/images/grand-slam/tn-evolution-ceb.webp",
          width: 2000,
          height: 1413,
          wide: true,
          note: "Evolution of Centre of Excellence in Biomechanics",
          alt: "Evolution of Centre of Excellence in Biomechanics at Tamil Nadu Physical Education and Sports University, showing the site build, exterior view, indoor court and motion-capture lab",
        },
      ],
    },
  ] as Beat[],
};

/** The Work page, told in the order it happened. Photos sit next to the part they show. */
const photos = "/images/grand-slam";
export const workStory = {
  hook: "I’m moving from sales *to marketing*",
  start: {
    hook: "I met *marketing* first",
    body: "My first marketing internship was in 2019, while I was studying life sciences. Three more followed. I got people to sign up, kept them engaged, and made hard science easy to read.",
  },
  lab: {
    hook: "Then I put on a *lab coat*",
    body: [
      "My first job after a master’s in zoology was at Dabur Research Foundation. I was Deputy Head of the Test Item Control Unit, so I looked after test items, the equipment around them and the paperwork that keeps a lab audit-ready.",
      "Equipment was taking too long to come back into use. I fixed the workflow, coordinated the vendors and sorted out the issues, and turnaround time dropped by 67%.",
      "I also wrote 6+ standard operating procedures. The lab taught me two things I still use: check before you claim, and write it so nobody has to ask twice.",
    ],
  },
  slam: {
    hook: "Then sales taught me *people*",
    intro: "Grand Slam Fitness sells sports science equipment to institutions. My job was to find the right customers, give them a clear reason to care, and close the deal. It’s where I learned what makes people say yes.",
    beats: [
      {
        label: "first, the selling",
        body: [
          "A brochure can’t tell you what a rowing machine feels like. So I demonstrated the products in person and represented the company at national conferences. That generated 20+ enterprise opportunities.",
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
        label: "then, the telling",
        body: [
          "A spec sheet tells you what a machine does. It doesn’t tell you why you need it. So I wrote brochures and sales presentations that did, and planned content themes and social calendars around what our audience cared about.",
          "Then I presented them myself.",
        ],
        shots: [
          {
            src: `${photos}/presenting.webp`, width: 2000, height: 1333, wide: true, note: "me, with the microphone",
            alt: "Diksha speaking into a microphone to a seated audience that fills the room",
          },
        ],
      },
      {
        label: "the marketing side",
        body: [
          "Working out why people choose one thing over another. I ran targeted marketing campaigns, using what we knew about customers to bring in more qualified leads. I also shared market insights and quarterly business reviews with our global equipment partners.",
          "Product adoption went up 25%. Targeted prospecting and stronger relationships improved sales conversions by 18%.",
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
        body: ["Partnerships across 50+ institutional clients, 32% growth year on year, and a wider presence across 11+ cities."],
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
    hook: "Now I’m making the *pivot*",
    body: [
      "Working directly with buyers across 11+ cities showed me what actually makes them trust a brand.",
      "That’s why I’m at Masters’ Union, studying how technology and business fit together. I’m a core member of the Moderator Committee, and first runner-up at Startup Weekend.",
      "Next, I want a brand or marketing role where I can take a campaign from the first customer insight to the final result.",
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
      title: "Reading the audience",
      points: [
        "Ran targeted marketing campaigns, using customer insights to bring in more qualified leads.",
        "Increased product adoption by 25% through quarterly reviews and market insight shared with global OEM partners.",
        "Expanded market presence across 11+ cities by identifying key customer segments and regional opportunities.",
      ],
    },
    {
      title: "Saying it clearly",
      points: [
        "Wrote product brochures and sales presentations that turned product benefits into clear, customer-led messages.",
        "Kept the brand consistent with content themes and social calendars matched to audience interests.",
      ],
    },
    {
      title: "Winning the room",
      points: [
        "Built partnerships across 50+ institutional clients, with 32% year-on-year growth.",
        "Demonstrated products and represented the company at national conferences, which generated 20+ enterprise opportunities.",
        "Improved sales conversions by 18% through targeted prospecting and relationship-driven sales.",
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
    year: "Dec 2020 to Jan 2021",
    body: "Produced 40+ research-backed healthcare articles online by translating complex science into reader-friendly, SEO-optimised content.",
  },
  {
    company: "Eprise Trends",
    role: "Social Media Intern",
    year: "Sep to Oct 2019",
    body: "Planned and published 60+ social posts for an apparel label. Audience engagement rose 18%.",
  },
  {
    company: "Writm",
    role: "Social Media Marketing Intern",
    year: "Jun to Jul 2019",
    body: "Grew user sign-ups by 20% and campaign reach by 25% through targeted social content, and co-created a social strategy of up to 20 days for its app launch.",
  },
  {
    company: "Woovly",
    role: "Social Media Marketing Intern",
    year: "Feb to Apr 2019",
    body: "Drove user enrolment through audience-acquisition tasks and created videos on bucket-list themes across multiple campaign rounds.",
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
    note: "CGPA 8.23/10. Core Member of Terpsichorean, the choreography dance society.",
  },
];

export const achievements = [
  "National finalist among 3,798 teams, Consulting Consortium, ISB.",
  "First place for poster presentation, National Conference on Biotechnology in Drug Delivery, Saurashtra University.",
  "Second place for oral presentation, National Symposium on Pharma Technologies & Infertility, Gujarat University.",
];

export const leadership = {
  title: "Core Member, Terpsichorean",
  place: "Choreography dance society, Hansraj College",
  dates: "2018 to 2020",
  points: [
    "Delivered the annual choreography festival by leading end-to-end planning across design, logistics and performers.",
    "Secured ₹35K in sponsorships by negotiating corporate partnerships and commercial collaborations.",
    "Coordinated 25+ stakeholders, including sponsors, vendors and operations teams.",
  ],
};

export const volunteering = {
  title: "Volunteer Teacher, Leaders For Tomorrow",
  place: "Delhi",
  dates: "Aug 2017 to Mar 2019",
  points: [
    "Taught underprivileged children social and life skills alongside their academics to support all-round development.",
  ],
};

export const skills = {
  "Marketing & Insights": "Campaign management, market research, consumer insights, market expansion, stakeholder management",
  "Sales & Accounts": "B2B sales, business & partnership development, key account management, pipeline management",
  Tools: "Microsoft Excel, Microsoft PowerPoint, Canva, Google Analytics",
};
