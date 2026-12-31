import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContactBand } from "@/components/sections/ContactBand";
import { GithubActivity } from "@/components/sections/GithubActivity";
import { ProjectTile } from "@/components/sections/ProjectTile";
import { TextLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { getProjects } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";
import { pad } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Projects",
  description: "Selected software, AI and machine learning projects by Manan Syal.",
  path: "/projects",
});

const caseStudyParts = ["Overview", "Problem", "Solution", "Architecture", "Decisions", "Outcomes"];

export default function ProjectsPage() {
  const projects = getProjects();
  const [lead, ...rest] = projects;

  return (
    <>
      <PageHeader
        index="04"
        eyebrow="Projects"
        title={<>Selected <em>work</em>.</>}
        lead={
          lead
            ? "A hand-picked selection of things I've built, each with the problem, the approach and the decisions behind it."
            : "Projects here are chosen by hand, not pulled from a feed. Each will come with a proper write-up."
        }
      />

      {lead ? (
        <section aria-label="Projects" className="section">
          <div className="container-page grid gap-x-10 gap-y-20 md:grid-cols-2 xl:grid-cols-3 xl:gap-x-14 xl:gap-y-24">
            <ProjectTile project={lead} index={0} featured />
            {rest.map((p, i) => (
              <ProjectTile key={p.slug} project={p} index={i + 1} />
            ))}
          </div>
        </section>
      ) : (
        <section aria-labelledby="coming-together" className="section relative overflow-hidden">
          <div aria-hidden className="glow pointer-events-none absolute top-[10%] right-[-12%] size-[40rem] rounded-full md:size-[54rem]" />
          <div className="container-page relative">
            <Reveal>
              <p className="eyebrow">
                <span className="pulse-dot size-1.5 rounded-full bg-accent" aria-hidden />
                <span>In progress</span>
              </p>
              <h2 id="coming-together" className="t-h1 mt-8 max-w-[18ch] xl:max-w-[20ch]">
                A selection of work is coming <em>together</em>.
              </h2>
            </Reveal>

            <div className="mt-14 grid gap-10 md:mt-20 lg:grid-cols-12 lg:gap-8">
              <Reveal delay={0.1} className="lg:col-span-5">
                <p className="t-lead">
                  I would rather show a few projects well than many projects thinly. When a project is ready, it will appear here with the thinking behind it.
                </p>
                <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
                  <TextLink href="/contact">
                    Get in touch <ArrowUpRight className="size-4" aria-hidden />
                  </TextLink>
                  <TextLink href="/about">
                    About me <ArrowUpRight className="size-4" aria-hidden />
                  </TextLink>
                </div>
              </Reveal>

              <Reveal delay={0.18} className="lg:col-span-6 lg:col-start-7">
                <p className="t-label text-muted">Every case study will cover</p>
                <ol className="mt-5 grid border-t border-line-strong sm:grid-cols-2 sm:gap-x-10">
                  {caseStudyParts.map((p, i) => (
                    <li key={p} className="flex items-baseline gap-4 border-b border-line py-4">
                      <span className="t-meta">{pad(i + 1)}</span>
                      <span className="text-[1.125rem]">{p}</span>
                    </li>
                  ))}
                </ol>
              </Reveal>
            </div>
          </div>
        </section>
      )}

      <GithubActivity />
      <ContactBand />
    </>
  );
}
