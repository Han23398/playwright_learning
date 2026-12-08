import { test, expect } from '@playwright/test';

test('Order items', async ({ page }) => {
    // Open the home page and try to log in with empty fields to check the error message
    await page.goto('');
    await page.getByTestId('login-button').click();

    const errorMessage = page.getByTestId('error');
    await expect(errorMessage).toContainText('Username is required');

    // Dismiss the error message
    await page.getByTestId('error-button').click();
    await expect(errorMessage).not.toBeVisible();

    // Log in with valid credentials
    await page.getByTestId('username').fill('standard_user');
    await page.getByTestId('password').fill('secret_sauce');
    await page.locator('#login-button').click();
    await expect(page).toHaveURL(/inventory.html/);

    // Sort by price high to low and verify the displayed order is correct
    await page.getByTestId('product-sort-container').selectOption('hilo');
    const prices = (await page.getByTestId('inventory-item-price').allTextContents()).map(t => Number(t.replace('$', '')));
    const sortedPrices = [...prices].sort((a, b) => b - a);
    expect(prices).toEqual(sortedPrices);

    // Add 2 items to the cart and verify the cart badge count
    await page.getByTestId('add-to-cart-sauce-labs-fleece-jacket').click();
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('2');
    
    // Open the cart and verify both items are in it
    await page.getByTestId('shopping-cart-link').click();
    await expect(page.getByText('Sauce Labs Fleece Jacket')).toBeVisible();
    await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();


    // Proceed to checkout
    await page.getByRole('button', { name: 'Checkout' }).click();
    await expect(page.locator('.title')).toHaveText('Checkout: Your Information');

    // Fill in shipping information
    await page.getByTestId('firstName').fill('Han');
    await page.getByTestId('lastName').fill('Le');
    await page.getByTestId('postalCode').fill('79000');
    await page.getByRole('button', { name: 'Continue' }).click();

    // Verify totals: subtotal, tax, and total
    await expect(page.getByTestId('subtotal-label')).toContainText('79.98');
    await expect(page.getByTestId('tax-label')).toContainText('6.40');
    await expect(page.getByTestId('total-label')).toContainText('86.38');

    // Finish the order and verify the thank-you message
    await page.getByRole('button', { name: 'Finish' }).click();
    await expect(page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();

});


