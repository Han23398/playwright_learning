import { test, expect, Page } from '@playwright/test';

test('end to end order', async ({ page }) => {
  await page.goto('/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Swag Labs/);
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').fill('secret_sauce');
  await page.getByRole('button', { name: 'Login' }).click();
  await expect(page).toHaveURL(/.*inventory.html/);


  async function addToCart(page: Page, name: string) { await page.getByTestId('inventory-item').filter({ hasText: name }).getByRole('button', { name: 'Add to cart' }).click(); }


  await addToCart(page, 'Sauce Labs Backpack');
  await addToCart(page, 'Sauce Labs Bike Light');


  await expect(page.getByTestId('shopping-cart-link')).toHaveAccessibleName('Cart, 2 items');


  await page.getByTestId('shopping-cart-link').click();
  await expect(page).toHaveURL(/.*cart.html/);


  await expect(page.getByTestId('inventory-item-name').nth(0).filter({ hasText: 'Sauce Labs Backpack' })).toBeVisible();
  await expect(page.getByTestId('inventory-item-name').nth(1).filter({ hasText: 'Sauce Labs Bike Light' })).toBeVisible();


  await page.getByRole('button', { name: 'Checkout' }).click();
  await expect(page).toHaveURL(/.*checkout-step-one.html/);


  await page.getByPlaceholder('First Name').fill('San');
  await page.getByPlaceholder('Last Name').fill('Nguyen');
  await page.getByPlaceholder('Zip/Postal Code').fill('12345');
  await page.getByRole('button', { name: 'Continue' }).click();
  await expect(page).toHaveURL(/.*checkout-step-two.html/);


  await expect(page.getByTestId('inventory-item-price').nth(0).filter({ hasText: '29.99' })).toBeVisible();
  await expect(page.getByTestId('inventory-item-price').nth(1).filter({ hasText: '9.99' })).toBeVisible();
  await expect(page.getByTestId('subtotal-label')).toHaveText('Item total: $' + '39.98');
  await expect(page.getByTestId('tax-label')).toHaveText('Tax: $' + '3.20');
  await expect(page.getByTestId('total-label')).toHaveText('Total: $' + '43.18');

  await page.getByRole('button', { name: 'Finish' }).click();
  await expect(page).toHaveURL(/.*checkout-complete.html/);

  await expect(page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();
});