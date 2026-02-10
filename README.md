# Chrome Extension Dev Template

A batteries-included template for Chrome extension development with hot reload, TypeScript, and E2E testing.

## Features

- ⚡ **Hot Reload** — Extension auto-reloads on code changes
- 📝 **TypeScript** — Type-safe extension development
- 🎭 **Playwright E2E** — Test with extension loaded in real browser
- 🚀 **One-command dev** — `bun run dev` starts everything
- 📦 **Easy packaging** — `bun run build` creates production build

## Quick Start

```bash
# Clone this template (replace with your repo)
git clone https://github.com/YOUR_USERNAME/chrome-extension-dev-template.git my-extension
cd my-extension

# Install dependencies
bun install

# Start development (builds + watches for changes)
bun run dev

# In another terminal, launch Chrome with extension
bun run e2e:serve
```

## Project Structure

```
.
├── src/                    # Extension source code
│   ├── background.ts       # Service worker
│   ├── content.ts          # Content script
│   └── popup/              # Popup UI
│       ├── popup.html
│       ├── popup.ts
│       └── popup.css
├── e2e/                    # E2E tests
│   ├── serve.ts            # Fixture server
│   ├── serve-with-extension.ts  # Launch Chrome with ext
│   ├── extension-fixture.ts     # Playwright fixture
│   └── tests/              # Test files
├── dist/                   # Built extension (gitignored)
├── manifest.json           # Extension manifest
├── vite.config.ts          # Build config
├── playwright.config.ts    # E2E test config
└── package.json
```

## Development Workflow

1. **Start dev server**: `bun run dev`
   - Watches `src/` for changes
   - Auto-rebuilds extension to `dist/`
   - Hot-reloads Chrome extension

2. **Launch Chrome with extension**: `bun run e2e:serve`
   - Builds extension
   - Starts fixture server
   - Launches Chrome with extension pre-loaded
   - Opens test page

3. **Write tests**: Add `.spec.ts` files in `e2e/tests/`
   ```bash
   bun run test:e2e
   ```

## Available Scripts

| Script | Description |
|--------|-------------|
| `bun run dev` | Build and watch for changes |
| `bun run build` | Production build |
| `bun run e2e:serve` | Launch Chrome with extension |
| `bun run test:e2e` | Run Playwright tests |
| `bun run test:e2e:ui` | Run tests with UI |

## Customization

### Change Extension Name/Description

Edit `manifest.json`:
```json
{
  "name": "My Extension",
  "description": "Does cool things",
  ...
}
```

### Add Content Scripts

Edit `manifest.json`:
```json
{
  "content_scripts": [{
    "matches": ["https://example.com/*"],
    "js": ["content.js"]
  }]
}
```

Create `src/content-script.ts`:
```typescript
console.log('Content script running!');
```

### Add Popup

Create `src/popup/popup.html`, `popup.ts`, `popup.css`.

Reference in `manifest.json`:
```json
{
  "action": {
    "default_popup": "popup/popup.html"
  }
}
```

### Change Test Server Port

Edit `playwright.config.ts`:
```typescript
const PORT = 3123; // Change this
```

## E2E Testing

The E2E setup uses Playwright with a custom fixture that loads the built extension.

### Writing Tests

```typescript
// e2e/tests/example.spec.ts
import { test, expect } from '../extension-fixture';

test('extension loads', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('body')).toContainText('Test Page');
});
```

### Running Tests

```bash
# Run all tests
bun run test:e2e

# Run with UI
bun run test:e2e:ui

# Debug mode
bun run test:e2e --debug
```

## Building for Production

```bash
bun run build
```

Creates a production build in `dist/`. Zip this directory for Chrome Web Store upload.

## Tech Stack

- **Bun** — Fast JS runtime and package manager
- **Vite** — Build tool with HMR
- **TypeScript** — Type safety
- **Playwright** — E2E testing
- **Turbowatch** — File watching

## License

MIT
