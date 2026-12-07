/** @type {import('next').NextConfig} */
const nextConfig = {
  compress: true,
  reactStrictMode: true,
  swcMinify: true,
  images: {
    dangerouslyAllowSVG: true,
    localPatterns: [
      { pathname: "/**", search: "" },
      { pathname: "/recent" },
      { pathname: "/repo" },
    ],
  },
  webpack: (config, { nextRuntime }) => {
    config.module = config.module || {};
    config.module.rules = config.module.rules || [];
    // Fonts need no webpack handling: helpers/fonts-data.ts bundles them as
    // data: URL strings (generated from assets/*.ttf), which both bundlers
    // consume as plain module code.
    // Yoga wasm for satori/standalone is a precompiled module import under
    // vinext/@cloudflare/vite-plugin; webpack cannot emit that, so alias the
    // request to a stub and let generateSvg fall back to satori's bundled
    // build (same version, self-initializing).
    config.resolve = config.resolve || {};
    config.resolve.alias = {
      ...config.resolve.alias,
      "satori/yoga.wasm$": new URL("./helpers/yoga-wasm-stub.ts", import.meta.url)
        .pathname,
    };
    // satori < 0.33's Emscripten glue statically references `fs` (guarded to
    // Node at runtime). In the edge runtime that branch is dead, so stub
    // `fs` for edge bundles only.
    if (nextRuntime === "edge") {
      config.resolve = config.resolve || {};
      config.resolve.fallback = { ...config.resolve.fallback, fs: false };
    }
    return config;
  },
};

export default nextConfig;
