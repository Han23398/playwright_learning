import { test, expect } from '@playwright/test';
import { SWAG, INTERNET, login } from './login';

test.describe('Part 2 - The Internet', () => {
  test.use({ baseURL: INTERNET });

  test('2.1 dynamic_loading/1 (element hidden, then shown)', async ({ page }) => {
    await page.goto('/dynamic_loading/1');
    await page.getByRole('button', { name: 'Start' }).click();
    await expect(page.locator('#finish')).toHaveText('Hello World!', { timeout: 10_000 });
  });

  test('2.2 dynamic_loading/2 (element added later)', async ({ page }) => {
    await page.goto('/dynamic_loading/2');
    await page.getByRole('button', { name: 'Start' }).click();
    await expect(page.locator('#finish')).toHaveText('Hello World!', { timeout: 10_000 });
  });

  test('2.3 fill on disabled input times out', async ({ page }) => {
    await page.goto('/dynamic_controls');
    await expect(
      page.locator('#input-example input').fill('hello', { timeout: 2000 })).rejects.toThrow(/Timeout/);
  });

  test('2.4 enable then type, no manual wait', async ({ page }) => {
    await page.goto('/dynamic_controls');
    await page.getByRole('button', { name: 'Enable' }).click();
    await page.locator('#input-example input').fill('hello');
    await expect(page.locator('#message')).toHaveText("It's enabled!");
  });

  test('2.5 remove checkbox', async ({ page }) => {
    await page.goto('/dynamic_controls');
    await page.getByRole('button', { name: 'Remove' }).click();
    await expect(page.locator('#checkbox')).toBeHidden();
  });
});

test.describe('Part 2 - Swag Labs', () => {
  test.use({ baseURL: SWAG });

  test('2.6 slow login with a longer timeout', async ({ page }) => {
    await login(page);
    await expect(page.locator('//span[@class="title" and text()="Products"]')).toHaveText('Products', { timeout: 10_000 });
  });

  test('2.7 trial click (actionability only)', async ({ page }) => {
    await page.goto('/');
    await page.locator('//*[@id="login-button"]').click({ trial: true });
    await expect(page).not.toHaveURL(/inventory/);
  });
});
