import { formatNumber } from "@/helpers/formatNum";
import { ReviewsStats } from "@/types/Reviews";
import { ThemeData } from "@/types/Theme";
import {
  GoGitPullRequest,
  GoIssueOpened,
  GoRepo,
  GoStar,
} from "react-icons/go";
import Container from "../Container";

function num(value: number | undefined | null): number {
  return typeof value === "number" && Number.isFinite(value) ? value : 0;
}

// /reviews?username=rahuletto&layout=normal
// /reviews?username=rahuletto&layout=compact
export default function ReviewsCard(
  data: ReviewsStats,
  theme: ThemeData,
  layout: "normal" | "compact" = "normal"
) {
  const reviews = num(data?.reviews);
  const pullRequests = num(data?.pullRequests);
  const issues = num(data?.issues);
  const reviewedRepos = num(data?.reviewedRepos);
  const tip = theme.tip || theme.color;
  const handle = theme.user ? `@${theme.user}` : "";
  const label = reviews === 1 ? "PR reviewed" : "PRs reviewed";

  if (layout === "compact") {
    return (
      <Container theme={theme}>
        <div tw="flex w-full flex-row items-center" style={{ gap: 8 }}>
          <GoGitPullRequest color={tip} size={20} />
          <div
            tw={`flex text-[${theme.color}] text-[28px] font-bold`}
            style={{ lineHeight: 1 }}
          >
            {formatNumber(reviews)}
          </div>
          <div tw={`flex text-[${theme.accent}] text-sm font-medium`}>
            {label}
          </div>
        </div>
        <div tw={`flex text-[${tip}] text-xs`} style={{ marginTop: 4 }}>
          {`opened ${formatNumber(pullRequests)} · issues ${formatNumber(
            issues
          )}`}
        </div>
      </Container>
    );
  }

  return (
    <Container theme={theme}>
      <div tw="flex w-full flex-row items-center justify-between">
        <div tw="flex flex-row items-center" style={{ gap: 8 }}>
          <GoGitPullRequest color={tip} size={18} />
          <div tw={`flex text-[${theme.accent}] text-sm font-medium`}>
            {handle ? `${handle}'s reviews` : "Pull request reviews"}
          </div>
        </div>
        <div tw="flex flex-row items-center" style={{ gap: 4 }}>
          <GoIssueOpened color={tip} size={13} />
          <div tw={`flex text-[${theme.accent}] text-xs`}>
            {formatNumber(issues)} issues
          </div>
        </div>
      </div>

      <div tw="flex w-full flex-row items-center" style={{ gap: 8, marginTop: 4 }}>
        <div
          tw={`flex text-[${theme.color}] text-[42px] font-bold`}
          style={{ lineHeight: 1 }}
        >
          {formatNumber(reviews)}
        </div>
        <div tw={`flex text-[${theme.accent}] text-xl font-medium`}>
          {label}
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

      <div tw="flex w-full flex-col" style={{ gap: 4 }}>
        <div tw="flex w-full flex-row items-center justify-between">
          <div tw="flex flex-row items-center" style={{ gap: 6 }}>
            <GoStar color={tip} size={14} />
            <div tw={`flex text-[${theme.accent}] text-sm`}>PRs opened</div>
          </div>
          <div tw={`flex text-[${theme.color}] text-base font-bold`}>
            {formatNumber(pullRequests)}
          </div>
        </div>
        <div tw="flex w-full flex-row items-center justify-between">
          <div tw="flex flex-row items-center" style={{ gap: 6 }}>
            <GoRepo color={tip} size={14} />
            <div tw={`flex text-[${theme.accent}] text-sm`}>Repos reviewed</div>
          </div>
          <div tw={`flex text-[${theme.color}] text-base font-bold`}>
            {formatNumber(reviewedRepos)}
          </div>
        </div>
      </div>
    </Container>
  );
}
