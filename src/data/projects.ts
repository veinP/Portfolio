export type PortfolioFilter =
  | "All Works"
  | "Project Management"
  | "Software Development"
  | "Graphic Design"
  | "UI/UX Design";

export const portfolioFilters: PortfolioFilter[] = [
  "All Works",
  "Project Management",
  "Software Development",
  "Graphic Design",
  "UI/UX Design",
];

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
  isPlaceholder?: boolean;
}

export interface ProjectMediaHighlight {
  src: string;
  alt: string;
  label: string;
  caption: string;
  objectPosition?: string;
  isPlaceholder?: boolean;
}

export interface ProjectPitchVideo {
  type: "mp4" | "embed" | "placeholder";
  src?: string;
  label?: string;
  title: string;
  caption: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  role: string;
  shortDescription: string;
  overview: string;
  problem?: string;
  solution?: string;
  contributions: string[];
  process: {
    step: string;
    detail: string;
  }[];
  technologies: string[];
  categories: string[];
  filterMatches: Exclude<PortfolioFilter, "All Works">[];
  achievement?: string;
  achievementBadge?: string;
  achievements?: string[];
  thumbnail: string;
  thumbnailFit?: "cover" | "contain";
  screenshots: ProjectScreenshot[];
  mediaHighlights?: ProjectMediaHighlight[];
  pitchVideo?: ProjectPitchVideo;
  links?: {
    github?: string;
    demo?: string;
    demoLabel?: string;
    demoCardLabel?: string;
  };
  isPrimaryPM?: boolean;
  year?: string;
}

export const portfolioSectionCopy = {
  label: "MY PORTFOLIO",
  heading: "Selected Works",
  description:
    "A collection of academic projects, technical experiences, and creative work.",
};

export const projects: ProjectItem[] = [
  {
    slug: "prism",
    title: "PRISM",
    role: "Project Manager & AI Model Developer",
    shortDescription:
      "An AI-driven Android application for nursing injection skills assessment at CIT-U using computer vision and AI-generated feedback.",
    overview:
      "PRISM is an AI-driven Android mobile application developed at Cebu Institute of Technology – University to support nursing injection skills assessment. By combining custom-trained computer vision models with structured, AI-generated feedback, the app helps evaluate hands-on clinical technique consistently.",
    problem:
      "Evaluating hands-on nursing injection procedures requires close instructor observation, which can be time-intensive in large student cohorts and makes timely, repeatable formative feedback difficult to scale.",
    solution:
      "Developed a Flutter Android application powered by a custom-trained Roboflow API computer vision model and Llama 3.3 LLM to detect injection steps and generate clear, actionable assessment feedback.",
    contributions: [
      "Led overall development, milestone planning, and cross-functional team coordination for the AI-driven Android application at CIT-U.",
      "Contributed to custom computer vision model training using the Roboflow API.",
      "Designed application wireframes to keep student practice capture and feedback review intuitive.",
      "Prepared pitch deliverables and presented PRISM at Pitch Perfect 2026, earning 1st Runner-Up.",
    ],
    process: [
      {
        step: "01. Scoping & Alignment",
        detail:
          "Defined core assessment requirements, team roles, and realistic deliverables for the mobile prototype.",
      },
      {
        step: "02. Wireframing & Workflow Design",
        detail:
          "Designed application wireframes so nursing students and instructors could easily run assessments and review structured feedback.",
      },
      {
        step: "03. AI Model Training & Integration",
        detail:
          "Trained custom computer vision models via the Roboflow API and coordinated integration with Flutter and Llama 3.3 LLM.",
      },
      {
        step: "04. Pitch & Validation",
        detail:
          "Prepared presentation decks, demo scripts, and Q&A readiness for Pitch Perfect 2026 at Wildcat Innovation Labs.",
      },
    ],
    technologies: ["Flutter", "Roboflow API", "Llama 3.3 LLM"],
    categories: ["Project Management", "Software Development", "UI/UX Design"],
    filterMatches: [
      "Project Management",
      "Software Development",
      "UI/UX Design",
    ],
    achievement:
      "1st Runner-Up — PitchPerfect 2026, Wildcat Innovation Labs, CIT-U",
    achievementBadge: "1st Runner-Up · PitchPerfect 2026",
    achievements: [
      "1st Runner-Up — PitchPerfect 2026, Wildcat Innovation Labs, CIT-U",
    ],
    thumbnail: "/images/projects/prism-logo-white.png",
    thumbnailFit: "contain",
    screenshots: [
      {
        src: "/images/projects/prism-cover.jpg",
        alt: "PRISM Injection Skills Monitor mobile interface screens",
        caption:
          "PRISM mobile screens showing student selection, live injection angle detection, session review, and AI-assisted feedback.",
        isPlaceholder: false,
      },
    ],
    mediaHighlights: [
      {
        src: "/images/projects/prism-certificate.jpg",
        alt: "Certificate of Recognition — PRISM, 1st Runner-Up at PitchPerfect Season 11 (2026), Wildcat Innovation Labs, CIT-U",
        label: "Certificate",
        caption:
          "Certificate of Recognition — 1st Runner-Up in PitchPerfect Season 11, hosted by Wildcat Innovation Labs, CIT-U (November 25, 2026).",
        isPlaceholder: false,
      },
      {
        src: "/images/projects/prism-competition.jpg",
        alt: "Vein Carmell Pangilinan holding the 1st Runner-Up trophy and certificate at PitchPerfect 2026",
        label: "Competition",
        caption:
          "Receiving the 1st Runner-Up trophy and certificate at PitchPerfect Season 11, Wildcat Innovation Labs, CIT-U.",
        isPlaceholder: false,
      },
    ],
    pitchVideo: {
      type: "embed",
      src: "https://www.youtube.com/embed/eCeJTwbYjfc",
      label: "Video Pitch",
      title: "PRISM — 2-Minute Pitch (PitchPerfect 2026)",
      caption:
        "Official 2-minute video pitch for PRISM presented for PitchPerfect 2026.",
    },
    isPrimaryPM: true,
    year: "2026",
  },
  {
    slug: "roboat",
    title: "RoBoat",
    role: "Project Manager & System Developer",
    shortDescription:
      "An Arduino-based, remote-controlled boat designed to monitor pond water quality through temperature, pH, and total dissolved solids sensors.",
    overview:
      "RoBoat is a hardware-and-software research prototype combining a remote-controlled surface vessel with integrated water quality sensors. Designed for pond monitoring, it measures temperature, pH, and total dissolved solids (TDS) across different points of a body of water.",
    problem:
      "Manual pond water sampling is repetitive and often limited to shoreline access points, making it harder to observe water quality conditions across wider pond areas.",
    solution:
      "Engineered an Arduino Uno–based remote-controlled boat programmed in C++ via Arduino IDE, integrating temperature, pH, and TDS sensors for mobile water quality readings.",
    contributions: [
      "Managed project development, research milestones, team responsibilities, and documentation.",
      "Contributed to system implementation, Arduino C++ programming, and multi-sensor integration.",
      "Conducted performance testing and cost-benefit analysis to evaluate prototype viability.",
      "Presented the research and poster at the Annual Research Congress (July 2023), winning First Place in three categories.",
    ],
    process: [
      {
        step: "01. Research Design",
        detail:
          "Established water quality parameters (temperature, pH, TDS) and hardware requirements for the remote-controlled vessel.",
      },
      {
        step: "02. Hardware & Sensor Integration",
        detail:
          "Assembled the Arduino Uno control architecture and calibrated integrated sensor readings in C++.",
      },
      {
        step: "03. Field Testing & Documentation",
        detail:
          "Conducted pond trials, compiled empirical findings, and produced the research paper and poster.",
      },
      {
        step: "04. Congress Presentation",
        detail:
          "Presented the research findings at the Annual Research Congress, earning three First Place distinctions.",
      },
    ],
    technologies: [
      "Arduino Uno",
      "Arduino IDE",
      "C++",
      "Sensor Integration",
    ],
    categories: ["Project Management", "Research", "System Development"],
    filterMatches: ["Project Management", "Software Development"],
    achievement:
      "First Place — Best Paper, Best Presenter & Best Poster, Annual Research Congress (July 2023)",
    achievementBadge: "1st Place · Best Paper, Presenter & Poster",
    achievements: [
      "First Place — Best Paper, Annual Research Congress (July 2023)",
      "First Place — Best Presenter, Annual Research Congress (July 2023)",
      "First Place — Best Poster, Annual Research Congress (July 2023)",
    ],
    thumbnail: "/images/projects/roboat-cover.jpg",
    screenshots: [
      {
        src: "/images/projects/roboat-cover.jpg",
        alt: "RoBoat Arduino-based remote-controlled pond water monitoring boat during field testing",
        caption:
          "RoBoat prototype deployed during pond water quality field testing.",
        isPlaceholder: false,
      },
    ],
    mediaHighlights: [
      {
        src: "/images/projects/roboat-certificate.jpg",
        alt: "Three 1st Place Certificates of Recognition and Robotics Category medals from the VSU Integrated High School Annual Research Congress 2023",
        label: "Certificate",
        caption:
          "1st Place Certificates & Robotics Category Medals — Best Paper, Best Presenter, and Best Poster at the VSU Integrated High School Annual Research Congress 2023.",
        isPlaceholder: false,
      },
      {
        src: "/images/projects/roboat-competition.jpg",
        alt: "RoBoat team holding 1st Place certificates at the VSU Integrated High School Annual Research Congress 2023",
        label: "Competition",
        caption:
          "Team photo with our 1st Place awards at the VSU Integrated High School Annual Research Congress 2023.",
        objectPosition: "50% 62%",
        isPlaceholder: false,
      },
    ],
    pitchVideo: {
      type: "mp4",
      src: "/videos/roboat-demo.mp4",
      title: "RoBoat — Prototype Demo & Field Testing Video",
      caption:
        "RoBoat remote-controlled pond water quality monitoring boat in action.",
    },
    isPrimaryPM: true,
    year: "2023",
  },
  {
    slug: "reserbayan",
    title: "ReserBayan",
    role: "Frontend Developer",
    shortDescription:
      "A role-based civic platform supporting 30 barangay document types and automated administrative approvals.",
    overview:
      "ReserBayan is a role-based civic platform built to modernize barangay services, supporting 30 barangay document types and automating administrative approval workflows for residents and local officials.",
    problem:
      "Paper-based barangay document processing often leads to long queues, unclear request statuses, and manual record-keeping bottlenecks across dozens of certificate and clearance types.",
    solution:
      "Developed a responsive, role-based web interface with Next.js, React, Tailwind CSS, and Framer Motion connected to a Spring Boot and MySQL backend to digitize 30 barangay document workflows and automate approvals.",
    contributions: [
      "Contributed to frontend development of role-based interfaces supporting 30 barangay document types.",
      "Built responsive UI components and smooth interactions for automated administrative approval flows using Next.js, React, Tailwind CSS, and Framer Motion.",
      "Collaborated with backend developers to integrate Spring Boot and MySQL APIs, earning Top 10 Finalist recognition in the Student Track of Cebu SolutionsFest 2026.",
    ],
    process: [
      {
        step: "01. User Flow & UI Architecture",
        detail:
          "Structured role-specific views for residents and barangay officials to keep document tracking clear.",
      },
      {
        step: "02. Frontend Engineering",
        detail:
          "Implemented responsive Next.js and React screens styled with Tailwind CSS and subtle Framer Motion transitions.",
      },
      {
        step: "03. Integration & Finalist Pitch",
        detail:
          "Connected frontend workflows with Spring Boot endpoints and showcased the platform at Cebu SolutionsFest 2026.",
      },
    ],
    technologies: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Framer Motion",
      "Spring Boot",
      "MySQL",
    ],
    categories: ["Software Development", "UI/UX Design"],
    filterMatches: ["Software Development", "UI/UX Design"],
    achievement: "Top 10 Finalist (Student Track) — Cebu SolutionsFest 2026",
    achievementBadge: "Top 10 Finalist · Cebu SolutionsFest 2026",
    achievements: ["Top 10 Finalist (Student Track) — Cebu SolutionsFest 2026"],
    thumbnail: "/images/projects/reserbayan-cover.png",
    thumbnailFit: "contain",
    screenshots: [
      {
        src: "/images/projects/reserbayan-cover.png",
        alt: "ReserBayan brand logo",
        caption: "ReserBayan — role-based civic document platform.",
        isPlaceholder: false,
      },
    ],
    mediaHighlights: [
      {
        src: "/images/projects/reserbayan-certificate.jpg",
        alt: "Cebu SolutionsFest 2026 Certificate of Participation — Student Track (ReserBayarn?)",
        label: "Certificate",
        caption:
          "Certificate of Participation — Student Track Finalist at Cebu SolutionsFest 2026 (June 17, 2026, CIT-U).",
        isPlaceholder: false,
      },
      {
        src: "/images/projects/reserbayan-competition.jpg",
        alt: "ReserBayan team at Cebu SolutionsFest 2026 Pitching Finals at CIT University",
        label: "Competition",
        caption:
          "Team photo at the Cebu SolutionsFest 2026 Pitching Finals, Cebu Institute of Technology – University.",
        objectPosition: "50% 45%",
        isPlaceholder: false,
      },
    ],
    pitchVideo: {
      type: "embed",
      src: "https://www.youtube.com/embed/iRanegHT56k",
      label: "Video Pitch",
      title: "ReserBayan — Video Pitch (Cebu SolutionsFest 2026)",
      caption:
        "Video pitch presentation for ReserBayan at Cebu SolutionsFest 2026.",
    },
    links: {
      demo: "https://reserbayan.vercel.app/",
    },
    year: "2026",
  },
  {
    slug: "featherless",
    title: "Featherless",
    role: "Game Developer & Asset Designer",
    shortDescription:
      "A narrative-driven 2D adventure built for the UPCS Game Jam, following Ducky across dangerous lands guided by a missing father's journal.",
    overview:
      "Featherless was built for the UPCS Game Jam, a contest held at the University of the Philippines Cebu where teams developed, submitted, and presented their games live at an exhibition booth for judging.\n\nThe game follows Ducky, a young duck crossing dangerous lands to save a dying mother, guided only by a journal their missing father left behind. The further you go, the more the truth unravels. It's not about monsters or curses. It's about abandonment.",
    contributions: [
      "Contributed backend game development logic in Lua with LÖVE2D.",
      "Designed custom 2D pixel art assets and visual effects for the game world.",
      "Handled sound design and curated scene-by-scene audio to match the story's emotional tone.",
      "Collaborated during the UPCS Game Jam at UP Cebu and presented Featherless live at the exhibition booth for judging.",
    ],
    process: [
      {
        step: "01. Narrative & Concept",
        detail:
          "Outlined the story arc, character motivation, and core adventure mechanics for the jam theme.",
      },
      {
        step: "02. Asset Creation & Gameplay",
        detail:
          "Illustrated custom 2D assets while coding movement, dialogue, and interactions in LÖVE2D.",
      },
      {
        step: "03. Playtesting & Polish",
        detail:
          "Refined pacing, visual details, and controls for final game jam submission.",
      },
    ],
    technologies: ["Lua", "LÖVE2D"],
    categories: ["Software Development", "Graphic Design"],
    filterMatches: ["Software Development", "Graphic Design"],
    thumbnail: "/images/projects/featherless-cover.jpg",
    screenshots: [
      {
        src: "/images/projects/featherless-cover.jpg",
        alt: "Featherless pixel art title screen",
        caption: "Featherless pixel art title screen created for the UPCS Game Jam.",
        isPlaceholder: false,
      },
    ],
    mediaHighlights: [
      {
        src: "/images/projects/featherless-stage.jpg",
        alt: "Featherless team on stage in front of the UPCS Game Jam backdrop",
        label: "Competition",
        caption: "Team photo on stage at the UPCS Game Jam.",
        objectPosition: "50% 58%",
        isPlaceholder: false,
      },
      {
        src: "/images/projects/featherless-competition.jpg",
        alt: "Featherless team at the UPCS Game Jam showcase booth",
        label: "Showcase Booth",
        caption:
          "Showcasing Featherless at the UPCS Game Jam booth with the team.",
        objectPosition: "50% 55%",
        isPlaceholder: false,
      },
    ],
    pitchVideo: {
      type: "mp4",
      src: "/videos/featherless-demo.mp4",
      label: "Gameplay Demo",
      title: "Featherless — Gameplay Demo (UPCS Game Jam)",
      caption:
        "Gameplay walkthrough of Featherless created for the UPCS Game Jam.",
    },
    links: {
      demo: "https://veinp.itch.io/featherless",
      demoLabel: "Play Featherless on itch.io",
      demoCardLabel: "Play on itch.io",
    },
  },
  {
    slug: "stillness",
    title: "StillNess",
    role: "Full-Stack Developer",
    shortDescription:
      "A full-stack meditation and wellness session booking platform built across Web, Android Mobile, and a Spring Boot REST API.",
    overview:
      "StillNess is a full-stack meditation and wellness session booking platform built across Web, Android Mobile, and a Spring Boot REST API (IT342). Users can discover, book, and pay for mindfulness, yoga, and breathwork sessions, while instructors and administrators manage sessions, track attendees, and review payments from a dedicated portal.",
    problem:
      "Coordinating wellness class discovery, spot reservations, payments, and instructor rosters across both web and mobile clients often fragments user experience when authentication, booking states, and admin management live in disconnected tools.",
    solution:
      "Built a unified Spring Boot REST API backing both Web and Android clients — featuring JWT + refresh token authentication, Google OAuth2 sign-in, Stripe sandbox checkout, SMTP email notifications, and role-based Instructor/Admin portals.",
    contributions: [
      "Implemented email/password authentication with JWT + refresh tokens, Google OAuth2 sign-in, and role-based access control (ROLE_USER vs. ROLE_INSTRUCTOR).",
      "Built session discovery and detail views showcasing session type, schedule, capacity, location, pricing, instructor info, thumbnails, and daily mindfulness quotes.",
      "Integrated Stripe (sandbox) checkout for session bookings alongside personal booking management and automated SMTP email notifications.",
      "Developed the Instructor / Admin Portal for creating and updating sessions, tracking attendees, and monitoring payments.",
    ],
    process: [
      {
        step: "01. Auth & Role Architecture",
        detail:
          "Designed secure JWT + refresh token flows, Google OAuth2 login, and strict ROLE_USER and ROLE_INSTRUCTOR route permissions.",
      },
      {
        step: "02. Session Discovery & Booking Flow",
        detail:
          "Built searchable wellness session listings, detail pages, daily mindfulness quotes, and real-time seat reservation workflows.",
      },
      {
        step: "03. Payments & Notifications",
        detail:
          "Integrated Stripe sandbox checkout and SMTP email confirmations so learners receive immediate booking updates.",
      },
      {
        step: "04. Instructor & Admin Portal",
        detail:
          "Created management views for sessions, attendee rosters, and payment monitoring across Web and Android clients.",
      },
    ],
    technologies: [
      "Java",
      "Spring Boot",
      "REST APIs",
      "React",
      "Android",
      "Google OAuth2",
      "JWT",
      "Stripe",
    ],
    categories: ["Software Development", "UI/UX Design"],
    filterMatches: ["Software Development", "UI/UX Design"],
    thumbnail: "/images/projects/stillness-cover.png",
    screenshots: [
      {
        src: "/images/projects/stillness-cover.png",
        alt: "StillNess wellness platform brand cover",
        caption: "StillNess — meditation and wellness session booking platform.",
        isPlaceholder: false,
      },
    ],
    links: {
      demo: "https://still-ness.vercel.app/",
    },
  },
  {
    slug: "mediserve",
    title: "MediServe",
    role: "Project Manager & Full-Stack Developer",
    shortDescription:
      "A Django barangay community health portal giving residents — especially senior citizens and PWDs — online access to free medicines, priority queuing, and delivery tracking.",
    overview:
      "MediServe is a Django 5.2 barangay community health portal designed to give residents — especially senior citizens, PWDs, and low-income households — streamlined online access to free medicines, delivery tracking, and health advisories, while equipping health center staff with modular tools to manage FEFO inventory, priority queues, orders, and announcements.",
    problem:
      "Barangay residents — particularly senior citizens and PWDs — often face long in-person queues and limited visibility into free medicine availability, while health center staff must manually track expiring batches, enforce safety limits, and coordinate deliveries.",
    solution:
      "Built a 6-app modular Django 5.2 portal backed by PostgreSQL on Supabase (deployed via Gunicorn + WhiteNoise on Render) featuring ID-verified Senior/PWD priority queuing, FEFO batch inventory with safety policy enforcement, live delivery tracking, 30-day auto-archiving health advisories, and staff analytics.",
    contributions: [
      "Led project management and full-stack architecture across 6 modular Django apps (accounts, medicine, orders, announcements, analytics, and adminpanel).",
      "Built custom email-based role accounts with barangay address fields and Senior Citizen, PWD, and Barangay ID uploads.",
      "Implemented FEFO (First-Expired, First-Out) batch inventory tracking with safety rules blocking antibiotics, restricting orders to non-prescription medicines, enforcing 3-day/1-week supply caps, and flagging batches expiring within 30 days.",
      "Engineered Priority Queuing that automatically places verified Senior Citizen and PWD requests ahead of regular orders, plus multi-stage delivery tracking, staff announcements, and analytics dashboards.",
    ],
    process: [
      {
        step: "01. Modular Architecture & Accounts",
        detail:
          "Structured MediServe into 6 Django apps with custom email-based user/admin accounts, full address data, and ID document uploads.",
      },
      {
        step: "02. FEFO Inventory & Safety Rules",
        detail:
          "Implemented Medicine and MedicineBatch models enforcing First-Expired First-Out dispensing, antibiotic blocking, supply caps, and 30-day expiry alerts.",
      },
      {
        step: "03. Priority Queue & Delivery Tracking",
        detail:
          "Built automated Senior/PWD priority queuing, order lifecycle tracking (Pending to Completed), driver assignment, and resident delivery updates.",
      },
      {
        step: "04. Advisories, Analytics & Deployment",
        detail:
          "Added auto-archiving health advisories, staff analytics dashboards, PostgreSQL via Supabase, and production deployment with Gunicorn + WhiteNoise on Render.",
      },
    ],
    technologies: [
      "Python",
      "Django 5.2",
      "PostgreSQL",
      "Supabase",
      "HTML/CSS/JS",
      "Gunicorn",
      "WhiteNoise",
      "Render",
    ],
    categories: ["Project Management", "Software Development"],
    filterMatches: ["Project Management", "Software Development"],
    thumbnail: "/images/projects/mediserve-cover.png",
    thumbnailFit: "contain",
    screenshots: [
      {
        src: "/images/projects/mediserve-cover.png",
        alt: "MediServe community health portal brand cover",
        caption: "MediServe — Django barangay community health portal.",
        isPlaceholder: false,
      },
    ],
    links: {
      demo: "https://csit327-g5-mediserve.onrender.com/accounts/login/",
    },
    isPrimaryPM: true,
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
