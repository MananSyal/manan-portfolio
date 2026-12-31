import { skillCategories } from "@/data/skills";
import { pad } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";
import { SkillIcon } from "@/components/ui/SkillIcon";

/** Full skills layout: sticky category title on the left, large logos in ruled rows on the right. */
export function SkillGroups() {
  return (
    <div>
      {skillCategories.map((cat, i) => (
        <section key={cat.title} aria-labelledby={`skills-${i}`} className="grid gap-8 border-t border-line-strong py-12 md:grid-cols-12 md:gap-12 md:py-16">
          <Reveal className="md:col-span-3">
            <div className="md:sticky md:top-28">
              <p className="t-meta">{pad(i + 1)} / {pad(skillCategories.length)}</p>
              <h2 id={`skills-${i}`} className="t-h2 mt-4 !text-[clamp(2rem,2vw+1rem,3rem)]">
                {cat.title}
              </h2>
              <p className="t-meta mt-3">{cat.items.length} technologies</p>
            </div>
          </Reveal>

          <ul className="grid gap-x-10 [grid-template-columns:repeat(auto-fill,minmax(min(100%,17rem),1fr))] md:col-span-9">
            {cat.items.map((item, j) => (
              <Reveal as="li" key={item.name} delay={j * 0.05} y={14} className="group/skill flex items-center gap-5 border-t border-line py-7 transition-transform duration-300 hover:translate-x-1.5">
                <SkillIcon name={item.icon} className="size-12 shrink-0" />
                <span className="text-[1.25rem] leading-snug">{item.name}</span>
              </Reveal>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
