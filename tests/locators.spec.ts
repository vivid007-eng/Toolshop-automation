import { test, expect } from '@playwright/test';

test.describe('Locator strategies on the home page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('CSS attribute selector', async ({ page }) => {
    await expect(page.locator('[data-test="search-query"]')).toBeVisible();
  });

  test('getByTestId', async ({ page }) => {
    await expect(page.getByTestId('search-query')).toBeVisible();
  });

  test('getByRole', async ({ page }) => {
    await expect(page.getByRole('link', { name: 'Sign in' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Search' })).toBeVisible();
  });

  test('getByPlaceholder', async ({ page }) => {
    await expect(page.getByPlaceholder('Search')).toBeVisible();
  });

  test('getByText', async ({ page }) => {
    await expect(page.getByText('Combination Pliers')).toBeVisible();
  });

  test('chaining: link inside the nav', async ({ page }) => {
    await expect(
      page.getByRole('navigation').getByRole('link', { name: 'Home' })
    ).toBeVisible();
  });

  test('filter: price inside the Combination Pliers card', async ({ page }) => {
    const pliersCard = page.getByRole('link').filter({ hasText: 'Combination Pliers' });
    await expect(pliersCard.getByTestId('product-price')).toBeVisible();
  });
});