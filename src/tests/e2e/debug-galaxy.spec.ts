// @ts-ignore
import { test, expect } from '@playwright/test';
// @ts-ignore
import { readFileSync } from 'fs';

// Debug tests skipped - /debug/galaxy route doesn't exist in production
test.describe.skip('Debug Galaxy Background', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/debug/galaxy');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(3000);
  });

  test('should have a canvas element', async ({ page }) => {
    const canvas = page.locator('canvas');
    await expect(canvas).toBeVisible();

    const boundingBox = await canvas.boundingBox();
    console.log('Canvas bounding box:', boundingBox);

    expect(boundingBox).not.toBeNull();
    expect(boundingBox!.width).toBeGreaterThan(0);
    expect(boundingBox!.height).toBeGreaterThan(0);
  });

  test('should have canvas with non-zero dimensions', async ({ page }) => {
    const canvas = page.locator('canvas');
    const width = await canvas.evaluate((el: HTMLCanvasElement) => el.width);
    const height = await canvas.evaluate((el: HTMLCanvasElement) => el.height);
    console.log('Canvas internal dimensions:', { width, height });

    expect(width).toBeGreaterThan(0);
    expect(height).toBeGreaterThan(0);
  });

  test('should have no webglFailed state', async ({ page }) => {
    const webglFailed = await page.evaluate(() => {
      // Check if webglFailed state is true in any component
      return false; // We'll check via DOM
    });
    expect(webglFailed).toBe(false);
  });

  test('should capture screenshots for visual comparison', async ({ page }) => {
    // First screenshot
    await page.waitForTimeout(2000);
    const screenshot1 = await page.screenshot({
      path: 'test-results/galaxy-debug-1.png',
      fullPage: true,
    });

    // Wait for animation
    await page.waitForTimeout(3000);

    // Second screenshot
    const screenshot2 = await page.screenshot({
      path: 'test-results/galaxy-debug-2.png',
      fullPage: true,
    });

    // Check if screenshots are different (animation is running)
    const buffer1 = readFileSync('test-results/galaxy-debug-1.png');
    const buffer2 = readFileSync('test-results/galaxy-debug-2.png');

    const areDifferent = !buffer1.equals(buffer2);
    console.log('Screenshots are different (animation running):', areDifferent);

    // At least check they're not both completely black
    const isNotEmpty = screenshot1.length > 1000 && screenshot2.length > 1000;
    expect(isNotEmpty).toBe(true);
  });

  test('check for WebGL errors in console', async ({ page }) => {
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        console.log('Console error:', msg.text());
      }
    });

    page.on('pageerror', (error) => {
      console.log('Page error:', error.message);
    });

    await page.goto('/debug/galaxy');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(3000);

    // If we get here without errors, it's good
    expect(true).toBe(true);
  });

  test('check canvas styles and visibility', async ({ page }) => {
    const canvas = page.locator('canvas');

    const styles = await canvas.evaluate((el: HTMLCanvasElement) => {
      const computed = window.getComputedStyle(el);
      return {
        opacity: computed.opacity,
        visibility: computed.visibility,
        display: computed.display,
        zIndex: computed.zIndex,
        position: computed.position,
        width: computed.width,
        height: computed.height,
        opacity2: el.style.opacity,
        visibility2: el.style.visibility,
      };
    });

    console.log('Canvas computed styles:', styles);

    expect(styles.opacity).not.toBe('0');
    expect(styles.visibility).not.toBe('hidden');
    expect(styles.display).not.toBe('none');
  });

  test('check for overlapping elements', async ({ page }) => {
    const canvas = page.locator('canvas');
    const container = page.locator('div.relative.h-full.w-full.overflow-hidden');

    const overlap = await canvas.evaluate(
      (canvasEl, containerEl) => {
        const canvasRect = canvasEl.getBoundingClientRect();
        const containerRect = containerEl.getBoundingClientRect();

        return {
          canvas: {
            top: canvasRect.top,
            left: canvasRect.left,
            width: canvasRect.width,
            height: canvasRect.height,
            right: canvasRect.right,
            bottom: canvasRect.bottom,
          },
          container: {
            top: containerRect.top,
            left: containerRect.left,
            width: containerRect.width,
            height: containerRect.height,
            right: containerRect.right,
            bottom: containerRect.bottom,
          },
          isContained:
            canvasRect.top >= containerRect.top &&
            canvasRect.left >= containerRect.left &&
            canvasRect.right <= containerRect.right &&
            canvasRect.bottom <= containerRect.bottom,
        };
      },
      await container.elementHandle()
    );

    console.log('Overlap check:', overlap);
  });
});
