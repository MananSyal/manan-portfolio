"use client";

import { motion } from "motion/react";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { experience } from "@/data/experience";
import { education } from "@/data/education";
import { site } from "@/data/portfolio";
import { GithubIcon } from "@/components/ui/BrandIcon";
import { LinkButton } from "@/components/ui/Button";

const ease = [0.22, 1, 0.36, 1] as const;
const fade = (delay: number, y = 18) => ({
  initial: { opacity: 0, y },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease, delay },
});

/** Masked line reveal for the display name. */
function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="-mt-[0.1em] -mr-[0.2em] block overflow-hidden pt-[0.1em] pr-[0.2em] pb-[0.1em]">
      <motion.span className="block" initial={{ y: "108%" }} animate={{ y: 0 }} transition={{ duration: 1, ease, delay }}>
        {children}
      </motion.span>
    </span>
  );
}

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="py-5 md:px-6 md:first:pl-0 md:last:pr-0">
      <dt className="t-label text-muted">{label}</dt>
      <dd className="mt-2 text-[1.0625rem] leading-snug text-fg">{children}</dd>
    </div>
  );
}

export function HomeHero({ figure }: { figure: React.ReactNode }) {
  const current = experience.find((e) => e.current);
  const degree = education[0];
  const iconLink =
    "inline-flex size-12 items-center justify-center rounded-full border border-line-strong text-fg-soft transition-colors hover:border-fg hover:text-fg";

  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-28 md:pt-36">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="grid-bg absolute inset-0" />
        <div className="glow absolute top-[-10%] right-[-8%] size-[34rem] rounded-full md:size-[48rem]" />
      </div>

      <div className="container-page grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-10">
        <div className="lg:col-span-7 xl:col-span-7">
          <motion.div {...fade(0.05, 10)} className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <p className="eyebrow eyebrow-plain">{site.title}</p>
            {current && (
              <span className="t-meta inline-flex items-center gap-2 rounded-full border border-line-strong px-3.5 py-1.5">
                <span className="pulse-dot size-1.5 rounded-full bg-accent" aria-hidden />
                Currently: {current.role}
              </span>
            )}
            {site.availability && <span className="t-meta rounded-full border border-line-strong px-3.5 py-1.5">{site.availability}</span>}
          </motion.div>

          <p className="sr-only" id="hero-title">
            {site.name}
          </p>
          <div aria-hidden className="t-hero mt-9 2xl:flex 2xl:gap-x-[0.22em]">
            <Line delay={0.12}>Manan</Line>
            <Line delay={0.24}>
              <em>Syal</em>
            </Line>
          </div>

          <div className="mt-9 grid gap-6 2xl:grid-cols-2 2xl:gap-12">
          <motion.h1 {...fade(0.5)} className="max-w-xl font-serif text-[clamp(1.6rem,1.2vw+1.2rem,2.3rem)] leading-[1.18] font-light tracking-[-0.015em] text-balance">
            {site.tagline}
          </motion.h1>
          <motion.p {...fade(0.62)} className="t-lead max-w-xl text-muted">
            {site.heroCopy}
          </motion.p>

          </div>

          <motion.div {...fade(0.76)} className="mt-10 flex flex-wrap items-center gap-3">
            <LinkButton href="/projects">
              Explore My Work
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </LinkButton>
            <LinkButton href="/about" variant="ghost">
              About Me
            </LinkButton>
            <LinkButton href="/contact" variant="ghost">
              Contact Me
              <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
            </LinkButton>
            <span aria-hidden className="mx-1 hidden h-6 w-px bg-line-strong xl:block" />
            <a href={site.github.url} target="_blank" rel="noopener noreferrer" aria-label="Manan Syal on GitHub (opens in a new tab)" className={iconLink}>
              <GithubIcon className="size-[19px]" />
            </a>
            <a href={`mailto:${site.email}`} aria-label={`Email ${site.email}`} className={iconLink}>
              <Mail className="size-[19px]" aria-hidden />
            </a>
          </motion.div>
        </div>

        <motion.div {...fade(0.35, 24)} className="mx-auto w-full max-w-[26rem] lg:col-span-5 lg:mr-0 lg:ml-auto lg:max-w-[calc((100svh-13rem)*0.82)] lg:min-w-[24rem]">
          {figure}
        </motion.div>
      </div>

      <div className="container-page mt-16 md:mt-20">
      <motion.dl {...fade(0.95, 12)} className="grid divide-y divide-line border-t border-line md:grid-cols-4 md:divide-x md:divide-y-0">
        <Fact label="Currently">{current?.role ?? "—"}</Fact>
        <Fact label="Studying">{degree.degree.replace("Bachelor of Engineering in ", "B.E. ")}</Fact>
        <Fact label="University">
          {degree.institution} <span className="text-muted">· {degree.graduation}</span>
        </Fact>
        <Fact label="Focus">AI, Machine Learning &amp; Full-Stack</Fact>
      </motion.dl>
      </div>
    </section>
  );
}
