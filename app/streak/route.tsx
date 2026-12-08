import generateSvg from "@/helpers/generateSvg";
import { withSvgCache } from "@/helpers/svgCache";
import Send from "@/helpers/send";
import { getData } from "@/helpers/getData";
import { ThemeData } from "@/types/Theme";
import Error from "../Error";
import { getStreak, calculateStreak } from "@/utils/streak";
import StreakCard from "./Streak";

const STREAK_NOT_FOUND = "STREAK_NOT_FOUND";

// /streak?username=rahuletto
// /streak?username=rahuletto&layout=normal
// /streak?username=rahuletto&layout=compact
async function handleGet(request: Request) {
  const { searchParams } = new URL(request.url);

  const { user, color, accent, background, border, radius, padding, tip } =
    getData(searchParams);

  const hasLayout = searchParams.has("layout");
  const layoutParam = hasLayout ? searchParams.get("layout") : "normal";
  const layout: "normal" | "compact" =
    layoutParam === "compact" ? "compact" : "normal";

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
    const rawdata = await getStreak(user || "rahuletto");

    if (rawdata.errors && rawdata.errors[0]) {
      const image = await generateSvg(
        Error(theme, {
          message: rawdata.errors[0].message,
          code: STREAK_NOT_FOUND,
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
          code: STREAK_NOT_FOUND,
        }),
        {
          width: 500,
          height: 170,
        }
      );

      return Send(image, { error: true });
    }

    const data = calculateStreak(rawdata);

    const image = await generateSvg(StreakCard(data, theme, layout), {
      width: 285,
      height: layout === "compact" ? 100 : 170,
    });

    return Send(image, { delay: 0.1 });
  } catch (err: any) {
    console.warn(err);

    const image = await generateSvg(
      Error(theme, {
        message: (err as Error).message,
        code: STREAK_NOT_FOUND,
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
