import { formatNumber } from "@/helpers/formatNum";
import { StreakStats } from "@/types/Streak";
import { ThemeData } from "@/types/Theme";
import { GoFlame } from "react-icons/go";
import Container from "../Container";

function num(value: number | undefined | null): number {
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

function sameColor(a: string | undefined, b: string | undefined): boolean {
  const normalize = (value: string | undefined) =>
    (value || "").trim().toLowerCase().replace(/^#/, "");
  return normalize(a) === normalize(b) && normalize(a).length > 0;
}

// /streak?username=rahuletto&layout=normal
// /streak?username=rahuletto&layout=compact
export default function StreakCard(
  data: StreakStats,
  theme: ThemeData,
  layout: "normal" | "compact" = "normal"
) {
  const current = num(data?.current);
  const longest = num(data?.longest);
  const total = num(data?.total);
  const activeDays = num(data?.activeDays);
  const tip = theme.tip || theme.color;
  const accent = theme.accent || theme.color;
  // Accent badge + tip flame; when the two tokens coincide, use the primary
  // text color so the flame still reads against the badge.
  const flame = sameColor(tip, accent) ? theme.color : tip;
  const handle = theme.user ? `@${theme.user}` : "";
  const hasStreak = current > 0;

  // Fixed canvases: cap padding so overrides can never push content out of
  // the 285x170 / 285x100 boxes. Smaller overrides are still honoured.
  const requestedPad =
    typeof theme.padding === "number" && Number.isFinite(theme.padding)
      ? theme.padding
      : 24;
  const pad = Math.max(
    6,
    Math.min(requestedPad, layout === "compact" ? 20 : 22)
  );
  const cardTheme = { ...theme, padding: pad };

  if (layout === "compact") {
    return (
      <Container theme={cardTheme}>
        <div tw="flex w-full flex-row items-center" style={{ gap: 8, minHeight: 28 }}>
          <div
            tw="flex items-center justify-center"
            style={{ width: 22, height: 22, borderRadius: 7, backgroundColor: accent }}
          >
            <GoFlame color={flame} size={14} />
          </div>
          <div
            tw={`flex text-[${theme.color}] text-[26px] font-bold`}
            style={{ lineHeight: 1.08 }}
          >
            {formatNumber(current)}
          </div>
          <div
            tw={`flex text-[${accent}] text-sm font-medium`}
            style={{ lineHeight: 1.15 }}
          >
            day streak
          </div>
        </div>
        <div
          tw={`flex text-[${tip}] text-[11px]`}
          style={{ marginTop: 5, lineHeight: 1.2 }}
        >
          {`${hasStreak ? "" : "start today · "}best ${formatNumber(longest)}${
            handle ? ` · ${handle}` : ""
          }`}
        </div>
      </Container>
    );
  }

  return (
    <Container theme={cardTheme}>
      <div
        tw="flex w-full flex-row items-center justify-between"
        style={{ minHeight: 22 }}
      >
        <div tw="flex flex-row items-center" style={{ gap: 7 }}>
          <div
            tw="flex items-center justify-center"
            style={{ width: 22, height: 22, borderRadius: 7, backgroundColor: accent }}
          >
            <GoFlame color={flame} size={14} />
          </div>
          <div
            tw={`flex text-[${accent}] text-xs font-semibold`}
            style={{ lineHeight: 1.2 }}
          >
            {handle || "CONTRIBUTION STREAK"}
          </div>
        </div>
        <div tw={`flex text-[${accent}] text-xs`} style={{ lineHeight: 1.2 }}>
          {`${formatNumber(total)} total`}
        </div>
      </div>

      <div style={{ height: 6 }} />

      <div tw="flex w-full flex-row items-center" style={{ gap: 10, minHeight: 38 }}>
        <div
          tw={`flex text-[${theme.color}] text-[36px] font-bold`}
          style={{ lineHeight: 1.08 }}
        >
          {formatNumber(current)}
        </div>
        <div tw="flex flex-col" style={{ gap: 0 }}>
          <div
            tw={`flex text-[${theme.color}] text-sm font-semibold`}
            style={{ lineHeight: 1.15 }}
          >
            day
          </div>
          <div
            tw={`flex text-[${accent}] text-xs`}
            style={{ lineHeight: 1.2 }}
          >
            {hasStreak ? "streak" : "start today"}
          </div>
        </div>
      </div>

      <div style={{ height: 6 }} />
      <div
        style={{ height: 1, width: "100%", backgroundColor: theme.border }}
      />
      <div style={{ height: 6 }} />

      <div tw="flex w-full flex-row justify-between" style={{ gap: 8 }}>
        <div tw="flex flex-col" style={{ gap: 3 }}>
          <div tw={`flex text-[${accent}] text-xs`} style={{ lineHeight: 1.15 }}>
            Longest
          </div>
          <div
            tw={`flex text-[${theme.color}] text-lg font-bold`}
            style={{ lineHeight: 1.1 }}
          >
            {formatNumber(longest)}
          </div>
        </div>
        <div tw="flex flex-col" style={{ gap: 3 }}>
          <div tw={`flex text-[${accent}] text-xs`} style={{ lineHeight: 1.15 }}>
            Active days
          </div>
          <div
            tw={`flex text-[${theme.color}] text-lg font-bold`}
            style={{ lineHeight: 1.1 }}
          >
            {formatNumber(activeDays)}
          </div>
        </div>
      </div>
    </Container>
  );
}
