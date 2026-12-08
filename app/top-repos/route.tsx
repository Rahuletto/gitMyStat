import generateSvg from "@/helpers/generateSvg";
import { withSvgCache } from "@/helpers/svgCache";
import Send from "@/helpers/send";
import { getData } from "@/helpers/getData";
import { ThemeData } from "@/types/Theme";
import Error from "../Error";
import { getTopRepos, calculateTopRepos } from "@/utils/topRepos";
import TopReposCard from "./TopRepos";

const TOP_REPOS_NOT_FOUND = "TOP_REPOS_NOT_FOUND";

// /top-repos?username=rahuletto
// /top-repos?username=rahuletto&layout=normal
// /top-repos?username=rahuletto&layout=compact
// /top-repos?username=rahuletto&layout=bar
async function handleGet(request: Request) {
  const { searchParams } = new URL(request.url);

  const { user, color, accent, background, border, radius, padding, tip } =
    getData(searchParams);

  const hasLayout = searchParams.has("layout");
  const layoutParam = hasLayout ? searchParams.get("layout") : "normal";
  const layout: "normal" | "compact" | "bar" =
    layoutParam === "bar"
      ? "bar"
      : layoutParam === "compact"
        ? "compact"
        : "normal";

  const theme: ThemeData = {
    user: user ?? "rahuletto",
    color: color ?? "#E6EDF3",
    accent: accent ?? "#8D96A0",
    background: background ?? "#0D1116",
    border: border ?? "#30363D",
    radius: radius ?? 24,
    padding: padding ?? 24,
    tip: tip ?? "#F6C655",
  };

  try {
    const rawdata = await getTopRepos(user || "rahuletto");

    if (rawdata.errors && rawdata.errors[0]) {
      const image = await generateSvg(
        Error(theme, {
          message: rawdata.errors[0].message,
          code: TOP_REPOS_NOT_FOUND,
        }),
        {
          width: 500,
          height: 170,
        }
      );

      return Send(image, { error: true });
    }

    if (!rawdata.data?.user) {
      const image = await generateSvg(
        Error(theme, {
          message: `There is no user with username "${user}"`,
          code: TOP_REPOS_NOT_FOUND,
        }),
        {
          width: 500,
          height: 170,
        }
      );

      return Send(image, { error: true });
    }

    const data = calculateTopRepos(rawdata);

    const image = await generateSvg(TopReposCard(data, theme, layout), {
      width: 400,
      height: layout === "compact" ? 160 : 240,
    });

    if (layout === "bar") {
      return Send(image, { delay: 0.1, bar: true });
    }

    return Send(image, { delay: 0.1 });
  } catch (err: any) {
    console.warn(err);

    const image = await generateSvg(
      Error(theme, {
        message: (err as Error).message,
        code: TOP_REPOS_NOT_FOUND,
      }),
      {
        width: 500,
        height: 170,
      }
    );

    return Send(image, { error: true });
  }
}

export const runtime = "edge";

export async function GET(request: Request) {
  return withSvgCache(request, handleGet);
}
