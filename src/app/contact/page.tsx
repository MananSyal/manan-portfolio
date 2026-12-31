import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { GithubIcon } from "@/components/ui/BrandIcon";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { Reveal } from "@/components/ui/Reveal";
import { site } from "@/data/portfolio";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description: "Get in touch with Manan Syal about a project, a technical opportunity or an idea worth discussing.",
  path: "/contact",
});

const row = "group flex items-center justify-between gap-6 border-b border-line py-6 transition-colors hover:text-accent";
const arrow = "size-5 shrink-0 text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5";

export default function ContactPage() {
  return (
    <div className="relative overflow-hidden">
      <div aria-hidden className="glow pointer-events-none absolute right-[-15%] bottom-[-10%] size-[44rem] rounded-full md:size-[60rem]" />
      <PageHeader
        index="07"
        eyebrow="Contact"
        title={<>Let&apos;s build something <em>meaningful</em>.</>}
        lead="Have an interesting idea, a technical opportunity or a project worth discussing? I'd love to hear from you."
      />

      <section aria-label="Contact details" className="section relative">
        <div className="container-page grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-12">
            <p className="eyebrow">
              <span>Email</span>
            </p>
            <a
              href={`mailto:${site.email}`}
              className="mt-6 inline-block max-w-full font-serif text-[clamp(1.6rem,6.4vw,7rem)] leading-[1.05] font-light tracking-[-0.03em] break-words underline decoration-line-strong decoration-1 underline-offset-[0.14em] transition-colors hover:text-accent hover:decoration-accent"
            >
              {site.email}
            </a>
          </Reveal>

          <Reveal delay={0.1} className="flex flex-col justify-between gap-8 lg:col-span-6">
            <div>
              <CopyEmail email={site.email} />
              <p className="t-body mt-6">Email is the best way to reach me. I&apos;d love to hear what you&apos;re working on.</p>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="lg:col-span-5 lg:col-start-8">
            <p className="t-label text-muted">Elsewhere</p>
            <div className="mt-5 border-t border-line-strong">
              <a href={`mailto:${site.email}`} className={row}>
                <span className="flex flex-col">
                  <span className="t-meta">Email</span>
                  <span className="text-[1.1875rem]">{site.email}</span>
                </span>
                <ArrowUpRight className={arrow} aria-hidden />
              </a>
              <a href={site.github.url} target="_blank" rel="noopener noreferrer" className={row}>
                <span className="flex flex-col">
                  <span className="t-meta">GitHub</span>
                  <span className="inline-flex items-center gap-2.5 text-[1.1875rem]">
                    <GithubIcon className="size-[18px]" /> github.com/{site.github.username}
                  </span>
                </span>
                <ArrowUpRight className={arrow} aria-hidden />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
              {site.linkedin && (
                <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={row}>
                  <span className="flex flex-col">
                    <span className="t-meta">LinkedIn</span>
                    <span className="text-[1.1875rem]">{site.linkedin.replace(/^https?:\/\/(www\.)?/, "")}</span>
                  </span>
                  <ArrowUpRight className={arrow} aria-hidden />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
