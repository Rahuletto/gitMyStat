import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "gitmystat",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-07",
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
      IMAGES: bindings.images(),
      // Runtime-only secret. The value is supplied via `.dev.vars` locally or
      // `wrangler secret put`/dashboard in production; no value is stored here.
      GITHUB_TOKEN: bindings.secret(),
    },
  }),
});
