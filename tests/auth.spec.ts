import { test, expect } from '@playwright/test';

test.describe('Authentication page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/auth/login');
  });

test('shows the login form', async ({ page }) => {
 await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();
 await expect(page.getByTestId('password')).toBeVisible();
  });
});