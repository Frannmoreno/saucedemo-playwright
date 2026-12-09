import {test , expect } from '@playwright/test';

test.describe('Carrito de compras', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        await page.getByPlaceholder('Username').fill('standard_user');
        await page.getByPlaceholder('Password').fill('secret_sauce');
        await page.getByRole('button', { name: 'Login' }).click();
        await expect(page).toHaveURL(/inventory/);
    });

    test('agregar un producto al carrito', async ({ page }) => {
        const backpack = page.locator('.inventory_item').filter({hasText: "Sauce Labs Backpack"});
        await backpack.getByRole('button', { name: 'Add to cart' }).click();
        await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
        await page.locator('.shopping_cart_link').click();
        await expect(page).toHaveURL(/cart/);
        await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();
     });
     
     test('eliminar un producto del carrito', async ({ page }) => {
        const backpack = page.locator('.inventory_item').filter({hasText: "Sauce Labs Backpack"});
        await backpack.getByRole('button', { name: 'Add to cart' }).click();
        await backpack.getByRole('button', { name: 'Remove' }).click();
        await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);
     });
    
});
