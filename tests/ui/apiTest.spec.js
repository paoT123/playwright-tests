import { test, expect } from '@playwright/test'


test('Testing API response', async ({ request }) => {

    const response = await request.get('https://typicode.com');

    if (!response.ok()) {
        throw new Error(`Request failed on status: ${response.status()}`);
    }

    expect(response.status()).toBe(200);
    const responseBody = await response.json();

    const responseFiltered = responseBody.filter(task => task.userId === 1 && task.completed === true)


    expect(responseFiltered.length).toBeGreaterThan(0);
    expect(responseBody.title.length).toBeGreaterThan(0)

})


test('Find the needed user', async ({ request }) => {

    const response = await request.get('https://typicode.com');

    expect(response.status()).toBe(200);
    const responseBody = await response.json();

    const userNameIsPresent = responseBody.find(username => username.name === 'Bret');


    expect(userNameIsPresent).toBe(true);
    expect(userNameIsPresent.email).toContain('@')

})


test('User can not login with invalid credentials', async ({ page }) => {

    await page.goto('https://saucedemo.com');
    const loginPage = new LoginPage(page);

    await loginPage.emailField.fill('locked_out_user');
    await loginPage.passwordField.fill('secret_sauce');
    await expect(loginPage.errorMessage).toHaveText('Sorry, this user has been locked out')
})