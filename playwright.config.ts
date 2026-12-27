import { defineConfig } from '@playwright/test';

const PORT = 4173;
const BROWSERS = ['chromium', 'webkit'] as const;

const touch = { isMobile: true, hasTouch: true, deviceScaleFactor: 2 };
const SCREENS = {
  'desktop-1440x900': { viewport: { width: 1440, height: 900 } },
  'tablet-768x1024': { viewport: { width: 768, height: 1024 }, ...touch },
  'phone-390x844': { viewport: { width: 390, height: 844 }, ...touch },
  'phone-375x667': { viewport: { width: 375, height: 667 }, ...touch },
};

export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: 'list',
  use: { baseURL: `http://127.0.0.1:${PORT}`, trace: 'retain-on-failure' },
  projects: BROWSERS.flatMap((browserName) =>
    Object.entries(SCREENS).map(([screen, use]) => ({ name: `${browserName}-${screen}`, use: { browserName, ...use } })),
  ),
  webServer: {
    command: `npm run build && npx vite preview --host 127.0.0.1 --port ${PORT} --strictPort`,
    url: `http://127.0.0.1:${PORT}`,
    reuseExistingServer: false,
    timeout: 120_000,
  },
});
