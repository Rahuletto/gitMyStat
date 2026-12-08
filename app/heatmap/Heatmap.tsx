import { formatNumber } from "@/helpers/formatNum";
import { getHeatmapColors } from "@/helpers/heatmapColors";
import { HeatDay, HeatLevel, HeatmapStats } from "@/types/Heatmap";
import { ThemeData } from "@/types/Theme";
import Container from "../Container";

const LEVELS: HeatLevel[] = [
  "NONE",
  "FIRST_QUARTILE",
  "SECOND_QUARTILE",
  "THIRD_QUARTILE",
  "FOURTH_QUARTILE",
];

function num(value: number | undefined | null): number {
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

function levelOf(day: HeatDay | undefined): HeatLevel {
  return day && LEVELS.includes(day.level) ? day.level : "NONE";
}

function normalizeWeeks(data: HeatmapStats, count: number): HeatDay[][] {
  let source = Array.isArray(data?.weeks) ? data.weeks : [];
  if (source.length === 0 && Array.isArray(data?.days)) {
    const days = data.days;
    source = [];
    for (let i = 0; i < days.length; i += 7) source.push(days.slice(i, i + 7));
  }
  const tail = source.slice(-count);
  return Array.from({ length: count }, (_, weekIndex) => {
    const week = tail[weekIndex];
    return Array.from({ length: 7 }, (_, dayIndex) => {
      const day = Array.isArray(week) ? week[dayIndex] : undefined;
      return day && num(day.count) >= 0
        ? day
        : { date: "", count: 0, level: "NONE" as HeatLevel };
    });
  });
}

// /heatmap?username=rahuletto&layout=normal
// /heatmap?username=rahuletto&layout=compact
export default function HeatmapCard(
  data: HeatmapStats,
  theme: ThemeData,
  layout: "normal" | "compact" = "normal"
) {
  const compact = layout === "compact";
  const total = num(data?.total);
  const colors = getHeatmapColors(theme);
  const handle = theme.user ? `@${theme.user}` : "";
  const weeks = normalizeWeeks(data, compact ? 26 : 53);

  // Fixed canvases: the 53-week grid fills the card width at cell 7
  // (423x55) and the shorter 26-week grid uses cell 10 (285x76). Padding is
  // capped so overrides can never push the grid or legend past the edge.
  const requestedPad =
    typeof theme.padding === "number" && Number.isFinite(theme.padding)
      ? theme.padding
      : 24;
  const pad = Math.max(6, Math.min(requestedPad, compact ? 18 : 22));
  const cardTheme = { ...theme, padding: pad };
  const cell = compact ? 10 : 7;
  const gap = 1;
  const gridWidth = weeks.length * cell + (weeks.length - 1) * gap;
  const gridGap = compact ? 7 : 8;

  return (
    <Container theme={cardTheme}>
      <div
        tw="flex w-full flex-row items-center justify-between"
        style={{ minHeight: compact ? 13 : 16 }}
      >
        <div tw="flex flex-row items-center" style={{ gap: 6 }}>
          <div
            style={{
              width: 5,
              height: 5,
              borderRadius: 1,
              backgroundColor: colors.FOURTH_QUARTILE,
            }}
          />
          <div
            tw={`flex text-[${theme.accent}] font-medium ${
              compact ? "text-[11px]" : "text-xs"
            }`}
            style={{ lineHeight: compact ? 1.15 : 1.25 }}
          >
            {handle ? `${handle} · contributions` : "Contributions"}
          </div>
        </div>
        <div
          tw={`flex text-[${theme.color}] ${compact ? "text-[11px]" : "text-xs"}`}
          style={{ lineHeight: compact ? 1.15 : 1.25 }}
        >
          {total === 0
            ? "0 contributions — start today"
            : `${formatNumber(total)} contributions`}
        </div>
      </div>

      <div
        tw="flex w-full flex-row justify-center"
        style={{ marginTop: compact ? 7 : 8 }}
      >
        <div tw="flex flex-col" style={{ width: gridWidth, gap: gridGap }}>
          <div tw="flex flex-row" style={{ gap }}>
            {weeks.map((week, weekIndex) => (
              <div key={weekIndex} tw="flex flex-col" style={{ gap }}>
                {week.map((day, dayIndex) => (
                  <div
                    key={dayIndex}
                    style={{
                      width: cell,
                      height: cell,
                      borderRadius: 1,
                      backgroundColor: colors[levelOf(day)],
                    }}
                  />
                ))}
              </div>
            ))}
          </div>

          <div tw="flex w-full flex-row items-center" style={{ gap: 4 }}>
            <div
              tw={`flex text-[${theme.accent}] ${compact ? "text-[10px]" : "text-xs"}`}
              style={{ lineHeight: 1.2 }}
            >
              Less
            </div>
            {LEVELS.map((level) => (
              <div
                key={level}
                style={{
                  width: cell,
                  height: cell,
                  borderRadius: 1,
                  backgroundColor: colors[level],
                }}
              />
            ))}
            <div
              tw={`flex text-[${theme.accent}] ${compact ? "text-[10px]" : "text-xs"}`}
              style={{ lineHeight: 1.2 }}
            >
              More
            </div>
            <div
              tw={`flex text-[${theme.accent}] ${compact ? "text-[10px]" : "text-xs"}`}
              style={{ marginLeft: "auto", lineHeight: 1.2 }}
            >
              {compact ? "last 6 months" : "last 12 months"}
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}
