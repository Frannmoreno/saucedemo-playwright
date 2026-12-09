import { test, expect } from '@playwright/test';

test.describe('Checkout', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();

    await page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' })
      .getByRole('button', { name: 'Add to cart' }).click();
    await page.locator('.shopping_cart_link').click();
    await page.getByRole('button', { name: 'Checkout' }).click();
    await expect(page).toHaveURL(/checkout-step-one/);
  });

  test('compra completa exitosa', async ({ page }) => {
    await page.getByPlaceholder('First Name').fill('Franco');
    await page.getByPlaceholder('Last Name').fill('Moreno');
    await page.getByPlaceholder('Zip/Postal Code').fill('7600');
    await page.getByRole('button', { name: 'Continue' }).click();

    await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
    await page.getByRole('button', { name: 'Finish' }).click();

    await expect(page.getByText('Thank you for your order!')).toBeVisible();
  });

  test('formulario vacío muestra error de First Name', async ({ page }) => {
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.getByText('Error: First Name is required')).toBeVisible();
  });

  test('sin Last Name muestra error', async ({ page }) => {
    await page.getByPlaceholder('First Name').fill('Franco');
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.getByText('Error: Last Name is required')).toBeVisible();
  });

  test('sin código postal muestra error', async ({ page }) => {
    await page.getByPlaceholder('First Name').fill('Franco');
    await page.getByPlaceholder('Last Name').fill('Moreno');
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.getByText('Error: Postal Code is required')).toBeVisible();
  });
});