import { ReactNode } from "react";
import satori, { init } from "satori/standalone";
import yogaWasm from "satori/yoga.wasm";
import { getIconCode, loadEmoji } from "./emoji";
import {
  monoDataUrl,
  urbanistBoldDataUrl,
  urbanistDataUrl,
} from "./fonts-data";

// Workerd-compatible asset loading (no fetch of local files):
// - Fonts are bundled as data: URLs (helpers/fonts-data.ts, generated from
//   assets/*.ttf) and decoded to ArrayBuffers once, then cached in module
//   scope for the isolate lifetime.
//   The previous `fetch(new URL(..., import.meta.url), { cache: "force-cache" })`
//   throws on Workers ("Unsupported cache mode: force-cache") and file: URLs
//   are not fetchable in workerd.
// - Satori is pinned below 0.33 (see package.json): >= 0.33 bundles HarfBuzz
//   whose Emscripten loader compiles wasm from embedded bytes, which
//   workerd forbids ("Wasm code generation disallowed by embedder"), and
//   resolves hb.wasm relative to self.location (missing under vinext).
//   0.32.x shapes text with opentype.js instead and its standalone build
//   accepts a precompiled WebAssembly.Module for Yoga. The plain
//   `satori/yoga.wasm` import compiles to a static wasm module import under
//   @cloudflare/vite-plugin (same pattern @vercel/og uses for its bundled
//   yoga.wasm/resvg.wasm); webpack (legacy Next) resolves it as an async
//   wasm module instead, detected below with a bundled-build fallback.
//   Upstream: vercel/satori#878.
function decodeDataUrl(dataUrl: string): ArrayBuffer {
  const base64 = dataUrl.slice(dataUrl.indexOf(",") + 1);
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}

const urbanist = decodeDataUrl(urbanistDataUrl);
const urbanistBold = decodeDataUrl(urbanistBoldDataUrl);
const mono = decodeDataUrl(monoDataUrl);

let satoriReady: Promise<void> | null = null;
let satoriImpl: typeof satori | null = null;

async function resolveSatori(): Promise<typeof satori> {
  if (satoriImpl) return satoriImpl;

  const module = yogaWasm as unknown;
  const isWasmModule =
    module instanceof WebAssembly.Module ||
    Object.prototype.toString.call(module) === "[object WebAssembly.Module]";

  if (isWasmModule) {
    // Workers/vinext: precompiled module import, instantiate from it.
    satoriReady ??= init(module as WebAssembly.Module);
    await satoriReady;
    satoriImpl = satori;
  } else {
    // Legacy webpack (Next): wasm resolves to an async wasm module whose
    // exports cannot feed standalone init(); the bundled build of the same
    // satori version self-initializes and renders identically.
    const main = await import("satori");
    satoriImpl = main.default;
  }
  return satoriImpl;
}

export default async function generateSvg(
  fn: ReactNode,
  options: { width: number; height: number }
) {
  const renderSvg = await resolveSatori();

  const data = await renderSvg(fn, {
    width: options.width,
    height: options.height,
    fonts: [
      {
        weight: 500,
        style: "normal",
        data: urbanist,
        name: "Urbanist",
      },
      {
        weight: 600,
        style: "normal",
        data: urbanistBold,
        name: "Urbanist",
      },
      {
        weight: 400,
        style: "normal",
        data: mono,
        name: "Roboto Mono",
      },
      {
        weight: 600,
        style: "normal",
        data: mono,
        name: "Roboto Mono",
      },
      {
        weight: 400,
        style: "normal",
        data: mono,
        name: "monospace",
      },
      {
        weight: 600,
        style: "normal",
        data: mono,
        name: "monospace",
      },
    ],
    loadAdditionalAsset: async (code: string, segment: string) => {
      if (code === "emoji") {

        return `data:image/svg+xml;base64,${btoa(await loadEmoji(getIconCode(segment)))}`;
      }


      // if segment is normal text
      return code;
    }

  });

  return data;
}
