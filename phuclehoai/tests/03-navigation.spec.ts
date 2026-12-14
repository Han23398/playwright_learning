import { test, expect } from '@playwright/test';
import { SWAG, login } from './login';

test.describe('Part 3 - Navigation (Swag Labs)', () => {
  test.use({ baseURL: SWAG });

  test('3.1 goto with baseURL', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('//*[@id="login-button"]')).toBeVisible();
  });

  test('3.2 title', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle('Swag Labs');
  });

  test('3.3 inventory URL after login', async ({ page }) => {
    await login(page);
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('3.4 waitForURL on detail page', async ({ page }) => {
    await login(page);
    await page.getByText('Sauce Labs Backpack').click();
    await page.waitForURL(/inventory-item\.html\?id=\d+/);
  });

  test('3.5 goBack / goForward', async ({ page }) => {
    await login(page);
    await page.getByText('Sauce Labs Backpack').click();
    await page.waitForURL(/inventory-item\.html\?id=\d+/);
    await page.goBack();
    await expect(page).toHaveURL(/inventory\.html/);
    await page.goForward();
    await expect(page).toHaveURL(/inventory-item\.html\?id=\d+/);
  });

  test('3.6 reload keeps the cart', async ({ page }) => {
    await login(page);
    await page.locator('//*[@id="add-to-cart-sauce-labs-backpack"]').click();
    await page.reload();
    await expect(page.locator('//*[@id="shopping_cart_container"]/a')).toHaveText('1');
  });

  test('3.7 direct access when logged out', async ({ page }) => {
    await page.goto('/inventory.html');
    const error = page.locator('//h3[@data-test="error"]')
    await expect(error).toBeVisible();
    await expect(error).toHaveText("Epic sadface: You can only access '/inventory.html' when you are logged in.");
    

  });
});
