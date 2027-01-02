import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContactBand } from "@/components/sections/ContactBand";
import { GithubIcon } from "@/components/ui/BrandIcon";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { getProject, projects } from "@/lib/projects";
import { pageMetadata } from "@/lib/seo";

type Params = { slug: string };

/** Only curated projects get pages; any other slug is a 404. */
export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return pageMetadata({ title: p.title, description: p.shortDescription, path: `/projects/${p.slug}` });
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Reveal className="grid gap-5 border-t border-line py-10 md:grid-cols-12 md:gap-12 md:py-14">
      <h2 className="t-label text-accent md:col-span-3">{title}</h2>
      <div className="md:col-span-8">{children}</div>
    </Reveal>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-4">
      {items.map((i) => (
        <li key={i} className="flex gap-4 text-[1.125rem] leading-relaxed text-fg-soft">
          <span aria-hidden className="mt-[0.9em] h-px w-4 shrink-0 bg-accent" />
          {i}
        </li>
      ))}
    </ul>
  );
}

const prose = "max-w-2xl text-[1.125rem] leading-[1.75] text-fg-soft text-pretty";

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();

  return (
    <>
      <PageHeader
        index={p.year ?? "Project"}
        eyebrow="Case study"
        title={p.title}
        lead={p.shortDescription}
        aside={
          p.technologies.length > 0 && (
            <div className="border-t border-line-strong">
              <p className="t-label py-4 text-muted">Built with</p>
              <ul className="flex flex-wrap gap-2 pb-4">
                {p.technologies.map((t) => (
                  <li key={t} className="t-meta rounded-full border border-line-strong px-3.5 py-1.5">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          )
        }
      >
        {(p.live || p.github) && (
          <div className="flex flex-wrap gap-3">
            {p.live && (
              <LinkButton href={p.live}>
                Live demo <ArrowUpRight className="size-4" aria-hidden />
                <span className="sr-only"> (opens in a new tab)</span>
              </LinkButton>
            )}
            {p.github && (
              <LinkButton href={p.github} variant={p.live ? "ghost" : "primary"}>
                <GithubIcon /> View on GitHub
                <span className="sr-only"> (opens in a new tab)</span>
              </LinkButton>
            )}
          </div>
        )}
      </PageHeader>

      <article className="section">
        <div className="container-page">
          {p.thumbnail && (
            <figure className="mb-14 md:mb-20">
              <Image src={p.thumbnail.src} alt={p.thumbnail.alt} width={p.thumbnail.width} height={p.thumbnail.height} priority quality={95} sizes="(min-width: 1920px) 1760px, 92vw" className="w-full border border-line" />
              {p.thumbnail.caption && <figcaption className="t-small mt-3">{p.thumbnail.caption}</figcaption>}
            </figure>
          )}

          {p.fullDescription && <Block title="Overview"><p className={prose}>{p.fullDescription}</p></Block>}
          {p.problem && <Block title="Problem"><p className={prose}>{p.problem}</p></Block>}
          {p.solution && <Block title="Solution"><p className={prose}>{p.solution}</p></Block>}
          {p.features?.length ? <Block title="Features"><Bullets items={p.features} /></Block> : null}
          {p.architecture && <Block title="Architecture"><p className={prose}>{p.architecture}</p></Block>}
          {p.screenshots?.length ? (
            <Block title="Screenshots">
              <div className="grid gap-8">
                {p.screenshots.map((s) => (
                  <figure key={s.src}>
                    <Image src={s.src} alt={s.alt} width={s.width} height={s.height} sizes="(min-width: 1024px) 800px, 100vw" className="w-full border border-line" />
                    {s.caption && <figcaption className="t-small mt-3">{s.caption}</figcaption>}
                  </figure>
                ))}
              </div>
            </Block>
          ) : null}
          {p.challenges?.length ? <Block title="Challenges"><Bullets items={p.challenges} /></Block> : null}
          {p.decisions?.length ? <Block title="Technical decisions"><Bullets items={p.decisions} /></Block> : null}
          {p.outcomes?.length ? <Block title="Outcomes"><Bullets items={p.outcomes} /></Block> : null}

          <div className="border-t border-line pt-10">
            <Link href="/projects" className="inline-flex items-center gap-2 text-[0.9375rem] text-muted transition-colors hover:text-fg">
              <ArrowLeft className="size-4" aria-hidden /> All projects
            </Link>
          </div>
        </div>
      </article>
      <ContactBand />
    </>
  );
}
