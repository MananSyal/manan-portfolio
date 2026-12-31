import type { Metadata } from "next";
import { site, siteUrl } from "@/data/portfolio";

/**
 * Shared social-sharing image: the generated card from app/opengraph-image.tsx (1200x630).
 * Pages that define their own openGraph/twitter objects do not inherit the file-based image,
 * so every page references it explicitly. Keep width/height in step with that file.
 */
const shareImage = { url: "/opengraph-image", width: 1200, height: 630, alt: `${site.name} — ${site.title}` };

/** Per-page metadata. Canonical URLs activate only when NEXT_PUBLIC_SITE_URL is set. */
export function pageMetadata({ title, description, path }: { title?: string; description: string; path: string }): Metadata {
  const full = title ? `${title} | ${site.name}` : `${site.name} — ${site.title}`;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: siteUrl ? { canonical: path } : undefined,
    openGraph: { type: "website", title: full, description, siteName: site.name, url: siteUrl ? path : undefined, images: [shareImage] },
    twitter: { card: "summary_large_image", title: full, description, images: [{ url: shareImage.url, alt: shareImage.alt }] },
  };
}
