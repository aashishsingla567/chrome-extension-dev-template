/**
 * Playwright fixture: Chromium with the built extension loaded.
 * All e2e tests use this (single suite, extension always on fixture site).
 */
import { test as base, chromium } from '@playwright/test';
import path from 'path';

export const test = base.extend<{
  contextWithExtension: Awaited<ReturnType<typeof chromium.launchPersistentContext>>;
}>({
  contextWithExtension: async ({}, use) => {
    const pathToExtension = path.join(process.cwd(), 'dist');
    const userDataDir = path.join(process.cwd(), 'test-results', 'extension-user-data');
    const context = await chromium.launchPersistentContext(userDataDir, {
      headless: false,
      args: [
        `--disable-extensions-except=${pathToExtension}`,
        `--load-extension=${pathToExtension}`,
      ],
      viewport: { width: 1280, height: 800 },
      ignoreDefaultArgs: ['--enable-automation'],
    });
    await use(context);
    // In CI close immediately; otherwise keep browser visible briefly so you can see the result
    if (!process.env.CI) {
      await new Promise((r) => setTimeout(r, 4000));
    }
    await context.close();
  },
});

export const expect = test.expect;
