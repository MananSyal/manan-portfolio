import { PageHeader } from "@/components/layout/PageHeader";
import { ContactBand } from "@/components/sections/ContactBand";
import { Reveal } from "@/components/ui/Reveal";
import { experience, formatPeriod } from "@/data/experience";
import { site } from "@/data/portfolio";
import { pageMetadata } from "@/lib/seo";
import { pad } from "@/lib/utils";
import type { ExperienceItem } from "@/types";

export const metadata = pageMetadata({
  title: "Experience",
  description: "Professional experience of Manan Syal, currently an AI/ML Trainee.",
  path: "/experience",
});

function List({ title, items }: { title: string; items: string[] }) {
  if (!items.length) return null;
  return (
    <div>
      <h3 className="t-label text-muted">{title}</h3>
      <ul className="mt-5 space-y-3">
        {items.map((i) => (
          <li key={i} className="flex gap-4 text-[1.0625rem] leading-relaxed text-fg-soft">
            <span aria-hidden className="mt-[0.85em] h-px w-4 shrink-0 bg-accent" />
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Entry({ item }: { item: ExperienceItem }) {
  const period = formatPeriod(item);
  const [first, ...restWords] = item.role.split(" ");
  const meta: [string, string][] = [
    ["Role", item.role],
    ["Status", item.current ? "Current" : "Past"],
    ...(item.organization ? ([["Organisation", item.organization]] as [string, string][]) : []),
    ...(period ? ([["Period", period]] as [string, string][]) : []),
  ];

  return (
    <Reveal as="li" className="relative grid gap-10 pb-6 pl-8 md:grid-cols-12 md:gap-14 md:pl-12">
      <span aria-hidden className="absolute top-3 left-0 size-3.5 -translate-x-1/2 rounded-full border-2 border-accent bg-bg" />
      <span aria-hidden className="pulse-dot absolute top-3 left-0 size-3.5 -translate-x-1/2 rounded-full" />

      <div className="md:col-span-8">
        <p className="t-meta">{period ?? (item.current ? "Present" : "")}</p>
        <h2 className="t-h1 mt-4">
          {first} <em>{restWords.join(" ")}</em>
        </h2>
        {item.summary && <p className="t-lead mt-7 max-w-2xl">{item.summary}</p>}

        <div className="mt-12 grid gap-12 sm:grid-cols-2">
          <List title="Responsibilities" items={item.responsibilities} />
          <List title="Contributions" items={item.contributions} />
          <List title="Achievements" items={item.achievements} />
        </div>

        {item.technologies.length > 0 && (
          <ul className="mt-12 flex flex-wrap gap-2" aria-label="Technologies used">
            {item.technologies.map((t) => (
              <li key={t} className="t-meta rounded-full border border-line-strong px-3.5 py-1.5">
                {t}
              </li>
            ))}
          </ul>
        )}
      </div>

      <dl className="self-start border-t border-line-strong md:col-span-4">
        {meta.map(([k, v]) => (
          <div key={k} className="flex items-baseline justify-between gap-6 border-b border-line py-3.5">
            <dt className="t-label text-muted">{k}</dt>
            <dd className="text-right text-[0.9375rem]">{v}</dd>
          </div>
        ))}
      </dl>
    </Reveal>
  );
}

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        index="02"
        eyebrow="Experience"
        title={<>Where I&apos;m <em>learning</em> on the job.</>}
        lead="A record of the roles I've held, kept strictly to what is verified. More detail will be added as it's confirmed."
      />

      <section aria-label="Work history" className="section">
        <div className="container-page">
          <ol className="ml-1.5 border-l border-line-strong">
            {experience.map((item) => (
              <Entry key={`${item.role}-${item.organization ?? ""}`} item={item} />
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="focus" className="section rule bg-surface">
        <div className="container-page grid gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-4">
            <p className="eyebrow">
              <span>Focus</span>
            </p>
            <h2 id="focus" className="t-h2 mt-6 !text-[clamp(2rem,2vw+1rem,3rem)]">
              What I&apos;m working toward.
            </h2>
          </Reveal>
          <ul className="grid gap-x-12 md:col-span-8 sm:grid-cols-2">
            {site.focus.map((f, i) => (
              <Reveal as="li" key={f} delay={(i % 2) * 0.05} y={10} className="flex items-baseline gap-4 border-t border-line-strong py-4">
                <span className="t-meta">{pad(i + 1)}</span>
                <span className="text-[1.125rem]">{f}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
