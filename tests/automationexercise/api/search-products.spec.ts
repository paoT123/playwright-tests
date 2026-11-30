import { test, expect } from '@playwright/test';

type ProductListResponse = {
  responseCode: number;
  products: { id: number; name: string }[];
};

test('POST /api/searchProduct returns matching products', async ({ request }) => {
  const response = await request.post('/api/searchProduct', {
    form: { search_product: 'Dress' },
  });

  expect(response.status()).toBe(200);

  const body: ProductListResponse = await response.json();
  expect(body.responseCode).toBe(200);
  expect(Array.isArray(body.products)).toBe(true);
  expect(body.products.length).toBeGreaterThan(0);

  for (const product of body.products) {
    expect(typeof product.id).toBe('number');
    expect(typeof product.name).toBe('string');
    expect(product.name.trim()).not.toBe('');
  }

  const productIds = body.products.map((product) => product.id);
  expect(new Set(productIds).size).toBe(productIds.length);
});

test('GET /api/productsList returns the full product list', async ({ request }) => {
  const response = await request.get('/api/productsList');

  expect(response.status()).toBe(200);

  const body: ProductListResponse = await response.json();
  expect(body.responseCode).toBe(200);
  expect(Array.isArray(body.products)).toBe(true);
  expect(body.products.length).toBeGreaterThan(0);

  for (const product of body.products) {
    expect(typeof product.id).toBe('number');
    expect(typeof product.name).toBe('string');
    expect(product.name.trim()).not.toBe('');
  }
});
