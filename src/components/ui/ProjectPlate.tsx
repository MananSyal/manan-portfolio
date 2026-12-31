import { cn, pad } from "@/lib/utils";

/**
 * Quiet typographic stand-in for a project with no image: just an outlined numeral on a flat
 * surface. It is deliberately not a diagram or a mock screenshot, so it never implies anything
 * about the project itself.
 */
export function ProjectPlate({ index, className }: { index: number; className?: string }) {
  return (
    <div aria-hidden className={cn("relative aspect-[4/3] overflow-hidden border border-line bg-surface", className)}>
      <span className="absolute bottom-[-0.12em] left-5 font-serif text-[clamp(6rem,14vw,14rem)] leading-none font-light tracking-[-0.05em] text-transparent [-webkit-text-stroke:1px_var(--line-strong)]">
        {pad(index)}
      </span>
    </div>
  );
}
