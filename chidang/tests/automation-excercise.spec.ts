import { test, expect } from '@playwright/test';

test('register user', async ({ page }) => {
  await page.goto('http://automationexercise.com');

  // Expect a title 'to contain' a substring.
  await expect(page).toHaveTitle(/Automation Exercise/);

  // Click on 'Signup / Login' button.
  await page.getByRole('link', { name: 'Signup / Login' }).click();

  // Expects page to have a section with the name of New User Signup!.
  await expect(page.getByRole('heading', { name: 'New User Signup!' })).toBeVisible();

  // Fill in the name and email address.
  await page.getByPlaceholder('Name').fill('Catherine Dang');
  await page.locator('form[action="/signup"]').getByPlaceholder('Email Address').fill(`catherine.dang_test+${Date.now()}@test.invalid`);
  await page.getByRole('button', { name: 'Signup' }).click();

  // Expects page to have a section with the name of Enter Account Information.
  await expect(page.getByRole('heading', { name: 'Enter Account Information' })).toBeVisible();

  // Fill in the account information.
  await expect(page.getByText('Enter Account Information')).toBeVisible();
  await page.getByLabel('Mrs.').check();
  await page.getByLabel('Password').fill('123456');
  await page.locator('#days').selectOption('1');
  await page.locator('#months').selectOption('January');
  await page.locator('#years').selectOption('1999');
  await page.getByLabel('Sign up for our newsletter!').check();
  await page.getByLabel('Receive special offers from our partners!').check();
  await page.getByRole('button', { name: 'Create Account' }).click();

  // Fill in the address information.
  await expect(page.getByText('Address Information')).toBeVisible();
  await page.locator('#first_name').fill('Catherine');
  await page.locator('#last_name').fill('Dang');
  await page.locator('#company').fill('Test Company');
  await page.locator('#address1').fill('123 Test Street');
  await page.locator('#country').selectOption('Canada');
  await page.locator('#state').fill('Ontario');
  await page.locator('#city').fill('Toronto');
  await page.locator('#zipcode').fill('M1A1A1');
  await page.locator('#mobile_number').fill('+1-416-123-4567');
  await page.getByRole('button', { name: 'Create Account' }).click();

  //14. Verify that 'ACCOUNT CREATED!' is visible
  await expect(page.getByRole('heading', { name: 'Account Created!' })).toBeVisible();

  await page.getByRole('link', { name: 'Continue' }).click();
  await expect(page.getByText('Logged in as Catherine Dang')).toBeVisible();

  // click on 'Delete Account' button
  await page.getByRole('link', { name: 'Delete Account' }).click();
  await expect(page.getByText('Account Deleted!')).toBeVisible();
});
