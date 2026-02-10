import { test, expect } from '../extension-fixture';

test.describe('Extension E2E Tests', () => {
  test('extension loads and shows button on page', async ({ contextWithExtension }) => {
    const page = await contextWithExtension.newPage();
    await page.goto('/');
    
    // Check that the test page loaded
    await expect(page.locator('h1')).toContainText('Extension Test Page');
    
    // Check that the extension added the floating button
    const extensionButton = page.locator('button', { hasText: '🚀 Extension Active' });
    await expect(extensionButton).toBeVisible();
    
    // Click the extension button
    await extensionButton.click();
    
    // Handle the alert
    page.on('dialog', async dialog => {
      expect(dialog.message()).toBe('Hello from Chrome Extension!');
      await dialog.accept();
    });
  });

  test('extension popup works', async ({ contextWithExtension }) => {
    const page = await contextWithExtension.newPage();
    await page.goto('/');
    
    // Get the extension ID
    const extensionId = await page.evaluate(async () => {
      // @ts-ignore
      const extensions = await chrome.management.getAll();
      const ext = extensions.find(e => e.name.includes('Chrome Extension Template'));
      return ext?.id;
    });
    
    expect(extensionId).toBeTruthy();
    
    // Open the extension popup
    const popupPage = await contextWithExtension.newPage();
    await popupPage.goto(`chrome-extension://${extensionId}/popup/popup.html`);
    
    // Check popup content
    await expect(popupPage.locator('h1')).toContainText('My Extension');
    await expect(popupPage.locator('button')).toContainText('Click Me!');
  });
});
