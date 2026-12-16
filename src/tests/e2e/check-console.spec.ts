import { test, expect } from '@playwright/test';

test('should have no WebGL errors in console', async ({ page }) => {
  const errors: string[] = [];

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      errors.push(msg.text());
    }
  });

  page.on('pageerror', (error) => {
    errors.push(error.message);
  });

  await page.goto('/');
  await page.waitForLoadState('networkidle');

  // Wait a bit for any async WebGL errors
  await page.waitForTimeout(3000);

  console.log('Console errors captured:', errors);

  // Filter for WebGL-related errors
  const webglErrors = errors.filter(
    (e) =>
      e.toLowerCase().includes('webgl') ||
      e.toLowerCase().includes('getprogramparameter') ||
      e.toLowerCase().includes('invalid_enum') ||
      e.toLowerCase().includes('webgl') ||
      e.toLowerCase().includes('gl.')
  );

  console.log('WebGL-related errors:', webglErrors);

  expect(webglErrors).toHaveLength(0);
});
