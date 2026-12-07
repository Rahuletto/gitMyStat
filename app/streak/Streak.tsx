import { formatNumber } from "@/helpers/formatNum";
import { StreakStats } from "@/types/Streak";
import { ThemeData } from "@/types/Theme";
import { GoFlame } from "react-icons/go";
import Container from "../Container";

function num(value: number | undefined | null): number {
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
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
  const handle = theme.user ? `@${theme.user}` : "";
  const suffix = current === 0 ? "day streak — start today" : "day streak";

  if (layout === "compact") {
    return (
      <Container theme={theme}>
        <div tw="flex w-full flex-row items-center" style={{ gap: 8 }}>
          <GoFlame color={tip} size={22} />
          <div
            tw={`flex text-[${theme.color}] text-[28px] font-bold`}
            style={{ lineHeight: 1 }}
          >
            {formatNumber(current)}
          </div>
          <div tw={`flex text-[${theme.accent}] text-sm font-medium`}>
            {suffix}
          </div>
        </div>
        <div tw={`flex text-[${tip}] text-xs`} style={{ marginTop: 4 }}>
          {`best ${formatNumber(longest)}${handle ? ` · ${handle}` : ""}`}
        </div>
      </Container>
    );
  }

  return (
    <Container theme={theme}>
      <div tw="flex w-full flex-row items-center justify-between">
        <div tw="flex flex-row items-center" style={{ gap: 8 }}>
          <GoFlame color={tip} size={18} />
          <div tw={`flex text-[${theme.accent}] text-sm font-medium`}>
            {handle}
          </div>
        </div>
        <div tw={`flex text-[${theme.accent}] text-sm`}>
          {`${formatNumber(total)} total`}
        </div>
      </div>

      <div tw="flex w-full flex-row items-center" style={{ gap: 8, marginTop: 4 }}>
        <div
          tw={`flex text-[${theme.color}] text-[40px] font-bold`}
          style={{ lineHeight: 1 }}
        >
          {formatNumber(current)}
        </div>
        <div tw={`flex text-[${theme.accent}] text-xl font-medium`}>
          {suffix}
        </div>
      </div>

      <div
        style={{
          height: 1,
          width: "100%",
          backgroundColor: theme.border,
          marginTop: 5,
          marginBottom: 5,
        }}
      />

      <div tw="flex w-full flex-row justify-between" style={{ gap: 8 }}>
        <div tw="flex flex-col" style={{ gap: 2 }}>
          <div tw={`flex text-[${theme.accent}] text-xs`}>Longest</div>
          <div tw={`flex text-[${theme.color}] text-lg font-bold`}>
            {formatNumber(longest)}
          </div>
        </div>
        <div tw="flex flex-col" style={{ gap: 2 }}>
          <div tw={`flex text-[${theme.accent}] text-xs`}>Active days</div>
          <div tw={`flex text-[${theme.color}] text-lg font-bold`}>
            {formatNumber(activeDays)}
          </div>
        </div>
      </div>
    </Container>
  );
}
