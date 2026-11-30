import { test, expect } from '@playwright/test'
import { LoginPage } from '../../pages/LoginPage';

test('Buying products', async ({ page }) => {

    const loginPage = new LoginPage(page)

    await page.goto('https://www.saucedemo.com/');

    // Login 
    await loginPage.userNameField.fill('standard_user');
    await loginPage.passwordField.fill('secret_sauce');
    await loginPage.loginButton.click();
    await expect(loginPage.dashboardTitle).toBeVisible();

    // Add products
    await loginPage.bikeProductButton.click();


})