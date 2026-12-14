import { test, expect } from '@playwright/test';

test('TC02: Locator', async ({ page }) => {
  //Declare name & mail
  const name = `Tester${Date.now()}`;
  const email = `${name}@example.com`;
  
  //1. Login unsuccessfully
  await page.goto('https://www.saucedemo.com');
  await page.locator('#login-button').click();
  await expect(page.locator('[data-test="error"]')).toContainText('Username is required');

  //2. Login successfully
  await page.locator('[data-test="error-button"]').click();
  await expect(page.getByTestId('error')).toBeHidden();
  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await expect(page.locator('[data-test="title"]')).toContainText('Products');

  //3. Inventory page
  await expect(page.locator('[data-test="inventory-item"]')).toHaveCount(6);
  await expect(page.locator('[data-test="inventory-item-name"]')).toHaveCount(6);
  await expect(page.locator('[data-test="inventory-item-price"]')).toHaveCount(6);
  await page.locator('[data-test="product-sort-container"]').selectOption('lohi');
  await page.locator('#add-to-cart-sauce-labs-onesie').click();
  await expect(page.locator('[data-test="shopping-cart-badge"]')).toContainText('1');
  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.locator('#react-burger-menu-btn').click();
  await page.locator('#logout_sidebar_link').click();
});


