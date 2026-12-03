import { defineConfig } from "@playwright/test";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  use: {
    baseURL: "http://127.0.0.1:4174/Morgan-Stanley/",
    headless: true,
    trace: "retain-on-failure",
  },
  webServer: {
    command: "npm run preview -- --host 127.0.0.1 --port 4174 --strictPort --base /Morgan-Stanley/",
    url: "http://127.0.0.1:4174/Morgan-Stanley/",
    reuseExistingServer: false,
  },
});
