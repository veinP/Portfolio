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

export const skillCards: SkillCard[] = [
  {
    id: "project-management",
    title: "Project Management",
    icon: "kanban",
    summary:
      "Leading teams from concept to delivery with clear structure.",
    capabilities: [
      "Project coordination",
      "Team collaboration",
      "Project documentation",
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
      "Web and mobile applications",
    ],
  },
  {
    id: "graphic-design",
    title: "Graphic Design",
    icon: "palette",
    summary:
      "Creating clear visuals, pitch decks, and digital graphics.",
    capabilities: [
      "Visual communication",
      "Presentation design",
      "Digital graphics",
      "Creative assets",
    ],
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    icon: "layout",
    summary:
      "Designing clean, user-friendly flows and interfaces.",
    capabilities: [
      "Wireframing",
      "Interface design",
      "User-centered design",
    ],
  },
];

// Confirmed technologies and tools referenced in the project portfolio.
// Update this list to add any additional confirmed tools from your resume.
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
    items: ["Java", "Spring Boot", "REST APIs", "MySQL", "Render"],
  },
  {
    category: "AI, Games & Hardware",
    items: [
      "Roboflow",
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
