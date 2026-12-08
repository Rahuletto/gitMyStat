import github, { QLResponse } from "@/utils/github";
import { HeatDay, HeatLevel, HeatmapRaw, HeatmapStats } from "@/types/Heatmap";

const HEAT_LEVELS: HeatLevel[] = [
  "NONE",
  "FIRST_QUARTILE",
  "SECOND_QUARTILE",
  "THIRD_QUARTILE",
  "FOURTH_QUARTILE",
];

function safeCount(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

/** Unknown/null levels are mapped to NONE so Satori never sees undefined. */
export function toHeatLevel(value: unknown): HeatLevel {
  return HEAT_LEVELS.includes(value as HeatLevel)
    ? (value as HeatLevel)
    : "NONE";
}

function unwrap(
  input: HeatmapRaw | QLResponse<HeatmapRaw> | null | undefined
): HeatmapRaw | null {
  if (!input) return null;
  if ("user" in input) return input;
  return input.data ?? null;
}

export async function getHeatmap(
  username: string
): Promise<QLResponse<HeatmapRaw>> {
  return github<HeatmapRaw>(
    `query Heatmap($login: String!) {
      user(login: $login) {
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              firstDay
              contributionDays {
                date
                contributionCount
                contributionLevel
                color
              }
            }
          }
        }
      }
    }`,
    { login: username }
  );
}

/** Preserves GitHub's week grouping; `days` is a UTC-ascending flat array. */
export function calculateHeatmap(
  input: HeatmapRaw | QLResponse<HeatmapRaw> | null | undefined
): HeatmapStats {
  const calendar = unwrap(input)?.user?.contributionsCollection
    ?.contributionCalendar;
  const sourceWeeks = Array.isArray(calendar?.weeks) ? calendar.weeks : [];

  const weeks: HeatDay[][] = sourceWeeks.map((week) => {
    const sourceDays = Array.isArray(week?.contributionDays)
      ? week.contributionDays
      : [];
    return sourceDays.map((day) => ({
      date: typeof day?.date === "string" ? day.date : "",
      count: safeCount(day?.contributionCount),
      level: toHeatLevel(day?.contributionLevel),
    }));
  });

  const days: HeatDay[] = [];
  for (const week of weeks) {
    for (const day of week) {
      if (day.date.length > 0) days.push(day);
    }
  }
  days.sort((a, b) => a.date.localeCompare(b.date));

  const total = Number.isFinite(calendar?.totalContributions)
    ? (calendar as { totalContributions: number }).totalContributions
    : days.reduce((sum, day) => sum + day.count, 0);

  return { days, weeks, total };
}

/** Route-friendly alias. */
export const parseHeatmap = calculateHeatmap;

export default getHeatmap;
