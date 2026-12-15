import { defineConfig } from "@playwright/test";

/**
 * Smoke tests for the critical journeys. They run against whatever E2E_BASE_URL
 * points at — a local `next start` by default, or the live site for read-only
 * checks. Writes (lead forms, login) are always mocked at the network layer, so
 * running against production never creates a lead or touches an account.
 *
 * Uses the Chrome already installed on the machine (`channel: "chrome"`), so no
 * browser download is needed.
 */
export default defineConfig({
  testDir: "./e2e",
  testMatch: /.*\.spec\.ts$/,
  outputDir: "./e2e/.out/results",
  timeout: 60_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  workers: 2,
  retries: 0,
  reporter: [["list"]],
  use: {
    baseURL: process.env.E2E_BASE_URL ?? "http://localhost:3000",
    channel: "chrome",
    trace: "retain-on-failure",
  },
  projects: [
    { name: "desktop", use: { viewport: { width: 1280, height: 800 } } },
    { name: "mobile", use: { viewport: { width: 375, height: 812 } } },
  ],
});
