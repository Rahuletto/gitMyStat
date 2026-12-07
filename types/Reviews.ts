export interface ReviewsStats {
  reviews: number;
  pullRequests: number;
  issues: number;
  reviewedRepos: number;
}

export interface ReviewsRaw {
  user: {
    contributionsCollection: {
      totalPullRequestReviewContributions: number;
      totalPullRequestContributions: number;
      totalIssueContributions: number;
      totalRepositoriesWithContributedPullRequestReviews: number;
    };
  };
}
