export type SkillIconName = "kanban" | "code" | "palette" | "layout";

export interface SkillCard {
  id: string;
  title: string;
  icon: SkillIconName;
  summary: string;
  capabilities: string[];
  featured?: boolean;
}

export interface TechGroup {
  category: string;
  items: string[];
}

export const skillsSectionCopy = {
  label: "MY SKILLS",
  heading: "Bringing Ideas to Life",
  description:
    "Combining organization, technical knowledge, and creativity to build meaningful digital experiences.",
};

export interface EducationInfo {
  school: string;
  degree: string;
  period: string;
  location: string;
  gpa: string;
  organization: string;
  languages: string[];
  interests: string[];
}

export const educationInfo: EducationInfo = {
  school: "Cebu Institute of Technology – University",
  degree: "Bachelor of Science in Information Technology",
  period: "Aug. 2023 – Jun. 2027",
  location: "Cebu City, Philippines",
  gpa: "4.54 / 5.0",
  organization: "CCS Computer Students Society",
  languages: ["English", "Filipino"],
  interests: [
    "IT Project Management",
    "Product Development",
    "Game Development",
  ],
};

export const skillCards: SkillCard[] = [
  {
    id: "project-management",
    title: "Project Management",
    icon: "kanban",
    summary:
      "Leading teams from concept to delivery with clear structure.",
    capabilities: [
      "Project leadership",
      "Project coordination",
      "Team collaboration",
      "Project presentation",
    ],
    featured: true,
  },
  {
    id: "software-development",
    title: "Software Development",
    icon: "code",
    summary:
      "Building practical web, mobile, and full-stack applications.",
    capabilities: [
      "Frontend development",
      "Full-stack development",
      "AI/ML & system integration",
    ],
  },
  {
    id: "graphic-design",
    title: "Graphic Design",
    icon: "palette",
    summary:
      "Creating clear visuals, branding, and digital graphics.",
    capabilities: [
      "Branding & visual identity",
      "Social media graphics",
      "Creative assets",
      "Visual effects & audio",
    ],
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    icon: "layout",
    summary:
      "Designing clean, user-friendly flows and wireframes.",
    capabilities: [
      "Application wireframing",
      "Interface design",
      "User-centered design",
    ],
  },
];

// Confirmed technologies and tools directly from Vein's resume.
export const confirmedTechGroups: TechGroup[] = [
  {
    category: "Web & Mobile",
    items: [
      "Next.js",
      "React",
      "Tailwind CSS",
      "Framer Motion",
      "Flutter",
      "Python",
      "Django",
    ],
  },
  {
    category: "Backend & Data",
    items: ["Java", "Spring Boot", "MySQL", "Render"],
  },
  {
    category: "AI/ML, Games & Hardware",
    items: [
      "AI/ML Integration",
      "Roboflow API",
      "Llama 3.3 LLM",
      "Lua",
      "LÖVE2D",
      "Arduino Uno",
      "Arduino IDE",
      "C++",
      "Sensor Integration",
    ],
  },
];
