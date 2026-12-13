import { test, expect } from '@playwright/test';

test('Home page is visible', async({page}) => {
    // Open the home page and verify the main heading is shown
    await page.goto('')

    const autoExerciseHeading = page.getByRole('heading', {
        name: 'Full-Fledged practice website for Automation Engineers',
        exact: true,
    })

    await expect(autoExerciseHeading).toBeVisible();
})

test('New User Signup is visible', async({page}) => {
    // Accept the cookie consent dialog, then open the Signup / Login page
    await page.goto('');

    await page.getByRole('button', {
        name: 'Consent'
    }).click();

    await page.getByRole('link', {
        name: 'Signup / Login',
    }).click();

    // Verify the signup form heading is visible
    const newUserSignupHeading = page.getByRole('heading', {
        name: 'New User Signup!',
        exact: true,
    });

    await expect(newUserSignupHeading).toBeVisible();
})

test ('Account is created and deleted', async({page}) => {
    // Open the login page and accept the cookie consent dialog
    await page.goto('/login');

    await page.getByRole('button', {
        name: 'Consent'
    }).click();

    // Start signup with a name and a unique email
    await page.locator('[data-qa="signup-name"]').fill('Han');
    // Unique email per run (timestamp + random) so repeated/parallel runs never collide
    const uniqueEmail = `hanle_${Date.now()}_${Math.floor(Math.random() * 1000)}@gmail.com`;
    await page.locator('[data-qa="signup-email"]').fill(uniqueEmail);

    await page.getByRole('button', {
        name: 'Signup',
    }).click();

    const enterAccountInfoHeading = page.getByText('Enter Account Information', {
        exact: true,
    });

    await expect(enterAccountInfoHeading).toBeVisible();

    // Fill in account information: title, password, date of birth, newsletter options
    await page.locator('#id_gender2').check();

    await page.locator('#password').fill('123456');

    await page.locator('#days').selectOption('15');
    await page.locator('#months').selectOption('6');
    await page.locator('#years').selectOption('1998');

    await page.locator('#newsletter').check();
    await page.locator('#optin').check();


    // Fill in address information
    await page.locator('#first_name').fill('Han');
    await page.locator('#last_name').fill('Le');
    await page.locator('#company').fill('SCC');
    await page.locator('#address1').fill('TP HCM');
    await page.locator('#address2').fill('Dong Nai');
    await page.locator('#country').selectOption('Canada');
    await page.locator('#state').fill('Ontario');
    await page.locator('#city').fill('Toronto');
    await page.locator('#zipcode').fill('12300');
    await page.locator('#mobile_number').fill('1234567890');

    // Create the account and verify it was created
    await page.getByRole('button', {
        name: 'Create Account',
    }).click();

    await expect(page.locator('[data-qa="account-created"]')).toBeVisible();

    // Continue and verify the user is logged in
    await page.locator('[data-qa="continue-button"]').click();

    await expect(page.getByText('Logged in as Han')).toBeVisible();

    // Delete the account to clean up and verify the deletion message
    await page.getByRole('link',{
        name: 'Delete Account'
    }).click();

    await expect(page.locator('[data-qa="account-deleted"]')).toBeVisible();
})




