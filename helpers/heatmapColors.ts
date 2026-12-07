import { HeatLevel } from "@/types/Heatmap";
import { ThemeData } from "@/types/Theme";

type RGBA = [number, number, number, number];

function parseColor(value: string | undefined): RGBA | null {
  if (typeof value !== "string") return null;
  const hex = value.trim().replace(/^#/, "");
  if (/^[0-9a-fA-F]{3}$/.test(hex)) {
    return [
      parseInt(hex[0] + hex[0], 16),
      parseInt(hex[1] + hex[1], 16),
      parseInt(hex[2] + hex[2], 16),
      255,
    ];
  }
  if (/^[0-9a-fA-F]{6}$/.test(hex)) {
    return [
      parseInt(hex.slice(0, 2), 16),
      parseInt(hex.slice(2, 4), 16),
      parseInt(hex.slice(4, 6), 16),
      255,
    ];
  }
  if (/^[0-9a-fA-F]{8}$/.test(hex)) {
    return [
      parseInt(hex.slice(0, 2), 16),
      parseInt(hex.slice(2, 4), 16),
      parseInt(hex.slice(4, 6), 16),
      parseInt(hex.slice(6, 8), 16),
    ];
  }
  return null;
}

function toCss([r, g, b, a]: RGBA): string {
  const channel = (value: number) =>
    Math.max(0, Math.min(255, Math.round(value)))
      .toString(16)
      .padStart(2, "0");
  if (a >= 255) return `#${channel(r)}${channel(g)}${channel(b)}`;
  return `rgba(${Math.round(r)}, ${Math.round(g)}, ${Math.round(
    b
  )}, ${(a / 255).toFixed(2)})`;
}

function mix(from: RGBA, to: RGBA, amount: number): string {
  const t = Math.max(0, Math.min(1, amount));
  return toCss([
    from[0] + (to[0] - from[0]) * t,
    from[1] + (to[1] - from[1]) * t,
    from[2] + (to[2] - from[2]) * t,
    from[3] + (to[3] - from[3]) * t,
  ]);
}

/**
 * Five heatmap intensities derived only from theme tokens:
 * NONE = border, three accent→background blends, darkest = tip (or accent).
 * No GitHub green or other fixed palette is used.
 */
export function getHeatmapColors(theme: ThemeData): Record<HeatLevel, string> {
  const accent = parseColor(theme.accent);
  const background = parseColor(theme.background);
  const none = theme.border || theme.accent;
  // tip is the tertiary token, but several bundled themes set tip === border;
  // in that case accent keeps the darkest quartile distinguishable from NONE.
  const darkest =
    theme.tip && theme.tip.toLowerCase() !== none.toLowerCase()
      ? theme.tip
      : theme.accent;

  if (!accent || !background) {
    return {
      NONE: none,
      FIRST_QUARTILE: theme.accent,
      SECOND_QUARTILE: theme.accent,
      THIRD_QUARTILE: theme.accent,
      FOURTH_QUARTILE: darkest,
    };
  }

  return {
    NONE: none,
    FIRST_QUARTILE: mix(accent, background, 0.72),
    SECOND_QUARTILE: mix(accent, background, 0.48),
    THIRD_QUARTILE: mix(accent, background, 0.24),
    FOURTH_QUARTILE: darkest,
  };
}
