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
export const projects: Project[] = [
  {
    slug: "personal-ledger",
    title: "Personal Ledger",
    shortDescription:
      "An end-to-end personal finance platform designed to simplify financial tracking through transaction management, account organization, budgeting and insightful analytics.",
    fullDescription:
      "Take control of your finances. Personal Ledger is a full-stack finance application for recording income and expenses, organizing money across accounts, setting monthly budgets and understanding spending through a dashboard and analytics. Each user's records are private to their account and persisted in PostgreSQL.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Prisma", "NextAuth.js", "Zod", "Recharts", "Vercel"],
    featured: true,
    year: "2026",
    thumbnail: {
      src: "/projects/personal-ledger-dashboard-sample-data.webp",
      alt: "Personal Ledger dashboard in dark mode, showing summary cards for balance, income, expenses and net savings, a six-month cash flow bar chart and an expense breakdown donut chart.",
      width: 1896,
      height: 912,
      caption: "Dashboard preview using sample data. The \u201cDemo\u201d figures are not real financial records.",
    },
    live: "https://personal-ledger-navy-chi.vercel.app",
    features: [
      "Financial dashboard summarizing balances, income and spending",
      "Income and expense tracking, with transfers between accounts kept separate from both",
      "Transaction management: create, edit, delete, filter and export to CSV",
      "Account management across cash, bank, savings, credit card and wallet accounts",
      "Monthly budgets per category, with the option to copy a previous month",
      "Custom income and expense categories",
      "Analytics and charts for cash flow, spending by category and trends",
      "Secure authentication with hashed passwords and revocable sessions",
      "User-specific data isolation on every page and API route",
      "Responsive interface with light and dark themes",
    ],
    architecture:
      "A Next.js App Router application in TypeScript with route handlers for the API, styled with Tailwind CSS. Data lives in PostgreSQL through Prisma, with users, accounts, categories, transactions and budgets modelled as related tables that cascade from the owning user. Authentication uses NextAuth.js with a credentials provider and bcrypt password hashes, and request bodies are validated with Zod. Charts are rendered with Recharts, and the app is deployed on Vercel with migrations applied at build time.",
    decisions: [
      "Money is stored as integer minor units (BigInt) and parsed from strings, never through floating point.",
      "Balances are derived from the opening balance and transactions rather than stored, so editing or deleting a record cannot leave a balance out of step.",
      "Every query is scoped to the signed-in user, and the session is checked against the database on each request.",
      "Each form submission carries an idempotency key that the database enforces, so one submission creates one record.",
      "Sign-in and password checks are rate limited using counters in PostgreSQL, so limits hold across serverless instances.",
      "A Content-Security-Policy with a per-request nonce, HSTS and frame blocking are applied to responses.",
    ],
  },
];

export const getProjects = () => projects;
export const getFeaturedProjects = () => projects.filter((p) => p.featured);
export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
