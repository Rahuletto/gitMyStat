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

function blend(from: RGBA, to: RGBA, amount: number): RGBA {
  const t = Math.max(0, Math.min(1, amount));
  return [
    from[0] + (to[0] - from[0]) * t,
    from[1] + (to[1] - from[1]) * t,
    from[2] + (to[2] - from[2]) * t,
    from[3] + (to[3] - from[3]) * t,
  ];
}

function mix(from: RGBA, to: RGBA, amount: number): string {
  return toCss(blend(from, to, amount));
}

/** WCAG relative luminance, used only to decide which direction is "brighter". */
function luminance([r, g, b]: RGBA): number {
  const channel = (value: number) => {
    const c = value / 255;
    return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function contrast(a: RGBA, b: RGBA): number {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

/** Saturation (0..1) prefers a themed accent over a neutral grey when close. */
function saturation([r, g, b]: RGBA): number {
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  return max === 0 ? 0 : (max - min) / max;
}

function isDistinct(color: RGBA | null, border: RGBA | null): boolean {
  if (!color) return false;
  if (!border) return true;
  return toCss(color).toLowerCase() !== toCss(border).toLowerCase();
}

/**
 * Pick the strongest token-derived "ink" for the top of the ramp.
 * tip is preferred when it is distinct from border and readable against
 * background; when tip === border (common in bundled dark themes) accent or
 * color takes over. Light themes automatically pick a dark token.
 */
function pickInk(
  theme: ThemeData,
  background: RGBA,
  border: RGBA | null,
  fallback: RGBA
): RGBA {
  const score = (color: RGBA) =>
    contrast(color, background) * (0.75 + saturation(color));
  const preferred = [theme.tip, theme.accent, theme.color]
    .map(parseColor)
    .filter(
      (color): color is RGBA =>
        color !== null &&
        isDistinct(color, border) &&
        contrast(color, background) >= 1.7
    )
    .sort((a, b) => score(b) - score(a));
  if (preferred.length > 0) return preferred[0];

  const alternatives = [theme.color, theme.accent, theme.tip, theme.border]
    .map(parseColor)
    .filter((color): color is RGBA => color !== null)
    .sort((a, b) => score(b) - score(a));
  return alternatives[0] ?? fallback;
}

/**
 * Five heatmap intensities derived only from theme tokens:
 * NONE = border, then four steps blended from the themed background toward the
 * most contrasty of tip/accent/color. Luminance-aware selection keeps the ramp
 * visible on both light and dark themes; no fixed palette is introduced.
 */
export function getHeatmapColors(theme: ThemeData): Record<HeatLevel, string> {
  const accent = parseColor(theme.accent);
  const background = parseColor(theme.background);
  const border = parseColor(theme.border);
  const none = theme.border || theme.accent;

  if (!accent || !background) {
    // Malformed token values: degrade to raw tokens rather than invent colors.
    return {
      NONE: none,
      FIRST_QUARTILE: theme.accent,
      SECOND_QUARTILE: theme.color,
      THIRD_QUARTILE: theme.tip && theme.tip !== none ? theme.tip : theme.accent,
      FOURTH_QUARTILE: theme.tip && theme.tip !== none ? theme.tip : theme.color,
    };
  }

  const ink = pickInk(theme, background, border, accent);
  // Start just off the background so level 1 reads as "a little activity"
  // and stays distinct from the border-colored empty cell.
  const floor = blend(background, border ?? background, 0.18);

  return {
    NONE: none,
    FIRST_QUARTILE: mix(floor, ink, 0.3),
    SECOND_QUARTILE: mix(floor, ink, 0.52),
    THIRD_QUARTILE: mix(floor, ink, 0.75),
    FOURTH_QUARTILE: toCss(ink),
  };
}
