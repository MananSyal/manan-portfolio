import Link from "next/link";
import { Mail } from "lucide-react";
import { routes, site } from "@/data/portfolio";
import { BackToTop } from "./BackToTop";
import { GithubIcon } from "@/components/ui/BrandIcon";

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="container-page pt-16 pb-10 md:pt-24">
        <p className="t-display max-w-5xl">{site.tagline}</p>

        <div className="mt-16 grid gap-12 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-mono text-[0.8125rem] font-semibold tracking-[0.22em]">
              MANAN SYAL<span className="text-accent">.</span>
            </p>
            <p className="t-small mt-4 max-w-xs">{site.shortBio}</p>
          </div>

          <nav aria-label="Footer" className="md:col-span-5">
            <ul className="grid grid-cols-2 gap-x-8">
              {routes.map((r) => (
                <li key={r.href}>
                  <Link href={r.href} className="inline-block py-1.5 text-[0.9375rem] text-muted transition-colors hover:text-fg">
                    {r.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col items-start gap-5 md:col-span-3 md:items-end">
            <div className="flex gap-2.5">
              <a href={site.github.url} target="_blank" rel="noopener noreferrer" aria-label="GitHub (opens in a new tab)" className="inline-flex size-11 items-center justify-center rounded-full border border-line-strong text-fg-soft transition-colors hover:border-fg hover:text-fg">
                <GithubIcon className="size-[18px]" />
              </a>
              <a href={`mailto:${site.email}`} aria-label={`Email ${site.email}`} className="inline-flex size-11 items-center justify-center rounded-full border border-line-strong text-fg-soft transition-colors hover:border-fg hover:text-fg">
                <Mail className="size-[18px]" aria-hidden />
              </a>
            </div>
            <BackToTop />
          </div>
        </div>

        <div className="t-meta mt-16 flex flex-wrap justify-between gap-2 border-t border-line pt-6">
          <span>&copy; {new Date().getFullYear()} {site.name}. All rights reserved.</span>
          <span>{site.title}</span>
        </div>
      </div>
    </footer>
  );
}
