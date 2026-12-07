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
  const tip = theme.tip || theme.color;
  const handle = theme.user ? `@${theme.user}` : "";
  const weeks = normalizeWeeks(data, compact ? 26 : 53);
  const cell = 6;
  const gap = compact ? 2 : 1;

  return (
    <Container theme={theme}>
      <div tw="flex w-full flex-row items-center justify-between">
        <div tw={`flex text-[${theme.accent}] ${compact ? "text-sm" : "text-base"} font-medium`}>
          {handle ? `${handle} · contributions` : "Contributions"}
        </div>
        <div tw={`flex text-[${theme.color}] text-xs`}>
          {total === 0
            ? "0 contributions — start today"
            : `${formatNumber(total)} contributions`}
        </div>
      </div>

      <div
        tw="flex flex-row"
        style={{ gap, marginTop: compact ? 4 : 10, marginBottom: compact ? 4 : 10 }}
      >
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
        <div tw={`flex text-[${theme.accent}] text-xs`}>Less</div>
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
        <div tw={`flex text-[${theme.accent}] text-xs`}>More</div>
        <div
          tw={`flex text-[${tip}] text-xs`}
          style={{ marginLeft: "auto" }}
        >
          {compact ? "last 6 months" : "last 12 months"}
        </div>
      </div>
    </Container>
  );
}
