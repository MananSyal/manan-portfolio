import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectPlate } from "@/components/ui/ProjectPlate";
import { Reveal } from "@/components/ui/Reveal";
import { cn, pad } from "@/lib/utils";
import type { Project } from "@/types";

/** Project list entry. Uses the project's real thumbnail when it has one, otherwise a plain typographic plate. */
export function ProjectTile({ project, index, featured = false }: { project: Project; index: number; featured?: boolean }) {
  const thumb = project.thumbnail;
  const visual = thumb ? (
    <Image src={thumb.src} alt={thumb.alt} width={thumb.width} height={thumb.height} sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw" className={cn("w-full border border-line bg-[#0f1110] object-contain", featured ? "aspect-[16/9]" : "aspect-[4/3]")} />
  ) : (
    <ProjectPlate index={index + 1} className={featured ? "!aspect-[16/9]" : undefined} />
  );

  return (
    <Reveal as="article" delay={featured ? 0 : (index % 2) * 0.08} className={cn("group relative", featured ? "md:col-span-2 xl:col-span-3" : [(index - 1) % 2 === 1 && "md:max-xl:mt-20", (index - 1) % 3 === 1 && "xl:mt-24"])}>
      <div className={cn(featured && "grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-14")}>
        <div className={cn("overflow-hidden", featured && "lg:col-span-8")}>
          <div className="transition-transform duration-700 group-hover:scale-[1.025]">{visual}</div>
        </div>
        <div className={cn(!featured && "mt-7", featured && "lg:col-span-4")}>
          <p className="t-meta flex flex-wrap gap-x-3">
            <span>{pad(index + 1)}</span>
            {project.year && <span>{project.year}</span>}
          </p>
          <h2 className={cn("mt-4 transition-colors group-hover:text-accent", featured ? "t-feature" : "t-h3 !text-[clamp(1.6rem,1.2vw+1.2rem,2.25rem)]")}>
            <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0">
              {project.title}
            </Link>
          </h2>
          <p className="t-body mt-4">{project.shortDescription}</p>
          {project.technologies.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
              {project.technologies.map((t) => (
                <li key={t} className="t-meta rounded-full border border-line-strong px-3 py-1">
                  {t}
                </li>
              ))}
            </ul>
          )}
          <p className="mt-6 inline-flex items-center gap-2 text-[0.9375rem] font-medium">
            View project <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
          </p>
        </div>
      </div>
    </Reveal>
  );
}
