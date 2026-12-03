import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  workers: 4,
  reporter: [['list']],
  snapshotPathTemplate: 'e2e/__screenshots__/{platform}/{arg}{ext}',
  expect: { toHaveScreenshot: { maxDiffPixelRatio: 0.002, animations: 'disabled' } },
  use: { baseURL: 'http://localhost:4173', viewport: { width: 1000, height: 800 }, reducedMotion: 'reduce' },
  webServer: { command: 'node e2e/server.mjs', url: 'http://localhost:4173', reuseExistingServer: true },
});
