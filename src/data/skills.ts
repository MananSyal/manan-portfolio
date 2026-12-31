import type { SkillCategory } from "@/types";

/** Technologies Manan works with or is learning. Not a proficiency rating. */
export const skillCategories: SkillCategory[] = [
  {
    title: "Programming",
    items: [
      { name: "Java", icon: "java" },
      { name: "Python", icon: "python" },
      { name: "JavaScript", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
    ],
  },
  {
    title: "Frontend",
    items: [
      { name: "React", icon: "react" },
      { name: "Next.js", icon: "nextjs" },
      { name: "Tailwind CSS", icon: "tailwind" },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Node.js", icon: "nodejs" },
      { name: "Express.js", icon: "express" },
      { name: "FastAPI", icon: "fastapi" },
      { name: "Spring Boot", icon: "springboot" },
    ],
  },
  {
    title: "Database",
    items: [
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "MongoDB", icon: "mongodb" },
    ],
  },
  {
    title: "AI & Machine Learning",
    items: [
      { name: "Retrieval-Augmented Generation (RAG)", icon: "rag" },
      { name: "Embeddings", icon: "embeddings" },
      { name: "LLM Integration", icon: "llm" },
      { name: "AI Application Development", icon: "aiapps" },
      { name: "Agentic AI", icon: "agentic" },
    ],
  },
  {
    title: "Tools",
    items: [
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
      { name: "VS Code", icon: "vscode" },
      { name: "Postman", icon: "postman" },
    ],
  },
];
