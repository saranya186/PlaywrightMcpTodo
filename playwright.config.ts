import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  workers: 1,
  retries: 1,
  reporter: [['html', { open: 'never' }]],
  use: {
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
    baseURL: 'https://demo.playwright.dev/todomvc',
  },
  projects: [
    {
      name: 'Chromium',
      use: { ...devices['Desktop Chrome'] },
    }
  ],
});
