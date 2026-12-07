/**
 * Shared GitHub GraphQL client for the additive cards.
 *
 * Transport/HTTP failures throw; GraphQL `errors[]` are returned to the caller
 * so each route can render its own stable error card.
 */
export interface QLResponse<T> {
  data?: T;
  errors?: Array<{ message: string; type?: string }>;
}

const GITHUB_GRAPHQL_URL = "https://api.github.com/graphql";
const TIMEOUT_MS = 8000;

export default async function github<T>(
  query: string,
  variables: Record<string, unknown> = {}
): Promise<QLResponse<T>> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetch(GITHUB_GRAPHQL_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "private; stale-while-revalidate=3600",
        "User-Agent": "gitMyStat/1.0 (Rahuletto/gitMyStat)",
        Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      },
      body: JSON.stringify({ query, variables }),
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`GitHub GraphQL HTTP ${response.status}`);
    }

    return (await response.json()) as QLResponse<T>;
  } finally {
    clearTimeout(timeout);
  }
}
