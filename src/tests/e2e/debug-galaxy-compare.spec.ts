// @ts-ignore
import { test, expect } from '@playwright/test';
// @ts-ignore
import { readFileSync } from 'fs';

// Debug tests skipped - /debug/galaxy route doesn't exist in production
test.describe.configure({ mode: 'serial' });
test.describe.skip('Debug Galaxy Visual Comparison', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/debug/galaxy');
    await page.waitForLoadState('domcontentloaded');
    await page.waitForTimeout(5000);
  });

  test('capture initial state', async ({ page }) => {
    await page.screenshot({ path: 'test-results/galaxy-compare-1.png', fullPage: true });
  });

  test('capture after animation', async ({ page }) => {
    await page.waitForTimeout(3000);
    await page.screenshot({ path: 'test-results/galaxy-compare-2.png', fullPage: true });
  });

  test('compare screenshots for animation', async () => {
    const img1 = readFileSync('test-results/galaxy-compare-1.png');
    const img2 = readFileSync('test-results/galaxy-compare-2.png');

    console.log('Image 1 size:', img1.length);
    console.log('Image 2 size:', img2.length);

    // Check if images are different (animation is running)
    const areDifferent = !img1.equals(img2);
    console.log('Screenshots are different (animation running):', areDifferent);

    expect(areDifferent).toBe(true);
  });
});
