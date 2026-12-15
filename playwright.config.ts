import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  reporter: "list",
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL ?? "http://127.0.0.1:5173",
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        launchOptions: {
          executablePath: process.env.PLAYWRIGHT_EXECUTABLE_PATH ?? "/repl/tools/bin/chromium",
          args: ["--no-sandbox"],
        },
      },
    },
    {
      name: "webkit",
      testMatch: /portfolio-(motion|animations|device-motion)\.spec\.ts/,
      use: {
        ...devices["Desktop Safari"],
        launchOptions: {
          executablePath: process.env.PLAYWRIGHT_WEBKIT_EXECUTABLE_PATH,
        },
      },
    },
    {
      name: "webkit-touch",
      testMatch: /portfolio-device-motion\.spec\.ts/,
      use: {
        ...devices["iPhone 13"],
        launchOptions: {
          executablePath: process.env.PLAYWRIGHT_WEBKIT_EXECUTABLE_PATH,
        },
      },
    },
    {
      name: "chromium-touch",
      testMatch: /portfolio-device-motion\.spec\.ts/,
      use: {
        ...devices["Pixel 7"],
        launchOptions: {
          executablePath: process.env.PLAYWRIGHT_EXECUTABLE_PATH ?? "/repl/tools/bin/chromium",
          args: ["--no-sandbox"],
        },
      },
    },
  ],
  webServer: {
    command: "npm run dev -- --host 127.0.0.1",
    url: "http://127.0.0.1:5173",
    reuseExistingServer: true,
    timeout: 120_000,
  },
});