import { test, expect } from '@playwright/test';

// test('Order items', async ({ page }) => {
//     // Open the home page and try to log in with empty fields to check the error message
//     await page.goto('');
//     await page.getByTestId('login-button').click();

//     const errorMessage = page.getByTestId('error');
//     await expect(errorMessage).toContainText('Username is required');

//     // Dismiss the error message
//     await page.getByTestId('error-button').click();
//     await expect(errorMessage).not.toBeVisible();

//     // Log in with valid credentials
//     await page.getByTestId('username').fill('standard_user');
//     await page.getByTestId('password').fill('secret_sauce');
//     await page.locator('#login-button').click();
//     await expect(page).toHaveURL(/inventory.html/);

//     // Sort by price high to low and verify the displayed order is correct
//     await page.getByTestId('product-sort-container').selectOption('hilo');
//     const prices = (await page.getByTestId('inventory-item-price').allTextContents()).map(t => Number(t.replace('$', '')));
//     const sortedPrices = [...prices].sort((a, b) => b - a);
//     expect(prices).toEqual(sortedPrices);

//     // Add 2 items to the cart and verify the cart badge count
//     await page.getByTestId('add-to-cart-sauce-labs-fleece-jacket').click();
//     await page.getByTestId('add-to-cart-sauce-labs-backpack').click();
//     await expect(page.locator('.shopping_cart_badge')).toHaveText('2');
    
//     // Open the cart and verify both items are in it
//     await page.getByTestId('shopping-cart-link').click();
//     await expect(page.getByText('Sauce Labs Fleece Jacket')).toBeVisible();
//     await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();


//     // Proceed to checkout
//     await page.getByRole('button', { name: 'Checkout' }).click();
//     await expect(page.locator('.title')).toHaveText('Checkout: Your Information');

//     // Fill in shipping information
//     await page.getByTestId('firstName').fill('Han');
//     await page.getByTestId('lastName').fill('Le');
//     await page.getByTestId('postalCode').fill('79000');
//     await page.getByRole('button', { name: 'Continue' }).click();

//     // Verify totals: subtotal, tax, and total
//     await expect(page.getByTestId('subtotal-label')).toContainText('79.98');
//     await expect(page.getByTestId('tax-label')).toContainText('6.40');
//     await expect(page.getByTestId('total-label')).toContainText('86.38');

//     // Finish the order and verify the thank-you message
//     await page.getByRole('button', { name: 'Finish' }).click();
//     await expect(page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();

// });

test('Test A: order as performance_glitch_user', async ({ page }) => {
    // Log in as the slow user and submit with Enter
    await page.goto('');
    await page.getByTestId('username').fill('performance_glitch_user');
    await page.getByTestId('password').fill('secret_sauce');
    await page.getByTestId('password').press('Enter');

    // This user's login is delayed by a few seconds, so the default 5s expect timeout is too short
    await expect(page).toHaveURL(/inventory\.html/, { timeout: 10_000 });

    // Sort by price low to high and add the cheapest (first) item to the cart
    await page.getByTestId('product-sort-container').selectOption('lohi');
    const cheapest = page.getByTestId('inventory-item').first();
    await cheapest.getByRole('button', { name: 'Add to cart' }).click();
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');

    // The cart badge should persist after a page reload
    await page.reload();
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');

    // Complete the checkout flow and verify the confirmation message
    await page.getByTestId('shopping-cart-link').click();
    await page.getByTestId('checkout').click();
    await page.getByTestId('firstName').fill('Han');
    await page.getByTestId('lastName').fill('Le');
    await page.getByTestId('postalCode').fill('79000');
    await page.getByTestId('continue').click();
    await page.getByTestId('finish').click();
    await expect(page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();

    // The previous history entry is the checkout overview page
    await page.goBack();
    await expect(page).toHaveURL(/checkout-step-two\.html/);
});


