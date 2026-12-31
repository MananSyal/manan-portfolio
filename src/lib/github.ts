import { site } from "@/data/portfolio";

export type GithubProfile = { publicRepos: number };

/**
 * Public GitHub repository count, fetched on the server and cached for an hour. Used only for the
 * profile strip; repositories are never turned into portfolio projects. Returns null on any
 * failure (rate limit, network, 404) so the page works without it.
 */
export async function getGithubProfile(): Promise<GithubProfile | null> {
  try {
    const res = await fetch(`https://api.github.com/users/${site.github.username}`, {
      headers: {
        Accept: "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
      },
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    const u = (await res.json()) as { public_repos: number };
    return { publicRepos: u.public_repos };
  } catch {
    return null;
  }
}
