import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  timeout: 45_000,
  retries: process.env.CI ? 1 : 0,
  use: {
    baseURL: 'http://127.0.0.1:8770',
    headless: true,
    viewport: { width: 1280, height: 720 }
  },
  webServer: {
    command: 'python3 -m http.server 8770 --bind 127.0.0.1',
    url: 'http://127.0.0.1:8770/index.html',
    reuseExistingServer: !process.env.CI
  }
});
