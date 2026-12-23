import { bindings, defineConfig, defineWorker } from "cf/config";
import { createWorkersCacheConfig } from "@vinext/cloudflare/cache/config";

const cache = await createWorkersCacheConfig();

export default defineConfig({
  accountId: "f3c9324db70796e251cf4eb02d00ff03",
  worker: defineWorker({
    ...cache,
    name: "orion",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-21",
    observability: {
      enabled: true,
      traces: {
        enabled: true,
      },
    },
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ...cache.env,
      ASSETS: bindings.assets(),
      NEXT_PUBLIC_SITE_URL: bindings.text("https://www.orionyouth.eu"),
      RESEND_FROM_EMAIL: bindings.text("Orion Website <noreply@send.orionyouth.eu>"),
    },
  }),
});
