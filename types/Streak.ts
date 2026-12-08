export interface StreakStats {
  current: number;
  longest: number;
  total: number;
  activeDays: number;
}

export interface StreakRaw {
  user: {
    contributionsCollection: {
      contributionCalendar: {
        totalContributions: number;
        weeks: Array<{
          contributionDays: Array<{
            date: string;
            contributionCount: number;
          }>;
        }>;
      };
    };
  };
}
