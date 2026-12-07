// Legacy-Next (webpack) stand-in for `satori/yoga.wasm`, aliased in
// next.config.mjs. Webpack cannot provide the precompiled
// WebAssembly.Module that @cloudflare/vite-plugin emits for the same
// import, so generateSvg() detects this non-Module shape and falls back
// to satori's bundled build, which self-initializes.
export default {};
