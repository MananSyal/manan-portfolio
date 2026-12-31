import { site, siteUrl } from "@/data/portfolio";

/** schema.org Person markup built only from verified data. */
export function StructuredData() {
  const json = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: "Software Engineer",
    description: site.shortBio,
    email: `mailto:${site.email}`,
    ...(siteUrl ? { url: siteUrl } : {}),
    sameAs: [site.github.url, ...(site.linkedin ? [site.linkedin] : [])],
    alumniOf: { "@type": "CollegeOrUniversity", name: "Chitkara University" },
    knowsAbout: site.focus,
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(json).replace(/</g, "\\u003c") }} />;
}
