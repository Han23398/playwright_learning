import { defineConfig, devices } from '@playwright/test';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  use: {
    testIdAttribute: 'data-test',
    headless: false
  },
  projects: [
    {
      name: 'saucedemo',
      testMatch: /saucedemo\.spec\.ts/,
      use: { baseURL: 'https://www.saucedemo.com/', testIdAttribute: 'data-test' },
    },
    {
      name: 'automationexercise',
      testMatch: /register\.spec\.ts/,
      use: { baseURL: 'https://automationexercise.com/' },
    },
    {
      name: 'the-internet',
      testMatch: /the-internet\.spec\.ts/,
      use: { baseURL: 'https://the-internet.herokuapp.com/' },
    },
  ],
});
