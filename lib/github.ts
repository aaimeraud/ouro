import { GITHUB_BRANCH, GITHUB_REPO } from "./site";

/** How long the GitHub response is cached before the route revalidates. */
const REVALIDATE_SECONDS = 60 * 60;

type GitHubRefResponse = {
  object?: { sha?: string };
};

/** One day of GitHub contributions, keyed by its ISO date. */
export type ContributionDay = {
  /** ISO date, e.g. "2026-03-14" */
  date: string;
  count: number;
};

type ContributionsResponse = {
  data?: {
    user?: {
      contributionsCollection?: {
        contributionCalendar?: {
          weeks?: {
            contributionDays?: { date: string; contributionCount: number }[];
          }[];
        };
      };
    };
  };
  errors?: unknown[];
};

const CONTRIBUTIONS_QUERY = `query Contributions($login: String!) {
  user(login: $login) {
    contributionsCollection {
      contributionCalendar {
        weeks {
          contributionDays {
            date
            contributionCount
          }
        }
      }
    }
  }
}`;

/**
 * The latest commit SHA on the repository's main branch.
 *
 * Fetched from the GitHub API and cached for an hour. When GitHub is
 * unreachable or rate-limited, falls back to the commit this deployment was
 * built from. Returns null when neither is available, so callers can omit it.
 */
export async function getLatestCommitSha(): Promise<string | null> {
  try {
    const headers: HeadersInit = { Accept: "application/vnd.github+json" };

    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }

    const response = await fetch(
      `https://api.github.com/repos/${GITHUB_REPO}/git/ref/heads/${GITHUB_BRANCH}`,
      { headers, next: { revalidate: REVALIDATE_SECONDS } },
    );

    if (response.ok) {
      const data = (await response.json()) as GitHubRefResponse;
      if (data.object?.sha) return data.object.sha;
    }
  } catch {
    // Network failure: fall through to the deploy SHA.
  }

  return process.env.VERCEL_GIT_COMMIT_SHA ?? null;
}

/**
 * The last year of GitHub contributions for `login`, oldest day first.
 *
 * Server-only: the token is read from the environment and never reaches the
 * browser. Cached for an hour like the commit lookup. Returns null when the
 * token is missing, the request fails or GitHub returns no calendar, so the
 * caller can fall back to sample data.
 */
export async function getContributionCalendar(
  login: string,
): Promise<ContributionDay[] | null> {
  const token = process.env.GITHUB_TOKEN;
  if (!token) {
    console.warn("GITHUB_TOKEN is not set: activity falls back to sample data.");
    return null;
  }

  try {
    const response = await fetch("https://api.github.com/graphql", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: CONTRIBUTIONS_QUERY,
        variables: { login },
      }),
      next: { revalidate: REVALIDATE_SECONDS },
    });

    if (!response.ok) {
      console.warn(
        `GitHub contributions request failed (HTTP ${response.status}): activity falls back to sample data.`,
      );
      return null;
    }

    const payload = (await response.json()) as ContributionsResponse;
    const weeks =
      payload.data?.user?.contributionsCollection?.contributionCalendar?.weeks;

    if (payload.errors?.length || !weeks?.length) {
      console.warn(
        "GitHub contributions response has no calendar: activity falls back to sample data.",
      );
      return null;
    }

    const days: ContributionDay[] = [];
    for (const week of weeks) {
      for (const day of week.contributionDays ?? []) {
        days.push({ date: day.date, count: day.contributionCount });
      }
    }

    if (days.length === 0) return null;
    return days.sort((a, b) => a.date.localeCompare(b.date));
  } catch (error) {
    console.warn(
      `GitHub contributions request failed (${error instanceof Error ? error.name : "unknown error"}): activity falls back to sample data.`,
    );
    return null;
  }
}
