import type { Project } from "@/types";

/**
 * SINGLE SOURCE OF TRUTH for portfolio projects.
 *
 * Only projects listed here appear on the site. Nothing is imported from GitHub.
 *  - /projects lists every project below.
 *  - The homepage shows only projects with `featured: true`.
 *  - /projects/[slug] pages exist only for projects below; any other slug is a 404.
 *
 * Only `slug`, `title`, `shortDescription` and `technologies` are required. Every other field is
 * optional, and its section/link/image simply doesn't render when omitted.
 *
 * To add a project, copy this template into the array (don't add anything that isn't real):
 *
 * {
 *   slug: "my-project",
 *   title: "Project name",
 *   shortDescription: "One or two sentences.",
 *   fullDescription: "A longer description for the detail page.",
 *   technologies: ["Next.js", "FastAPI"],
 *   featured: true,
 *   year: "2026",
 *   thumbnail: { src: "/projects/my-project.webp", alt: "Screenshot of ...", width: 1600, height: 1000 },
 *   github: "https://github.com/MananSyal/my-project",
 *   live: "https://example.com",
 *   problem: "...", solution: "...", features: ["..."], architecture: "...",
 *   screenshots: [{ src: "...", alt: "...", width: 1600, height: 1000, caption: "..." }],
 *   challenges: ["..."], decisions: ["..."], outcomes: ["..."],
 * }
 */
export const projects: Project[] = [];

export const getProjects = () => projects;
export const getFeaturedProjects = () => projects.filter((p) => p.featured);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
