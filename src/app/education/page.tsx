import { PageHeader } from "@/components/layout/PageHeader";
import { ContactBand } from "@/components/sections/ContactBand";
import { Reveal } from "@/components/ui/Reveal";
import { education } from "@/data/education";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Education",
  description: "Bachelor of Engineering in Computer Science and Engineering at Chitkara University, expected graduation 2027.",
  path: "/education",
});

export default function EducationPage() {
  return (
    <>
      <PageHeader index="05" eyebrow="Education" title={<>The <em>foundation</em>.</>} lead="Formal training in computer science, alongside the learning I do on my own." />
      <section aria-label="Academic record" className="section">
        <div className="container-page space-y-24">
          {education.map((e) => {
            const year = e.graduation.match(/\d{4}/)?.[0];
            return (
              <Reveal key={e.degree} className="grid gap-12 lg:grid-cols-12 lg:items-end lg:gap-14">
                <div className="lg:col-span-5">
                  {year && (
                    <p aria-hidden className="font-serif text-[clamp(8rem,22vw,18rem)] leading-[0.78] font-light tracking-[-0.05em] text-transparent [-webkit-text-stroke:1px_var(--accent)]">
                      {year}
                    </p>
                  )}
                  <p className="t-label mt-8 text-accent">{e.graduation}</p>
                </div>
                <div className="lg:col-span-7">
                  <h2 className="t-h2">{e.degree}</h2>
                  <p className="t-lead mt-6">{e.institution}</p>
                  {e.note && <p className="t-body mt-4">{e.note}</p>}
                  <dl className="mt-12 border-t border-line-strong">
                    {[
                      ["Degree", "Bachelor of Engineering"],
                      ["Discipline", "Computer Science and Engineering"],
                      ["Institution", e.institution],
                      ["Graduation", e.graduation],
                    ].map(([k, v]) => (
                      <div key={k} className="flex items-baseline justify-between gap-6 border-b border-line py-3.5">
                        <dt className="t-label text-muted">{k}</dt>
                        <dd className="text-right text-[0.9375rem]">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>
      <ContactBand />
    </>
  );
}
