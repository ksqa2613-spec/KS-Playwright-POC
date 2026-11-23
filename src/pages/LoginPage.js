export class LoginPage {

    constructor(page) {
        this.page = page;

        // Login page locators
        this.loginId = page.locator('#login');
        this.password = page.getByPlaceholder('Password');
        this.signInButton = page.getByRole('button', { name: 'Sign in' });
    }

}