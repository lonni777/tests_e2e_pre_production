import { test, expect } from '@playwright/test';

test('pre-production: homepage opens', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Pre-Production/i);
});

