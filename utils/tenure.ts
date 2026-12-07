import github, { QLResponse } from "@/utils/github";
import { TenureRaw, TenureStats } from "@/types/Tenure";

function safeCount(value: unknown): number {
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

function unwrap(
  input: TenureRaw | QLResponse<TenureRaw> | null | undefined
): TenureRaw | null {
  if (!input) return null;
  if ("user" in input) return input;
  return input.data ?? null;
}

export async function getTenure(
  username: string
): Promise<QLResponse<TenureRaw>> {
  return github<TenureRaw>(
    `query Tenure($login: String!) {
      user(login: $login) {
        createdAt
        repositories {
          totalCount
        }
        contributionsCollection {
          contributionCalendar {
            totalContributions
          }
        }
      }
    }`,
    { login: username }
  );
}

/** `now` is injectable so year-boundary behaviour is testable. */
export function calculateTenure(
  input: TenureRaw | QLResponse<TenureRaw> | null | undefined,
  now: Date = new Date()
): TenureStats {
  const raw = unwrap(input);
  const createdTime = Date.parse(raw?.user?.createdAt ?? "");
  const createdYear = Number.isFinite(createdTime)
    ? new Date(createdTime).getUTCFullYear()
    : 0;
  const currentYear = Number.isFinite(now.getTime())
    ? now.getUTCFullYear()
    : new Date().getUTCFullYear();
  const since = createdYear > 0 ? createdYear : currentYear;

  return {
    years: createdYear > 0 ? Math.max(0, currentYear - createdYear) : 0,
    since,
    repos: safeCount(raw?.user?.repositories?.totalCount),
    contributions: safeCount(
      raw?.user?.contributionsCollection?.contributionCalendar
        ?.totalContributions
    ),
  };
}

/** Route-friendly alias. */
export const parseTenure = calculateTenure;

export default getTenure;
