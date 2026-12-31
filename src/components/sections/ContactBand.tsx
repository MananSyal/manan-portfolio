import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { site } from "@/data/portfolio";
import { Reveal } from "@/components/ui/Reveal";

/** Closing call-to-action reused at the bottom of content pages. */
export function ContactBand({ heading = <>Let&apos;s build something <em>meaningful</em>.</> }: { heading?: React.ReactNode }) {
  return (
    <section aria-labelledby="cta-title" className="section relative overflow-hidden border-t border-line">
      <div aria-hidden className="glow pointer-events-none absolute right-[-10%] bottom-[-45%] size-[40rem] rounded-full md:size-[56rem]" />
      <div className="container-page relative grid gap-10 lg:grid-cols-12 lg:items-end">
        <Reveal className="lg:col-span-8">
          <p className="eyebrow">Next</p>
          <h2 id="cta-title" className="t-h1 mt-6">
            {heading}
          </h2>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col items-start gap-5 lg:col-span-4 lg:items-end">
          <Link href="/contact" className="group inline-flex items-center gap-2 font-serif text-3xl font-light text-accent">
            Get in touch
            <ArrowUpRight className="size-6 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden />
          </Link>
          <a href={`mailto:${site.email}`} className="t-small underline decoration-line-strong underline-offset-4 transition-colors hover:text-fg">
            {site.email}
          </a>
        </Reveal>
      </div>
    </section>
  );
}
