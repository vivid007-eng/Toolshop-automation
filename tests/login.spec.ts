import { test, expect } from '@playwright/test';

test('login page shows all fields', async ({ page }) => {
  await page.goto('/auth/login');
  await expect(page.getByRole('heading', { name: 'Login' })).toBeVisible();
  await expect(page.getByTestId('email')).toBeVisible();
  await expect(page.getByTestId('password')).toBeVisible();
  await expect(page.getByTestId('login-submit')).toBeVisible();

});

test('login button enabled', async ({ page }) => {
  await page.goto('/auth/login');
  await expect(page.getByTestId('login-submit')).toBeEnabled();
});
