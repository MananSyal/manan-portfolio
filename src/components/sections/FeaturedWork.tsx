import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectPlate } from "@/components/ui/ProjectPlate";
import { Reveal } from "@/components/ui/Reveal";
import { pad } from "@/lib/utils";
import type { Project } from "@/types";

/** Ruled index of projects. `startAt` offsets the displayed numbering. */
export function ProjectIndex({ projects, startAt = 1, className }: { projects: Project[]; startAt?: number; className?: string }) {
  return (
    <ul className={"border-t border-line " + (className ?? "")}>
      {projects.map((p, i) => (
        <Reveal as="li" key={p.slug} delay={i * 0.04} y={12} className="border-b border-line">
          <Link href={`/projects/${p.slug}`} className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-x-4 gap-y-1 py-6 md:grid-cols-[4rem_1fr_12rem_6rem_2rem] md:py-7">
            <span className="t-meta">{pad(i + startAt)}</span>
            <span className="font-serif text-[clamp(1.4rem,1vw+1.1rem,1.9rem)] leading-tight font-light transition-all duration-300 group-hover:translate-x-2 group-hover:text-accent">{p.title}</span>
            <span className="t-meta col-start-2 md:col-start-auto">{p.technologies.slice(0, 2).join(" · ")}</span>
            <span className="t-meta hidden md:block">{p.year}</span>
            <ArrowUpRight className="row-span-2 size-5 self-center justify-self-end text-muted transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent md:row-span-1" aria-hidden />
          </Link>
        </Reveal>
      ))}
    </ul>
  );
}

/** Homepage: one large lead project, then a ruled index of the rest. Receives featured projects only. */
export function FeaturedWork({ projects }: { projects: Project[] }) {
  const [lead, ...rest] = projects;
  if (!lead) return null;

  return (
    <div>
      <Reveal>
        <Link href={`/projects/${lead.slug}`} className="group grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-14">
          <div className="overflow-hidden lg:col-span-8">
            <div className="transition-transform duration-700 group-hover:scale-[1.025]">
              {lead.thumbnail ? (
                <Image src={lead.thumbnail.src} alt={lead.thumbnail.alt} width={lead.thumbnail.width} height={lead.thumbnail.height} sizes="(min-width: 1024px) 66vw, 100vw" className="aspect-[16/10] w-full border border-line bg-[#0f1110] object-contain" />
              ) : (
                <ProjectPlate index={1} className="!aspect-[16/10]" />
              )}
            </div>
          </div>
          <div className="lg:col-span-4">
            <p className="t-meta">
              01{lead.technologies[0] && <> · {lead.technologies[0]}</>}
              {lead.year && <> · {lead.year}</>}
            </p>
            <h3 className="t-feature mt-4 transition-colors group-hover:text-accent">{lead.title}</h3>
            <p className="t-body mt-4">{lead.shortDescription}</p>
            <p className="mt-8 inline-flex items-center gap-2 text-[0.9375rem] font-medium">
              View project <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
            </p>
          </div>
        </Link>
      </Reveal>

      {rest.length > 0 && <ProjectIndex projects={rest} startAt={2} className="mt-16 md:mt-24" />}
    </div>
  );
}
