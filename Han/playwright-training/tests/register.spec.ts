import { test, expect } from '@playwright/test';

test('Home page is visible', async({page}) => {
    await page.goto('')

    const autoExerciseHeading = page.getByRole('heading', {
        name: 'Full-Fledged practice website for Automation Engineers',
        exact: true,
    })

    await expect(autoExerciseHeading).toBeVisible();
})

test('New User Signup is visible', async({page}) => {
    await page.goto('');

    await page.getByRole('button', {
        name: 'Consent'
    }).click();

    await page.getByRole('link', {
        name: 'Signup / Login',
    }).click();

    const newUserSignupHeading = page.getByRole('heading', {
        name: 'New User Signup!',
        exact: true,
    });

    await expect(newUserSignupHeading).toBeVisible();
})

test ('Account is created and deleted', async({page}) => {
    await page.goto('/login');

    await page.getByRole('button', {
        name: 'Consent'
    }).click();

    await page.locator('[data-qa="signup-name"]').fill('Han');
    await page.locator('[data-qa="signup-email"]').fill('hanle@gmail.com')

    await page.getByRole('button', {
        name: 'Signup',
    }).click();

    const enterAccountInfoHeading = page.getByText('Enter Account Information', {
        exact: true,
    });

    await expect(enterAccountInfoHeading).toBeVisible();

    await page.locator('#id_gender2').check();

    await page.locator('#password').fill('123456');

    await page.locator('#days').selectOption('15');
    await page.locator('#months').selectOption('6');
    await page.locator('#years').selectOption('1998');

    await page.locator('#newsletter').check();
    await page.locator('#optin').check();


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

    await page.getByRole('button', {
        name: 'Create Account',
    }).click();

    await expect(page.locator('[data-qa="account-created"]')).toBeVisible();

    await page.locator('[data-qa="continue-button"]').click();

    await expect(page.getByText('Logged in as Han')).toBeVisible();

    await page.getByRole('link',{
        name: 'Delete Account'
    }).click();

    await expect(page.locator('[data-qa="account-deleted"]')).toBeVisible();
})




