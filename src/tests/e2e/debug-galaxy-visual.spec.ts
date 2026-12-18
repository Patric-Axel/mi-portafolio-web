import { test, expect } from '@playwright/test';

// Debug tests skipped - /debug/galaxy route doesn't exist in production
test.describe.skip('Debug Galaxy Visual', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/debug/galaxy');
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(5000);
  });

  test('capture initial state', async ({ page }) => {
    await page.screenshot({ path: 'test-results/galaxy-initial.png', fullPage: true });
    console.log('Initial screenshot captured');
  });

  test('capture after animation time', async ({ page }) => {
    await page.waitForTimeout(5000);
    await page.screenshot({ path: 'test-results/galaxy-after-5s.png', fullPage: true });
    console.log('After 5s screenshot captured');
  });

  test('capture after more animation time', async ({ page }) => {
    await page.waitForTimeout(10000);
    await page.screenshot({ path: 'test-results/galaxy-after-15s.png', fullPage: true });
    console.log('After 15s screenshot captured');
  });

  test('check canvas content is not black', async ({ page }) => {
    const canvas = page.locator('canvas');
    const canvasHandle = await canvas.elementHandle();

    if (canvasHandle) {
      // Check if canvas has any non-transparent pixels
      const hasContent = await canvasHandle.evaluate((canvas: HTMLCanvasElement) => {
        const ctx = canvas.getContext('2d');
        if (!ctx) return false;

        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;

        // Check if there are any non-transparent pixels
        for (let i = 3; i < data.length; i += 4) {
          if (data[i] > 0) {
            // alpha > 0
            // Check if it's not just black
            const r = data[i - 3];
            const g = data[i - 2];
            const b = data[i - 1];
            if (r > 10 || g > 10 || b > 10) {
              return true;
            }
          }
        }
        return false;
      });

      console.log('Canvas has visible content:', hasContent);
      expect(hasContent).toBe(true);
    } else {
      throw new Error('Canvas not found');
    }
  });
});
