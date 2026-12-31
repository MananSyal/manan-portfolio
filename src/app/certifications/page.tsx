import Image from "next/image";
import { ArrowUpRight, Award } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { ContactBand } from "@/components/sections/ContactBand";
import { Reveal } from "@/components/ui/Reveal";
import { certifications } from "@/data/certifications";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Certifications",
  description: "Certifications and achievements of Manan Syal.",
  path: "/certifications",
});

const fields = ["Certification name", "Issuing organisation", "Issue date", "Credential link", "Certificate image"];

export default function CertificationsPage() {
  const has = certifications.length > 0;
  return (
    <>
      <PageHeader
        index="06"
        eyebrow="Certifications & achievements"
        title={<>Recognition &amp; <em>credentials</em>.</>}
        lead={has ? "Certifications and achievements, each with a link to verify it." : "I only list credentials that are real and verifiable."}
      />
      <section aria-label="Certifications" className="section">
        <div className="container-page">
          {has ? (
            <ul className="grid gap-x-12 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
              {certifications.map((c, i) => (
                <Reveal as="li" key={`${c.issuer}-${c.name}`} delay={(i % 3) * 0.06} className="border-t border-line-strong pt-6">
                  {c.image && (
                    <Image src={c.image.src} alt={c.image.alt} width={c.image.width} height={c.image.height} sizes="(min-width: 1024px) 380px, 100vw" className="mb-6 aspect-[4/3] w-full border border-line object-cover" />
                  )}
                  <p className="t-meta">{c.date}</p>
                  <h2 className="t-h3 mt-3">{c.name}</h2>
                  <p className="t-body mt-2">{c.issuer}</p>
                  {c.credentialUrl && (
                    <a href={c.credentialUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-1.5 text-[0.9375rem] font-medium text-accent underline underline-offset-4">
                      View credential <ArrowUpRight className="size-4" aria-hidden />
                      <span className="sr-only"> for {c.name} (opens in a new tab)</span>
                    </a>
                  )}
                </Reveal>
              ))}
            </ul>
          ) : (
            <Reveal className="grid gap-14 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <Award className="size-12 text-accent" strokeWidth={1} aria-hidden />
                <h2 className="t-h2 mt-8">Nothing to list yet.</h2>
                <p className="t-body mt-6">
                  Certifications and achievements will appear here as I earn them, each with its issuer, date and a link so you can confirm it for yourself. Until then, this page stays honestly empty.
                </p>
              </div>
              <div className="lg:col-span-5">
                <p className="t-label text-muted">Each entry will include</p>
                <dl className="mt-5">
                  {fields.map((f, i) => (
                    <div key={f} className="flex items-baseline justify-between border-t border-line py-4 last:border-b">
                      <dt className="text-[1.0625rem]">{f}</dt>
                      <dd className="t-meta">0{i + 1}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          )}
        </div>
      </section>
      <ContactBand />
    </>
  );
}
