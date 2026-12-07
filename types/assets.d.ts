// Bundler asset import used by helpers/generateSvg.ts: under
// @cloudflare/vite-plugin a `.wasm` import in the Worker resolves to a
// precompiled WebAssembly.Module (workerd requires wasm imports, not
// runtime byte compilation). Fonts are plain data: URL string modules
// (helpers/fonts-data.ts), so no font declarations are needed here.

declare module "*.wasm" {
  const mod: WebAssembly.Module;
  export default mod;
}

declare module "satori/yoga.wasm" {
  const mod: WebAssembly.Module;
  export default mod;
}
