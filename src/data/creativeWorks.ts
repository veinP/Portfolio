export type CreativeCategory =
  | "All"
  | "Social Media Graphics"
  | "Branding and Visual Identity";

export const creativeCategories: CreativeCategory[] = [
  "All",
  "Social Media Graphics",
  "Branding and Visual Identity",
];

export interface CreativeWorkItem {
  id: string;
  title: string;
  category: Exclude<CreativeCategory, "All">;
  description: string;
  image: string;
  aspect: "portrait" | "landscape" | "square";
  isPlaceholder: boolean;
  replaceHint: string;
}

export const creativeSectionCopy = {
  label: "CREATIVE WORKS",
  heading: "Visual Design & Creative Gallery",
  description:
    "A curated gallery of branding, visual identity, and social media design work. Click any piece to inspect it in full view.",
};

export const creativeWorks: CreativeWorkItem[] = [
  {
    id: "cw-social-farmers-day",
    title: "National Farmers Day",
    category: "Social Media Graphics",
    description:
      "Tribute social media graphic celebrating Filipino farmers with warm layered photo compositing and bold display typography.",
    image: "/images/creative/social-farmers-day.jpg",
    aspect: "portrait",
    isPlaceholder: false,
    replaceHint: "public/images/creative/social-farmers-day.jpg",
  },
  {
    id: "cw-social-labor-day",
    title: "Labor Day — May 1",
    category: "Social Media Graphics",
    description:
      "Commemorative Labor Day social media poster honoring Filipino workers across industries.",
    image: "/images/creative/social-labor-day.jpg",
    aspect: "portrait",
    isPlaceholder: false,
    replaceHint: "public/images/creative/social-labor-day.jpg",
  },
  {
    id: "cw-social-frojack",
    title: "Frojack — Fresh Frozen Jackfruit",
    category: "Social Media Graphics",
    description:
      "Product availability promotional graphic featuring Frojack branding, appetizing product framing, and clean visual hierarchy.",
    image: "/images/creative/social-frojack.jpg",
    aspect: "portrait",
    isPlaceholder: false,
    replaceHint: "public/images/creative/social-frojack.jpg",
  },
  {
    id: "cw-brand-ongi",
    title: "ONGI — Kimchi Brand Identity & Packaging",
    category: "Branding and Visual Identity",
    description:
      "Complete visual identity for ONGI, a contemporary kimchi brand inspired by traditional Korean earthenware vessels — featuring logotype, color palette, pattern system, jar labels, and packaging mockups.",
    image: "/images/creative/branding-ongi.jpg",
    aspect: "portrait",
    isPlaceholder: false,
    replaceHint: "public/images/creative/branding-ongi.jpg",
  },
  {
    id: "cw-brand-skeltch",
    title: "Skeltch — Stationery Brand Identity & Packaging",
    category: "Branding and Visual Identity",
    description:
      "Brand identity and packaging system for Skeltch, a contemporary stationery brand celebrating the raw, tactile beauty of analog tools — featuring logotype, embossed botanical wrap, and notebook mockups.",
    image: "/images/creative/branding-skeltch.jpg",
    aspect: "portrait",
    isPlaceholder: false,
    replaceHint: "public/images/creative/branding-skeltch.jpg",
  },
];
