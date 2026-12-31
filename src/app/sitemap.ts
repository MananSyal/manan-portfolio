import type { MetadataRoute } from "next";
import { routes, siteUrl } from "@/data/portfolio";
import { projects } from "@/lib/projects";

// Sitemap needs absolute URLs, so it stays empty until NEXT_PUBLIC_SITE_URL is set.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteUrl;
  if (!base) return [];
  const paths = [...routes.map((r) => r.href), ...projects.map((p) => `/projects/${p.slug}`)];
  return paths.map((path) => ({
    url: path === "/" ? base : `${base}${path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
