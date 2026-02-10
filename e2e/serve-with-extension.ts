/**
 * Serves the e2e fixture site and opens a browser with the extension loaded.
 * Usage: bun run e2e:serve
 *
 * 1. Builds the extension (bun run build)
 * 2. Starts the fixture server on port 3123
 * 3. Launches Chromium with the extension and navigates to http://localhost:3123
 * 4. Keeps running until Ctrl+C; then closes browser and stops the server.
 *
 * After changing extension code, run `bun run e2e:serve` again so the extension
 * is rebuilt and the new build is loaded when the browser opens.
 */
import { chromium } from '@playwright/test';
import path from 'path';

const PORT = 3123;
const BASE_URL = `http://localhost:${PORT}`;
const EXTENSION_PATH = path.join(process.cwd(), 'dist');
const USER_DATA_DIR = path.join(process.cwd(), 'e2e', 'serve-user-data');

async function waitForServer(timeoutMs = 10000): Promise<void> {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const res = await fetch(BASE_URL);
      if (res.ok) return;
    } catch {
      // not ready yet
    }
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error(`Server did not become ready at ${BASE_URL} within ${timeoutMs}ms`);
}

async function main() {
  console.log('Building extension...');
  const build = Bun.spawn(['bun', 'run', 'build'], {
    cwd: process.cwd(),
    stdout: 'inherit',
    stderr: 'inherit',
  });
  const buildExit = await build.exited;
  if (buildExit !== 0) {
    console.error('Build failed.');
    process.exit(buildExit);
  }

  console.log('Starting fixture server...');
  const serverProc = Bun.spawn(['bun', 'run', 'e2e/serve.ts'], {
    cwd: process.cwd(),
    stdout: 'inherit',
    stderr: 'inherit',
  });

  try {
    await waitForServer();
    console.log(`Server ready at ${BASE_URL}`);
  } catch (e) {
    console.error(e);
    serverProc.kill();
    process.exit(1);
  }

  console.log('Launching browser with extension...');
  const context = await chromium.launchPersistentContext(USER_DATA_DIR, {
    headless: false,
    args: [
      `--disable-extensions-except=${EXTENSION_PATH}`,
      `--load-extension=${EXTENSION_PATH}`,
    ],
    viewport: { width: 1280, height: 800 },
    ignoreDefaultArgs: ['--enable-automation'],
  });

  const page = await context.newPage();
  await page.goto(BASE_URL);

  const shutdown = async () => {
    console.log('\nShutting down...');
    await context.close();
    serverProc.kill();
    process.exit(0);
  };

  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);

  // Keep process alive; user closes browser or presses Ctrl+C
  await new Promise(() => {});
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
