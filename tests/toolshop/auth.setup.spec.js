import { test, expect } from '@playwright/test';
import { ToolshopLoginPage } from '../../src/pages/ToolshopLoginPage.js';

test('A2 - Login and save authentication state', async ({ page }) => {

    const toolshopLoginPage = new ToolshopLoginPage(page);

    await page.goto(`${process.env.TOOLSHOP_BASE_URL}/auth/login`);

    await toolshopLoginPage.email.fill(process.env.TOOLSHOP_EMAIL);
    await toolshopLoginPage.password.fill(process.env.TOOLSHOP_PASSWORD);

    await toolshopLoginPage.loginButton.click();

    await expect(page).toHaveURL(/account/);
    await expect(page.getByRole('heading', { name: 'My account' })).toBeVisible();

    await page.context().storageState({
        path: 'playwright/.auth/toolshop-user.json'
    });

});
