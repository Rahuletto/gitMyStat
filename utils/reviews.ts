import github, { QLResponse } from "@/utils/github";
import { ReviewsRaw, ReviewsStats } from "@/types/Reviews";

function safeCount(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

function unwrap(
  input: ReviewsRaw | QLResponse<ReviewsRaw> | null | undefined
): ReviewsRaw | null {
  if (!input) return null;
  if ("user" in input) return input;
  return input.data ?? null;
}

export async function getReviews(
  username: string
): Promise<QLResponse<ReviewsRaw>> {
  return github<ReviewsRaw>(
    `query Reviews($login: String!) {
      user(login: $login) {
        contributionsCollection {
          totalPullRequestReviewContributions
          totalPullRequestContributions
          totalIssueContributions
          totalRepositoriesWithContributedPullRequestReviews
        }
      }
    }`,
    { login: username }
  );
}

/** Exact GraphQL totals; no invented "merged" count. */
export function calculateReviews(
  input: ReviewsRaw | QLResponse<ReviewsRaw> | null | undefined
): ReviewsStats {
  const contributions = unwrap(input)?.user?.contributionsCollection;
  return {
    reviews: safeCount(contributions?.totalPullRequestReviewContributions),
    pullRequests: safeCount(contributions?.totalPullRequestContributions),
    issues: safeCount(contributions?.totalIssueContributions),
    reviewedRepos: safeCount(
      contributions?.totalRepositoriesWithContributedPullRequestReviews
    ),
  };
}

/** Route-friendly alias. */
export const parseReviews = calculateReviews;

export default getReviews;
