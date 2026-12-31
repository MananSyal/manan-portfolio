import { ArrowUpRight } from "lucide-react";
import { site } from "@/data/portfolio";
import { getGithubProfile } from "@/lib/github";
import { GithubIcon } from "@/components/ui/BrandIcon";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Compact GitHub profile strip (server component). Shows the real public repository count when the API is
 * reachable and degrades to a plain profile link when it is not. GitHub has no reliable public
 * contribution-calendar API, so none is shown.
 */
export async function GithubActivity() {
  const data = await getGithubProfile();

  return (
    <section aria-labelledby="github-title" className="section-tight rule bg-surface">
      <div className="container-page grid gap-10 md:grid-cols-12 md:items-center">
        <Reveal className="md:col-span-6">
          <p className="eyebrow">
            <span>Open source</span>
          </p>
          <h2 id="github-title" className="t-h2 mt-6">
            All code lives on <em>GitHub</em>.
          </h2>
          <p className="t-body mt-5">
            {data ? "Live count from my public profile." : "Profile details couldn't be loaded right now. My public code is on GitHub."}
          </p>
        </Reveal>

        <Reveal delay={0.1} className="flex flex-col gap-8 md:col-span-6 md:items-end">
          {data && (
            <dl className="w-full max-w-xs border-y border-line text-left md:text-right">
              <div className="py-5">
                <dd className="font-serif text-5xl leading-none font-light">{data.publicRepos}</dd>
                <dt className="t-label mt-3 text-muted">Public repositories</dt>
              </div>
            </dl>
          )}
          <LinkButton href={site.github.url} variant="ghost">
            <GithubIcon /> github.com/{site.github.username} <ArrowUpRight className="size-4" aria-hidden />
            <span className="sr-only"> (opens in a new tab)</span>
          </LinkButton>
        </Reveal>
      </div>
    </section>
  );
}
