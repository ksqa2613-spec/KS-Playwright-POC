
import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage.js';

// Test 1: Verify Sign In button is disabled when login fields are empty
test('Verify Sign In button is disabled when login fields are empty', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await page.goto('/home.do');

    await expect(loginPage.signInButton).toBeDisabled();

});

// Test 2: Verify Sign In button is enabled when both fields are filled
test('Verify Sign In button is enabled', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await page.goto('/home.do');

    console.log('Username loaded:', !!process.env.ALLEGO_USERNAME);
    console.log('Password loaded:', !!process.env.ALLEGO_PASSWORD);

    await loginPage.loginId.fill(process.env.ALLEGO_USERNAME);
    await loginPage.password.fill(process.env.ALLEGO_PASSWORD);

    await expect(loginPage.signInButton).toBeEnabled();

});

// Test 3: Verify successful login with valid credentials
test('Verify user can login successfully', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await page.goto('/home.do');

    await loginPage.loginId.fill(process.env.ALLEGO_USERNAME);
    await loginPage.password.fill(process.env.ALLEGO_PASSWORD);

    await expect(loginPage.signInButton).toBeEnabled();

    await loginPage.signInButton.click();

});
