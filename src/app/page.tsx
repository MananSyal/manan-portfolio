import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ArchitectureFigure } from "@/components/sections/ArchitectureFigure";
import { ContactBand } from "@/components/sections/ContactBand";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { HomeHero } from "@/components/sections/HomeHero";
import { TextLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SkillIcon } from "@/components/ui/SkillIcon";
import { about } from "@/data/about";
import { experience, formatPeriod } from "@/data/experience";
import { site } from "@/data/portfolio";
import { skillCategories } from "@/data/skills";
import { getFeaturedProjects } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";
import { pad } from "@/lib/utils";

export const metadata = pageMetadata({
  description: `${site.name} is a software engineer working across AI, machine learning and full-stack development. Computer Science and Engineering student at Chitkara University.`,
  path: "/",
});

function Label({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <p className="eyebrow">
      <span>{n}</span>
      <span aria-hidden>/</span>
      <span>{children}</span>
    </p>
  );
}

export default function HomePage() {
  const featured = getFeaturedProjects().slice(0, 5);
  const role = experience.find((e) => e.current) ?? experience[0];

  return (
    <>
      <HomeHero figure={<ArchitectureFigure />} />

      {/* 01 — Selected work: featured projects only; a minimal editorial introduction until some are added */}
      <section aria-labelledby="home-work" className="section">
        <div className="container-page">
          {featured.length > 0 ? (
            <>
              <Reveal className="mb-14 flex flex-wrap items-end justify-between gap-6 md:mb-20">
                <div>
                  <Label n="01">Selected work</Label>
                  <h2 id="home-work" className="t-h2 mt-6">
                    Selected <em>work</em>.
                  </h2>
                </div>
                <TextLink href="/projects">
                  All projects <ArrowUpRight className="size-4" aria-hidden />
                </TextLink>
              </Reveal>
              <FeaturedWork projects={featured} />
            </>
          ) : (
            <Reveal className="grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-14">
              <div className="lg:col-span-8">
                <Label n="01">Selected work</Label>
                <h2 id="home-work" className="t-h1 mt-7 max-w-[20ch]">
                  A selection of work is coming <em>together</em>.
                </h2>
              </div>
              <div className="lg:col-span-4">
                <p className="t-body">Projects are chosen by hand and written up properly. They&apos;ll appear here when they&apos;re ready.</p>
                <TextLink href="/projects" className="mt-8">
                  Projects page <ArrowUpRight className="size-4" aria-hidden />
                </TextLink>
              </div>
            </Reveal>
          )}
        </div>
      </section>

      {/* 02 — Technical expertise: a ruled index, logos inline */}
      <section aria-labelledby="home-skills" className="section rule bg-surface">
        <div className="container-page">
          <Reveal className="mb-12 flex flex-wrap items-end justify-between gap-6 md:mb-16">
            <div>
              <Label n="02">Technical expertise</Label>
              <h2 id="home-skills" className="t-h2 mt-6">
                The toolkit I <em>build</em> with.
              </h2>
            </div>
            <TextLink href="/skills">
              All skills <ArrowUpRight className="size-4" aria-hidden />
            </TextLink>
          </Reveal>

          <dl className="border-t border-line">
            {skillCategories.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.03} y={10} className="grid gap-4 border-b border-line py-7 md:grid-cols-12 md:gap-8 md:py-8">
                <dt className="t-h3 md:col-span-3">{c.title}</dt>
                <dd className="md:col-span-9">
                  <ul className="flex flex-wrap gap-x-10 gap-y-4">
                    {c.items.map((s) => (
                      <li key={s.name} className="group/skill flex items-center gap-3">
                        <SkillIcon name={s.icon} className="size-7" />
                        <span className="text-[1.125rem] text-fg-soft">{s.name}</span>
                      </li>
                    ))}
                  </ul>
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* 03 — Experience preview: sticky label + oversized role */}
      <section aria-labelledby="home-exp" className="section">
        <div className="container-page grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-4">
            <Label n="03">Experience</Label>
            <p className="t-body mt-6">Where I&apos;m learning and building right now.</p>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-8">
            <Link href="/experience" className="group block border-t border-line-strong pt-8">
              <p className="t-meta flex items-center gap-3">
                <span className="pulse-dot size-1.5 rounded-full bg-accent" aria-hidden />
                {formatPeriod(role) ?? "Current"}
              </p>
              <h2 id="home-exp" className="t-h1 mt-5 transition-colors group-hover:text-accent">
                {role.role}
              </h2>
              {role.organization && <p className="t-lead mt-4">{role.organization}</p>}
              <p className="mt-8 inline-flex items-center gap-2 text-[0.9375rem] font-medium">
                View experience <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
              </p>
            </Link>
            <ul className="mt-12 grid gap-x-10 sm:grid-cols-2" aria-label="Areas of focus">
              {site.focus.map((f, i) => (
                <li key={f} className="flex items-baseline gap-4 border-t border-line py-3.5">
                  <span className="t-meta">{pad(i + 1)}</span>
                  <span className="text-[1.0625rem] text-fg-soft">{f}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* 04 — Philosophy: full-width band, quote + three principles */}
      <section aria-labelledby="home-phil" className="section rule bg-surface">
        <div className="container-page">
          <Reveal>
            <Label n="04">Approach</Label>
            <h2 id="home-phil" className="t-display mt-8 max-w-[75rem] !text-[clamp(2rem,3.6vw+1rem,5rem)]">
              &ldquo;{about.statement}&rdquo;
            </h2>
          </Reveal>
          <ol className="mt-16 grid gap-10 md:mt-20 md:grid-cols-3 md:gap-12">
            {about.principles.slice(0, 3).map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.08} className="border-t border-line-strong pt-6">
                <span className="t-meta">{pad(i + 1)}</span>
                <h3 className="t-h3 mt-3">{p.title}</h3>
                <p className="t-body mt-3">{p.text}</p>
              </Reveal>
            ))}
          </ol>
          <Reveal className="mt-14">
            <TextLink href="/about">
              More about me <ArrowUpRight className="size-4" aria-hidden />
            </TextLink>
          </Reveal>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
