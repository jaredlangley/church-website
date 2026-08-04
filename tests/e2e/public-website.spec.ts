import { expect, test } from '@playwright/test';

test('primary journeys are available without authentication', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText(
    'A place to belong.',
  );
  await page
    .getByRole('link', { name: 'Plan your visit', exact: true })
    .first()
    .click();
  await expect(page).toHaveURL(/plan-your-visit/);
  await expect(
    page.getByRole('heading', { name: 'First visit information' }),
  ).toBeVisible();
});

test('sermon archive links to a static detail page', async ({ page }) => {
  await page.goto('/sermons');
  await page.getByRole('link', { name: 'A Message of Hope' }).click();
  await expect(page).toHaveURL(/sermons\/a-message-of-hope/);
  await expect(
    page.getByRole('heading', { level: 1, name: 'A Message of Hope' }),
  ).toBeVisible();
  await expect(
    page.getByText(/video or audio integration is included/i),
  ).toBeVisible();
});

test('contact page has approved placeholder and no form', async ({ page }) => {
  await page.goto('/contact');
  await expect(
    page.getByText('Online contact form coming soon.'),
  ).toBeVisible();
  await expect(page.locator('form')).toHaveCount(0);
});

test('mobile navigation opens and closes accessibly', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const menu = page.getByRole('button', { name: 'Menu' });
  await menu.click();
  await expect(
    page.getByRole('link', { name: 'Sermons', exact: true }).first(),
  ).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
});
