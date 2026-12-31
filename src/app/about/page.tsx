import { PageHeader } from "@/components/layout/PageHeader";
import { ContactBand } from "@/components/sections/ContactBand";
import { Reveal } from "@/components/ui/Reveal";
import { about } from "@/data/about";
import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { site } from "@/data/portfolio";
import { pageMetadata } from "@/lib/seo";
import { pad } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "About",
  description: "Computer Science and Engineering student at Chitkara University with a focus on software engineering, AI, machine learning and scalable backend systems.",
  path: "/about",
});

export default function AboutPage() {
  const degree = education[0];
  const role = experience.find((e) => e.current);
  const facts: [string, string][] = [
    ["Role", site.title],
    ...(role ? ([["Currently", role.role]] as [string, string][]) : []),
    ["Studying", degree.degree.replace("Bachelor of Engineering in ", "B.E. ")],
    ["University", degree.institution],
    ["Graduation", degree.graduation.replace("Expected ", "")],
  ];

  return (
    <>
      <PageHeader
        index="01"
        eyebrow="About"
        title={<>Engineering, with <em>curiosity</em>.</>}
        lead={site.intro}
        aside={
          <dl className="border-t border-line-strong">
            {facts.map(([k, v]) => (
              <div key={k} className="flex items-baseline justify-between gap-6 border-b border-line py-3.5">
                <dt className="t-label text-muted">{k}</dt>
                <dd className="text-right text-[0.9375rem] text-fg">{v}</dd>
              </div>
            ))}
          </dl>
        }
      />

      {/* Asymmetric body: sticky pull quote on the left, chapters on the right */}
      <section aria-label="Background and interests" className="section">
        <div className="container-page grid gap-14 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow eyebrow-plain">The short version</p>
              <p className="t-display mt-6 !text-[clamp(2rem,2.6vw+1rem,4rem)]">&ldquo;{about.statement}&rdquo;</p>
            </div>
          </Reveal>

          <div className="lg:col-span-7 xl:col-span-6 xl:col-start-7">
            {about.chapters.map((c, i) => (
              <article key={c.title} className="grid gap-4 border-t border-line py-10 first:border-t-line-strong md:grid-cols-[14rem_1fr] md:gap-10 md:py-12">
                <div>
                  <span className="t-meta">{pad(i + 1)}</span>
                  <h2 className="t-h3 mt-2">{c.title}</h2>
                </div>
                <Reveal delay={0.06} className="space-y-5">
                  {c.body.map((p) => (
                    <p key={p} className="max-w-[44rem] text-[clamp(1.0625rem,0.3vw+1rem,1.25rem)] leading-[1.75] text-fg-soft">
                      {p}
                    </p>
                  ))}
                </Reveal>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Principles on a tinted band */}
      <section aria-labelledby="principles" className="section rule bg-surface">
        <div className="container-page">
          <Reveal>
            <p className="eyebrow">
              <span>Philosophy</span>
            </p>
            <h2 id="principles" className="t-h2 mt-6">
              How I like to <em>work</em>.
            </h2>
          </Reveal>
          <ol className="mt-14 grid gap-x-10 md:grid-cols-2 xl:grid-cols-4">
            {about.principles.map((p, i) => (
              <Reveal as="li" key={p.title} delay={(i % 2) * 0.08} className="border-t border-line-strong py-8">
                <span className="t-meta">{pad(i + 1)}</span>
                <h3 className="t-h3 mt-3">{p.title}</h3>
                <p className="t-body mt-3">{p.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="aspirations" className="section">
        <div className="container-page grid gap-8 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <p className="eyebrow">
              <span>Looking ahead</span>
            </p>
            <h2 id="aspirations" className="t-h3 mt-5">
              Where I&apos;m headed.
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="md:col-span-8">
            <p className="t-display">{about.aspirations}</p>
          </Reveal>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
