import { expect, test } from '@playwright/test';
test.describe('authentication entry points', () => {
  test('registration exposes only approved fields', async ({ page }) => {
    await page.goto('/register');
    await expect(
      page.getByRole('heading', { name: 'Create your account' }),
    ).toBeVisible();
    await expect(page.locator('form input:not([type="hidden"])')).toHaveCount(
      5,
    );
    await expect(page.getByLabel('First name')).toBeVisible();
    await expect(page.getByLabel('Last name')).toBeVisible();
    await expect(page.getByLabel('Email address')).toBeVisible();
    await expect(page.getByLabel('Password', { exact: true })).toBeVisible();
    await expect(page.getByLabel('Confirm password')).toBeVisible();
    await expect(page.getByLabel(/phone/i)).toHaveCount(0);
    await expect(page.getByLabel(/display name/i)).toHaveCount(0);
  });
  test('auth routes have keyboard focus and remain outside public navigation', async ({
    page,
  }) => {
    await page.goto('/login');
    await page.keyboard.press('Tab');
    await expect(page.locator(':focus')).toBeVisible();
    await page.goto('/');
    await expect(
      page.getByRole('navigation').getByRole('link', { name: /company/i }),
    ).toHaveCount(0);
  });
});
