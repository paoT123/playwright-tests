import { test, expect } from '@playwright/test';

test('cart review preserves the added product and requires login to checkout', async ({ page }) => {
  await page.goto('/products');

  const product = page.locator('.product-image-wrapper').filter({ hasText: 'Blue Top' }).first();
  await expect(product).toBeVisible();
  await product.getByRole('link', { name: 'View Product' }).click();
  await expect(page).toHaveURL(/\/product_details\/1$/);

  const expectedQuantity = '2';
  const expectedTotal = 'Rs. 1000';
  await page.locator('#quantity').fill(expectedQuantity);
  await page.locator('.cart').click();

  await expect(page.locator('#cartModal')).toBeVisible();
  await page.getByRole('link', { name: 'View Cart' }).click();
  await expect(page).toHaveURL(/\/view_cart$/);

  const cartRow = page.locator('#product-1');
  await expect(cartRow).toBeVisible();
  await expect(cartRow.locator('.cart_description')).toContainText('Blue Top');
  await expect(cartRow.locator('.cart_price')).toHaveText('Rs. 500');
  await expect(cartRow.locator('.cart_quantity')).toHaveText(expectedQuantity);
  await expect(cartRow.locator('.cart_total_price')).toHaveText(expectedTotal);

  await page.locator('.check_out').click();
  await expect(page.locator('#checkoutModal')).toBeVisible();
  await expect(
    page.locator('#checkoutModal').getByRole('link', { name: 'Register / Login' })
  ).toBeVisible();
});
