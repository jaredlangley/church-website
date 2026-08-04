import { expect, test } from '@playwright/test';

test.describe('local company console prototype', () => {
  test('labels simulated activity and exposes the operating dashboard', async ({
    page,
  }) => {
    await page.goto('/company');
    await expect(
      page.getByRole('heading', { name: 'Operate the company.' }),
    ).toBeVisible();
    await expect(
      page.getByText(
        /all activity, employees, approvals, tests, costs and timelines shown here are simulated/i,
      ),
    ).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'Department health' }),
    ).toBeVisible();
  });

  test('classifies and routes an Owner request before execution', async ({
    page,
  }) => {
    await page.goto('/company');
    await page
      .getByLabel('Describe the work to simulate')
      .fill('Redesign the public hero typography');
    await page.getByRole('button', { name: 'Classify request' }).click();
    await expect(
      page.getByText('public website redesign', { exact: true }).first(),
    ).toBeVisible();
    await expect(
      page.getByRole('button', { name: 'Approve plan' }),
    ).toBeVisible();
    await expect(page.getByText('Chief Creative Director')).toBeVisible();
    await expect(
      page.getByText(/No AI agents, files, branches, tests or deployments/i),
    ).toBeVisible();
  });

  test('shows the complete task timeline', async ({ page }) => {
    await page.goto('/company/tasks/console-stage-a');
    for (const stage of [
      'CEO acceptance',
      'Delivery planning',
      'Architecture review',
      'Engineering',
      'QA',
      'Security review',
      'Final approval',
    ]) {
      await expect(page.getByText(stage, { exact: true })).toBeVisible();
    }
  });

  test('shows all simulated conversation categories on an employee profile', async ({
    page,
  }) => {
    await page.goto('/company/employees/ceo');
    for (const kind of [
      'Received',
      'Sent',
      'Handoff',
      'Decision',
      'Review comment',
    ]) {
      await expect(page.getByText(kind, { exact: true }).first()).toBeVisible();
    }
  });

  test('keeps approval decisions local to the prototype view', async ({
    page,
  }) => {
    await page.goto('/company/approvals');
    await page.getByRole('button', { name: 'approved' }).click();
    await expect(page.getByRole('status')).toContainText(
      'Nothing was persisted or sent',
    );
  });
});

test.describe('change review centre', () => {
  test('reviews a change without publishing it', async ({ page }) => {
    await page.goto('/company/changes');
    await expect(page.getByRole('link', { name: 'View Changes' })).toHaveCount(
      3,
    );
    await page.getByRole('link', { name: 'View Changes' }).first().click();
    await expect(
      page.getByRole('heading', { name: 'Website preview' }),
    ).toBeVisible();
    await page.getByRole('button', { name: 'Approve Changes' }).last().click();
    await expect(page.getByRole('status')).toContainText(
      'Publishing requires a separate approval',
    );
    await expect(page.getByRole('button', { name: 'Publish' })).toBeDisabled();
  });

  test('creates an ephemeral revision and remains keyboard operable', async ({
    page,
  }) => {
    await page.goto('/company/changes/home-premium-redesign');
    await page
      .getByLabel('Revision instruction')
      .fill('Fix the mobile spacing');
    await page
      .getByRole('button', { name: 'Create simulated revision' })
      .click();
    await expect(page.getByRole('status')).toContainText('Changes Requested');
    await page.getByRole('button', { name: 'mobile' }).focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('button', { name: 'mobile' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );
    await page.getByRole('button', { name: 'Full Screen Preview' }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await expect(
      page.getByRole('button', { name: 'Close preview' }),
    ).toBeFocused();
  });
});
