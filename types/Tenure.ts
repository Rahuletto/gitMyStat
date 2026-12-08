export interface TenureStats {
  years: number;
  since: number;
  repos: number;
  contributions: number;
}

export interface TenureRaw {
  user: {
    createdAt: string;
    repositories: { totalCount: number };
    contributionsCollection: {
      contributionCalendar: { totalContributions: number };
    };
  };
}
