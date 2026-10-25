import { defineConfig } from "@playwright/test";
import base from "./playwright.config";

const url = "http://127.0.0.1:3002";

export default defineConfig({
  ...base,
  use: { ...base.use, baseURL: url },
  webServer: {
    command: "node node_modules/next/dist/bin/next start --hostname 127.0.0.1 --port 3002",
    url,
    reuseExistingServer: false,
    timeout: 60000,
  },
  outputDir: "test-results/production",
});
