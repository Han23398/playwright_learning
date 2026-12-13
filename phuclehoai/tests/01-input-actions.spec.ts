import { test, expect } from '@playwright/test';
import { SWAG, INTERNET, login } from './login';

test.describe('Part 1 - Swag Labs input actions', () => {
  test.use({ baseURL: SWAG });

  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('1.1 fill username', async ({ page }) => {
    await page.locator('//*[@id="user-name"]').fill('standard_user');
    await expect(page.locator('//*[@id="user-name"]')).toHaveValue('standard_user');
  });

  test('1.2 fill password then press Enter', async ({ page }) => {
    await page.locator('//*[@id="user-name"]').fill('standard_user');
    await page.locator('//*[@id="password"]').fill('secret_sauce');
    await page.locator('//*[@id="password"]').press('Enter');
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('1.3 pressSequentially', async ({ page }) => {
    await page.locator('//*[@id="user-name"]').pressSequentially('standard_user', { delay: 100 });
    await expect(page.locator('//*[@id="user-name"]')).toHaveValue('standard_user');
  });

  test('1.4 clear', async ({ page }) => {
    await page.locator('//*[@id="user-name"]').fill('standard_user');
    await page.locator('//*[@id="user-name"]').clear();
    await expect(page.locator('//*[@id="user-name"]')).toHaveValue('');
  });

  test('1.5 selectOption (hilo)', async ({ page }) => {
    await login(page);
    await page.locator('//select[@class="product_sort_container"]').selectOption('hilo');
    await expect(page.locator(".inventory_item_price").first()).toHaveText("$49.99");
  });
});

test.describe('Part 1 - The Internet input actions', () => {
  test.use({ baseURL: INTERNET });

  test('1.6 check / uncheck', async ({ page }) => {
    await page.goto('/checkboxes');
    await page.getByRole('checkbox').nth(0).check();
    await page.getByRole('checkbox').nth(1).uncheck();
    await expect(page.getByRole('checkbox').nth(0)).toBeChecked();
    await expect(page.getByRole('checkbox').nth(1)).not.toBeChecked();
  });

  test('1.7 selectOption', async ({ page }) => {
    await page.goto('/dropdown');
    await page.locator('#dropdown').selectOption('2');
    await expect(page.locator('#dropdown')).toHaveValue('2');
  });

  test('1.8 press Tab', async ({ page }) => {
    await page.goto('/key_presses');
    await page.locator('#target').press('Tab');
    await expect(page.locator('#result')).toHaveText('You entered: TAB');
  });

  test('1.9 hover', async ({ page }) => {
    await page.goto('/hovers');
    await page.locator('.figure').first().hover();
    await expect(page.locator('.figcaption').first()).toBeVisible();
  });

  test('1.10 dragTo', async ({ page }) => {
    await page.goto('/drag_and_drop');
    await page.locator('#column-a').dragTo(page.locator('#column-b'));
    await expect(page.locator('#column-a header')).toHaveText('B');
    await expect(page.locator('#column-b header')).toHaveText('A');
  });
});
