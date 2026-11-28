export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SocialLink {
  name: "LinkedIn" | "GitHub" | "Email";
  href: string;
  label: string;
  handle: string;
  isPlaceholder?: boolean;
}

export interface HighlightStat {
  value: string;
  label: string;
}

export const siteConfig = {
  monogram: "VP",
  fullName: "Vein Carmell G. Pangilinan",
  displayName: "Vein Carmell Pangilinan",
  role: "Information Technology",
  university: "Cebu Institute of Technology – University",
  location: "Cebu City, Philippines",
  email: "veincarmellp@gmail.com",
  resumePath: "/resume/Vein-Carmell-Pangilinan-Resume.pdf",
  resumeFileName: "Vein-Carmell-Pangilinan-Resume.pdf",
  siteUrl: "https://vein-pangilinan-portfolio.vercel.app",
  seo: {
    title: "Vein Carmell Pangilinan | Information Technology",
    description:
      "Personal portfolio of Vein Carmell G. Pangilinan, a fourth-year Information Technology student at Cebu Institute of Technology – University. I like making visuals and managing projects.",
  },
  navigation: [
    { id: "home", label: "Home", href: "/#home" },
    { id: "skills", label: "Skills", href: "/#skills" },
    { id: "portfolio", label: "Portfolio", href: "/#portfolio" },
    { id: "contact", label: "Contact", href: "/#contact" },
  ] as NavItem[],
  socials: [
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/vein-carmell-pangilinan-b22716386",
      label: "LinkedIn Profile",
      handle: "linkedin.com/in/vein-carmell-pangilinan-b22716386",
      isPlaceholder: false,
    },
    {
      name: "Email",
      href: "https://mail.google.com/mail/?view=cm&fs=1&to=veincarmellp@gmail.com",
      label: "Send an Email via Gmail",
      handle: "veincarmellp@gmail.com",
      isPlaceholder: false,
    },
  ] as SocialLink[],
  hero: {
    greeting: "HELLO, I'M",
    heading: "Vein Carmell Pangilinan",
    subtitle: "Information Technology",
    description:
      "I love creating eye-catching visuals and bringing ideas together through project management! Whether I'm designing graphics or guiding a team from concept to finish, I'm always excited to build something meaningful.",
    primaryCta: {
      label: "View My Work",
      href: "#portfolio",
    },
    secondaryCta: {
      label: "Get in Touch",
      href: "#contact",
    },
    annotation: "Where technology meets creativity.",
    portrait: {
      src: "/images/portraits/hero-portrait.png",
      alt: "Portrait of Vein Carmell G. Pangilinan",
      isPlaceholder: false,
    },
  },
  about: {
    label: "ABOUT ME",
    heading: "A Blend of Technology and Creativity",
    paragraphs: [
      "I'm a fourth-year Information Technology student at Cebu Institute of Technology – University with an interest in IT project management, software development, and graphic design.",
      "Through academic projects and competitions, I've had opportunities to manage teams, develop applications, and explore creative approaches to problem-solving. I enjoy learning new things and collaborating with others to turn ideas into meaningful projects.",
      "I am currently seeking internship opportunities where I can further develop my skills and gain practical industry experience.",
    ],
    annotation: "Always learning & building.",
    portrait: {
      src: "/images/portraits/about-portrait.svg",
      alt: "About section portrait placeholder for Vein Carmell G. Pangilinan",
      isPlaceholder: true,
    },
    highlights: [
      { value: "6", label: "Featured Projects" },
      { value: "3", label: "Project Management Experiences" },
      { value: "4", label: "Competition Awards" },
    ] as HighlightStat[],
  },
  contact: {
    heading: "Let's Work Together.",
    description:
      "I'm currently open to internship opportunities, collaborations, and creative projects. Feel free to reach out.",
    primaryCta: "Contact Me",
  },
} as const;
