/** @type {import('next').NextConfig} */
const nextConfig = {
  compress: true,
  reactStrictMode: true,
  swcMinify: true,
  webpack: (config, { nextRuntime }) => {
    // satori 0.33.5 pulls in harfbuzzjs, whose Emscripten loader statically
    // references `fs` (guarded to Node at runtime). In the edge runtime that
    // branch is dead, so stub `fs` for edge bundles only.
    if (nextRuntime === "edge") {
      config.resolve = config.resolve || {};
      config.resolve.fallback = { ...config.resolve.fallback, fs: false };
    }
    return config;
  },
};

export default nextConfig;
