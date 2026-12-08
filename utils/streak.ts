import github, { QLResponse } from "@/utils/github";
import { StreakRaw, StreakStats } from "@/types/Streak";

interface StreakDay {
  date: string;
  count: number;
}

const DAY_MS = 24 * 60 * 60 * 1000;

function validTime(date: unknown): number | null {
  if (typeof date !== "string" || date.length === 0) return null;
  const time = Date.parse(date);
  return Number.isFinite(time) ? time : null;
}

function safeCount(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

function unwrap(
  input: StreakRaw | QLResponse<StreakRaw> | null | undefined
): StreakRaw | null {
  if (!input) return null;
  if ("user" in input) return input;
  return input.data ?? null;
}

export async function getStreak(
  username: string
): Promise<QLResponse<StreakRaw>> {
  return github<StreakRaw>(
    `query Streak($login: String!) {
      user(login: $login) {
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                date
                contributionCount
              }
            }
          }
        }
      }
    }`,
    { login: username }
  );
}

/**
 * ISO `YYYY-MM-DD` dates sort chronologically as strings, so lexicographic
 * ordering is UTC-safe (no local-timezone drift).
 */
export function calculateStreak(
  input: StreakRaw | QLResponse<StreakRaw> | null | undefined
): StreakStats {
  const calendar = unwrap(input)?.user?.contributionsCollection
    ?.contributionCalendar;
  const byDate = new Map<string, number>();
  const weeks = Array.isArray(calendar?.weeks) ? calendar.weeks : [];

  for (const week of weeks) {
    const days = week?.contributionDays;
    if (!Array.isArray(days)) continue;
    for (const day of days) {
      const date = day?.date;
      if (validTime(date) === null) continue;
      const count = safeCount(day?.contributionCount);
      byDate.set(date, Math.max(byDate.get(date) ?? 0, count));
    }
  }

  const days: StreakDay[] = Array.from(byDate, ([date, count]) => ({
    date,
    count,
  })).sort((a, b) => a.date.localeCompare(b.date));

  // Longest consecutive run of active days; a gap in dates breaks the run.
  let longest = 0;
  let run = 0;
  let previous: number | null = null;
  for (const day of days) {
    const time = Date.parse(day.date);
    if (
      day.count > 0 &&
      (previous === null || time - previous === DAY_MS)
    ) {
      run += 1;
    } else {
      run = day.count > 0 ? 1 : 0;
    }
    longest = Math.max(longest, run);
    previous = time;
  }

  // Current streak: a trailing zero day (typically today) does not break it,
  // but the day before must be active for a streak to be running.
  let current = 0;
  let index = days.length - 1;
  if (index >= 0 && days[index].count === 0) index -= 1;
  let trailing: number | null = null;
  for (; index >= 0; index -= 1) {
    const day = days[index];
    if (day.count <= 0) break;
    const time = Date.parse(day.date);
    if (trailing !== null && trailing - time !== DAY_MS) break;
    current += 1;
    trailing = time;
  }

  const total = Number.isFinite(calendar?.totalContributions)
    ? (calendar as { totalContributions: number }).totalContributions
    : days.reduce((sum, day) => sum + day.count, 0);
  const activeDays = days.reduce((sum, day) => sum + (day.count > 0 ? 1 : 0), 0);

  return { current, longest, total, activeDays };
}

/** Route-friendly alias. */
export const parseStreak = calculateStreak;

export default getStreak;
