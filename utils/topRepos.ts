import github, { QLResponse } from "@/utils/github";
import { TopRepo, TopReposRaw, TopReposStats } from "@/types/TopRepos";

function safeCount(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

function unwrap(
  input: TopReposRaw | QLResponse<TopReposRaw> | null | undefined
): TopReposRaw | null {
  if (!input) return null;
  if ("user" in input) return input;
  return input.data ?? null;
}

export async function getTopRepos(
  username: string
): Promise<QLResponse<TopReposRaw>> {
  return github<TopReposRaw>(
    `query TopRepos($login: String!) {
      user(login: $login) {
        repositories(first: 100, orderBy: { field: STARGAZERS, direction: DESC }) {
          nodes {
            name
            stargazerCount
            forkCount
            primaryLanguage {
              name
              color
            }
          }
        }
      }
    }`,
    { login: username }
  );
}

/** Sorts by stars DESC (deterministic tie-breaks), then keeps at most five. */
export function calculateTopRepos(
  input: TopReposRaw | QLResponse<TopReposRaw> | null | undefined,
  limit = 5
): TopReposStats {
  const nodes = unwrap(input)?.user?.repositories?.nodes;
  const repos: TopRepo[] = (Array.isArray(nodes) ? nodes : [])
    .filter((node) => typeof node?.name === "string" && node.name.length > 0)
    .map((node) => ({
      name: node.name,
      stars: safeCount(node.stargazerCount),
      forks: safeCount(node.forkCount),
      language: node.primaryLanguage?.name ?? null,
      color: node.primaryLanguage?.color ?? null,
    }))
    .sort(
      (a, b) =>
        b.stars - a.stars || b.forks - a.forks || a.name.localeCompare(b.name)
    )
    .slice(0, Math.max(0, Math.min(limit, 5)));

  return {
    repos,
    totalStars: repos.reduce((sum, repo) => sum + repo.stars, 0),
  };
}

/** Route-friendly alias. */
export const parseTopRepos = calculateTopRepos;

export default getTopRepos;
