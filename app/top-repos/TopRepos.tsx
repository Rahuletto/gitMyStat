import { formatNumber } from "@/helpers/formatNum";
import { ThemeData } from "@/types/Theme";
import { TopRepo, TopReposStats } from "@/types/TopRepos";
import { GoRepo, GoRepoForked, GoStar } from "react-icons/go";
import Container from "../Container";

function num(value: number | undefined | null): number {
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

function truncate(name: string | undefined | null, max: number): string {
  const value = typeof name === "string" && name.length > 0 ? name : "untitled";
  return value.length > max ? `${value.slice(0, max - 1)}…` : value;
}

function dotColor(repo: TopRepo, theme: ThemeData): string {
  const color = repo?.color;
  return typeof color === "string" && color.length > 0
    ? color
    : theme.tip || theme.color;
}

function languageLabel(repo: TopRepo): string {
  return typeof repo?.language === "string" && repo.language.length > 0
    ? repo.language
    : "other";
}

// /top-repos?username=rahuletto&layout=normal
// /top-repos?username=rahuletto&layout=compact
// /top-repos?username=rahuletto&layout=bar
export default function TopReposCard(
  data: TopReposStats,
  theme: ThemeData,
  layout: "normal" | "compact" | "bar" = "normal"
) {
  const repos = Array.isArray(data?.repos) ? data.repos.slice(0, 5) : [];
  const tip = theme.tip || theme.color;
  const handle = theme.user ? `@${theme.user}` : "";
  const totalStars = num(data?.totalStars);
  const rowCount = layout === "compact" ? 3 : 5;
  const shown = repos.slice(0, rowCount);

  if (repos.length === 0) {
    return (
      <Container theme={theme}>
        <div tw={`flex text-[${theme.accent}] text-base font-medium`}>
          {handle ? `${handle}'s most starred repos` : "Most starred repos"}
        </div>
        <div tw="flex w-full flex-row items-center" style={{ gap: 8, marginTop: 12 }}>
          <GoRepo color={tip} size={22} />
          <div tw={`flex text-[${theme.color}] text-lg font-medium`}>
            No starred repos yet
          </div>
        </div>
      </Container>
    );
  }

  if (layout === "compact") {
    return (
      <Container theme={theme}>
        <div tw={`flex text-[${theme.accent}] text-sm font-medium`}>
          {handle ? `${handle}'s top repos` : "Top repos"}
        </div>
        <div tw="flex w-full flex-col" style={{ gap: 6, marginTop: 6 }}>
          {shown.map((repo, index) => (
            <div
              key={index}
              tw="flex w-full flex-row items-center"
              style={{ height: 22, gap: 6 }}
            >
              <div tw={`flex text-[${tip}] text-xs`} style={{ width: 14 }}>
                {index + 1}
              </div>
              <div
                tw={`h-2 w-2 rounded-full bg-[${dotColor(repo, theme)}]`}
              />
              <div
                tw={`flex text-[${theme.color}] text-base font-bold`}
                style={{ flexGrow: 1, overflow: "hidden", whiteSpace: "nowrap" }}
              >
                {truncate(repo?.name, 22)}
              </div>
              <div tw="flex flex-row items-center" style={{ gap: 4 }}>
                <GoStar color={tip} size={14} />
                <div tw={`flex text-[${theme.accent}] text-sm`}>
                  {formatNumber(num(repo?.stars))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    );
  }

  if (layout === "bar") {
    const maxName = 18;
    return (
      <Container theme={theme}>
        <div tw={`flex text-[${theme.accent}] text-base font-medium`}>
          {handle ? `${handle}'s most starred repos` : "Most starred repos"}
        </div>

        <div
          tw="flex h-2 w-full flex-row rounded-lg overflow-hidden"
          style={{ backgroundColor: theme.border, marginTop: 6, marginBottom: 8 }}
        >
          {shown.map((repo, index) => {
            const stars = num(repo?.stars);
            const share =
              totalStars > 0
                ? Math.max(0, Math.min(100, (stars / totalStars) * 100))
                : 100 / shown.length;
            return (
              <div
                key={index}
                style={{
                  width: `${share}%`,
                  backgroundColor: dotColor(repo, theme),
                }}
                tw="flex justify-center items-center"
                title={`${truncate(repo?.name, maxName)}: ${formatNumber(stars)} stars`}
              />
            );
          })}
        </div>

        <div tw="flex w-full flex-col" style={{ gap: 4 }}>
          {shown.map((repo, index) => (
            <div
              key={index}
              tw="flex w-full flex-row items-center justify-between"
              style={{ height: 22, gap: 6 }}
            >
              <div tw="flex flex-row items-center" style={{ gap: 6, flexGrow: 1, overflow: "hidden" }}>
                <div tw={`flex text-[${tip}] text-xs`} style={{ width: 14 }}>
                  {index + 1}
                </div>
                <div
                  tw={`h-2 w-2 rounded-full bg-[${dotColor(repo, theme)}]`}
                />
                <div
                  tw={`flex text-[${theme.color}] text-base font-bold`}
                  style={{ overflow: "hidden", whiteSpace: "nowrap" }}
                >
                  {truncate(repo?.name, maxName)}
                </div>
                <div tw={`flex text-[${tip}] text-xs`}>
                  {languageLabel(repo)}
                </div>
              </div>
              <div tw="flex flex-row items-center" style={{ gap: 8, flexShrink: 0 }}>
                <div tw="flex flex-row items-center" style={{ gap: 3 }}>
                  <GoStar color={tip} size={13} />
                  <div tw={`flex text-[${theme.accent}] text-sm`}>
                    {formatNumber(num(repo?.stars))}
                  </div>
                </div>
                <div tw="flex flex-row items-center" style={{ gap: 3 }}>
                  <GoRepoForked color={tip} size={13} />
                  <div tw={`flex text-[${theme.accent}] text-sm`}>
                    {formatNumber(num(repo?.forks))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    );
  }

  return (
    <Container theme={theme}>
      <div tw="flex w-full flex-row items-center justify-between">
        <div tw={`flex text-[${theme.accent}] text-base font-medium`}>
          {handle ? `${handle}'s most starred repos` : "Most starred repos"}
        </div>
        <div tw={`flex text-[${theme.accent}] text-sm`}>
          {`${formatNumber(totalStars)} stars`}
        </div>
      </div>

      <div tw="flex w-full flex-col" style={{ gap: 5, marginTop: 6 }}>
        {shown.map((repo, index) => (
          <div
            key={index}
            tw="flex w-full flex-row items-center justify-between"
            style={{ height: 24, gap: 8 }}
          >
            <div tw="flex flex-row items-center" style={{ gap: 8, flexGrow: 1, overflow: "hidden" }}>
              <div tw={`flex text-[${tip}] text-sm`} style={{ width: 14 }}>
                {index + 1}
              </div>
              <div
                tw={`h-2 w-2 rounded-full bg-[${dotColor(repo, theme)}]`}
              />
              <div
                tw={`flex text-[${theme.color}] text-base font-bold`}
                style={{ overflow: "hidden", whiteSpace: "nowrap" }}
              >
                {truncate(repo?.name, 20)}
              </div>
            </div>
            <div tw="flex flex-row items-center" style={{ gap: 6, flexShrink: 0 }}>
              <div tw="flex flex-row items-center" style={{ gap: 4 }}>
                <GoStar color={tip} size={15} />
                <div tw={`flex text-[${theme.accent}] text-sm`}>
                  {formatNumber(num(repo?.stars))}
                </div>
              </div>
              <div tw="flex flex-row items-center" style={{ gap: 4 }}>
                <GoRepoForked color={tip} size={15} />
                <div tw={`flex text-[${theme.accent}] text-sm`}>
                  {formatNumber(num(repo?.forks))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Container>
  );
}
