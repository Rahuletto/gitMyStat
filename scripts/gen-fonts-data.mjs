// Regenerates helpers/fonts-data.ts from assets/*.ttf (see that file's header).
import { readFileSync, writeFileSync } from "node:fs";

const files = {
  urbanistDataUrl: "assets/Urbanist-SemiBold.ttf",
  urbanistBoldDataUrl: "assets/Urbanist-Bold.ttf",
  monoDataUrl: "assets/RobotoMono-Regular.ttf",
};

const out = [
  "// GENERATED from assets/*.ttf — do not edit by hand.",
  "// Regenerate: node scripts/gen-fonts-data.mjs",
  "// Bundled as data: URLs so the SVG routes need no fetch()/file: access",
  '// at runtime (workerd rejects cache:"force-cache" and local-file fetches;',
  "// webpack has no ?inline asset handling). Decoded once to ArrayBuffers",
  "// in helpers/generateSvg.ts and cached in module scope.",
  "",
];
for (const [name, path] of Object.entries(files)) {
  const b64 = readFileSync(path).toString("base64");
  out.push(`export const ${name} =\n  "data:font/ttf;base64,${b64}";`, "");
}
writeFileSync("helpers/fonts-data.ts", out.join("\n"));
console.log("helpers/fonts-data.ts regenerated");
