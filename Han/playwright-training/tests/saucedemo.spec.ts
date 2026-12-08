import { test, expect } from '@playwright/test';

test('Login with valid username and password', async ({ page }) => {
    await page.goto('');
    await page.getByTestId('login-button').click();

    const errorMessage = page.getByTestId('error');
    await expect(errorMessage).toContainText('Username is required');

    await page.getByTestId('error-button').click();
    await expect(errorMessage).not.toBeVisible();

    await page.getByTestId('username').fill('standard_user');
    await page.getByTestId('password').fill('secret_sauce');
    await page.locator('#login-button').click();
    await expect(page).toHaveURL(/inventory.html/);

    await page.getByTestId('product-sort-container').selectOption('hilo');
});


