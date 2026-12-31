import { PageHeader } from "@/components/layout/PageHeader";
import { ContactBand } from "@/components/sections/ContactBand";
import { SkillGroups } from "@/components/sections/SkillGroups";
import { skillCategories } from "@/data/skills";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Technical Skills",
  description: "Languages, frameworks, databases, AI/ML techniques and tools used by Manan Syal: Java, Python, TypeScript, React, Next.js, FastAPI, RAG and more.",
  path: "/skills",
});

export default function SkillsPage() {
  const total = skillCategories.reduce((n, c) => n + c.items.length, 0);
  return (
    <>
      <PageHeader
        index="03"
        eyebrow="Technical skills"
        title={<>The toolkit I <em>build</em> with.</>}
        lead="The technologies I work with and keep learning, grouped by where they sit in a system. A map of tools, not a scorecard."
        aside={
          <dl className="grid grid-cols-2 border-t border-line-strong">
            <div className="border-b border-line py-5 pr-4">
              <dd className="font-serif text-5xl leading-none font-light">{skillCategories.length}</dd>
              <dt className="t-label mt-3 text-muted">Categories</dt>
            </div>
            <div className="border-b border-line py-5 pl-4">
              <dd className="font-serif text-5xl leading-none font-light">{total}</dd>
              <dt className="t-label mt-3 text-muted">Technologies</dt>
            </div>
          </dl>
        }
      />
      <section aria-label="Skills by category" className="section">
        <div className="container-page">
          <SkillGroups />
        </div>
      </section>
      <ContactBand />
    </>
  );
}
