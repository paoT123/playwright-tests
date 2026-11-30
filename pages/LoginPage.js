
export class LoginPage {
    constructor(page) {
        this.page = page;
        this.userNameField = page.getByLabel('Username');
        this.passwordField = page.getByLabel('Password');
        this.loginButton = page.locator('.submit-button');
        this.dashboardTitle = page.getByText('Products');
        this.bikeProductButton = page.getByTestId('add-to-cart-sauce-labs-bike-light');

    }
}