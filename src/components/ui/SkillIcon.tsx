import type { ComponentType } from "react";
import {
  siPython,
  siJavascript,
  siTypescript,
  siReact,
  siNextdotjs,
  siTailwindcss,
  siNodedotjs,
  siExpress,
  siFastapi,
  siSpringboot,
  siPostgresql,
  siMongodb,
  siGit,
  siGithub,
  siPostman,
  type SimpleIcon,
} from "simple-icons";
import { Bot, BrainCircuit, Braces, Coffee, DatabaseZap, Network, SquareCode, Waypoints } from "lucide-react";
import { hexLuminance } from "@/lib/utils";

const brand: Record<string, SimpleIcon> = {
  python: siPython,
  javascript: siJavascript,
  typescript: siTypescript,
  react: siReact,
  nextjs: siNextdotjs,
  tailwind: siTailwindcss,
  nodejs: siNodedotjs,
  express: siExpress,
  fastapi: siFastapi,
  springboot: siSpringboot,
  postgresql: siPostgresql,
  mongodb: siMongodb,
  git: siGit,
  github: siGithub,
  postman: siPostman,
};

// Brands without a bundled logo (or concepts rather than products) use neutral line icons.
const generic: Record<string, ComponentType<{ className?: string; strokeWidth?: number }>> = {
  java: Coffee,
  vscode: SquareCode,
  rag: Waypoints,
  embeddings: Network,
  llm: Braces,
  aiapps: Bot,
  agentic: BrainCircuit,
  database: DatabaseZap,
};

export function SkillIcon({ name, className = "size-6" }: { name: string; className?: string }) {
  const logo = brand[name];
  if (logo) {
    // Very dark brand colours disappear on a dark theme, so those fall back to the text colour.
    const useBrand = hexLuminance(logo.hex) > 0.08;
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className={`${className} text-muted transition-colors duration-300 group-hover/skill:text-(--brand)`}
        style={{ "--brand": useBrand ? `#${logo.hex}` : "var(--fg)" } as React.CSSProperties}
      >
        <path d={logo.path} />
      </svg>
    );
  }
  const Icon = generic[name] ?? Braces;
  return <Icon strokeWidth={1.5} className={`${className} text-muted transition-colors duration-300 group-hover/skill:text-accent`} />;
}
