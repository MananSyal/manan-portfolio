import type { RouteItem, SiteConfig } from "@/types";

/**
 * Central identity and navigation content. Everything on the site that
 * describes Manan lives in src/data/*. Only verified information is listed.
 */

export const site: SiteConfig = {
  name: "Manan Syal",
  title: "Software Engineer | AI/ML",
  tagline: "Building scalable software and intelligent digital experiences.",
  shortBio: "Software engineer focused on AI, machine learning and full-stack development.",
  heroCopy:
    "I'm passionate about engineering reliable software, exploring artificial intelligence and machine learning, and building technology that solves meaningful problems.",
  intro:
    "I'm a Computer Science Engineering student passionate about software engineering, artificial intelligence and machine learning. I enjoy building scalable applications, exploring intelligent systems and transforming complex technical challenges into meaningful digital experiences.",
  email: "meetmanansyal007@gmail.com",
  github: { username: "MananSyal", url: "https://github.com/MananSyal" },
  linkedin: null,
  resume: null,
  availability: null,
  focus: [
    "Software Engineering",
    "Artificial Intelligence",
    "Machine Learning",
    "Full-Stack Development",
    "Backend Engineering",
    "AI-powered Applications",
    "Retrieval-Augmented Generation",
    "Scalable Software Systems",
  ],
};

export const siteUrl: string | null = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || null;

export const routes: RouteItem[] = [
  { href: "/", label: "Home", blurb: "Start here.", primary: true },
  { href: "/about", label: "About", blurb: "Background, interests and how I approach engineering.", primary: true },
  { href: "/experience", label: "Experience", blurb: "Where I'm learning and building today.", primary: true },
  { href: "/skills", label: "Skills", blurb: "The languages, frameworks and tools I work with.", primary: true },
  { href: "/projects", label: "Projects", blurb: "Selected work, with case studies as they are published.", primary: true },
  { href: "/education", label: "Education", blurb: "Computer Science and Engineering at Chitkara University.", primary: false },
  { href: "/certifications", label: "Certifications", blurb: "Credentials and achievements.", primary: false },
  { href: "/contact", label: "Contact", blurb: "Say hello about a project or an opportunity.", primary: true },
];
