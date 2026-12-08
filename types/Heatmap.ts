export type HeatLevel =
  | "NONE"
  | "FIRST_QUARTILE"
  | "SECOND_QUARTILE"
  | "THIRD_QUARTILE"
  | "FOURTH_QUARTILE";

export interface HeatDay {
  date: string;
  count: number;
  level: HeatLevel;
}

export interface HeatmapStats {
  days: HeatDay[];
  weeks: HeatDay[][];
  total: number;
}

export interface HeatmapRaw {
  user: {
    contributionsCollection: {
      contributionCalendar: {
        totalContributions: number;
        weeks: Array<{
          firstDay: string;
          contributionDays: Array<{
            date: string;
            contributionCount: number;
            contributionLevel: HeatLevel;
          }>;
        }>;
      };
    };
  };
}
