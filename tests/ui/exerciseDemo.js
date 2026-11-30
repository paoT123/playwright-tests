import { test, expect } from '@playwright/test'

test('Buy products under 15 dollars', async ({ page }) => {

    await page.goto('https://saucedemo.com');

    // User logins
    await expect(page.getByPlaceholder('Username')).toBeVisible();
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByLabel('Password').fill('secret_sauce');
    await page.locator('.submit-button').click();
    await expect(page.getByText('Products')).toBeVisible();

    // Add to cart products under 15 uds

    const pricesLocator = page.locator('.inventory_item');
    const countOfProducts = await pricesLocator.count();

    const productsToClick = [];

    for (let i = 0; i < countOfProducts; i++) {

        const currentCard = pricesLocator.nth(i);
        const addToCart = currentCard.getByText('Add to cart');
        const currentProduct = currentCard.locator('.inventory_item_price');
        const currentPrice = await currentProduct.innerText();
        const priceInNumber = parseFloat(currentPrice.replace('$', ''));

        if (priceInNumber < 15) {
            productsToClick.push(priceInNumber);
            await addToCart.click();
        }
    }

    // Go to card and verify number of products
    await expect(page.locator('.shopping_cart_badge')).toHaveText(String(productsToClick.length))
    await page.locator('.shopping_cart_link').click();


    const numberOfProductsInCard = page.locator('.cart_item');
    await expect(numberOfProductsInCard).toHaveCount(productsToClick.length);


})