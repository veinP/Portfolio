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
    role: "Project Manager",
    shortDescription:
      "An AI-driven Android application designed to support nursing injection skills assessment using computer vision and AI-generated feedback.",
    overview:
      "PRISM is an AI-assisted Android mobile application created to support nursing students and instructors during injection skills assessment. By combining computer vision detection with structured, AI-generated feedback, the platform helps standardize practice evaluation and reinforce clinical technique.",
    problem:
      "Evaluating hands-on nursing injection procedures requires close instructor observation, which can be time-intensive in large student cohorts and makes timely, repeatable formative feedback difficult to scale.",
    solution:
      "The team developed a mobile workflow built with Flutter that analyzes injection technique through Roboflow computer vision models and synthesizes clear, actionable assessment guidance powered by Llama 3.3 LLM.",
    contributions: [
      "Led overall project planning, milestone coordination, and cross-functional alignment between technical development and UI/UX workstreams.",
      "Organized project documentation, pitch materials, and competition deliverables for Wildcat Innovation Labs.",
      "Facilitated team communication, scope prioritization, and sprint check-ins to keep the prototype on schedule for PitchPerfect 2026.",
      "Presented the product vision, user workflow, and value proposition to judges.",
    ],
    process: [
      {
        step: "01. Scoping & Alignment",
        detail:
          "Defined core assessment requirements, team roles, and realistic deliverables for the mobile prototype.",
      },
      {
        step: "02. Interface & Workflow Design",
        detail:
          "Coordinated user-centered screens so nursing learners could easily capture practice sessions and review structured feedback.",
      },
      {
        step: "03. AI & Mobile Integration",
        detail:
          "Tracked integration progress across Flutter, Roboflow computer vision inference, and Llama 3.3 LLM feedback generation.",
      },
      {
        step: "04. Pitch & Validation",
        detail:
          "Prepared presentation decks, demo scripts, and Q&A readiness for PitchPerfect 2026.",
      },
    ],
    technologies: ["Flutter", "Roboflow", "Llama 3.3 LLM"],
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
      "Coordinated research milestones, team responsibilities, hardware testing schedules, and paper documentation.",
      "Assisted in system development, Arduino C++ programming, and multi-sensor integration.",
      "Led research presentation preparation, poster design coordination, and oral defense delivery at the Annual Research Congress.",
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
      "A role-based civic platform that digitizes barangay document requests and streamlines administrative approvals.",
    overview:
      "ReserBayan is a civic-tech web application built to modernize how barangay residents request official documents and how local officials review and approve them through role-based dashboards.",
    problem:
      "Paper-based barangay document processing often leads to long queues, unclear request statuses, and manual record-keeping bottlenecks.",
    solution:
      "Developed a responsive, role-based web interface with Next.js, React, Tailwind CSS, and Framer Motion connected to a Spring Boot and MySQL backend to digitize document submissions and approval workflows.",
    contributions: [
      "Built responsive, accessible frontend interfaces for resident requests and role-based administrative workflows.",
      "Implemented clean UI components and smooth micro-interactions using Tailwind CSS and Framer Motion.",
      "Collaborated with backend developers to integrate Spring Boot and MySQL APIs ahead of Cebu SolutionsFest 2026.",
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
    achievement: "Student Track Finalist — Cebu SolutionsFest 2026",
    achievementBadge: "Finalist · Cebu SolutionsFest 2026",
    achievements: ["Student Track Finalist — Cebu SolutionsFest 2026"],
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
      src: "https://www.youtube.com/embed/CSz3v4WSpW0",
      label: "Video Pitch",
      title: "ReserBayan — Video Pitch (Cebu SolutionsFest 2026)",
      caption:
        "Video pitch presentation for ReserBayan at Cebu SolutionsFest 2026.",
    },
    year: "2026",
  },
  {
    slug: "featherless",
    title: "Featherless",
    role: "Game Developer, Asset & Sound Designer",
    shortDescription:
      "A narrative-driven 2D adventure built for the UPCS Game Jam, following Ducky across dangerous lands guided by a missing father's journal.",
    overview:
      "Featherless was built for the UPCS Game Jam, a contest held at the University of the Philippines Cebu where teams developed, submitted, and presented their games live at an exhibition booth for judging.\n\nThe game follows Ducky, a young duck crossing dangerous lands to save a dying mother, guided only by a journal their missing father left behind. The further you go, the more the truth unravels. It's not about monsters or curses. It's about abandonment.",
    contributions: [
      "Implemented backend game logic for enemy coordinates and spawn behavior in Lua with LÖVE2D.",
      "Designed custom 2D pixel art sprites and visual assets for the game world.",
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
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projects.find((project) => project.slug === slug);
}
