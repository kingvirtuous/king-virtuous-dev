import {
  BLOG_CATEGORIES,
  SERVICE_GROUPS,
  type BlogCategory,
  type ServiceGroup,
} from "@king-virtuous/shared";

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Insights", href: "#insights" },
  { label: "Contact", href: "#contact" },
] as const;

export const OWNER_PROFILE = {
  brandName: "King Virtuous",
  roleLabel: "Full-Stack Developer & UI/UX Designer",
  location: "FUTA, Akure, Ondo State, Nigeria",
  email: "kingvirtuous08@gmail.com",
  phoneDisplay: "+234 (0) 913 780 7315",
  phoneHref: "tel:+2349137807315",
  whatsappHref: "https://wa.me/2349137807315",
  heroHeadline: "Building full-stack applications, websites, and thoughtful user experiences.",
  heroSummary:
    "I am King Virtuous — a full-stack developer and UI/UX designer building web applications and websites, and shaping clear, intuitive digital experiences. I also create visual design work and study Data Science at FUTA.",
  aboutParagraphs: [
    "I bring full-stack development and UI/UX design together to build websites and applications that are functional, responsive, and easy to use.",
    "Alongside studying Data Science at the Federal University of Technology, Akure (FUTA), I design interfaces and build end-to-end web experiences, from the frontend to application logic and data.",
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/kingvirtuous" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/a-oluwaseyi-olugbile-6115733a5" },
    { label: "Instagram", href: "https://www.instagram.com/kingvirtuousadesayo" },
    { label: "X", href: "https://x.com/laughcough" },
    { label: "WhatsApp", href: "https://wa.me/2349137807315" },
  ],
} as const;

export type PortfolioCategory = "all" | "web_apps" | "business_education" | "design_brand";

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, "all">;
  categoryLabel: string;
  summary: string;
  tech: readonly string[];
  liveUrl: string;
  featured?: boolean;
  accentFrom: string;
  accentTo: string;
}

export const PORTFOLIO_FILTERS: readonly { id: PortfolioCategory; label: string }[] = [
  { id: "all", label: "All Work" },
  { id: "web_apps", label: "Web Apps" },
  { id: "business_education", label: "Business & Education" },
  { id: "design_brand", label: "Design & Brand" },
] as const;

export const PORTFOLIO_PROJECTS: readonly PortfolioProject[] = [
  {
    id: "snaphire-ai",
    title: "SnapHire AI",
    category: "web_apps",
    categoryLabel: "Web App",
    summary:
      "AI-assisted resume builder featuring real-time preview, multiple templates, smart content suggestions, and user authentication for saving progress.",
    tech: ["React", "Node.js", "OpenAI API", "MongoDB"],
    liveUrl: "https://snap-hire.netlify.app/",
    featured: true,
    accentFrom: "#ec4899",
    accentTo: "#f97316",
  },
  {
    id: "nigeria-university-guide",
    title: "Nigeria University Guide",
    category: "business_education",
    categoryLabel: "Educational Resource",
    summary:
      "Comprehensive guide to Nigerian universities featuring search, admission requirements, and course listings to help prospective students compare academic options.",
    tech: ["HTML", "CSS", "JavaScript"],
    liveUrl: "https://allnigeriauniversityguide.netlify.app/",
    featured: true,
    accentFrom: "#f43f5e",
    accentTo: "#fb923c",
  },
  {
    id: "movie-watchlist",
    title: "Movie Watchlist",
    category: "web_apps",
    categoryLabel: "Web App",
    summary:
      "Mobile-first movie tracking web app integrated with a live movie database API to search films, inspect details, and organize personal watchlists.",
    tech: ["JavaScript", "REST API", "Responsive UI"],
    liveUrl: "https://movie-watchlist-mobile.netlify.app/",
    accentFrom: "#db2777",
    accentTo: "#8b5cf6",
  },
  {
    id: "setml-website",
    title: "SETML Website",
    category: "business_education",
    categoryLabel: "Business Website",
    summary:
      "Responsive showcase website featuring smooth scroll interactions, structured service presentation, and clean modern layout engineering.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    liveUrl: "https://setml.netlify.app/",
    accentFrom: "#ea580c",
    accentTo: "#f59e0b",
  },
  {
    id: "calendar-check",
    title: "Calendar Check App",
    category: "web_apps",
    categoryLabel: "Productivity App",
    summary:
      "Interactive calendar productivity tool for organizing events, tracking important dates, and managing daily schedules with an intuitive interface.",
    tech: ["JavaScript", "Calendar API", "UI Design"],
    liveUrl: "https://calendarcheck.netlify.app/",
    accentFrom: "#ec4899",
    accentTo: "#8b5cf6",
  },
  {
    id: "vicgraphics-portfolio",
    title: "VicGraphics Portfolio",
    category: "design_brand",
    categoryLabel: "Design & Brand",
    summary:
      "Dedicated graphic design showcase presenting logo marks, visual identity systems, and marketing creatives with an organized gallery layout.",
    tech: ["Brand Identity", "Graphic Design", "Web Design"],
    liveUrl: "https://vicgraphics.netlify.app/",
    accentFrom: "#f43f5e",
    accentTo: "#ec4899",
  },
  {
    id: "personal-site-v1",
    title: "Personal Portfolio v1",
    category: "business_education",
    categoryLabel: "Personal Brand",
    summary:
      "Earlier personal portfolio site highlighting web development work and visual design pieces with clean navigation.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    liveUrl: "https://kingvirtuous.netlify.app/",
    accentFrom: "#f97316",
    accentTo: "#ec4899",
  },
] as const;

export const DESIGN_WORK_ITEMS: readonly { title: string; discipline: string }[] = [
  { title: "Beauty Salon Graphics", discipline: "Marketing Creative" },
  { title: "Perfume Branding", discipline: "Brand Identity" },
  { title: "Shoe Campaign", discipline: "Campaign Visuals" },
  { title: "Shawarma Campaign", discipline: "Promotional Design" },
  { title: "Accessories Graphics", discipline: "Social & Brand" },
  { title: "Farm Produce", discipline: "Visual Design" },
  { title: "POS Advertisement", discipline: "Ad Creative" },
  { title: "Crypto Startup Logo", discipline: "Logo Design" },
  { title: "Solar Startup Logo", discipline: "Logo Design" },
  { title: "Construction Logo", discipline: "Logo Design" },
] as const;

export interface ServiceOffering {
  id: ServiceGroup;
  number: string;
  title: string;
  description: string;
  deliverables: readonly string[];
}

export const SERVICE_OFFERINGS: readonly ServiceOffering[] = [
  {
    id: SERVICE_GROUPS[0],
    number: "01",
    title: "Business Websites",
    description:
      "Modern company websites, personal portfolios, and focused landing pages built to communicate credibility clearly on every device.",
    deliverables: ["Company & brand sites", "Personal portfolios", "High-clarity landing pages"],
  },
  {
    id: SERVICE_GROUPS[1],
    number: "02",
    title: "E-Commerce Websites",
    description:
      "Clean online stores and product browsing experiences structured for mobile shoppers and straightforward product discovery.",
    deliverables: ["Product storefronts", "Mobile-first checkout UX", "Catalog organization"],
  },
  {
    id: SERVICE_GROUPS[2],
    number: "03",
    title: "Web Applications",
    description:
      "Interactive dashboards and custom full-stack web applications tailored around real workflows and maintainable architecture.",
    deliverables: ["Interactive dashboards", "Custom workflows", "API & database integration"],
  },
  {
    id: SERVICE_GROUPS[3],
    number: "04",
    title: "Educational Platforms",
    description:
      "Structured school websites, academic resource hubs, and educational management systems built for students and institutions.",
    deliverables: ["School websites", "Course & admission guides", "Learning management portals"],
  },
  {
    id: SERVICE_GROUPS[4],
    number: "05",
    title: "Website Improvement",
    description:
      "Thoughtful redesigns, mobile responsiveness fixes, performance upgrades, and ongoing maintenance for existing websites.",
    deliverables: ["UI/UX modernization", "Performance & mobile polish", "Maintenance & support"],
  },
] as const;

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

/**
 * Draft process steps awaiting final wording confirmation from the owner (Spec 5.5).
 */
export const DRAFT_PROCESS_STEPS: readonly ProcessStep[] = [
  {
    step: "01",
    title: "Discovery & Clarity",
    description:
      "Align on your goals, target audience, required pages, and practical scope before writing production code.",
  },
  {
    step: "02",
    title: "Design & Structure",
    description:
      "Shape the visual hierarchy, responsive layouts, and typography so the interface feels cohesive and intentional.",
  },
  {
    step: "03",
    title: "Engineering & Integration",
    description:
      "Build modular, accessible components and connect data or workflows cleanly without unnecessary bloat.",
  },
  {
    step: "04",
    title: "Verification & Launch",
    description:
      "Test responsive behavior, forms, accessibility, and deployment readiness across mobile and desktop screens.",
  },
] as const;

export interface TechGroup {
  label: string;
  note: string;
  items: readonly string[];
}

export const TECHNOLOGY_GROUPS: readonly TechGroup[] = [
  {
    label: "Core Web & UI",
    note: "Regularly used in shipped projects",
    items: ["HTML5", "CSS3", "JavaScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    label: "Design & Brand Tools",
    note: "Visual identity & interface craft",
    items: ["Figma", "Adobe Photoshop", "Canva", "UI/UX Design", "Brand Identity"],
  },
  {
    label: "Full-Stack Development",
    note: "End-to-end web applications",
    items: ["TypeScript", "Node.js", "Hono", "PostgreSQL", "Drizzle ORM", "Cloudflare Workers"],
  },
] as const;

export interface InsightCategoryCard {
  id: BlogCategory;
  title: string;
  description: string;
}

export const INSIGHT_CATEGORIES: readonly InsightCategoryCard[] = [
  {
    id: BLOG_CATEGORIES[0],
    title: "Development Tutorials",
    description: "Practical walkthroughs on frontend patterns, React, and modern web tooling.",
  },
  {
    id: BLOG_CATEGORIES[1],
    title: "Project Breakdowns & Case Studies",
    description: "Behind-the-scenes decisions, challenges, and lessons from real builds.",
  },
  {
    id: BLOG_CATEGORIES[2],
    title: "Design & UI/UX Discussions",
    description: "Visual hierarchy, brand consistency, typography, and mobile usability notes.",
  },
  {
    id: BLOG_CATEGORIES[3],
    title: "Software Engineering Insights",
    description: "Architecture boundaries, data modeling, and building maintainable systems.",
  },
  {
    id: BLOG_CATEGORIES[4],
    title: "Personal Learning Experiences",
    description: "Honest reflections from growing across software, design, and Data Science.",
  },
  {
    id: BLOG_CATEGORIES[5],
    title: "Industry Opinions & Discussions",
    description: "Perspectives on web tooling, developer workflows, and digital craft.",
  },
] as const;
