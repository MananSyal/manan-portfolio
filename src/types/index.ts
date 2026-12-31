export type SiteConfig = {
  name: string;
  title: string;
  tagline: string;
  shortBio: string;
  heroCopy: string;
  intro: string;
  email: string;
  github: { username: string; url: string };
  /** Add the real URL when available. `null` hides every LinkedIn link. */
  linkedin: string | null;
  /** Add a real file path (e.g. "/resume.pdf") once a resume exists. `null` hides the button. */
  resume: string | null;
  /** Set to a short string (e.g. "Open to internships") to show a status badge. `null` hides it. */
  availability: string | null;
  focus: string[];
};

export type ExperienceItem = {
  role: string;
  organization: string | null;
  /** Free-form, e.g. "Jan 2026". `null` while unknown. */
  startDate: string | null;
  /** `null` with `current: true` renders "Present". */
  endDate: string | null;
  current: boolean;
  summary: string | null;
  responsibilities: string[];
  contributions: string[];
  achievements: string[];
  technologies: string[];
};

export type EducationItem = {
  degree: string;
  institution: string;
  graduation: string;
  note?: string;
};

export type SkillItem = {
  name: string;
  /** Key into the icon registry in components/ui/SkillIcon.tsx */
  icon: string;
};

export type SkillCategory = {
  title: string;
  description?: string;
  items: SkillItem[];
};

export type ProjectImage = { src: string; alt: string; width: number; height: number; caption?: string };

/** A manually curated portfolio project. Only `slug`, `title`, `shortDescription` and `technologies` are required. */
export type Project = {
  slug: string;
  title: string;
  /** One or two sentences, shown on cards and used in metadata. */
  shortDescription: string;
  /** Longer description shown on the detail page. */
  fullDescription?: string;
  technologies: string[];
  /** Featured projects appear on the homepage. */
  featured?: boolean;
  year?: string;
  /** A real image of the project. When omitted, a plain typographic plate is used. */
  thumbnail?: ProjectImage;
  problem?: string;
  solution?: string;
  features?: string[];
  architecture?: string;
  screenshots?: ProjectImage[];
  challenges?: string[];
  decisions?: string[];
  outcomes?: string[];
  github?: string;
  live?: string;
};

export type Certification = {
  name: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
  image?: ProjectImage;
};

export type RouteItem = {
  href: string;
  label: string;
  blurb: string;
  /** Shown in the primary navbar. Other routes live in the footer and mobile menu. */
  primary: boolean;
};
