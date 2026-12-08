import { formatNumber } from "@/helpers/formatNum";
import { TenureStats } from "@/types/Tenure";
import { ThemeData } from "@/types/Theme";
import { GoCalendar, GoCommit, GoRepo } from "react-icons/go";
import Container from "../Container";

function num(value: number | undefined | null): number {
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

// /tenure?username=rahuletto&layout=normal
// /tenure?username=rahuletto&layout=compact
export default function TenureCard(
  data: TenureStats,
  theme: ThemeData,
  layout: "normal" | "compact" = "normal"
) {
  const years = num(data?.years);
  const since = num(data?.since);
  const repos = num(data?.repos);
  const contributions = num(data?.contributions);
  const tip = theme.tip || theme.color;
  const handle = theme.user ? `@${theme.user}` : "";
  const yearLabel = years === 1 ? "year" : "years";

  if (layout === "compact") {
    return (
      <Container theme={theme}>
        <div tw="flex w-full flex-row items-center" style={{ gap: 8 }}>
          <GoCalendar color={tip} size={20} />
          <div
            tw={`flex text-[${theme.color}] text-[28px] font-bold`}
            style={{ lineHeight: 1 }}
          >
            {formatNumber(years)}
          </div>
          <div tw={`flex text-[${theme.accent}] text-sm font-medium`}>
            {`${yearLabel} on GitHub`}
          </div>
        </div>
        <div tw={`flex text-[${tip}] text-xs`} style={{ marginTop: 4 }}>
          {`since ${since || "—"}${handle ? ` · ${handle}` : ""}`}
        </div>
      </Container>
    );
  }

  return (
    <Container theme={theme}>
      <div tw="flex w-full flex-row items-center" style={{ gap: 8 }}>
        <GoCalendar color={tip} size={18} />
        <div tw={`flex text-[${theme.accent}] text-sm font-medium`}>
          {handle ? `${handle} on GitHub since ${since || "—"}` : "GitHub tenure"}
        </div>
      </div>

      <div tw="flex w-full flex-row items-center" style={{ gap: 8, marginTop: 4 }}>
        <div
          tw={`flex text-[${theme.color}] text-[44px] font-bold`}
          style={{ lineHeight: 1 }}
        >
          {formatNumber(years)}
        </div>
        <div tw={`flex text-[${theme.accent}] text-xl font-medium`}>
          {yearLabel}
        </div>
      </div>

      <div
        style={{
          height: 1,
          width: "100%",
          backgroundColor: theme.border,
          marginTop: 5,
          marginBottom: 7,
        }}
      />

      <div tw="flex w-full flex-row items-center justify-between" style={{ gap: 8 }}>
        <div tw="flex flex-row items-center" style={{ gap: 6 }}>
          <GoRepo color={tip} size={16} />
          <div tw={`flex text-[${theme.accent}] text-sm`}>
            {`${formatNumber(repos)} repos`}
          </div>
        </div>
        <div tw="flex flex-row items-center" style={{ gap: 6 }}>
          <GoCommit color={tip} size={16} />
          <div tw={`flex text-[${theme.accent}] text-sm`}>
            {`${formatNumber(contributions)} contributions`}
          </div>
        </div>
      </div>
    </Container>
  );
}
