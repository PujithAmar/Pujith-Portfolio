import "dotenv/config";
import { bindings, defineConfig, defineWorker } from "cf/config";
import * as entrypoint from "./server/worker.ts" with { type: "cf-worker" };

export default defineConfig({
  worker: defineWorker({
    name: "sunkavalli",
    compatibilityDate: "2026-09-23",
    compatibilityFlags: ["nodejs_compat"],
    entrypoint,
    assets: {
      notFoundHandling: "single-page-application",
      runWorkerFirst: ["/api/*"],
    },
    observability: {
      enabled: true,
      logs: { enabled: true, headSamplingRate: 1 },
      traces: { enabled: true, headSamplingRate: 0.01 },
    },
    env: {
      ASSETS: bindings.assets(),
      CONTACT_NOTIFY_EMAIL: bindings.text("pujithamar@gmail.com"),
      RESEND_API_KEY: bindings.secret(),
      HYPERDRIVE: bindings.hyperdrive({
        id: "d06305bdb15d435eac071cffd693a7cd",
        dev: {
          connectionString: process.env.DATABASE_URL,
        },
      }),
    },
  }),
});
