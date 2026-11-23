
import { test, expect } from '@playwright/test';

test('A1 - Register a new user through API', async ({ request, page }) => {

    const timestamp = Date.now();
    const uniqueEmail = `poc${timestamp}@example.com`;
    const uniquePassword = `Poc@${Date.now()}A1!`;

    const userData = {
        first_name: 'Test',
        last_name: 'Customer',
        dob: '1998-05-15',
        phone: '08123456789',
        address: {
            street: 'Test Street',
            city: 'Test City',
            state: 'Test State',
            country: 'IN',
            postal_code: '12345'
        },
        email: uniqueEmail,
        password: uniquePassword
    };

    const response = await request.post(
        `${process.env.TOOLSHOP_API_BASE_URL}/users/register`,
        {
            data: userData
        }
    );

// Verify API response
expect(response.status()).toBe(201);

const responseBody = await response.json();

expect(responseBody.email).toBe(uniqueEmail);
expect(responseBody.first_name).toBe('Test');

// Step 2: Open Toolshop login page
await page.goto(`${process.env.TOOLSHOP_BASE_URL}/auth/login`);

// Step 3: Verify login page URL
await expect(page).toHaveURL(/auth\/login/);
// Enter registered email
await page.getByPlaceholder('Your email').fill(uniqueEmail);

// Enter registered password
await page.getByPlaceholder('Your password').fill(uniquePassword);

// Click Login button
await page.getByRole('button', { name: 'Login' }).click();
// Verify successful login
await expect(page).toHaveURL(/\/account/);
await expect(page.getByRole('heading', { name: 'My account' })).toBeVisible();

});