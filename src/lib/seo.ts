import type { Metadata } from "next";
import { site, siteUrl } from "@/data/portfolio";

/** Per-page metadata. Canonical URLs activate only when NEXT_PUBLIC_SITE_URL is set. */
export function pageMetadata({ title, description, path }: { title?: string; description: string; path: string }): Metadata {
  const full = title ? `${title} | ${site.name}` : `${site.name} — ${site.title}`;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: siteUrl ? { canonical: path } : undefined,
    openGraph: { type: "website", title: full, description, siteName: site.name, url: siteUrl ? path : undefined },
    twitter: { card: "summary_large_image", title: full, description },
  };
}
