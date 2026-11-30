import { test, expect } from '@playwright/test'

test('Buy products under 15 dollars', async ({ page }) => {

    await page.goto('https://saucedemo.com');

    // User logins
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByLabel('Password').fill('secret_sauce');
    await page.locator('.submit-button').click();
    await expect(page.getByText('Products')).toBeVisible();

    await page.getByLabel('Sort products').click();
    await page.getByLabel('Sort products').selectOption('Price (low to high)');
    const prices = await page.locator('.inventory_item_price').allInnerTexts();
    const pricesNumber = prices.map(price => parseFloat(price.replace('$', '')));

    const pricesCopy = [...pricesNumber].sort((a, b) => a - b);

    expect(pricesNumber).toEqual(pricesCopy)
})